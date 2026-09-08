import { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import api from '../../services/api';
import { getAssetPath } from '../../utils/assetPath';
import Loading from '../../components/common/Loading';
import SEO from '../../components/common/SEO';
import { useInitialData } from '../../context/InitialDataContext';

const PPCPage = () => {
  const initialData = useInitialData();
  const initialPpc = initialData.route?.type === 'ppc' ? initialData.route : null;
  const { setBannerTitle } = useOutletContext();
  const [pageData, setPageData] = useState(initialPpc?.pageData || null);
  const [loading, setLoading] = useState(!initialPpc);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    if (initialPpc) return;
    fetchPageData();
  }, [initialPpc]);

  useEffect(() => {
    if (pageData) {
      const bannerSection = pageData.find(s => s.section_key === 'page_banner');
      const bannerTitle = getFieldValue(bannerSection, 'page_title');
      
      if (setBannerTitle) setBannerTitle(bannerTitle);
    }
  }, [pageData, setBannerTitle]);


const useBodyClass = (className) => {
  useEffect(() => {
    document.body.classList.add(className);

    return () => {
      document.body.classList.remove(className);
    };
  }, [className]);
};

useBodyClass("ppc-page");


  const fetchPageData = async () => {
    try {
      setLoading(true);
      const response = await api.get('/services/pay-per-click');
      setPageData(response.data.data);
    } catch (err) {
      console.error('Error fetching PPC page data:', err);
    } finally {
      setLoading(false);
    }
  };

  const getFieldValue = (section, fieldKey) => {
    if (!section || !section.fields) return '';
    const field = section.fields.find(f => f.field_key === fieldKey);
    return field ? field.field_value : '';
  };

  // Helper to get image URL
  const getImageUrl = (imageValue) => {
    if (!imageValue || imageValue.trim() === '') return getAssetPath('/images/seo-service-img.png');
    if (imageValue.startsWith('/uploads/')) {
      const baseUrl = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5001';
      return `${baseUrl}${imageValue}`;
    }
    return imageValue;
  };

  // Helper to strip outer <p> tags from content
  const stripOuterPTag = (html) => {
    if (!html) return '';
    return html.replace(/^<p>(.*)<\/p>$/s, '$1').trim();
  };

  if (loading) return <Loading />;
  if (!pageData) return null;

  const section2 = pageData.find(s => s.section_key === 'section_2');
  const section2_5 = pageData.find(s => s.section_key === 'section_2_5');
  const section3 = pageData.find(s => s.section_key === 'section_3');
  const section4 = pageData.find(s => s.section_key === 'section_4');
  const section5 = pageData.find(s => s.section_key === 'section_5');
  const section6 = pageData.find(s => s.section_key === 'section_6');
  const section7 = pageData.find(s => s.section_key === 'section_7');
  const section8 = pageData.find(s => s.section_key === 'section_8');
  const section9 = pageData.find(s => s.section_key === 'section_9');
  const section10 = pageData.find(s => s.section_key === 'section_10');
  const section11 = pageData.find(s => s.section_key === 'section_11');
  const section12 = pageData.find(s => s.section_key === 'section_12');

  return (
    <>
      <SEO 
        title="Pay-Per-Click Services | Chooli Digital Marketing"
        description="Expert PPC campaign management that drives results"
      />

      {/* Section 2 - Page Title */}
      {section2 && (
        <section className="bussiness-block define_float ppc-digital-section built-for-louisville-sec">
          <div className="container">
            <div className="heading-wrapper text-center">
              <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getFieldValue(section2, 'page_title') }} />
            </div>
          </div>
          <div className="botm-aset-col">
            <img src={getAssetPath('/images/graphic-ast-ryt.webp')} alt="img" />
          </div>
          <div className="container">
            <div className="business-inner-grid ppc-inner-grid seo-high-quality-grid">
              <div className="left-img-col-td image-wrapper">
                <img src={getImageUrl(getFieldValue(section3, 'section_image'))} alt="PPC Services" />
              </div>
              <div className="ryt-content-td">
                {/* <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getFieldValue(section3, 'section_title') }} /> */}
                <div className="disp-blk">
                  <p className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(section3, 'section_description') }} />
                </div>
                {(getFieldValue(section3, 'button_text') || getFieldValue(section3, 'button_url')) && (
                  <div className="main-btn-all">
                    <a className="awesome-btn" href={getFieldValue(section3, 'button_url') || '/contact'}>
                      <span className="btn-text">{getFieldValue(section3, 'button_text') || 'Start Your Paid Ads Strategy'}</span>
                      <span className="btn-icon">
                        <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0.74932 11.6218L11.3559 1.01522M11.3559 1.01522L3.13581 0.750059M11.3559 1.01522L11.6211 9.23534" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      </span>
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}


      {/* Section 2.5 — Strategy Text Block */}
      {section2_5 && (
        <section className="bussiness-block define_float seo-strategy-section ppc-gueesswork bg-grey built-for-louisville-sec">
          <div className="container">
            <div className="heading-wrapper text-center heading-container-sm">
              <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getFieldValue(section2_5, 'section_title') }} />
            </div>
          </div>
          <div className="container">
            <div className="business-inner-grid commitment-inner-grid seo-strategy-grid seo-high-quality-grid">
              <div className="left-content-td">
                <div className="disp-blk disc" dangerouslySetInnerHTML={{ __html: getFieldValue(section2_5, 'left_description') }} />
              </div>
              <div className="ryt-content-td white-box">
                <div className="disp-blk disc">
                  {getFieldValue(section2_5, 'right_points') && (
                    <ul className="seo-benefits-list">
                      {getFieldValue(section2_5, 'right_points').split('\n').filter(p => p.trim()).map((point, i) => (
                        <li key={i}>
                          <span className="tick-icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <rect width="24" height="24" rx="12" fill="#31A347"/>
                              <path d="M7.47656 12.0468L10.3325 14.9027C10.3749 14.9451 10.4324 14.9689 10.4923 14.9689C10.5523 14.9689 10.6098 14.9451 10.6522 14.9027L16.5239 9.03101" stroke="white" strokeWidth="1.2"/>
                            </svg>
                          </span>
                          <span className="list-text">{point.trim()}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {getFieldValue(section2_5, 'right_bottom_description') && (
                    <div dangerouslySetInnerHTML={{ __html: getFieldValue(section2_5, 'right_bottom_description') }} />
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Section 3 - Content with Image */}


      {/* Section 4 - Strategy Section with 4 Cards */}
      {section4 && (
        <section className="bussiness-block define_float ppc-strategy-section bg-grey our-paids-section">
          <div className="container">
            <div className="heading-wrapper text-center heading-container-sm">
              <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getFieldValue(section4, 'section_title') }} />
              {/* <p className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(section4, 'section_description') }} /> */}
            </div>
          </div>

          <div className="container">
            <div className="business-inner-grid commitment-inner-grid seo-strategy-grid ppc-strategy-grid">
              <div className="left-content-td white-box">
                <div className="disp-blk">
                  <h4>{getFieldValue(section4, 'card_1_title')}</h4>
                  <div className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(section4, 'card_1_description') }} />
                </div>
              </div>
              <div className="ryt-content-td white-box">
                <div className="disp-blk">
                  <h4>{getFieldValue(section4, 'card_2_title')}</h4>
                  <div className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(section4, 'card_2_description') }} />
                </div>
              </div>
              <div className="left-content-td white-box">
                <div className="disp-blk">
                  <h4>{getFieldValue(section4, 'card_3_title')}</h4>
                  <div className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(section4, 'card_3_description') }} />
                </div>
              </div>
              <div className="ryt-content-td white-box">
                <div className="disp-blk">
                  <h4>{getFieldValue(section4, 'card_4_title')}</h4>
                  <div className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(section4, 'card_4_description') }} />
                </div>
              </div>
              {getFieldValue(section4, 'card_5_title') && (
              <div className="ryt-content-td white-box">
                <div className="disp-blk">
                  <h4>{getFieldValue(section4, 'card_5_title')}</h4>
                  <div className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(section4, 'card_5_description') }} />
                </div>
              </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Section 5 - Campaigns Section with Image */}
      {section5 && (
        <section className="bussiness-block define_float ppc-campaigns-section">
          <div className="container">
            <div className="business-inner-grid ppc-campaigns-grid reverse-grid">
              <div className="left-img-col-td image-wrapper">
                <img src={getImageUrl(getFieldValue(section5, 'section_image'))} alt="PPC Campaigns" />
              </div>
              <div className="ryt-content-td">
                <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getFieldValue(section5, 'section_title') }} />
                <div className="disp-blk">
                  <p className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(section5, 'section_description') }} />
                </div>
                <div className="disp-blk">
                  <div className="white-box">
                    <ul className="seo-benefits-list">
                      {[1,2,3,4,5,6,7].map(num => {
                        const point = getFieldValue(section5, `point_${num}`)
                        if (!point) return null
                        return (
                          <li key={num}>
                            <span className="tick-icon">
                              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect width="24" height="24" rx="12" fill="#31A347" />
                                <path d="M7.47656 12.0468L10.3325 14.9027C10.3749 14.9451 10.4324 14.9689 10.4923 14.9689C10.5523 14.9689 10.6098 14.9451 10.6522 14.9027L16.5239 9.03101" stroke="white" strokeWidth="1.2" />
                              </svg>
                            </span>
                            <span className="list-text" dangerouslySetInnerHTML={{ __html: stripOuterPTag(point) }} />
                          </li>
                        )
                      })}
                    </ul>
                    {getFieldValue(section5, 'bottom_description') && (
                      <div className="disp-blk disc" dangerouslySetInnerHTML={{ __html: getFieldValue(section5, 'bottom_description') }} />
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Section 6 - Why Choose PPC with 3 Cards */}
      {section6 && (
        <section className="bussiness-block define_float ppc-strategy-section why-choose-ppc-section bg-grey our-paids-process-section">
          <div className="container">
            <div className="heading-wrapper text-center heading-container-sm">
              <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getFieldValue(section6, 'section_title') }} />
              {/* <p className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(section6, 'section_description') }} /> */}
            </div>
            <div className="why-choose-ppc-box-wrapper">
              <div className="why-choose-ppc-box white-box">
                <h4>{getFieldValue(section6, 'card_1_title')}</h4>
                <div className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(section6, 'card_1_description') }} />
              </div>
              <div className="why-choose-ppc-box white-box">
                <h4>{getFieldValue(section6, 'card_2_title')}</h4>
                <div className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(section6, 'card_2_description') }} />
              </div>
              <div className="why-choose-ppc-box white-box">
                <h4>{getFieldValue(section6, 'card_3_title')}</h4>
                <div className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(section6, 'card_3_description') }} />
              </div>
              <div className="why-choose-ppc-box white-box">
                <h4>{getFieldValue(section6, 'card_4_title')}</h4>
                <div className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(section6, 'card_4_description') }} />
              </div>
              <div className="why-choose-ppc-box white-box">
                <h4>{getFieldValue(section6, 'card_5_title')}</h4>
                <div className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(section6, 'card_5_description') }} />
              </div>
              <div className="why-choose-ppc-box white-box">
                <h4>{getFieldValue(section6, 'card_6_title')}</h4>
                <div className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(section6, 'card_6_description') }} />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Section 7 - Types of PPC Campaigns */}
      {section7 && (
        <section className="bussiness-block define_float ppc-strategy-section ppc-campaigns-offer-section d-none">
          <div className="container">
            <div className="heading-wrapper text-center heading-container-sm">
              <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getFieldValue(section7, 'section_title') }} />
            </div>
            <div className="why-choose-ppc-box-wrapper ppc-campaigns-offer-box">
              <div className="ppc-campaigns-offer-left">
                <div className="why-choose-ppc-box white-box">
                  <h4>{getFieldValue(section7, 'card_1_title')}</h4>
                  <div className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(section7, 'card_1_description') }} />
                </div>
                <div className="botm-aset-col">
                  <img src={getAssetPath('/images/ppc-campaigns-offer-bottom-img.png')} alt="img" />
                </div>
              </div>
              <div className="ppc-campaigns-offer-right">
                {getFieldValue(section7, 'card_2_title') && (
                  <div className="why-choose-ppc-box white-box">
                    <h4>{getFieldValue(section7, 'card_2_title')}</h4>
                    <div className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(section7, 'card_2_description') }} />
                  </div>
                )}
                {getFieldValue(section7, 'card_3_title') && (
                  <div className="why-choose-ppc-box white-box">
                    <h4>{getFieldValue(section7, 'card_3_title')}</h4>
                    <div className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(section7, 'card_3_description') }} />
                  </div>
                )}
                {getFieldValue(section7, 'card_4_title') && (
                  <div className="why-choose-ppc-box white-box">
                    <h4>{getFieldValue(section7, 'card_4_title')}</h4>
                    <div className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(section7, 'card_4_description') }} />
                  </div>
                )}
                {getFieldValue(section7, 'card_5_title') && (
                  <div className="why-choose-ppc-box white-box">
                    <h4>{getFieldValue(section7, 'card_5_title')}</h4>
                    <div className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(section7, 'card_5_description') }} />
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Section 8 - What is PPC in Marketing */}
      {section8 && (
        <section className="bussiness-block define_float seo-high-quality-section ppc-marketing-section bg-grey built-for-louisville-sec">
          <div className="container">
            <div className="business-inner-grid commitment-inner-grid seo-strategy-grid seo-high-quality-grid">
              <div className="left-content-td">
                <div className="image-wrapper">
                  <img src={getImageUrl(getFieldValue(section8, 'section_image'))} alt="ppc-marketing-img" />
                </div>
              </div>
              <div className="ryt-content-td">
                <div className="disp-blk">
                  <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getFieldValue(section8, 'section_title') }} />
                  <p className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(section8, 'section_description') }} />
                </div>
                <div className="disp-blk">
                  <div className="white-box">
                    <ul className="seo-benefits-list">
                      <li>
                        <span className="tick-icon">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect width="24" height="24" rx="12" fill="#31A347" />
                            <path d="M7.47656 12.0468L10.3325 14.9027C10.3749 14.9451 10.4324 14.9689 10.4923 14.9689C10.5523 14.9689 10.6098 14.9451 10.6522 14.9027L16.5239 9.03101" stroke="white" strokeWidth="1.2" />
                          </svg>
                        </span>
                        <span className="list-text" dangerouslySetInnerHTML={{ __html: stripOuterPTag(getFieldValue(section8, 'point_1')) }} />
                      </li>
                      <li>
                        <span className="tick-icon">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect width="24" height="24" rx="12" fill="#31A347" />
                            <path d="M7.47656 12.0468L10.3325 14.9027C10.3749 14.9451 10.4324 14.9689 10.4923 14.9689C10.5523 14.9689 10.6098 14.9451 10.6522 14.9027L16.5239 9.03101" stroke="white" strokeWidth="1.2" />
                          </svg>
                        </span>
                        <span className="list-text" dangerouslySetInnerHTML={{ __html: stripOuterPTag(getFieldValue(section8, 'point_2')) }} />
                      </li>
                      <li>
                        <span className="tick-icon">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect width="24" height="24" rx="12" fill="#31A347" />
                            <path d="M7.47656 12.0468L10.3325 14.9027C10.3749 14.9451 10.4324 14.9689 10.4923 14.9689C10.5523 14.9689 10.6098 14.9451 10.6522 14.9027L16.5239 9.03101" stroke="white" strokeWidth="1.2" />
                          </svg>
                        </span>
                        <span className="list-text" dangerouslySetInnerHTML={{ __html: stripOuterPTag(getFieldValue(section8, 'point_3')) }} />
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="disp-blk">
                  <p className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(section8, 'bottom_description') }} />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Section 9 - PPC Campaign Workflow */}
      {section9 && (
        <section className="bussiness-block define_float seo-high-quality-section ppc-workflow-section d-none">
          <div className="container">
            <div className="heading-wrapper text-center heading-container-sm">
              <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getFieldValue(section9, 'section_title') }} />
              <p className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(section9, 'section_description') }} />
            </div>
          </div>
          <div className="container">
            <div className="business-inner-grid seo-strategy-grid ppc-workflow-grid reverse-grid">
              <div className="left-content-td">
                <div className="image-wrapper">
                  <img src={getImageUrl(getFieldValue(section9, 'section_image'))} alt="ppc-workflow-img" />
                </div>
              </div>
              <div className="ryt-content-td">
                <div className="disp-blk">
                  <ul className="seo-benefits-list ppc-workflow">
                    {getFieldValue(section9, 'step_1_title') && (
                      <li>
                        <span className="list-text">
                          <strong>{getFieldValue(section9, 'step_1_title')}</strong>
                          <span dangerouslySetInnerHTML={{ __html: stripOuterPTag(getFieldValue(section9, 'step_1_description')) }} />
                        </span>
                      </li>
                    )}
                    {getFieldValue(section9, 'step_2_title') && (
                      <li>
                        <span className="list-text">
                          <strong>{getFieldValue(section9, 'step_2_title')}</strong>
                          <span dangerouslySetInnerHTML={{ __html: stripOuterPTag(getFieldValue(section9, 'step_2_description')) }} />
                        </span>
                      </li>
                    )}
                    {getFieldValue(section9, 'step_3_title') && (
                      <li>
                        <span className="list-text">
                          <strong>{getFieldValue(section9, 'step_3_title')}</strong>
                          <span dangerouslySetInnerHTML={{ __html: stripOuterPTag(getFieldValue(section9, 'step_3_description')) }} />
                        </span>
                      </li>
                    )}
                    {getFieldValue(section9, 'step_4_title') && (
                      <li>
                        <span className="list-text">
                          <strong>{getFieldValue(section9, 'step_4_title')}</strong>
                          <span dangerouslySetInnerHTML={{ __html: stripOuterPTag(getFieldValue(section9, 'step_4_description')) }} />
                        </span>
                      </li>
                    )}
                    {getFieldValue(section9, 'step_5_title') && (
                      <li>
                        <span className="list-text">
                          <strong>{getFieldValue(section9, 'step_5_title')}</strong>
                          <span dangerouslySetInnerHTML={{ __html: stripOuterPTag(getFieldValue(section9, 'step_5_description')) }} />
                        </span>
                      </li>
                    )}
                  </ul>
                </div>
              </div>
            </div>
            <div className="botm-aset-col">
              <img src={getAssetPath('/images/ppc-workflow-bottom-bg-img.png')} alt="img" />
            </div>
          </div>
        </section>
      )}

      {/* Section 10 - Why Choose Chooli Digital Marketing */}
      {section10 && (
        <section className="bussiness-block define_float seo-comprehensive-section seo-digital-marketing-section ppc-digital-marketing-section bg-grey d-none">
          <div className="container">
            <div className="heading-wrapper text-center">
              <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getFieldValue(section10, 'section_title') }} />
              <p className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(section10, 'section_description') }} />
            </div>
            <div className="seo-digital-wrapper">
              <div className="seo-digital-left-box">
                <div className="image-wrapper">
                  <img src={getImageUrl(getFieldValue(section10, 'left_image'))} alt="ppc-digital-img" />
                </div>
              </div>
              <div className="seo-digital-middle-box">
                <ul className="seo-benefits-list">
                  <li>
                    <span className="tick-icon">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect width="24" height="24" rx="12" fill="#31A347" />
                        <path d="M7.47656 12.0468L10.3325 14.9027C10.3749 14.9451 10.4324 14.9689 10.4923 14.9689C10.5523 14.9689 10.6098 14.9451 10.6522 14.9027L16.5239 9.03101" stroke="white" strokeWidth="1.2" />
                      </svg>
                    </span>
                    <span className="list-text" dangerouslySetInnerHTML={{ __html: stripOuterPTag(getFieldValue(section10, 'point_1')) }} />
                  </li>
                  <li>
                    <span className="tick-icon">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect width="24" height="24" rx="12" fill="#31A347" />
                        <path d="M7.47656 12.0468L10.3325 14.9027C10.3749 14.9451 10.4324 14.9689 10.4923 14.9689C10.5523 14.9689 10.6098 14.9451 10.6522 14.9027L16.5239 9.03101" stroke="white" strokeWidth="1.2" />
                      </svg>
                    </span>
                    <span className="list-text" dangerouslySetInnerHTML={{ __html: stripOuterPTag(getFieldValue(section10, 'point_2')) }} />
                  </li>
                  <li>
                    <span className="tick-icon">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect width="24" height="24" rx="12" fill="#31A347" />
                        <path d="M7.47656 12.0468L10.3325 14.9027C10.3749 14.9451 10.4324 14.9689 10.4923 14.9689C10.5523 14.9689 10.6098 14.9451 10.6522 14.9027L16.5239 9.03101" stroke="white" strokeWidth="1.2" />
                      </svg>
                    </span>
                    <span className="list-text" dangerouslySetInnerHTML={{ __html: stripOuterPTag(getFieldValue(section10, 'point_3')) }} />
                  </li>
                </ul>
                <div className="disp-blk">
                  <p className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(section10, 'bottom_description') }} />
                </div>
              </div>
              <div className="seo-digital-right-box">
                <div className="image-wrapper">
                  <img src={getImageUrl(getFieldValue(section10, 'right_image'))} alt="ppc-digital-img" />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Section 11 - FAQ Section */}
      {section11 && getFieldValue(section11, 'card_1_question') && (
        <section className="bussiness-block define_float faq-section">
          <div className="container">
            <div className="heading-wrapper text-center">
              <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getFieldValue(section11, 'section_title') }} />
            </div>
            <div className="faq-outer-wrapper">
              <div className="accordion faq-inner">
                {[1,2,3,4,5].map((num) => {
                  const question = getFieldValue(section11, `card_${num}_question`);
                  const answer = getFieldValue(section11, `card_${num}_answer`);
                  if (!question) return null;
                  const idx = num - 1;
                  return (
                    <div key={num} className="card faq-card-box">
                      <div className="card-header faq-head">
                        <h2 className="mb-0">
                          <button
                            className="btn btn-link btn-block faq-btn"
                            type="button"
                            onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                            aria-expanded={openFaq === idx}
                          >
                            {question}
                            <span className="faq-arrow-icon">
                              <svg width="35" height="35" viewBox="0 0 35 35" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M17.5 2.08685e-07C22.1413 2.64032e-07 26.5925 1.84374 29.8744 5.12563C33.1563 8.40752 35 12.8587 35 17.5C35 22.1413 33.1563 26.5925 29.8744 29.8744C26.5925 33.1563 22.1413 35 17.5 35C12.8587 35 8.40752 33.1563 5.12563 29.8744C1.84375 26.5925 1.53339e-07 22.1413 2.08685e-07 17.5C2.64032e-07 12.8587 1.84375 8.40752 5.12563 5.12563C8.40752 1.84374 12.8587 1.53339e-07 17.5 2.08685e-07ZM9.84375 16.4063C9.55367 16.4063 9.27547 16.5215 9.07035 16.7266C8.86523 16.9317 8.75 17.2099 8.75 17.5C8.75 17.7901 8.86523 18.0683 9.07035 18.2734C9.27547 18.4785 9.55367 18.5938 9.84375 18.5938L22.5159 18.5938L17.8194 23.2881C17.614 23.4935 17.4986 23.7721 17.4986 24.0625C17.4986 24.3529 17.614 24.6315 17.8194 24.8369C18.0248 25.0423 18.3033 25.1576 18.5938 25.1576C18.8842 25.1576 19.1627 25.0423 19.3681 24.8369L25.9306 18.2744C26.0325 18.1728 26.1133 18.0521 26.1684 17.9192C26.2236 17.7863 26.252 17.6439 26.252 17.5C26.252 17.3561 26.2236 17.2137 26.1684 17.0808C26.1133 16.9479 26.0325 16.8272 25.9306 16.7256L19.3681 10.1631C19.1627 9.95775 18.8842 9.84237 18.5938 9.84237C18.3033 9.84237 18.0248 9.95775 17.8194 10.1631C17.614 10.3685 17.4986 10.6471 17.4986 10.9375C17.4986 11.2279 17.614 11.5065 17.8194 11.7119L22.5159 16.4063L9.84375 16.4063Z" fill="#F07027" />
                              </svg>
                            </span>
                          </button>
                        </h2>
                      </div>
                      {openFaq === idx && (
                        <div className="collapse show">
                          <div className="card-body" dangerouslySetInnerHTML={{ __html: answer }} />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Section 12 - CTA Section */}
      {section12 && (
        <section className="bussiness-block define_float rank-higher-section ready-to-work-sec giving-back-bottom-joinus-sec">
          <div className="container">
            <div className="rank-higher-wrapper">
              <div className="rank-higher-inner-content">
                <div className="rank-higher-heading-blk rank-block">
                  <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getFieldValue(section12, 'section_title') }} />
                </div>
                <div className="rank-higher-content rank-block">
                  <p className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(section12, 'section_description') }} />
                </div>
              </div>
              {getFieldValue(section12, 'button_text') && (
                <div className="main-btn-all more-news-btn">
                  <a className="awesome-btn grey-border" href={getFieldValue(section12, 'button_url') || '#'}>
                    <span className="btn-text">{getFieldValue(section12, 'button_text')}</span>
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

export default PPCPage;
