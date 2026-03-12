import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate, useOutletContext } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import { getAssetPath } from '../../utils/assetPath';
import Loading from '../../components/common/Loading';
import Alert from '../../components/common/Alert';
import SEO from '../../components/common/SEO';

const SinglePost = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { setBannerTitle, setBannerImage } = useOutletContext();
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

  // Update banner image when post is loaded (no title)
  useEffect(() => {
    if (post) {
      // Don't set banner title for blog posts
      if (setBannerTitle) {
        setBannerTitle(''); // Empty title
      }
      if (setBannerImage && post.featuredImage) {
        setBannerImage(getImageUrl(post.featuredImage));
      }
    }
  }, [post, setBannerTitle, setBannerImage]);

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

  // Handle image URL - prepend base URL for uploaded images
  const getImageUrl = (featuredImage) => {
    if (featuredImage) {
      if (featuredImage.startsWith('/uploads/')) {
        const baseUrl = import.meta.env.VITE_API_URL.replace('/api', '');
        return `${baseUrl}${featuredImage}`;
      }
      return featuredImage;
    }
    return null;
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
      fetchPost(); // Refresh to show new comment if auto-approved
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
      <section className="bussiness-block define_float">
        <div className="container">
          <div className="heading-wrapper text-center">
            <h2 className="sub-h2">{error}</h2>
            <div className="main-btn-all" style={{ marginTop: '30px' }}>
              <button onClick={() => navigate('/blog')} className="awesome-btn">
                <span className="btn-text">← Back to Blog</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (!post) return null;

  const approvedComments = comments.filter(c => c.status === 'approved');
  const metaTitle = post.metaTitle || post.title;
  const metaDescription = post.metaDescription || generateDescription(post.content);
  const metaImage = getImageUrl(post.featuredImage) || '';

  return (
    <>
      <SEO 
        title={metaTitle}
        description={metaDescription}
        image={metaImage}
        url={window.location.href}
      />

      {/* Main Content Section */}
      <section className="bussiness-block define_float seo-service-section single-post">
        <div className="container">
          <div className="heading-wrapper text-center">
            <h2 className="sub-h2">{post.title}</h2>
            <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', marginTop: '15px', flexWrap: 'wrap' }}>
              <span style={{ color: '#17376A', fontWeight: '500' }}>
                By {post.author?.name || 'Unknown'}
              </span>
              <span style={{ color: '#F07027', fontWeight: '500' }}>
                {formatDate(post.createdAt || post.created_at)}
              </span>
            </div>
            {post.categories && post.categories.length > 0 && (
              <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '15px', flexWrap: 'wrap' }}>
                {post.categories.map((category) => (
                  <Link
                    key={category.id}
                    to={`/category/${category.slug}`}
                    style={{
                      background: '#F07027',
                      color: 'white',
                      padding: '5px 15px',
                      borderRadius: '20px',
                      textDecoration: 'none',
                      fontSize: '14px'
                    }}
                  >
                    {category.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="container">
          <div className="business-inner-grid">
            <div className="ryt-content-td" style={{ width: '100%' }}>
              <div className="disp-blk">
                <div
                  className="disc"
                  dangerouslySetInnerHTML={{ __html: post.content }}
                  style={{ lineHeight: '1.8' }}
                />
              </div>

              {post.tags && post.tags.length > 0 && (
                <div style={{ marginTop: '30px', display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
                  <strong style={{ color: '#17376A' }}>Tags:</strong>
                  {post.tags.map((tag) => (
                    <span
                      key={tag.id}
                      style={{
                        background: '#f5f5f5',
                        color: '#17376A',
                        padding: '5px 12px',
                        borderRadius: '15px',
                        fontSize: '14px'
                      }}
                    >
                      #{tag.name}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Comments Section */}
      <section className="bussiness-block define_float bg-grey">
        <div className="container">
          <div className="heading-wrapper text-center">
            <h2 className="sub-h2">
              <span className="orange">Comments</span> ({approvedComments.length})
            </h2>
          </div>

          <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
            {user ? (
              <form onSubmit={handleCommentSubmit} style={{ marginBottom: '40px' }}>
                <div className="form-group">
                  <textarea
                    value={commentContent}
                    onChange={(e) => setCommentContent(e.target.value)}
                    placeholder="Write your comment..."
                    rows="4"
                    style={{
                      width: '100%',
                      padding: '15px',
                      border: '1px solid #ddd',
                      borderRadius: '5px',
                      fontSize: '16px',
                      fontFamily: 'inherit'
                    }}
                  />
                </div>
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
                <div className="main-btn-all more-news-btn" style={{ marginTop: '20px' }}>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="awesome-btn"
                  >
                    <span className="btn-text">
                      {submitting ? 'Submitting...' : 'Submit Comment'}
                    </span>
                    <span class="btn-icon"><svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0.74932 11.6218L11.3559 1.01522M11.3559 1.01522L3.13581 0.750059M11.3559 1.01522L11.6211 9.23534" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg></span>
                  </button>
                </div>
              </form>
            ) : (
              <p style={{ textAlign: 'center', marginBottom: '40px', fontSize: '16px' }}>
                <Link to="/login" style={{ color: '#F07027', fontWeight: 'bold' }}>Log in</Link> to leave a comment
              </p>
            )}

            <div>
              {approvedComments.length === 0 ? (
                <p style={{ textAlign: 'center', color: '#666' }}>
                  No comments yet. Be the first to comment!
                </p>
              ) : (
                approvedComments.map((comment) => (
                  <div
                    key={comment.id}
                    style={{
                      background: 'white',
                      padding: '20px',
                      borderRadius: '10px',
                      marginBottom: '20px',
                      boxShadow: '0 2px 5px rgba(0,0,0,0.05)'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                      <strong style={{ color: '#17376A' }}>
                        {comment.author?.name || 'Anonymous'}
                      </strong>
                      <span style={{ color: '#999', fontSize: '14px' }}>
                        {formatDate(comment.createdAt || comment.created_at)}
                      </span>
                    </div>
                    <p style={{ color: '#333', lineHeight: '1.6', margin: 0 }}>
                      {comment.content}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="main-btn-all more-news-btn" style={{ marginTop: '40px', textAlign: 'center' }}>
            <Link to="/blog" className="awesome-btn">
              <span className="btn-text">Back to Blog</span>
              <span class="btn-icon"><svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0.74932 11.6217L11.3559 1.0151M11.3559 1.0151L3.13581 0.749937M11.3559 1.0151L11.6211 9.23522" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg></span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default SinglePost;
