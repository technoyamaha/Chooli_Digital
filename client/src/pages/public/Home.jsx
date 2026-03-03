import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import settingService from '../../services/settingService';
import Loading from '../../components/common/Loading';
import Alert from '../../components/common/Alert';
import SEO from '../../components/common/SEO';
import styles from './Home.module.css';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchRecentPosts();
    fetchSettings();
  }, []);

  const fetchRecentPosts = async () => {
    try {
      setLoading(true);
      const response = await api.get('/public/posts/recent');
      setPosts(response.data.posts || []);
    } catch (err) {
      console.error('Error fetching recent posts:', err);
      setError('Failed to load posts');
    } finally {
      setLoading(false);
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

  const getExcerpt = (content, maxLength = 150) => {
    const text = content.replace(/<[^>]*>/g, '');
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
  };

  if (loading) return <Loading />;

  const siteTitle = settings?.siteTitle || 'ReactPress CMS';
  const siteDescription = settings?.siteDescription || 'A modern content management system built with React and Node.js';

  return (
    <div className={styles.home}>
      <SEO 
        title={siteTitle}
        description={siteDescription}
        url={window.location.href}
      />
      <section className={styles.hero}>
        <h1>Welcome to {siteTitle}</h1>
        <p>{siteDescription}</p>
      </section>

      {error && (
        <Alert 
          type="error" 
          message={error} 
          onClose={() => setError(null)} 
        />
      )}

      <section className={styles.postsSection}>
        <div className={styles.sectionHeader}>
          <h2>Recent Posts</h2>
          <Link to="/blog" className={styles.viewAllLink}>View All Posts →</Link>
        </div>

        {posts.length === 0 ? (
          <p className={styles.noPosts}>No posts available yet.</p>
        ) : (
          <div className={styles.postsGrid}>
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
                  <h3 className={styles.postTitle}>
                    <Link to={`/post/${post.slug}`}>{post.title}</Link>
                  </h3>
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
                  <Link to={`/post/${post.slug}`} className={styles.readMore}>
                    Read More →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
