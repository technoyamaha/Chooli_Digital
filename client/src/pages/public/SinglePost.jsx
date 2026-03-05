import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate, useOutletContext } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import Loading from '../../components/common/Loading';
import Alert from '../../components/common/Alert';
import SEO from '../../components/common/SEO';
import styles from './SinglePost.module.css';

const SinglePost = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { setBannerTitle } = useOutletContext();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [commentContent, setCommentContent] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [commentError, setCommentError] = useState(null);
  const [commentSuccess, setCommentSuccess] = useState(false);

  useEffect(() => {
    fetchPost();
  }, [slug]);

  // Update banner title when post is loaded
  useEffect(() => {
    if (post && setBannerTitle) {
      setBannerTitle(post.title);
    }
  }, [post, setBannerTitle]);

  const fetchPost = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/public/posts/slug/${slug}`);
      setPost(response.data.post);
      setComments(response.data.post.comments || []);
    } catch (err) {
      console.error('Error fetching post:', err);
      if (err.response?.status === 404) {
        setError('Post not found');
      } else {
        setError('Failed to load post');
      }
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const generateDescription = (content, maxLength = 160) => {
    const text = content.replace(/<[^>]*>/g, '');
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!commentContent.trim()) {
      setCommentError('Comment cannot be empty');
      return;
    }

    try {
      setSubmitting(true);
      setCommentError(null);
      await api.post('/comments', {
        postId: post.id,
        content: commentContent
      });
      setCommentContent('');
      setCommentSuccess(true);
      setTimeout(() => setCommentSuccess(false), 3000);
    } catch (err) {
      console.error('Error submitting comment:', err);
      setCommentError(err.response?.data?.message || 'Failed to submit comment');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loading />;

  if (error) {
    return (
      <div className={styles.errorContainer}>
        <h1>{error}</h1>
        <button onClick={() => navigate('/blog')} className={styles.backBtn}>
          ← Back to Blog
        </button>
      </div>
    );
  }

  if (!post) return null;

  const approvedComments = comments.filter(c => c.status === 'approved');

  // SEO metadata with fallbacks
  const metaTitle = post.metaTitle || post.title;
  const metaDescription = post.metaDescription || generateDescription(post.content);
  const metaImage = post.featuredImage || '';

  return (
    <article className={styles.singlePost}>
      <SEO 
        title={metaTitle}
        description={metaDescription}
        image={metaImage}
        url={window.location.href}
      />
      <div className={styles.postHeader}>
        <h1 className={styles.title}>{post.title}</h1>
        <div className={styles.meta}>
          <span className={styles.author}>By {post.author?.name || 'Unknown'}</span>
          <span className={styles.date}>{formatDate(post.createdAt)}</span>
        </div>
        {post.categories && post.categories.length > 0 && (
          <div className={styles.categories}>
            {post.categories.map((category) => (
              <Link
                key={category.id}
                to={`/category/${category.slug}`}
                className={styles.categoryTag}
              >
                {category.name}
              </Link>
            ))}
          </div>
        )}
      </div>

      {post.featuredImage && (
        <div className={styles.featuredImageContainer}>
          <img
            src={post.featuredImage}
            alt={post.title}
            className={styles.featuredImage}
          />
        </div>
      )}

      <div
        className={styles.content}
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      {post.tags && post.tags.length > 0 && (
        <div className={styles.tags}>
          <strong>Tags:</strong>
          {post.tags.map((tag) => (
            <span key={tag.id} className={styles.tag}>
              #{tag.name}
            </span>
          ))}
        </div>
      )}

      <div className={styles.commentsSection}>
        <h2>Comments ({approvedComments.length})</h2>

        {user ? (
          <form onSubmit={handleCommentSubmit} className={styles.commentForm}>
            <textarea
              value={commentContent}
              onChange={(e) => setCommentContent(e.target.value)}
              placeholder="Write your comment..."
              className={styles.commentTextarea}
              rows="4"
            />
            {commentError && (
              <Alert 
                type="error" 
                message={commentError} 
                onClose={() => setCommentError(null)} 
              />
            )}
            {commentSuccess && (
              <Alert 
                type="success" 
                message="Comment submitted! It will appear after approval." 
                autoClose={true}
                duration={3000}
              />
            )}
            <button
              type="submit"
              disabled={submitting}
              className={styles.submitBtn}
            >
              {submitting ? 'Submitting...' : 'Submit Comment'}
            </button>
          </form>
        ) : (
          <p className={styles.loginPrompt}>
            <Link to="/login">Log in</Link> to leave a comment
          </p>
        )}

        <div className={styles.commentsList}>
          {approvedComments.length === 0 ? (
            <p className={styles.noComments}>No comments yet. Be the first to comment!</p>
          ) : (
            approvedComments.map((comment) => (
              <div key={comment.id} className={styles.comment}>
                <div className={styles.commentHeader}>
                  <strong>{comment.author?.name || 'Anonymous'}</strong>
                  <span className={styles.commentDate}>
                    {formatDate(comment.createdAt)}
                  </span>
                </div>
                <p className={styles.commentContent}>{comment.content}</p>
              </div>
            ))
          )}
        </div>
      </div>

      <div className={styles.backLink}>
        <Link to="/blog">← Back to Blog</Link>
      </div>
    </article>
  );
};

export default SinglePost;
