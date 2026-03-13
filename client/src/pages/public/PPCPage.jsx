import { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import api from '../../services/api';
import { getAssetPath } from '../../utils/assetPath';
import Loading from '../../components/common/Loading';
import SEO from '../../components/common/SEO';

const PPCPage = () => {
  const { setBannerTitle, setBannerImage } = useOutletContext();
  const [pageData, setPageData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPageData();
  }, []);

  useEffect(() => {
    if (pageData) {
      const bannerSection = pageData.find(s => s.section_key === 'ppc_page_banner');
      const bannerTitle = getFieldValue(bannerSection, 'page_title');
      const bannerImage = getFieldValue(bannerSection, 'banner_image');
      
      if (setBannerTitle) setBannerTitle(bannerTitle);
      if (setBannerImage && bannerImage) setBannerImage(bannerImage);
    }
  }, [pageData, setBannerTitle, setBannerImage]);

  const fetchPageData = async () => {
    try {
      setLoading(true);
      const response = await api.get('/public/page-sections/ppc-page');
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

  if (loading) return <Loading />;
  if (!pageData) return null;

  const heroSection = pageData.find(s => s.section_key === 'ppc_hero_section');
  const strategySection = pageData.find(s => s.section_key === 'ppc_strategy_section');
  const campaignsSection = pageData.find(s => s.section_key === 'ppc_campaigns_section');
  const whyChooseSection = pageData.find(s => s.section_key === 'ppc_why_choose_section');
  const typesSection = pageData.find(s => s.section_key === 'ppc_types_section');
  const marketingSection = pageData.find(s => s.section_key === 'ppc_marketing_section');
  const workflowSection = pageData.find(s => s.section_key === 'ppc_workflow_section');
  const whyChooseUsSection = pageData.find(s => s.section_key === 'ppc_why_choose_us_section');
  const faqSection = pageData.find(s => s.section_key === 'ppc_faq_section');
  const ctaSection = pageData.find(s => s.section_key === 'ppc_cta_section');

  return (
    <>
      <SEO 
        title="Pay-Per-Click Services | Chooli Digital Marketing"
        description="Expert PPC campaign management that drives results"
      />

      {/* Hero Section */}
      {heroSection && (
        <section className="bussiness-block define_float ppc-digital-section">
          <div className="container">
            <div className="heading-wrapper text-center">
              <h2 className="sub-h2" dangerouslySetInnerHTML={{ __html: getFieldValue(heroSection, 'section_title') }} />
            </div>
          </div>
          <div className="botm-aset-col">
            <img src={getAssetPath('/images/graphic-ast-ryt.png')} alt="img" />
          </div>
          <div className="container">
            <div className="business-inner-grid ppc-inner-grid">
              <div className="left-img-col-td image-wrapper">
                <img src={getAssetPath('/images/seo-service-img.png')} alt="img" />
              </div>
              <div className="ryt-content-td">
                <h2 className="sub-h2" dangerouslySetInnerHTML={{ __html: getFieldValue(heroSection, 'content_title') }} />
                <div className="disp-blk">
                  <p className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(heroSection, 'content_description') }} />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Strategy Section */}
      {strategySection && (
        <section className="bussiness-block define_float ppc-strategy-section bg-grey">
          <div className="container">
            <div className="heading-wrapper text-center heading-container-sm">
              <h2 className="sub-h2" dangerouslySetInnerHTML={{ __html: getFieldValue(strategySection, 'section_title') }} />
              <p className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(strategySection, 'section_description') }} />
            </div>
          </div>

          <div className="container">
            <div className="business-inner-grid commitment-inner-grid seo-strategy-grid ppc-strategy-grid">
              <div className="left-content-td white-box">
                <div className="disp-blk" dangerouslySetInnerHTML={{ __html: getFieldValue(strategySection, 'strategy_box_1') }} />
              </div>
              <div className="ryt-content-td white-box">
                <div className="disp-blk" dangerouslySetInnerHTML={{ __html: getFieldValue(strategySection, 'strategy_box_2') }} />
              </div>
              <div className="left-content-td white-box">
                <div className="disp-blk" dangerouslySetInnerHTML={{ __html: getFieldValue(strategySection, 'strategy_box_3') }} />
              </div>
              <div className="ryt-content-td white-box">
                <div className="disp-blk" dangerouslySetInnerHTML={{ __html: getFieldValue(strategySection, 'strategy_box_4') }} />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Campaigns Section */}
      {campaignsSection && (
        <section className="bussiness-block define_float ppc-campaigns-section">
          <div className="container">
            <div className="business-inner-grid ppc-campaigns-grid reverse-grid">
              <div className="left-img-col-td image-wrapper">
                <img src={getAssetPath('/images/ppc-campaigns-img.png')} alt="img" />
              </div>
              <div className="ryt-content-td">
                <h2 className="sub-h2" dangerouslySetInnerHTML={{ __html: getFieldValue(campaignsSection, 'section_title') }} />
                <div className="disp-blk">
                  <p className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(campaignsSection, 'section_description') }} />
                </div>
                <div className="disp-blk">
                  <div className="white-box" dangerouslySetInnerHTML={{ __html: getFieldValue(campaignsSection, 'benefits_list') }} />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Why Choose PPC Section */}
      {whyChooseSection && (
        <section className="bussiness-block define_float ppc-strategy-section why-choose-ppc-section bg-grey">
          <div className="container">
            <div className="heading-wrapper text-center heading-container-sm">
              <h2 className="sub-h2" dangerouslySetInnerHTML={{ __html: getFieldValue(whyChooseSection, 'section_title') }} />
              <p className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(whyChooseSection, 'section_description') }} />
            </div>
            <div className="why-choose-ppc-box-wrapper">
              <div className="why-choose-ppc-box white-box" dangerouslySetInnerHTML={{ __html: getFieldValue(whyChooseSection, 'box_1') }} />
              <div className="why-choose-ppc-box white-box" dangerouslySetInnerHTML={{ __html: getFieldValue(whyChooseSection, 'box_2') }} />
              <div className="why-choose-ppc-box white-box" dangerouslySetInnerHTML={{ __html: getFieldValue(whyChooseSection, 'box_3') }} />
            </div>
          </div>
        </section>
      )}

      {/* Types of PPC Campaigns Section */}
      {typesSection && (
        <section className="bussiness-block define_float ppc-strategy-section ppc-campaigns-offer-section">
          <div className="container">
            <div className="heading-wrapper text-center heading-container-sm">
              <h2 className="sub-h2" dangerouslySetInnerHTML={{ __html: getFieldValue(typesSection, 'section_title') }} />
            </div>
            <div className="why-choose-ppc-box-wrapper ppc-campaigns-offer-box">
              <div className="ppc-campaigns-offer-left">
                <div className="why-choose-ppc-box white-box" dangerouslySetInnerHTML={{ __html: getFieldValue(typesSection, 'left_box_1') }} />
                <div className="botm-aset-col">
                  <img src={getAssetPath('/images/ppc-campaigns-offer-bottom-img.png')} alt="img" />
                </div>
              </div>
              <div className="ppc-campaigns-offer-right">
                <div className="why-choose-ppc-box white-box" dangerouslySetInnerHTML={{ __html: getFieldValue(typesSection, 'right_box_1') }} />
                <div className="why-choose-ppc-box white-box" dangerouslySetInnerHTML={{ __html: getFieldValue(typesSection, 'right_box_2') }} />
                <div className="why-choose-ppc-box white-box" dangerouslySetInnerHTML={{ __html: getFieldValue(typesSection, 'right_box_3') }} />
                <div className="why-choose-ppc-box white-box" dangerouslySetInnerHTML={{ __html: getFieldValue(typesSection, 'right_box_4') }} />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Marketing Section */}
      {marketingSection && (
        <section className="bussiness-block define_float seo-high-quality-section ppc-marketing-section bg-grey">
          <div className="container">
            <div className="business-inner-grid commitment-inner-grid seo-strategy-grid seo-high-quality-grid">
              <div className="left-content-td">
                <div className="image-wrapper">
                  <img src={getAssetPath('/images/ppc-marketing-img.png')} alt="ppc-marketing-img" />
                </div>
              </div>
              <div className="ryt-content-td">
                <div className="disp-blk">
                  <h2 className="sub-h2" dangerouslySetInnerHTML={{ __html: getFieldValue(marketingSection, 'section_title') }} />
                  <p className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(marketingSection, 'section_description') }} />
                </div>
                <div className="disp-blk">
                  <div className="white-box" dangerouslySetInnerHTML={{ __html: getFieldValue(marketingSection, 'benefits_list') }} />
                </div>
                <div className="disp-blk">
                  <p className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(marketingSection, 'bottom_text') }} />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Workflow Section */}
      {workflowSection && (
        <section className="bussiness-block define_float seo-high-quality-section ppc-workflow-section">
          <div className="container">
            <div className="heading-wrapper text-center heading-container-sm">
              <h2 className="sub-h2" dangerouslySetInnerHTML={{ __html: getFieldValue(workflowSection, 'section_title') }} />
              <p className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(workflowSection, 'section_description') }} />
            </div>
          </div>
          <div className="container">
            <div className="business-inner-grid seo-strategy-grid ppc-workflow-grid reverse-grid">
              <div className="left-content-td">
                <div className="image-wrapper">
                  <img src={getAssetPath('/images/ppc-workflow-img.png')} alt="ppc-marketing-img" />
                </div>
              </div>
              <div className="ryt-content-td">
                <div className="disp-blk" dangerouslySetInnerHTML={{ __html: getFieldValue(workflowSection, 'workflow_steps') }} />
              </div>
            </div>
            <div className="botm-aset-col">
              <img src={getAssetPath('/images/ppc-workflow-bottom-bg-img.png')} alt="img" />
            </div>
          </div>
        </section>
      )}

      {/* Why Choose Us Section */}
      {whyChooseUsSection && (
        <section className="bussiness-block define_float seo-comprehensive-section seo-digital-marketing-section ppc-digital-marketing-section bg-grey">
          <div className="container">
            <div className="heading-wrapper text-center">
              <h2 className="sub-h2" dangerouslySetInnerHTML={{ __html: getFieldValue(whyChooseUsSection, 'section_title') }} />
              <p className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(whyChooseUsSection, 'section_description') }} />
            </div>
            <div className="seo-digital-wrapper">
              <div className="seo-digital-left-box">
                <div className="image-wrapper">
                  <img src={getAssetPath('/images/ppc-digital-img.png')} alt="ppc-digital-img" />
                </div>
              </div>
              <div className="seo-digital-middle-box">
                <div dangerouslySetInnerHTML={{ __html: getFieldValue(whyChooseUsSection, 'benefits_list') }} />
                <div className="disp-blk">
                  <p className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(whyChooseUsSection, 'bottom_text') }} />
                </div>
              </div>
              <div className="seo-digital-right-box">
                <div className="image-wrapper">
                  <img src={getAssetPath('/images/ppc-digital-small-img.png')} alt="ppc-digital-img" />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* FAQ Section */}
      {faqSection && (
        <section className="bussiness-block define_float faq-section">
          <div className="container">
            <div className="heading-wrapper text-center">
              <h2 className="sub-h2" dangerouslySetInnerHTML={{ __html: getFieldValue(faqSection, 'section_title') }} />
            </div>
            <div className="faq-outer-wrapper" dangerouslySetInnerHTML={{ __html: getFieldValue(faqSection, 'faq_items') }} />
          </div>
        </section>
      )}

      {/* CTA Section */}
      {ctaSection && (
        <section className="bussiness-block define_float rank-higher-section">
          <div className="container">
            <div className="rank-higher-wrapper">
              <div className="rank-higher-inner-content">
                <div className="rank-higher-heading-blk rank-block">
                  <h2 className="sub-h2" dangerouslySetInnerHTML={{ __html: getFieldValue(ctaSection, 'section_title') }} />
                </div>
                <div className="rank-higher-content rank-block">
                  <p className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(ctaSection, 'section_description') }} />
                </div>
              </div>
              <div className="main-btn-all more-news-btn">
                <a className="awesome-btn grey-border" href={getFieldValue(ctaSection, 'button_url')}>
                  <span className="btn-text">{getFieldValue(ctaSection, 'button_text')}</span>
                  <span className="btn-icon">
                    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M0.74932 11.6218L11.3559 1.01522M11.3559 1.01522L3.13581 0.750059M11.3559 1.01522L11.6211 9.23534" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default PPCPage;
