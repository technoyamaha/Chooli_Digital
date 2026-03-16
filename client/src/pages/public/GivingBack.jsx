import { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import api from '../../services/api';
import { getAssetPath } from '../../utils/assetPath';
import Loading from '../../components/common/Loading';
import SEO from '../../components/common/SEO';

const GivingBack = () => {
  const { setBannerTitle } = useOutletContext();
  const [pageData, setPageData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPageData();
  }, []);

  useEffect(() => {
    if (pageData) {
      const bannerSection = pageData.find(s => s.section_key === 'page_banner');
      const pageTitle = getFieldValue(bannerSection, 'page_title') || 'Giving Back';
      if (setBannerTitle) setBannerTitle(pageTitle);
    }
  }, [pageData, setBannerTitle]);

  const fetchPageData = async () => {
    try {
      setLoading(true);
      const response = await api.get('/services/giving-back');
      setPageData(response.data.data);
    } catch (err) {
      console.error('Error fetching giving back page data:', err);
      setPageData([]);
    } finally {
      setLoading(false);
    }
  };

  const getFieldValue = (section, fieldKey) => {
    if (!section || !section.fields) return '';
    const field = section.fields.find(f => f.field_key === fieldKey);
    return field ? field.field_value : '';
  };

  const getImageUrl = (imageValue) => {
    if (!imageValue || imageValue.trim() === '') return getAssetPath('/images/about_banner.png');
    if (imageValue.startsWith('/uploads/')) {
      const baseUrl = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5001';
      return `${baseUrl}${imageValue}`;
    }
    return imageValue;
  };

  const stripOuterPTag = (html) => {
    if (!html) return '';
    return html.replace(/^<p>(.*)<\/p>$/s, '$1').trim();
  };

  if (loading) return <Loading />;

  // If no API data, show default content
  const section2 = pageData?.find(s => s.section_key === 'section_2');
  const section3 = pageData?.find(s => s.section_key === 'section_3');
  const section4 = pageData?.find(s => s.section_key === 'section_4');
  const section5 = pageData?.find(s => s.section_key === 'section_5');

  return (
    <>
      <SEO
        title="Giving Back | Chooli Digital Marketing"
        description="Chooli Digital Marketing gives back to the community"
      />

      {/* Section 2 - Page Title */}
      {section2 ? (
        <section className="bussiness-block define_float ppc-digital-section">
          <div className="container">
            <div className="heading-wrapper text-center">
              <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getFieldValue(section2, 'page_title') }} />
            </div>
          </div>
        </section>
      ) : (
        <section className="bussiness-block define_float ppc-digital-section">
          <div className="container">
            <div className="heading-wrapper text-center">
              <h2>Giving <span style={{ color: 'rgb(240, 112, 39)' }}>Back</span> to the Community</h2>
            </div>
          </div>
        </section>
      )}

      {/* Section 3 - Content with Image */}
      {section3 ? (
        <section className="bussiness-block define_float ppc-digital-section">
          <div className="container">
            <div className="business-inner-grid ppc-inner-grid">
              <div className="left-img-col-td image-wrapper">
                <img src={getImageUrl(getFieldValue(section3, 'section_image'))} alt="Giving Back" />
              </div>
              <div className="ryt-content-td">
                <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getFieldValue(section3, 'section_title') }} />
                <div className="disp-blk">
                  <div className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(section3, 'section_description') }} />
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="bussiness-block define_float ppc-digital-section">
          <div className="container">
            <div className="business-inner-grid ppc-inner-grid">
              <div className="left-img-col-td image-wrapper">
                <img src={getAssetPath('/images/about_banner.png')} alt="Giving Back" />
              </div>
              <div className="ryt-content-td">
                <h2>Our Commitment to <span style={{ color: 'rgb(240, 112, 39)' }}>Community</span></h2>
                <p className="disc">At Chooli Digital Marketing, we believe in giving back to the communities that support us. We are committed to making a positive impact through various initiatives and partnerships.</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Section 4 - Cards */}
      {section4 && (
        <section className="bussiness-block define_float ppc-strategy-section bg-grey">
          <div className="container">
            <div className="heading-wrapper text-center heading-container-sm">
              <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getFieldValue(section4, 'section_title') }} />
              <p className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(section4, 'section_description') }} />
            </div>
            <div className="business-inner-grid commitment-inner-grid seo-strategy-grid ppc-strategy-grid">
              {getFieldValue(section4, 'card_1_title') && (
                <div className="left-content-td white-box">
                  <h4>{getFieldValue(section4, 'card_1_title')}</h4>
                  <div className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(section4, 'card_1_description') }} />
                </div>
              )}
              {getFieldValue(section4, 'card_2_title') && (
                <div className="ryt-content-td white-box">
                  <h4>{getFieldValue(section4, 'card_2_title')}</h4>
                  <div className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(section4, 'card_2_description') }} />
                </div>
              )}
              {getFieldValue(section4, 'card_3_title') && (
                <div className="left-content-td white-box">
                  <h4>{getFieldValue(section4, 'card_3_title')}</h4>
                  <div className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(section4, 'card_3_description') }} />
                </div>
              )}
              {getFieldValue(section4, 'card_4_title') && (
                <div className="ryt-content-td white-box">
                  <h4>{getFieldValue(section4, 'card_4_title')}</h4>
                  <div className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(section4, 'card_4_description') }} />
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Section 5 - CTA */}
      {section5 && (
        <section className="bussiness-block define_float rank-higher-section">
          <div className="container">
            <div className="rank-higher-wrapper">
              <div className="rank-higher-inner-content">
                <div className="rank-higher-heading-blk rank-block">
                  <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getFieldValue(section5, 'section_title') }} />
                </div>
                <div className="rank-higher-content rank-block">
                  <p className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(section5, 'section_description') }} />
                </div>
              </div>
              {getFieldValue(section5, 'button_text') && (
                <div className="main-btn-all more-news-btn">
                  <a className="awesome-btn grey-border" href={getFieldValue(section5, 'button_url') || '#'}>
                    <span className="btn-text">{getFieldValue(section5, 'button_text')}</span>
                    <span className="btn-icon">
                      <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0.74932 11.6218L11.3559 1.01522M11.3559 1.01522L3.13581 0.750059M11.3559 1.01522L11.6211 9.23534" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default GivingBack;
