import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate, useOutletContext } from 'react-router-dom';
import api from '../../services/api';
import Loading from '../../components/common/Loading';
import SEO from '../../components/common/SEO';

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
      <section className="bussiness-block define_float">
        <div className="container">
          <div className="heading-wrapper text-center">
            <h2 className="sub-h2">{error}</h2>
            <div className="main-btn-all" style={{ marginTop: '30px' }}>
              <button onClick={() => navigate('/')} className="awesome-btn">
                <span className="btn-text">← Back to Home</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (!page) return null;

  // SEO metadata with fallbacks
  const metaTitle = page.metaTitle || page.title;
  const metaDescription = page.metaDescription || generateDescription(page.content);

  return (
    <>
      <SEO 
        title={metaTitle}
        description={metaDescription}
        url={window.location.href}
      />

      {/* Main Content Section */}
      <section className="bussiness-block define_float seo-service-section">
        <div className="container">
          <div className="heading-wrapper text-center">
            <h2 className="sub-h2">{page.title}</h2>
          </div>
        </div>

        <div className="container">
          <div className="business-inner-grid">
            <div className="ryt-content-td" style={{ width: '100%' }}>
              <div className="disp-blk">
                <div
                  className="disc"
                  dangerouslySetInnerHTML={{ __html: page.content }}
                  style={{ lineHeight: '1.8' }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="main-btn-all" style={{ marginTop: '40px', textAlign: 'center' }}>
          <Link to="/" className="awesome-btn">
            <span className="btn-text">← Back to Home</span>
          </Link>
        </div>
      </section>
    </>
  );
};

export default SinglePage;
