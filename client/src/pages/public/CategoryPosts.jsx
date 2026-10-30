import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import settingService from '../../services/settingService';
import Loading from '../../components/common/Loading';
import SEO from '../../components/common/SEO';
import styles from './CategoryPosts.module.css';
import { useInitialData } from '../../context/InitialDataContext';

const CategoryPosts = () => {
  const initialData = useInitialData();
  const { slug } = useParams();
  const initialCategory = initialData.route?.type === 'category' && initialData.route.category?.slug === slug
    ? initialData.route
    : null;
  const navigate = useNavigate();
  const [category, setCategory] = useState(initialCategory?.category || null);
  const [posts, setPosts] = useState(initialCategory?.posts || []);
  const [settings, setSettings] = useState(initialData.layout?.settings || null);
  const [loading, setLoading] = useState(!initialCategory);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(initialCategory?.totalPages || 1);
  const postsPerPage = 10;

  useEffect(() => {
    if (initialCategory && currentPage === 1) return;
    fetchCategoryPosts();
  }, [slug, currentPage, initialCategory]);

  useEffect(() => {
    if (initialData.layout?.settings) return;
    fetchSettings();
  }, [initialData.layout?.settings]);

  const fetchCategoryPosts = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/public/posts/category/${slug}`, {
        params: {
          page: currentPage,
          limit: postsPerPage
        }
      });
      setCategory(response.data.category);
      setPosts(response.data.posts || []);
      setTotalPages(response.data.totalPages || 1);
    } catch (err) {
      console.error('Error fetching category posts:', err);
      if (err.response?.status === 404) {
        setError('Category not found');
      } else {
        setError('Failed to load posts');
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

  const getExcerpt = (content, maxLength = 200) => {
    const text = content.replace(/<[^>]*>/g, '');
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const fetchSettings = async () => {
    try {
      const response = await settingService.getSettings();
      setSettings(response.settings);
    } catch (err) {
      console.error('Error fetching settings:', err);
    }
  };

  if (loading && currentPage === 1) return <Loading />;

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

  const siteTitle = settings?.siteTitle || 'Chooli Digital';
  const pageTitle = category ? `${category.name} - ${siteTitle}` : `Category - ${siteTitle}`;
  const pageDescription = category ? `Browse all posts in the ${category.name} category` : 'Browse posts by category';

  return (
    <div className={styles.categoryPosts}>
      <SEO 
        title={pageTitle}
        description={pageDescription}
        url={typeof window !== 'undefined' ? window.location.href : ''}
      />
      <div className={styles.header}>
        <h1>Category: {category?.name}</h1>
        <Link to="/blog" className={styles.backLink}>← Back to Blog</Link>
      </div>

      {loading ? (
        <Loading />
      ) : posts.length === 0 ? (
        <p className={styles.noPosts}>No posts in this category yet.</p>
      ) : (
        <>
          <div className={styles.posts}>
            {posts.map((post) => (
              <article key={post.id} className={styles.postCard}>
                {post.featuredImage && (
                  <Link to={`/blog/${post.slug}`} className={styles.imageLink}>
                    <img
                      src={post.featuredImage}
                      alt={post.title}
                      className={styles.featuredImage}
                    />
                  </Link>
                )}
                <div className={styles.postContent}>
                  <h2 className={styles.postTitle}>
                    <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <div className={styles.postMeta}>
                    <span className={styles.author}>
                      By {post.author?.name || 'Unknown'}
                    </span>
                    <span className={styles.date}>
                      {formatDate(post.createdAt)}
                    </span>
                  </div>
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
                  <Link to={`/blog/${post.slug}`} className={styles.readMore}>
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
  );
};

export default CategoryPosts;
