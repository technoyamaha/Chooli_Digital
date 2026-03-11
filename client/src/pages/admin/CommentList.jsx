import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import commentService from "../../services/commentService";
import Button from "../../components/common/Button";
import Alert from "../../components/common/Alert";
import Modal from "../../components/common/Modal";
import Loading from "../../components/common/Loading";
import styles from "./CommentList.module.css";

const CommentList = () => {
  const { user } = useAuth();
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [processingCommentId, setProcessingCommentId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    commentId: null,
  });

  useEffect(() => {
    fetchComments();
  }, [statusFilter]);

  const fetchComments = async () => {
    try {
      setLoading(true);
      setError("");

      const params = {};
      if (statusFilter !== "all") {
        params.status = statusFilter;
      }

      const data = await commentService.getAllComments(params);
      setComments(data.comments || []);
    } catch (err) {
      console.error("Error fetching comments:", err);
      setError(err.response?.data?.message || "Failed to fetch comments");
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (commentId) => {
    try {
      setProcessingCommentId(commentId);
      await commentService.updateCommentStatus(commentId, "approved");
      setSuccess("Comment approved successfully");
      fetchComments();
    } catch (err) {
      console.error("Error approving comment:", err);
      setError(err.response?.data?.message || "Failed to approve comment");
    } finally {
      setProcessingCommentId(null);
    }
  };

  const handleReject = async (commentId) => {
    try {
      setProcessingCommentId(commentId);
      await commentService.updateCommentStatus(commentId, "rejected");
      setSuccess("Comment rejected successfully");
      fetchComments();
    } catch (err) {
      console.error("Error rejecting comment:", err);
      setError(err.response?.data?.message || "Failed to reject comment");
    } finally {
      setProcessingCommentId(null);
    }
  };

  const handleDeleteClick = (commentId) => {
    setDeleteModal({ isOpen: true, commentId });
  };

  const handleDeleteConfirm = async () => {
    try {
      setDeleting(true);
      await commentService.deleteComment(deleteModal.commentId);
      setSuccess("Comment deleted successfully");
      setDeleteModal({ isOpen: false, commentId: null });
      fetchComments();
    } catch (err) {
      console.error("Error deleting comment:", err);
      setError(err.response?.data?.message || "Failed to delete comment");
      setDeleteModal({ isOpen: false, commentId: null });
    } finally {
      setDeleting(false);
    }
  };

  const handleDeleteCancel = () => {
    setDeleteModal({ isOpen: false, commentId: null });
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getStatusBadge = (status) => {
    return (
      <span className={`${styles.badge} ${styles[`badge-${status}`]}`}>
        {status}
      </span>
    );
  };

  const truncateContent = (content, maxLength = 100) => {
    if (content.length <= maxLength) return content;
    return content.substring(0, maxLength) + "...";
  };

  // Check if user has Editor or Admin role
  const canModerate = user?.role === "Editor" || user?.role === "Admin";

  if (!canModerate) {
    return (
      <div className={styles.container}>
        <Alert
          type="error"
          message="You don't have permission to access this page."
        />
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Comments</h1>
      </div>

      {error && (
        <Alert type="error" message={error} onClose={() => setError("")} />
      )}
      {success && (
        <Alert
          type="success"
          message={success}
          onClose={() => setSuccess("")}
          autoClose={true}
          duration={3000}
        />
      )}

      <div className={styles.filters}>
        <div className={styles.filterGroup}>
          <label htmlFor="status-filter">Status:</label>
          <select
            id="status-filter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className={styles.select}
          >
            <option value="all">All</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
      </div>

      {loading ? (
        <Loading text="Loading comments..." />
      ) : comments.length === 0 ? (
        <div className={styles.emptyState}>
          <p>No comments found.</p>
        </div>
      ) : (
        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Post</th>
                <th>Author</th>
                <th>Content</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {comments.map((comment) => (
                <tr key={comment.id}>
                  <td className={styles.postCell}>
                    <div className={styles.postTitle}>
                      {comment.post?.title || "Unknown Post"}
                    </div>
                  </td>
                  <td>{comment.author?.name || "Unknown"}</td>
                  <td className={styles.contentCell}>
                    <div className={styles.content}>
                      {truncateContent(comment.content)}
                    </div>
                  </td>
                  <td>{getStatusBadge(comment.status)}</td>
                  <td className={styles.dateCell}>
                    {formatDate(comment.createdAt)}
                  </td>
                  <td className={styles.actions}>
                    {comment.status !== "approved" && (
                      <Button
                        variant="secondary"
                        className="editBtnCustom"
                        size="small"
                        onClick={() => handleApprove(comment.id)}
                        disabled={processingCommentId === comment.id}
                      >
                        {processingCommentId === comment.id
                          ? "Processing..."
                          : "Approve"}
                      </Button>
                    )}
                    {comment.status !== "rejected" && (
                      <Button
                        variant="secondary"
                        className="rejectBtnCustom"
                        size="small"
                        onClick={() => handleReject(comment.id)}
                        disabled={processingCommentId === comment.id}
                      >
                        {processingCommentId === comment.id
                          ? "Processing..."
                          : "Reject"}
                      </Button>
                    )}
                    <Button
                      variant="danger"
                      className="deleteBtnCustom"
                      size="small"
                      onClick={() => handleDeleteClick(comment.id)}
                    >
                      Delete
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal
        isOpen={deleteModal.isOpen}
        onClose={handleDeleteCancel}
        title="Delete Comment"
      >
        <p>Are you sure you want to delete this comment?</p>
        <p>This action cannot be undone.</p>
        <div className={styles.modalActions}>
          <Button
            variant="secondary"
            onClick={handleDeleteCancel}
            disabled={deleting}
          >
            Cancel
          </Button>
          <Button
            variant="danger"
            onClick={handleDeleteConfirm}
            disabled={deleting}
          >
            {deleting ? "Deleting..." : "Delete"}
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default CommentList;
