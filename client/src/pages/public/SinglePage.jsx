import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate, useOutletContext, useLocation } from 'react-router-dom';
import api from '../../services/api';
import Loading from '../../components/common/Loading';
import SEO from '../../components/common/SEO';
import FlexiblePageRenderer from './FlexiblePageRenderer';
import {
  getFlexiblePageText,
  hasLeadingHero,
  hasOrangeCtaBanner,
  hasDisplayContent,
  parseFlexiblePageContent,
} from '../../utils/flexiblePage';
import { useInitialData } from '../../context/InitialDataContext';

const SinglePage = ({ resolvedPage } = {}) => {
  const initialData = useInitialData();
  const params = useParams();
  const slug = params.slug || params['*'];
  const location = useLocation();
  const initialPage = resolvedPage || (initialData.route?.type === 'page' && initialData.route.page?.slug === slug
    ? initialData.route.page
    : null);
  const navigate = useNavigate();
  const { setBannerTitle, setHeroBannerHidden, setFooterCtaHidden, setPageLayout, settings } = useOutletContext();
  const [page, setPage] = useState(initialPage);
  const [loading, setLoading] = useState(!initialPage);
  const [error, setError] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    if (!page?.id) return;

    const previousId = document.body.id;
    const pageBodyId = `page-${page.id}`;
    document.body.id = pageBodyId;

    return () => {
      if (document.body.id === pageBodyId) document.body.id = previousId;
    };
  }, [page?.id]);

  useEffect(() => {
    if (page?.slug !== slug) return;
    const layout = parseFlexiblePageContent(page.content);
    setPageLayout({
      pathname: location.pathname,
      showHeader: layout?.showHeader !== false,
      showFooter: layout?.showFooter !== false,
    });
  }, [page, slug, location.pathname, setPageLayout]);

  useEffect(() => {
    if (initialPage) return;
    fetchPage();
  }, [slug, initialPage]);

  // Update banner title when page is loaded
  useEffect(() => {
    if (page?.slug === slug && setBannerTitle) {
      setBannerTitle(page.title);
    }
  }, [page, slug, setBannerTitle]);

  useEffect(() => {
    if (page?.slug !== slug) return;
    setHeroBannerHidden({
      pathname: location.pathname,
      hidden: hasLeadingHero(parseFlexiblePageContent(page.content)),
    });
  }, [page, slug, location.pathname, setHeroBannerHidden]);

  useEffect(() => {
    if (page?.slug !== slug) return;
    setFooterCtaHidden({
      pathname: location.pathname,
      hidden: hasOrangeCtaBanner(parseFlexiblePageContent(page.content)),
    });
  }, [page, slug, location.pathname, setFooterCtaHidden]);

  const fetchPage = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get('/public/pages/slug', { params: { slug } });
      const pageData = response.data.page;
      // Parse faq if it's a string
      if (pageData && typeof pageData.faq === 'string') {
        try { pageData.faq = JSON.parse(pageData.faq) } catch { pageData.faq = [] }
      }
      setPage(pageData);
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
    const text = String(content || '').replace(/<[^>]*>/g, '');
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
  };

  // Fix image URLs in content
  const fixContentImages = (html) => {
    if (!html) return html
    const baseUrl = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5001'
    return html.replace(/src="(\/uploads\/[^"]+)"/g, `src="${baseUrl}$1"`)
  };

  const getAbsoluteImageUrl = (imageUrl) => {
    if (!imageUrl || /^https?:\/\//i.test(imageUrl)) return imageUrl || '';
    if (imageUrl.startsWith('/uploads/')) {
      const apiBaseUrl = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5001';
      return `${apiBaseUrl}${imageUrl}`;
    }
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    return `${origin}${imageUrl.startsWith('/') ? '' : '/'}${imageUrl}`;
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

  const flexiblePageData = parseFlexiblePageContent(page.content);
  const pageFaqs = Array.isArray(page.faq)
    ? page.faq.filter((item) => hasDisplayContent(item?.question) && hasDisplayContent(item?.answer))
    : [];
  const hasPageTitle = hasDisplayContent(page.title);
  const hasPageContent = hasDisplayContent(page.content);

  // SEO metadata with fallbacks
  const metaTitle = page.metaTitle || page.title;
  const metaDescription =
    page.metaDescription ||
    (flexiblePageData
      ? generateDescription(getFlexiblePageText(flexiblePageData))
      : generateDescription(page.content));
  const ogImage = getAbsoluteImageUrl(page.ogImage);

  return (
    <>
      <SEO 
        title={metaTitle}
        description={metaDescription}
        ogTitle={page.ogTitle || metaTitle}
        ogDescription={page.ogDescription || metaDescription}
        ogImage={ogImage}
        url={typeof window !== 'undefined' ? window.location.href : ''}
        noindex={page.noindex}
        schema={flexiblePageData?.schemaMarkup || ''}
      />

      {flexiblePageData ? (
        <FlexiblePageRenderer
          data={flexiblePageData}
          pageSlug={page.slug}
          childPages={page.children || []}
          heroDefaults={settings}
        />
      ) : (
        <section className="bussiness-block define_float seo-service-section">
          {hasPageTitle && (
            <div className="container">
              <div className="heading-wrapper text-center">
                <h2 className="sub-h2">{page.title}</h2>
              </div>
            </div>
          )}

          {hasPageContent && (
            <div className="container">
              <div className="business-inner-grid">
                <div className="ryt-content-td" style={{ width: '100%' }}>
                  <div className="disp-blk">
                    <div
                      className="disc"
                      dangerouslySetInnerHTML={{ __html: fixContentImages(page.content) }}
                      style={{ lineHeight: '1.8' }}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="main-btn-all" style={{ marginTop: '40px', textAlign: 'center' }}>
            <Link to="/" className="awesome-btn">
              <span className="btn-text">← Back to Home</span>
            </Link>
          </div>

          {pageFaqs.length > 0 && (
            <div className="container">
              <div className="bottom-blog-form faq-section">

              <div className="faq-outer-wrapper" style={{ marginTop: '40px', marginBottom: '40px' }}>
                <h3 style={{ marginBottom: '20px' }}>Frequently Asked Questions</h3>
                <div className="accordion faq-inner">
                  {pageFaqs.map((item, index) => (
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
                      fh
                    </div>
                  ))}
                </div>
              </div>
              </div>
            </div>
          )}
        </section>
      )}
    </>
  );
};

export default SinglePage;
