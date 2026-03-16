import { useState, useEffect } from 'react';
import { useParams, useOutletContext } from 'react-router-dom';
import api from '../../services/api';
import { getAssetPath } from '../../utils/assetPath';
import Loading from '../../components/common/Loading';
import SEO from '../../components/common/SEO';

const ServiceDetail = () => {
  const { slug } = useParams();
  const { setBannerTitle } = useOutletContext() || {};
  const [apiData, setApiData] = useState(null);
  const [metaData, setMetaData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    fetchServiceData();
  }, [slug]);

  const fetchServiceData = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get(`/services/${slug}`);
      setApiData(response.data.data);
      setMetaData(response.data.meta || {});
    } catch (err) {
      console.error('Error fetching service data:', err);
      if (err.response?.status === 404) setError('Service not found');
      else setError('Failed to load service details');
    } finally {
      setLoading(false);
    }
  };

  const getSection = (sectionKey) => apiData?.find(s => s.section_key === sectionKey);

  const getField = (section, fieldKey) => {
    const field = section?.fields?.find(f => f.field_key === fieldKey);
    return field?.field_value || '';
  };

  const getImageUrl = (val) => {
    if (!val || val.trim() === '') return null;
    if (val.startsWith('/uploads/')) {
      const base = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5001';
      return `${base}${val}`;
    }
    return val;
  };

  useEffect(() => {
    if (apiData && setBannerTitle) {
      const bannerSection = getSection('services_page_banner') || getSection('page_banner');
      const title = getField(bannerSection, 'page_title') ||
        getField(getSection('hero_section'), 'service_title')?.replace(/<[^>]*>/g, '') ||
        slug;
      setBannerTitle(title);
    }
  }, [apiData]);

  if (loading) return <Loading />;
  if (error) return <div className="container" style={{ padding: '60px 0' }}><p>{error}</p></div>;
  if (!apiData) return null;

  const sectionKeys = apiData.map(s => s.section_key);
  const isSeoPage = sectionKeys.includes('seo_strategy_section');

  // ─── SEO PAGE ───────────────────────────────────────────────────────────────
  if (isSeoPage) {
    const hero = getSection('hero_section');
    const subHeading = getSection('services_sub_heading');
    const strategy = getSection('seo_strategy_section');
    const tabsSection = getSection('services_tabs_section');
    const reviews = getSection('reviews_content_section');
    const whyChoose = getSection('why_choose_section');
    const cta = getSection('cta_section');

    const tabs = [];
    let i = 1;
    while (getField(tabsSection, `tab_${i}_title`)) {
      tabs.push({
        title: getField(tabsSection, `tab_${i}_title`),
        description: getField(tabsSection, `tab_${i}_description`),
        image: getImageUrl(getField(tabsSection, `tab_${i}_image`)),
      });
      i++;
    }

    return (
      <>
        <SEO
          title={metaData?.meta_title || ''}
          description={metaData?.meta_description || ''}
          url={window.location.href}
        />

        {/* Hero */}
        {hero && (
          <section className="bussiness-block define_float seo-service-section">
            <div className="container">
              <div className="heading-wrapper text-center">
                <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getField(hero, 'service_title') }} />
              </div>
            </div>
          </section>
        )}

        {/* Sub Heading */}
        {subHeading && (
          <section className="bussiness-block define_float seo-service-section">
            <div className="container">
              <div className="business-inner-grid ppc-inner-grid">
                <div className="left-img-col-td image-wrapper">
                  <img src={getImageUrl(getField(subHeading, 'sub_image')) || getAssetPath('/images/seo-service-img.png')} alt="SEO" />
                </div>
                <div className="ryt-content-td">
                  <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getField(subHeading, 'sub_title') }} />
                  <div className="disc" dangerouslySetInnerHTML={{ __html: getField(subHeading, 'sub_description') }} />
                </div>
              </div>
            </div>
          </section>
        )}

        {/* SEO Strategy */}
        {strategy && (
          <section className="bussiness-block define_float seo-strategy-section bg-grey">
            <div className="container">
              <div className="heading-wrapper text-center heading-container-sm">
                <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getField(strategy, 'section_title') }} />
                <p className="disc" dangerouslySetInnerHTML={{ __html: getField(strategy, 'section_description') }} />
              </div>
              <div className="business-inner-grid commitment-inner-grid seo-strategy-grid">
                <div className="left-content-td">
                  <div className="disp-blk">
                    <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getField(strategy, 'left_title') }} />
                    <div className="disc" dangerouslySetInnerHTML={{ __html: getField(strategy, 'left_description') }} />
                  </div>
                </div>
                <div className="ryt-content-td">
                  <div className="disp-blk white-box">
                    <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getField(strategy, 'benefits_title') }} />
                    <ul className="seo-benefits-list">
                      {[1,2,3,4,5].map(n => {
                        const val = getField(strategy, `benefit_${n}`);
                        return val ? (
                          <li key={n}>
                            <span className="tick-icon">
                              <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect width="24" height="24" rx="12" fill="#31A347"/><path d="M7.47656 12.0468L10.3325 14.9027C10.3749 14.9451 10.4324 14.9689 10.4923 14.9689C10.5523 14.9689 10.6098 14.9451 10.6522 14.9027L16.5239 9.03101" stroke="white" strokeWidth="1.2"/></svg>
                            </span>
                            <span className="list-text">{val}</span>
                          </li>
                        ) : null;
                      })}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Tabs */}
        {tabsSection && tabs.length > 0 && (
          <section className="bussiness-block define_float seo-tabs-section">
            <div className="container">
              <div className="heading-wrapper text-center heading-container-sm">
                <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getField(tabsSection, 'services_tabs_title') }} />
                <p className="disc" dangerouslySetInnerHTML={{ __html: getField(tabsSection, 'services_tabs_description') }} />
              </div>
              <div className="seo-tabs-wrapper">
                <div className="seo-tabs-nav">
                  {tabs.map((tab, idx) => (
                    <button key={idx} className={`seo-tab-btn ${activeTab === idx ? 'active' : ''}`} onClick={() => setActiveTab(idx)}>
                      {tab.title}
                    </button>
                  ))}
                </div>
                <div className="seo-tab-content">
                  <div className="business-inner-grid ppc-inner-grid">
                    {tabs[activeTab]?.image && (
                      <div className="left-img-col-td image-wrapper">
                        <img src={tabs[activeTab].image} alt={tabs[activeTab].title} />
                      </div>
                    )}
                    <div className="ryt-content-td">
                      <div className="disc" dangerouslySetInnerHTML={{ __html: tabs[activeTab]?.description }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Reviews & Content */}
        {reviews && (
          <section className="bussiness-block define_float seo-high-quality-section bg-grey">
            <div className="container">
              <div className="heading-wrapper text-center">
                <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getField(reviews, 'section_title') }} />
              </div>
              <div className="business-inner-grid commitment-inner-grid seo-strategy-grid seo-high-quality-grid">
                <div className="left-content-td white-box">
                  <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getField(reviews, 'left_title') }} />
                  <div className="disc" dangerouslySetInnerHTML={{ __html: getField(reviews, 'left_top_description') || getField(reviews, 'left_description') }} />
                  <div className="disc" dangerouslySetInnerHTML={{ __html: getField(reviews, 'left_card_points') }} />
                </div>
                <div className="ryt-content-td white-box">
                  <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getField(reviews, 'right_title') }} />
                  <div className="disc" dangerouslySetInnerHTML={{ __html: getField(reviews, 'right_top_description') }} />
                  <div className="disc" dangerouslySetInnerHTML={{ __html: getField(reviews, 'right_card_points') }} />
                  <div className="disc" dangerouslySetInnerHTML={{ __html: getField(reviews, 'right_bottom_description') || getField(reviews, 'right_description') }} />
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Why Choose */}
        {whyChoose && (
          <section className="bussiness-block define_float seo-comprehensive-section seo-digital-marketing-section">
            <div className="container">
              <div className="heading-wrapper text-center">
                <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getField(whyChoose, 'section_title') }} />
                <p className="disc" dangerouslySetInnerHTML={{ __html: getField(whyChoose, 'section_description') }} />
              </div>
              <div className="seo-digital-wrapper">
                {getField(whyChoose, 'left_image') && (
                  <div className="seo-digital-left-box">
                    <div className="image-wrapper">
                      <img src={getImageUrl(getField(whyChoose, 'left_image'))} alt="seo" />
                    </div>
                  </div>
                )}
                <div className="seo-digital-middle-box">
                  {(() => { console.log('points value:', getField(whyChoose, 'points')); return null; })()}
                  <div className="disc" dangerouslySetInnerHTML={{ __html: getField(whyChoose, 'points') }} />
                </div>
                {getField(whyChoose, 'right_image') && (
                  <div className="seo-digital-right-box">
                    <div className="image-wrapper">
                      <img src={getImageUrl(getField(whyChoose, 'right_image'))} alt="seo" />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* CTA */}
        {cta && (
          <section className="bussiness-block define_float rank-higher-section">
            <div className="container">
              <div className="rank-higher-wrapper">
                <div className="rank-higher-inner-content">
                  <div className="rank-higher-heading-blk rank-block">
                    <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getField(cta, 'cta_title') }} />
                  </div>
                  <div className="rank-higher-content rank-block">
                    <p className="disc" dangerouslySetInnerHTML={{ __html: getField(cta, 'cta_description') }} />
                  </div>
                </div>
                {getField(cta, 'cta_button_text') && (
                  <div className="main-btn-all more-news-btn">
                    <a className="awesome-btn grey-border" href={getField(cta, 'cta_button_url') || '/contact'}>
                      <span className="btn-text">{getField(cta, 'cta_button_text')}</span>
                      <span className="btn-icon">
                        <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M0.74932 11.6218L11.3559 1.01522M11.3559 1.01522L3.13581 0.750059M11.3559 1.01522L11.6211 9.23534" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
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
  }

  // ─── WEB DEV / GENERIC PAGE ──────────────────────────────────────────────────
  const heroSection = getSection('hero_section');
  const whyChooseSection = getSection('why_choose_section');
  const servicesGridSection = getSection('services_grid_section');
  const benefitsSection = getSection('benefits_section');
  const ctaSection = getSection('cta_section');

  const features = [1,2,3,4].map(n => ({
    title: getField(whyChooseSection, `card_${n}_title`),
    description: getField(whyChooseSection, `card_${n}_description`),
  })).filter(f => f.title);

  const serviceItems = [1,2,3,4].map(n => ({
    title: getField(servicesGridSection, `card_${n}_title`),
    description: getField(servicesGridSection, `card_${n}_description`),
  })).filter(f => f.title);

  const benefitItems = [1,2,3,4].map(n => ({
    title: getField(benefitsSection, `card_${n}_title`),
    description: getField(benefitsSection, `card_${n}_description`),
  })).filter(f => f.title);

  return (
    <>
      <SEO
        title={metaData?.meta_title || ''}
        description={metaData?.meta_description || ''}
        url={window.location.href}
      />

      <section className="bussiness-block define_float ppc-digital-section web-developement-digital-section">
        <div className="container">
          <div className="heading-wrapper text-center">
            <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getField(heroSection, 'section_title') }} />
          </div>
        </div>
        <div className="container">
          <div className="business-inner-grid ppc-inner-grid">
            <div className="left-img-col-td image-wrapper">
              <img src={getImageUrl(getField(whyChooseSection, 'section_image')) || getAssetPath('/images/seo-service-img.png')} alt="service" />
            </div>
            <div className="ryt-content-td">
              <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getField(whyChooseSection, 'section_title') }} />
              <div className="disc" dangerouslySetInnerHTML={{ __html: getField(whyChooseSection, 'section_description') }} />
            </div>
          </div>
          {features.length > 0 && (
            <div className="why-choose-ppc-box-wrapper ppc-campaigns-offer-box web-development-box-wrapper">
              <div className="ppc-campaigns-offer-left">
                {features.slice(0,2).map((f,i) => (
                  <div key={i} className="why-choose-ppc-box white-box">
                    <h4 dangerouslySetInnerHTML={{ __html: f.title }} />
                    <div className="disc" dangerouslySetInnerHTML={{ __html: f.description }} />
                  </div>
                ))}
              </div>
              <div className="ppc-campaigns-offer-right">
                {features.slice(2).map((f,i) => (
                  <div key={i} className="why-choose-ppc-box white-box">
                    <h4 dangerouslySetInnerHTML={{ __html: f.title }} />
                    <div className="disc" dangerouslySetInnerHTML={{ __html: f.description }} />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {serviceItems.length > 0 && (
        <section className="bussiness-block define_float ppc-strategy-section why-choose-ppc-section web-development-services-section bg-grey">
          <div className="container">
            <div className="heading-wrapper text-center heading-container-sm">
              <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getField(servicesGridSection, 'section_title') }} />
              <div className="disc" dangerouslySetInnerHTML={{ __html: getField(servicesGridSection, 'section_description') }} />
            </div>
            <div className="why-choose-ppc-box-wrapper web-development-services-box-wrapper">
              {serviceItems.map((item,i) => (
                <div key={i} className="why-choose-ppc-box white-box">
                  <h4 dangerouslySetInnerHTML={{ __html: item.title }} />
                  <div className="disc" dangerouslySetInnerHTML={{ __html: item.description }} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {benefitItems.length > 0 && (
        <section className="bussiness-block define_float ppc-digital-section web-developement-digital-section web-developement-benefits-section">
          <div className="container">
            <div className="heading-wrapper text-center">
              <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getField(benefitsSection, 'section_title') }} />
            </div>
          </div>
          <div className="container">
            <div className="why-choose-ppc-box-wrapper ppc-campaigns-offer-box web-development-box-wrapper web-development-benefits-box-wrapper">
              {benefitItems.map((item,i) => (
                <div key={i} className="why-choose-ppc-box web-development-benefits-box white-box">
                  <h4 dangerouslySetInnerHTML={{ __html: item.title }} />
                  <div className="disc" dangerouslySetInnerHTML={{ __html: item.description }} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {ctaSection && (
        <section className="bussiness-block define_float rank-higher-section">
          <div className="container">
            <div className="rank-higher-wrapper">
              <div className="rank-higher-inner-content">
                <div className="rank-higher-heading-blk rank-block">
                  <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getField(ctaSection, 'section_title') }} />
                </div>
                <div className="rank-higher-content rank-block">
                  <div className="disc" dangerouslySetInnerHTML={{ __html: getField(ctaSection, 'section_description') }} />
                </div>
              </div>
              {getField(ctaSection, 'button_text') && (
                <div className="main-btn-all more-news-btn">
                  <a className="awesome-btn grey-border" href={getField(ctaSection, 'button_url') || '/contact'}>
                    <span className="btn-text">{getField(ctaSection, 'button_text')}</span>
                    <span className="btn-icon">
                      <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M0.74932 11.6218L11.3559 1.01522M11.3559 1.01522L3.13581 0.750059M11.3559 1.01522L11.6211 9.23534" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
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

export default ServiceDetail;
