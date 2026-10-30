import { useState, useEffect } from 'react';
import { useParams, useNavigate, useOutletContext } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import Loading from '../../components/common/Loading';
import Alert from '../../components/common/Alert';
import SEO from '../../components/common/SEO';
import { useInitialData } from '../../context/InitialDataContext';

const SinglePost = ({ initialPost: resolvedPost = null }) => {
  const initialData = useInitialData();
  const { slug } = useParams();
  const ssrPost = initialData.route?.type === 'post' && initialData.route.post?.slug === slug
    ? initialData.route.post
    : null;
  // Root-level blog URLs are loaded by SlugRouter with the post endpoint.
  // The /blog/:slug and legacy /post/:slug routes use SSR data or fetch below.
  const initialPost = resolvedPost?.slug === slug ? resolvedPost : ssrPost;
  const navigate = useNavigate();
  const { user } = useAuth();
  const { setBannerTitle, setBannerImage } = useOutletContext();
  const [post, setPost] = useState(initialPost);
  const [comments, setComments] = useState(initialPost?.comments || []);
  const [loading, setLoading] = useState(!initialPost);
  const [error, setError] = useState(null);
  const [commentContent, setCommentContent] = useState('');
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [commentError, setCommentError] = useState(null);
  const [commentSuccess, setCommentSuccess] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    if (initialPost) return;
    fetchPost();
  }, [slug, initialPost]);

  // Update banner image when post is loaded (no title)
  useEffect(() => {
    if (post) {
      // Don't set banner title for blog posts
      if (setBannerTitle) {
        setBannerTitle(''); // Empty title
      }
      if (setBannerImage && post.featuredImage) {
        // setBannerImage(getImageUrl(post.featuredImage));
        setBannerImage(null);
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

  // Fix image URLs in content — prepend server base for /uploads/ paths
  const fixContentImages = (html) => {
    if (!html) return html
    const baseUrl = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5001'
    return html.replace(/src="(\/uploads\/[^"]+)"/g, `src="${baseUrl}$1"`)
  }

  const generateDescription = (content, maxLength = 160) => {
    const text = content.replace(/<[^>]*>/g, '');
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
  };

  const normalizeFaqs = (faq) => {
    let parsedFaq = faq;

    while (typeof parsedFaq === 'string') {
      try {
        parsedFaq = JSON.parse(parsedFaq);
      } catch {
        return [];
      }
    }

    if (Array.isArray(parsedFaq)) return parsedFaq;
    if (!parsedFaq || typeof parsedFaq !== 'object') return [];
    if (Array.isArray(parsedFaq.faqs)) return parsedFaq.faqs;
    if (Array.isArray(parsedFaq.items)) return parsedFaq.items;
    if (parsedFaq.question || parsedFaq.answer) return [parsedFaq];
    return [];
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
    if (!user && !guestName.trim()) {
      setCommentError('Name is required');
      return;
    }

    try {
      setSubmitting(true);
      setCommentError(null);
      const payload = { postId: post.id, content: commentContent };
      if (!user) {
        payload.guestName = guestName;
        payload.guestEmail = guestEmail;
      }
      await api.post('/comments', payload);
      setCommentContent('');
      setGuestName('');
      setGuestEmail('');
      setCommentSuccess(true);
      setTimeout(() => setCommentSuccess(false), 3000);
      fetchPost();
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

  const metaTitle = post.metaTitle || post.title;
  const metaDescription = post.metaDescription || generateDescription(post.content);
  const metaImage = getImageUrl(post.featuredImage) || '';
  // SSR can return legacy FAQ JSON as an object or string. Normalize it before
  // rendering so a direct page load cannot crash at `.map()`.
  const faqs = normalizeFaqs(post.faq);

  return (
    <>
      <SEO 
        title={metaTitle}
        description={metaDescription}
        image={metaImage}
        canonical={`/blog/${post.slug}`}
        url={typeof window !== 'undefined' ? window.location.href : ''}
        type="article"
        noindex={post.noindex}
      />

      {/* Main Content Section */}

      <section className="main-blog-details-section">
        <div className="container">
          <div className="innerblog-detail">
            {post.featuredImage && (
              <div className="blog-detail-img">
                <img src={getImageUrl(post.featuredImage)} alt={post.title} />
              </div>
            )}
            <div className="blog-content">
              <div className="author-date">
                  <span className="date">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M4.15 0V3.32H5.81V0H4.15ZM14.11 0V3.32H15.77V0H14.11ZM0.83 2.49C0.372852 2.49 0 2.86285 0 3.32V5.81C0 6.26715 0.372852 6.64 0.83 6.64V19.92H19.09V6.64C19.5471 6.64 19.92 6.26715 19.92 5.81V3.32C19.92 2.86285 19.5471 2.49 19.09 2.49H16.6V4.15H13.28V2.49H6.64V4.15H3.32V2.49H0.83ZM2.49 6.64H17.43V18.26H2.49V6.64ZM4.15 8.3V9.96H5.81V8.3H4.15ZM7.47 8.3V9.96H9.13V8.3H7.47ZM10.79 8.3V9.96H12.45V8.3H10.79ZM14.11 8.3V9.96H15.77V8.3H14.11ZM4.15 11.62V13.28H5.81V11.62H4.15ZM7.47 11.62V13.28H9.13V11.62H7.47ZM10.79 11.62V13.28H12.45V11.62H10.79ZM14.11 11.62V13.28H15.77V11.62H14.11ZM4.15 14.94V16.6H5.81V14.94H4.15ZM7.47 14.94V16.6H9.13V14.94H7.47ZM10.79 14.94V16.6H12.45V14.94H10.79ZM14.11 14.94V16.6H15.77V14.94H14.11Z" fill="#F07027"/>
                    </svg>
                  {formatDate(post.createdAt)} </span> <span className="client-name"> 
                    <svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M10.01 0C4.49066 0 0 4.49066 0 10.01C0 15.5293 4.49066 20.02 10.01 20.02C15.5293 20.02 20.02 15.5293 20.02 10.01C20.02 4.49066 15.5293 0 10.01 0ZM10.01 1.54C14.6962 1.54 18.48 5.32383 18.48 10.01C18.48 14.6962 14.6962 18.48 10.01 18.48C5.32383 18.48 1.54 14.6962 1.54 10.01C1.54 5.32383 5.32383 1.54 10.01 1.54ZM10.01 3.85C7.8925 3.85 6.16 5.5825 6.16 7.7C6.16 8.86703 6.70441 9.90473 7.53156 10.6116C5.79906 11.5109 4.62 13.3216 4.62 15.4H6.16C6.16 13.2645 7.87445 11.55 10.01 11.55C12.1455 11.55 13.86 13.2645 13.86 15.4H15.4C15.4 13.3216 14.2209 11.5109 12.4884 10.6116C13.3156 9.90473 13.86 8.86703 13.86 7.7C13.86 5.5825 12.1275 3.85 10.01 3.85ZM10.01 5.39C11.2943 5.39 12.32 6.41566 12.32 7.7C12.32 8.98434 11.2943 10.01 10.01 10.01C8.72566 10.01 7.7 8.98434 7.7 7.7C7.7 6.41566 8.72566 5.39 10.01 5.39Z" fill="#F07027"/>
                    </svg>
                  {post.author?.name || 'Anonymous'}</span> 
                  <span className="comment"> 
                    <svg width="21" height="18" viewBox="0 0 21 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M3.08 0C1.38961 0 0 1.3866 0 3.08V10.78C0 12.4704 1.38961 13.86 3.08 13.86H4.86063L6.20813 17.2288C6.31941 17.5295 6.60816 17.7311 6.93 17.7311C7.25184 17.7311 7.54059 17.5295 7.65188 17.2288L8.99938 13.86H16.94C18.6304 13.86 20.02 12.4704 20.02 10.78V3.08C20.02 1.3866 18.6304 0 16.94 0H3.08ZM3.08 1.54H16.94C17.8002 1.54 18.48 2.21977 18.48 3.08V10.78C18.48 11.6372 17.7972 12.32 16.94 12.32H8.47C8.15418 12.317 7.86543 12.5065 7.74813 12.8012L6.93 14.8466L6.11188 12.8012C5.99457 12.5065 5.70582 12.317 5.39 12.32H3.08C2.22277 12.32 1.54 11.6372 1.54 10.78V3.08C1.54 2.21977 2.21977 1.54 3.08 1.54Z" fill="#F07027"/>
                    </svg>
                  {post.comments?.length || 0} Comment{post.comments?.length !== 1 ? 's' : ''}</span>
              </div>
              <div className="blog-description">
                <h1>{post.title}</h1>
                <div className="bottom-blog-content disc" dangerouslySetInnerHTML={{ __html: fixContentImages(post.content) }} />
              </div>
            </div>
            <div className="bottom-blog-form faq-section">
              {post.tags && post.tags.length > 0 && (
                <div className="main-tags-col">
                  <h4>Tags:</h4>
                  <div className="tags-name">
                    <ul>
                      {post.tags.map((tag, index) => (
                        <li key={index}>{tag.name}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* FAQ Section */}
              {faqs.length > 0 && (
                <div className="faq-outer-wrapper" style={{ marginBottom: '40px' }}>
                  <h3 style={{ marginBottom: '20px' }}>Frequently Asked Questions</h3>
                  <div className="accordion faq-inner">
                    {faqs.map((item, index) => (
                      <div key={item.id || index} className="card faq-card-box">
                        <div className="card-header faq-head">
                          <h2 className="mb-0">
                            <button
                              className="btn btn-link btn-block faq-btn"
                              type="button"
                              onClick={() => setOpenFaq(openFaq === index ? null : index)}
                              aria-expanded={openFaq === index}
                            >
                              {item.question}
                              <span className="faq-arrow-icon">
                                <svg width="35" height="35" viewBox="0 0 35 35" fill="none" xmlns="http://www.w3.org/2000/svg">
                                  <path d="M17.5 2.08685e-07C22.1413 2.64032e-07 26.5925 1.84374 29.8744 5.12563C33.1563 8.40752 35 12.8587 35 17.5C35 22.1413 33.1563 26.5925 29.8744 29.8744C26.5925 33.1563 22.1413 35 17.5 35C12.8587 35 8.40752 33.1563 5.12563 29.8744C1.84375 26.5925 1.53339e-07 22.1413 2.08685e-07 17.5C2.64032e-07 12.8587 1.84375 8.40752 5.12563 5.12563C8.40752 1.84374 12.8587 1.53339e-07 17.5 2.08685e-07ZM9.84375 16.4063C9.55367 16.4063 9.27547 16.5215 9.07035 16.7266C8.86523 16.9317 8.75 17.2099 8.75 17.5C8.75 17.7901 8.86523 18.0683 9.07035 18.2734C9.27547 18.4785 9.55367 18.5938 9.84375 18.5938L22.5159 18.5938L17.8194 23.2881C17.614 23.4935 17.4986 23.7721 17.4986 24.0625C17.4986 24.3529 17.614 24.6315 17.8194 24.8369C18.0248 25.0423 18.3033 25.1576 18.5938 25.1576C18.8842 25.1576 19.1627 25.0423 19.3681 24.8369L25.9306 18.2744C26.0325 18.1728 26.1133 18.0521 26.1684 17.9192C26.2236 17.7863 26.252 17.6439 26.252 17.5C26.252 17.3561 26.2236 17.2137 26.1684 17.0808C26.1133 16.9479 26.0325 16.8272 25.9306 16.7256L19.3681 10.1631C19.1627 9.95775 18.8842 9.84237 18.5938 9.84237C18.3033 9.84237 18.0248 9.95775 17.8194 10.1631C17.614 10.3685 17.4986 10.6471 17.4986 10.9375C17.4986 11.2279 17.614 11.5065 17.8194 11.7119L22.5159 16.4063L9.84375 16.4063Z" fill="#F07027" />
                                </svg>
                              </span>
                            </button>
                          </h2>
                        </div>
                        {openFaq === index && (
                          <div className="collapse show">
                            <div className="card-body">{item.answer}</div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Display Comments */}
              {comments.filter(c => c.status === 'approved').length > 0 && (
                <div className="comments-section" style={{ marginBottom: '40px' }}>
                  <h3 style={{ marginBottom: '20px' }}>Comments ({comments.filter(c => c.status === 'approved').length})</h3>
                  <div className="comments-list">
                    {comments.filter(c => c.status === 'approved').map((comment) => (
                      <div key={comment.id} className="comment-item" style={{ 
                        padding: '20px', 
                        marginBottom: '20px', 
                        backgroundColor: '#f8f9fa', 
                        borderRadius: '8px',
                        borderLeft: '4px solid #F07027'
                      }}>
                        <div className="comment-header" style={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          marginBottom: '10px',
                          gap: '10px'
                        }}>
                          <svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M10.01 0C4.49066 0 0 4.49066 0 10.01C0 15.5293 4.49066 20.02 10.01 20.02C15.5293 20.02 20.02 15.5293 20.02 10.01C20.02 4.49066 15.5293 0 10.01 0ZM10.01 1.54C14.6962 1.54 18.48 5.32383 18.48 10.01C18.48 14.6962 14.6962 18.48 10.01 18.48C5.32383 18.48 1.54 14.6962 1.54 10.01C1.54 5.32383 5.32383 1.54 10.01 1.54ZM10.01 3.85C7.8925 3.85 6.16 5.5825 6.16 7.7C6.16 8.86703 6.70441 9.90473 7.53156 10.6116C5.79906 11.5109 4.62 13.3216 4.62 15.4H6.16C6.16 13.2645 7.87445 11.55 10.01 11.55C12.1455 11.55 13.86 13.2645 13.86 15.4H15.4C15.4 13.3216 14.2209 11.5109 12.4884 10.6116C13.3156 9.90473 13.86 8.86703 13.86 7.7C13.86 5.5825 12.1275 3.85 10.01 3.85ZM10.01 5.39C11.2943 5.39 12.32 6.41566 12.32 7.7C12.32 8.98434 11.2943 10.01 10.01 10.01C8.72566 10.01 7.7 8.98434 7.7 7.7C7.7 6.41566 8.72566 5.39 10.01 5.39Z" fill="#F07027"/>
                          </svg>
                          <strong style={{ color: '#F07027' }}>{comment.author?.name || comment.guestName || 'Anonymous'}</strong>
                          <span style={{ color: '#666', fontSize: '14px' }}>
                            • {formatDate(comment.createdAt)}
                          </span>
                        </div>
                        <div className="comment-content" style={{ color: '#333', lineHeight: '1.6' }}>
                          {comment.content}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="leave-a-reply-form">
                <div className="form-bog-top-heading">
                  <h3>Leave a Reply</h3>
                  <p>Your email address will not be published. Required fields are marked *</p>
                </div>
                <div className="form-main-blog">
                  <form className="blog-detl-from-main" onSubmit={handleCommentSubmit}>
                    {commentSuccess && (
                      <Alert type="success" message="Comment submitted! It will appear after approval." />
                    )}
                    {commentError && (
                      <Alert type="error" message={commentError} />
                    )}
                    <div className="form-field">
                      <input
                        type="text"
                        placeholder="Name *"
                        aria-label="Name"
                        value={user ? (user.name || '') : guestName}
                        onChange={user ? undefined : (e) => setGuestName(e.target.value)}
                        disabled={!!user}
                        required={!user}
                      />
                    </div>
                    <div className="form-field">
                      <input
                        type="email"
                        placeholder="Email"
                        aria-label="Email address"
                        value={user ? (user.email || '') : guestEmail}
                        onChange={user ? undefined : (e) => setGuestEmail(e.target.value)}
                        disabled={!!user}
                      />
                    </div>
                    <div className="form-field form-textarea">
                      <textarea
                        placeholder="Comment *"
                        aria-label="Message"
                        value={commentContent}
                        onChange={(e) => setCommentContent(e.target.value)}
                        required
                      />
                    </div>
                    <div className="form-group-btn">
                      <button type="submit" className="awesome-btn" disabled={submitting}>
                        <span className="btn-text">{submitting ? 'Posting...' : 'Post Comment'}</span>
                        <span className="btn-icon">
                          <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0.74932 11.6217L11.3559 1.0151M11.3559 1.0151L3.13581 0.749937M11.3559 1.0151L11.6211 9.23522" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                          </svg>
                        </span>
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </>
  );
};

export default SinglePost;
