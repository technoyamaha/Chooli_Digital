import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate, useOutletContext } from 'react-router-dom';
import api from '../../services/api';
import Loading from '../../components/common/Loading';
import SEO from '../../components/common/SEO';
import styles from './SinglePage.module.css';

const SinglePage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { setBannerTitle } = useOutletContext();
  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPage();
  }, [slug]);

  // Update banner title when page is loaded
  useEffect(() => {
    if (page && setBannerTitle) {
      setBannerTitle(page.title);
    }
  }, [page, setBannerTitle]);

  const fetchPage = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/public/pages/slug/${slug}`);
      setPage(response.data.page);
    } catch (err) {
      console.error('Error fetching page:', err);
      if (err.response?.status === 404) {
        setError('Page not found');
      } else {
        setError('Failed to load page');
      }
    } finally {
      setLoading(false);
    }
  };

  const generateDescription = (content, maxLength = 160) => {
    const text = content.replace(/<[^>]*>/g, '');
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
  };

  if (loading) return <Loading />;

  if (error) {
    return (
      <div className={styles.errorContainer}>
        <h1>{error}</h1>
        <button onClick={() => navigate('/')} className={styles.backBtn}>
          ← Back to Home
        </button>
      </div>
    );
  }

  if (!page) return null;

  // SEO metadata with fallbacks
  const metaTitle = page.metaTitle || page.title;
  const metaDescription = page.metaDescription || generateDescription(page.content);

  return (
    <article className={styles.singlePage}>
      <SEO 
        title={metaTitle}
        description={metaDescription}
        url={window.location.href}
      />
      <div className={styles.pageHeader}>
        <h1 className={styles.title}>{page.title}</h1>
      </div>

      <div
        className={styles.content}
        dangerouslySetInnerHTML={{ __html: page.content }}
      />

      <div className={styles.backLink}>
        <Link to="/">← Back to Home</Link>
      </div>
    </article>
  );
};

export default SinglePage;
