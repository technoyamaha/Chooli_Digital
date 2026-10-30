import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import Loading from '../../components/common/Loading';
import Alert from '../../components/common/Alert';
import SEO from '../../components/common/SEO';
import { getAssetPath } from '../../utils/assetPath';
import { useInitialData } from '../../context/InitialDataContext';

const BlogList = () => {
  const initialData = useInitialData();
  const initialBlog = initialData.route?.type === 'blog' ? initialData.route : null;
  const [posts, setPosts] = useState(initialBlog?.posts || []);
  const [loading, setLoading] = useState(!initialBlog);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(initialBlog?.currentPage || 1);
  const [hasMore, setHasMore] = useState(initialBlog ? initialBlog.currentPage < initialBlog.totalPages : true);
  const postsPerPage = 9; // 3 posts per row, multiple rows

  useEffect(() => {
    if (initialBlog) return;
    fetchPosts();
  }, [initialBlog]);

  const fetchPosts = async (page = 1) => {
    try {
      if (page === 1) {
        setLoading(true);
      } else {
        setLoadingMore(true);
      }
      
      const response = await api.get('/public/posts', {
        params: {
          page: page,
          limit: postsPerPage
        }
      });
      
      const newPosts = response.data.posts || [];
      const totalPages = response.data.totalPages || 1;
      
      if (page === 1) {
        setPosts(newPosts);
      } else {
        setPosts(prev => [...prev, ...newPosts]);
      }
      
      setHasMore(page < totalPages);
      setCurrentPage(page);
    } catch (err) {
      console.error('Error fetching posts:', err);
      setError('Failed to load posts');
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  const handleLoadMore = () => {
    fetchPosts(currentPage + 1);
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

  // Group posts into rows of 3 (1 large + 2 small)
  const groupedPosts = [];
  for (let i = 0; i < posts.length; i += 3) {
    groupedPosts.push(posts.slice(i, i + 3));
  }

  if (loading) return <Loading />;

  return (
    <>
      <SEO 
        title="Blog - Chooli Digital Marketing"
        description="Latest News & Marketing Tips"
        url={typeof window !== 'undefined' ? window.location.href : ''}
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
              <h2 className="sub-h2">Latest <span className="orange">News & Marketing</span> Tips</h2>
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
                            <Link to={`/blog/${mainPost.slug}`}>
                              <img
                                src={getImageUrl(mainPost.featuredImage)}
                                alt={mainPost.title}
                                loading="lazy"
                              />
                            </Link>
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
                              <Link to={`/blog/${mainPost.slug}`} className="read-more">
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
                                <Link to={`/blog/${post.slug}`}>
                                  <img
                                    src={getImageUrl(post.featuredImage)}
                                    alt={post.title}
                                    loading="lazy"
                                  />
                                </Link>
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
                                  <Link to={`/blog/${post.slug}`} className="read-more">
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

                {/* Load More Button */}
                {hasMore && (
                  <div className="main-btn-all more-news-btn">
                    <button 
                      onClick={handleLoadMore} 
                      className="awesome-btn"
                      disabled={loadingMore}
                    >
                      <span className="btn-text">{loadingMore ? 'Loading...' : 'Load More'}</span>
                      <span className="btn-icon">
                        <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M0.74932 11.6218L11.3559 1.01522M11.3559 1.01522L3.13581 0.750059M11.3559 1.01522L11.6211 9.23534" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    </button>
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
