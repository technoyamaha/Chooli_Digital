import { useState, useEffect, useRef } from "react";
import mediaService from "../../services/mediaService";
import Button from "../../components/common/Button";
import Alert from "../../components/common/Alert";
import Modal from "../../components/common/Modal";
import Loading from "../../components/common/Loading";
import styles from "./MediaManager.module.css";

const MediaManager = ({ selectionMode = false, onSelect = null }) => {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [showPreview, setShowPreview] = useState(false);

  // sourav
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [bulkDeleting, setBulkDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalFiles, setTotalFiles] = useState(0);
  const limit = 20;

  const fileInputRef = useRef(null);

  useEffect(() => {
    fetchMedia();
  }, [currentPage]);

  const fetchMedia = async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await mediaService.getAllMedia({
        page: currentPage,
        limit,
      });

      setFiles(data.files || []);

      setSelectedFiles((prev) =>
        prev.filter((filename) =>
          (data.files || []).some((file) => file.filename === filename),
        ),
      );

      setTotalPages(data.pagination?.totalPages || 1);
      setTotalFiles(data.pagination?.totalFiles || 0);
    } catch (err) {
      console.error("Error fetching media:", err);
      setError(err.response?.data?.message || "Failed to fetch media files");
    } finally {
      setLoading(false);
    }
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      uploadFile(file);
    }
  };

  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const file = e.dataTransfer.files[0];
    if (file) {
      uploadFile(file);
    }
  };

  const uploadFile = async (file) => {
    const allowedTypes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/gif",
      "image/webp",
    ];
    if (!allowedTypes.includes(file.type)) {
      setError(
        "Invalid file type. Only images (JPG, PNG, GIF, WEBP) are allowed.",
      );
      return;
    }

    // Validate file size (5MB)
    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      setError("File size exceeds 5MB limit.");
      return;
    }

    try {
      setUploading(true);
      setUploadProgress(0);
      setError(null);

      const formData = new FormData();
      formData.append("file", file);

      // Simulate progress (since we don't have real progress tracking)
      const progressInterval = setInterval(() => {
        setUploadProgress((prev) => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 100);

      await mediaService.uploadMedia(formData);

      clearInterval(progressInterval);
      setUploadProgress(100);
      setSuccess("File uploaded successfully");

      // Reset upload progress after a delay
      setTimeout(() => {
        setUploadProgress(0);
      }, 3000);

      // Refresh media list
      fetchMedia();
    } catch (err) {
      console.error("Error uploading file:", err);
      setError(err.response?.data?.message || "Failed to upload file");
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleDelete = async (filename) => {
    if (!window.confirm("Are you sure you want to delete this file?")) {
      return;
    }

    try {
      await mediaService.deleteMedia(filename);
      setSuccess("File deleted successfully");
      fetchMedia();
    } catch (err) {
      console.error("Error deleting file:", err);
      setError(err.response?.data?.message || "Failed to delete file");
    }
  };

  const handleSelectFile = (filename) => {
    setSelectedFiles((prev) =>
      prev.includes(filename)
        ? prev.filter((item) => item !== filename)
        : [...prev, filename],
    );
  };

  const handleSelectAllCurrentPage = () => {
    const currentPageFilenames = files.map((file) => file.filename);

    const allSelected = currentPageFilenames.every((filename) =>
      selectedFiles.includes(filename),
    );

    if (allSelected) {
      setSelectedFiles((prev) =>
        prev.filter((filename) => !currentPageFilenames.includes(filename)),
      );
    } else {
      setSelectedFiles((prev) => [
        ...new Set([...prev, ...currentPageFilenames]),
      ]);
    }
  };

  const handleBulkDelete = async () => {
    if (selectedFiles.length === 0) {
      setError("Please select at least one file.");
      return;
    }

    setShowDeleteConfirm(true);
    return;

    try {
      setBulkDeleting(true);
      setError(null);

      await Promise.all(
        selectedFiles.map((filename) => mediaService.deleteMedia(filename)),
      );

      setSuccess(`${selectedFiles.length} file(s) deleted successfully`);
      setSelectedFiles([]);
      fetchMedia();
    } catch (err) {
      console.error("Error deleting selected files:", err);
      setError(
        err.response?.data?.message || "Failed to delete selected files",
      );
    } finally {
      setBulkDeleting(false);
    }
  };

  const confirmBulkDelete = async () => {
    try {
      setBulkDeleting(true);
      setError(null);

      await Promise.all(
        selectedFiles.map((filename) => mediaService.deleteMedia(filename)),
      );

      setSuccess(`${selectedFiles.length} file(s) deleted successfully`);
      setSelectedFiles([]);
      setShowDeleteConfirm(false);

      fetchMedia();
    } catch (err) {
      console.error("Error deleting selected files:", err);
      setError(
        err.response?.data?.message || "Failed to delete selected files",
      );
    } finally {
      setBulkDeleting(false);
    }
  };

  const handleFileClick = (file) => {
    if (selectionMode && onSelect) {
      onSelect(file);
    } else {
      setSelectedFile(file);
      setShowPreview(true);
    }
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

  const formatFileSize = (bytes) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
  };

  const getFileUrl = (filePath) => {
    const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
    const baseUrl = apiUrl.replace("/api", "");
    return `${baseUrl}${filePath}`;
  };

  return (
    <div className={styles.container}>
      {!selectionMode && (
        <div className={styles.header}>
          <h1>Media Manager</h1>
          <div className={styles.stats}>
            {totalFiles} {totalFiles === 1 ? "file" : "files"}
          </div>
        </div>
      )}

      {error && (
        <Alert type="error" message={error} onClose={() => setError(null)} />
      )}
      {success && (
        <Alert
          type="success"
          message={success}
          onClose={() => setSuccess(null)}
          autoClose={true}
          duration={3000}
        />
      )}

      {/* Upload Area */}
      <div
        className={`${styles.uploadArea} ${dragActive ? styles.dragActive : ""} ${uploading ? styles.uploading : ""}`}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={() => !uploading && fileInputRef.current?.click()}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          style={{ display: "none" }}
          disabled={uploading}
        />

        {uploading ? (
          <div className={styles.uploadProgress}>
            <div className={styles.progressBar}>
              <div
                className={styles.progressFill}
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
            <p>Uploading... {uploadProgress}%</p>
          </div>
        ) : (
          <>
            <div className={styles.uploadIcon}>📁</div>
            <p className={styles.uploadText}>
              Drag and drop an image here, or click to select
            </p>
            <p className={styles.uploadHint}>
              Supported formats: JPG, PNG, GIF, WEBP (Max 5MB)
            </p>
          </>
        )}
      </div>

      {!loading && files.length > 0 && !selectionMode && (
        <div className={styles.bulkActions}>
          <label className={styles.selectAll}>
            <input
              type="checkbox"
              checked={
                files.length > 0 &&
                files.every((file) => selectedFiles.includes(file.filename))
              }
              onChange={handleSelectAllCurrentPage}
            />
            Select All
          </label>

          <Button
            variant="danger"
            onClick={handleBulkDelete}
            disabled={selectedFiles.length === 0 || bulkDeleting}
          >
            {bulkDeleting
              ? "Deleting..."
              : `Delete Selected (${selectedFiles.length})`}
          </Button>
        </div>
      )}

      {/* Media Grid */}
      {loading ? (
        <Loading text="Loading media files..." />
      ) : files.length === 0 ? (
        <div className={styles.empty}>
          <p>No media files yet. Upload your first image above!</p>
        </div>
      ) : (
        <>
          <div className={styles.grid}>
            {files.map((file) => (
              <div
                key={file.filename}
                className={styles.fileCard}
                onClick={() => handleFileClick(file)}
              >
                {!selectionMode && (
                  <div
                    className={styles.checkboxWrapper}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <input
                      type="checkbox"
                      checked={selectedFiles.includes(file.filename)}
                      onChange={() => handleSelectFile(file.filename)}
                    />
                  </div>
                )}

                <div className={styles.thumbnail}>
                  <img
                    src={getFileUrl(file.path)}
                    alt={file.filename}
                    loading="lazy"
                  />
                </div>
                <div className={styles.fileInfo}>
                  <div className={styles.fileName} title={file.filename}>
                    {file.filename}
                  </div>
                  <div className={styles.fileMeta}>
                    <span>{formatFileSize(file.size)}</span>
                    <span>•</span>
                    <span>{formatDate(file.uploadedAt)}</span>
                  </div>
                </div>
                {!selectionMode && (
                  <div className={styles.fileActions}>
                    {/* <Button
                      variant="danger"
                      size="small"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(file.filename);
                      }}
                    >
                      Delete
                    </Button> */}
                  </div>
                )}
              </div>
            ))}
          </div>

          {totalPages > 1 && (
            <div className={styles.pagination}>
              <Button
                variant="secondary"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((prev) => prev - 1)}
              >
                Previous
              </Button>
              <span className={styles.pageInfo}>
                Page {currentPage} of {totalPages}
              </span>
              <Button
                variant="secondary"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((prev) => prev + 1)}
              >
                Next
              </Button>
            </div>
          )}
        </>
      )}

      {/* Preview Modal */}
      {showPreview && selectedFile && (
        <Modal
          isOpen={showPreview}
          onClose={() => {
            setShowPreview(false);
            setSelectedFile(null);
          }}
          title="File Preview"
        >
          <div className={styles.previewModal}>
            <img
              src={getFileUrl(selectedFile.path)}
              alt={selectedFile.filename}
              className={styles.previewImage}
            />
            <div className={styles.previewInfo}>
              <p>
                <strong>Filename:</strong> {selectedFile.filename}
              </p>
              <p>
                <strong>Size:</strong> {formatFileSize(selectedFile.size)}
              </p>
              <p>
                <strong>Type:</strong> {selectedFile.mimetype}
              </p>
              <p>
                <strong>Uploaded:</strong> {formatDate(selectedFile.uploadedAt)}
              </p>
              <p>
                <strong>URL:</strong>
              </p>
              <input
                type="text"
                value={getFileUrl(selectedFile.path)}
                readOnly
                className={styles.urlInput}
                onClick={(e) => e.target.select()}
              />
            </div>
            <div className={styles.previewActions}>
              {/* <Button
                variant="danger"
                onClick={() => {
                  setShowPreview(false);
                  handleDelete(selectedFile.filename);
                }}
              >
                Delete File
              </Button> */}
              <Button
                variant="secondary"
                onClick={() => {
                  setShowPreview(false);
                  setSelectedFile(null);
                }}
              >
                Close
              </Button>
            </div>
          </div>
        </Modal>
      )}

      {showDeleteConfirm && (
        <Modal
          isOpen={showDeleteConfirm}
          onClose={() => setShowDeleteConfirm(false)}
          title="Delete Confirmation"
        >
          <div className={styles.deleteModal}>
            <p>
              Are you sure you want to delete{" "}
              <strong>{selectedFiles.length}</strong> file(s)?
            </p>

            <div className={styles.deleteActions}>
              <Button
                variant="danger"
                onClick={confirmBulkDelete}
                disabled={bulkDeleting}
              >
                {bulkDeleting ? "Deleting..." : "Yes, Delete"}
              </Button>

              <Button
                variant="secondary"
                onClick={() => setShowDeleteConfirm(false)}
              >
                Cancel
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default MediaManager;
