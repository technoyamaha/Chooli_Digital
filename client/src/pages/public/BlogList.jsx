import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import Loading from '../../components/common/Loading';
import Alert from '../../components/common/Alert';
import SEO from '../../components/common/SEO';
import { getAssetPath } from '../../utils/assetPath';

const BlogList = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const postsPerPage = 9; // 3 posts per row, multiple rows

  useEffect(() => {
    fetchPosts();
  }, [currentPage]);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const response = await api.get('/public/posts', {
        params: {
          page: currentPage,
          limit: postsPerPage
        }
      });
      setPosts(response.data.posts || []);
      setTotalPages(response.data.totalPages || 1);
    } catch (err) {
      console.error('Error fetching posts:', err);
      setError('Failed to load posts');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getReadTime = (content) => {
    if (!content) return '4 Minutes';
    const wordsPerMinute = 200;
    const wordCount = content.split(/\s+/).length;
    const minutes = Math.ceil(wordCount / wordsPerMinute);
    return `${minutes} Minute${minutes !== 1 ? 's' : ''}`;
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
    return getAssetPath('/images/news-img.png');
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Group posts into rows of 3 (1 large + 2 small)
  const groupedPosts = [];
  for (let i = 0; i < posts.length; i += 3) {
    groupedPosts.push(posts.slice(i, i + 3));
  }

  if (loading && currentPage === 1) return <Loading />;

  return (
    <>
      <SEO 
        title="Blog - Chooli Digital Marketing"
        description="Latest News & Marketing Tips"
        url={window.location.href}
      />

      {error && (
        <Alert 
          type="error" 
          message={error} 
          onClose={() => setError(null)} 
        />
      )}

      <section className="latest-news-blk define_float">
        <div className="container">
          <div className="latest-news-blk-inner">
            <div className="top-heading">
              <div className="sub-h2">Latest <span className="orange">News & Marketing</span> Tips</h2>
            </div>

            {loading ? (
              <Loading />
            ) : posts.length === 0 ? (
              <p style={{ textAlign: 'center', padding: '40px 0' }}>No posts available yet.</p>
            ) : (
              <>
                {groupedPosts.map((group, groupIndex) => {
                  const isReverse = groupIndex % 2 === 1;
                  const mainPost = group[0];
                  const sidePosts = group.slice(1);

                  return (
                    <div key={groupIndex} className={`new-grid-main ${isReverse ? 'reverse-grid' : ''}`}>
                      {/* Main Large Post */}
                      <div className="main-news">
                        <div className="news-item">
                          <div className="news-img">
                            <img
                              src={getImageUrl(mainPost.featuredImage)}
                              alt={mainPost.title}
                            />
                          </div>
                          <div className="news-content">
                            <div className="reading-timing">
                              <span>Read Time</span>
                              <span className="blnk"></span>
                              <span>{getReadTime(mainPost.content)}</span>
                            </div>
                            <div className="news-heading">
                              <h3>{mainPost.title}</h3>
                            </div>
                            <div className="news-btm-blk">
                              <span className="date-time-col">
                                {formatDate(mainPost.createdAt || mainPost.created_at)}
                              </span>
                              <Link to={`/post/${mainPost.slug}`} className="read-more">
                                Read more
                                <img src={getAssetPath('/images/orng-arrow.svg')} alt="icon" />
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Side Posts Grid */}
                      {sidePosts.length > 0 && (
                        <div className="main-news-grid">
                          {sidePosts.map((post) => (
                            <div key={post.id} className="news-item">
                              <div className="news-img">
                                <img
                                  src={getImageUrl(post.featuredImage)}
                                  alt={post.title}
                                />
                              </div>
                              <div className="news-content">
                                <div className="reading-timing">
                                  <span>Read Time</span>
                                  <span className="blnk"></span>
                                  <span>{getReadTime(post.content)}</span>
                                </div>
                                <div className="news-heading">
                                  <h3>{post.title}</h3>
                                </div>
                                <div className="news-btm-blk">
                                  <span className="date-time-col">
                                    {formatDate(post.createdAt || post.created_at)}
                                  </span>
                                  <Link to={`/post/${post.slug}`} className="read-more">
                                    Read more
                                    <img src={getAssetPath('/images/orng-arrow.svg')} alt="icon" />
                                  </Link>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="main-btn-all more-news-btn" style={{ display: 'flex', gap: '20px', justifyContent: 'center', marginTop: '40px' }}>
                    {currentPage > 1 && (
                      <button
                        onClick={() => handlePageChange(currentPage - 1)}
                        className="awesome-btn"
                        style={{ background: '#17376A' }}
                      >
                        <span className="btn-text">← Previous</span>
                      </button>
                    )}
                    <span style={{ display: 'flex', alignItems: 'center', color: '#17376A', fontWeight: 'bold' }}>
                      Page {currentPage} of {totalPages}
                    </span>
                    {currentPage < totalPages && (
                      <button
                        onClick={() => handlePageChange(currentPage + 1)}
                        className="awesome-btn"
                      >
                        <span className="btn-text">Next →</span>
                      </button>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default BlogList;
