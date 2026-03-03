import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import settingService from '../../services/settingService';
import Loading from '../../components/common/Loading';
import Alert from '../../components/common/Alert';
import SEO from '../../components/common/SEO';
import styles from './BlogList.module.css';

const BlogList = () => {
  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [tags, setTags] = useState([]);
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const postsPerPage = 10;

  useEffect(() => {
    fetchPosts();
    fetchCategoriesAndTags();
    fetchSettings();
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

  const fetchCategoriesAndTags = async () => {
    try {
      const [categoriesRes, tagsRes] = await Promise.all([
        api.get('/categories'),
        api.get('/tags')
      ]);
      setCategories(categoriesRes.data.categories || []);
      setTags(tagsRes.data.tags || []);
    } catch (err) {
      console.error('Error fetching categories/tags:', err);
    }
  };

  const fetchSettings = async () => {
    try {
      const response = await settingService.getSettings();
      setSettings(response.settings);
    } catch (err) {
      console.error('Error fetching settings:', err);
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

  const getExcerpt = (content, maxLength = 200) => {
    const text = content.replace(/<[^>]*>/g, '');
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading && currentPage === 1) return <Loading />;

  const siteTitle = settings?.siteTitle || 'ReactPress CMS';
  const pageTitle = `Blog - ${siteTitle}`;
  const pageDescription = 'Explore our latest articles and insights';

  return (
    <div className={styles.blogList}>
      <SEO 
        title={pageTitle}
        description={pageDescription}
        url={window.location.href}
      />
      <div className={styles.header}>
        <h1>Blog</h1>
        <p>Explore our latest articles and insights</p>
      </div>

      {error && (
        <Alert 
          type="error" 
          message={error} 
          onClose={() => setError(null)} 
        />
      )}

      <div className={styles.content}>
        <div className={styles.postsColumn}>
          {loading ? (
            <Loading />
          ) : posts.length === 0 ? (
            <p className={styles.noPosts}>No posts available yet.</p>
          ) : (
            <>
              <div className={styles.posts}>
                {posts.map((post) => (
                  <article key={post.id} className={styles.postCard}>
                    {post.featuredImage && (
                      <Link to={`/post/${post.slug}`} className={styles.imageLink}>
                        <img
                          src={post.featuredImage}
                          alt={post.title}
                          className={styles.featuredImage}
                        />
                      </Link>
                    )}
                    <div className={styles.postContent}>
                      <h2 className={styles.postTitle}>
                        <Link to={`/post/${post.slug}`}>{post.title}</Link>
                      </h2>
                      <div className={styles.postMeta}>
                        <span className={styles.author}>
                          By {post.author?.name || 'Unknown'}
                        </span>
                        <span className={styles.date}>
                          {formatDate(post.createdAt)}
                        </span>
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
                      <p className={styles.excerpt}>
                        {getExcerpt(post.content)}
                      </p>
                      {post.tags && post.tags.length > 0 && (
                        <div className={styles.tags}>
                          {post.tags.map((tag) => (
                            <span key={tag.id} className={styles.tag}>
                              #{tag.name}
                            </span>
                          ))}
                        </div>
                      )}
                      <Link to={`/post/${post.slug}`} className={styles.readMore}>
                        Read More →
                      </Link>
                    </div>
                  </article>
                ))}
              </div>

              {totalPages > 1 && (
                <div className={styles.pagination}>
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className={styles.pageBtn}
                  >
                    ← Previous
                  </button>
                  <span className={styles.pageInfo}>
                    Page {currentPage} of {totalPages}
                  </span>
                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className={styles.pageBtn}
                  >
                    Next →
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        <aside className={styles.sidebar}>
          {categories.length > 0 && (
            <div className={styles.sidebarSection}>
              <h3>Categories</h3>
              <ul className={styles.categoryList}>
                {categories.map((category) => (
                  <li key={category.id}>
                    <Link to={`/category/${category.slug}`}>
                      {category.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {tags.length > 0 && (
            <div className={styles.sidebarSection}>
              <h3>Tags</h3>
              <div className={styles.tagCloud}>
                {tags.map((tag) => (
                  <span key={tag.id} className={styles.sidebarTag}>
                    #{tag.name}
                  </span>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
};

export default BlogList;
