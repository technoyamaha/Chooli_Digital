import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import postService from '../../services/postService';
import Button from '../../components/common/Button';
import Alert from '../../components/common/Alert';
import Loading from '../../components/common/Loading';
import styles from './PostList.module.css';

const PostList = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  
  // Filters
  const [statusFilter, setStatusFilter] = useState('all');
  const [authorFilter, setAuthorFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 10;

  useEffect(() => {
    const timer = setTimeout(fetchPosts, 250);
    return () => clearTimeout(timer);
  }, [currentPage, statusFilter, authorFilter, searchTerm]);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const params = {
        page: currentPage,
        limit,
      };
      
      // Add status filter if not 'all'
      if (statusFilter !== 'all') {
        params.status = statusFilter;
      }
      if (searchTerm.trim()) {
        params.search = searchTerm.trim();
      }
      
      // For Authors, only show their own posts
      if (user?.role === 'Author') {
        params.authorId = user.id;
      } else if (authorFilter !== 'all') {
        // For Editors/Admins, allow filtering by author
        params.authorId = authorFilter;
      }
      
      const data = await postService.getAllPosts(params);
      setPosts(data.posts || []);
      setTotalPages(data.totalPages || 1);
    } catch (err) {
      console.error('Error fetching posts:', err);
      setError(err.response?.data?.message || 'Failed to fetch posts');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this post?')) {
      return;
    }
    
    try {
      await postService.deletePost(id);
      setSuccess('Post deleted successfully');
      fetchPosts();
    } catch (err) {
      console.error('Error deleting post:', err);
      setError(err.response?.data?.message || 'Failed to delete post');
    }
  };

  const handleEdit = (id) => {
    navigate(`/admin/posts/edit/${id}`);
  };

  const handleCreate = () => {
    navigate('/admin/posts/new');
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getStatusBadge = (status) => {
    return (
      <span className={`${styles.badge} ${styles[`badge-${status}`]}`}>
        {status}
      </span>
    );
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Posts</h1>
        <Button onClick={handleCreate}>Create New Post</Button>
      </div>

      {error && <Alert type="error" message={error} onClose={() => setError(null)} />}
      {success && <Alert type="success" message={success} onClose={() => setSuccess(null)} autoClose={true} duration={3000} />}

      <div className={styles.filters}>
        <div className={styles.searchGroup}>
          <label htmlFor="post-search">Search:</label>
          <input
            id="post-search"
            type="search"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Search title or slug"
            className={styles.searchInput}
          />
        </div>
        <div className={styles.filterGroup}>
          <label htmlFor="status-filter">Status:</label>
          <select
            id="status-filter"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
            className={styles.select}
          >
            <option value="all">All</option>
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
        </div>

        {user?.role !== 'Author' && (
          <div className={styles.filterGroup}>
            <label htmlFor="author-filter">Author:</label>
            <select
              id="author-filter"
              value={authorFilter}
              onChange={(e) => {
                setAuthorFilter(e.target.value);
                setCurrentPage(1);
              }}
              className={styles.select}
            >
              <option value="all">All Authors</option>
              {/* Note: In a real app, you'd fetch and display actual authors */}
            </select>
          </div>
        )}
      </div>

      {loading ? (
        <Loading text="Loading posts..." />
      ) : posts.length === 0 ? (
        <div className={styles.empty}>
          <p>{searchTerm ? 'No posts match your search.' : 'No posts found.'}</p>
          <Button onClick={handleCreate}>Create your first post</Button>
        </div>
      ) : (
        <>
          <div className={styles.tableContainer}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Author</th>
                  <th>Status</th>
                  <th>Categories</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {posts.map((post) => (
                  <tr key={post.id}>
                    <td className={styles.titleCell}>
                      <div className={styles.title}>{post.title}</div>
                      <div className={styles.slug}>/blog/{post.slug}</div>
                    </td>
                    <td>{post.author?.name || 'Unknown'}</td>
                    <td>{getStatusBadge(post.status)}</td>
                    <td>
                      {post.Categories && post.Categories.length > 0
                        ? post.Categories.map((cat) => cat.name).join(', ')
                        : '-'}
                    </td>
                    <td>{formatDate(post.createdAt)}</td>
                    <td className={styles.actions}>
                      <Button
                        variant="secondary"
                        size="small"
                        className='editBtnCustom'
                        onClick={() => handleEdit(post.id)}
                      >
                        Edit
                      </Button>
                      <Button
                        variant="danger"
                        className='deleteBtnCustom'
                        size="small"
                        onClick={() => handleDelete(post.id)}
                      >
                        Delete
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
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
    </div>
  );
};

export default PostList;
