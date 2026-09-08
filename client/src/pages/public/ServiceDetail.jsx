import { useState, useEffect } from 'react';
import { useParams, useOutletContext } from 'react-router-dom';
import api from '../../services/api';
import { getAssetPath } from '../../utils/assetPath';
import Loading from '../../components/common/Loading';
import SEO from '../../components/common/SEO';
import { useInitialData } from '../../context/InitialDataContext';

const ServiceDetail = () => {
  const initialData = useInitialData();
  const initialService = initialData.route?.type === 'web-dev' ? initialData.route : null;
  const { slug } = useParams();
  const { setBannerTitle } = useOutletContext() || {};
  const [apiData, setApiData] = useState(initialService?.apiData || null);
  const [metaData, setMetaData] = useState(initialService?.metaData || null);
  const [loading, setLoading] = useState(!initialService);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState(0);
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    if (initialService) return;
    fetchServiceData();
  }, [slug, initialService]);

  const fetchServiceData = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get(`/services/web-dev`);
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

  const stripHtml = (value) => String(value || '').replace(/<[^>]*>/g, '').trim();

  const hasValue = (value) => {
    if (!value) return false;
    return String(value)
      .replace(/<p><br><\/p>/g, '')
      .replace(/<br\s*\/?>/g, '')
      .replace(/&nbsp;/g, ' ')
      .replace(/<[^>]*>/g, '')
      .trim().length > 0;
  };

  const getCardItems = (section) => {
    const cards = {};

    (section?.fields || []).forEach((field) => {
      const match = field.field_key.match(/^card_(\d+)_(title|description)$/);
      if (!match) return;

      const [, index, key] = match;
      cards[index] = {
        ...(cards[index] || {}),
        [key]: field.field_value || '',
      };
    });

    return Object.entries(cards)
      .sort(([a], [b]) => Number(a) - Number(b))
      .map(([, card]) => card)
      .filter((card) => hasValue(card.title) || hasValue(card.description));
  };

  const getLineItems = (value) =>
    String(value || '')
      .split(/\r?\n/)
      .map((item) => item.trim())
      .filter(Boolean);

  const parseFaqItems = (section) => {
    const faqValue = getField(section, 'faq_items');
    if (!faqValue) return [];

    try {
      const parsed = typeof faqValue === 'string' ? JSON.parse(faqValue) : faqValue;
      return Array.isArray(parsed)
        ? parsed.filter((item) => hasValue(item?.question) || hasValue(item?.answer))
        : [];
    } catch {
      return [];
    }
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
        stripHtml(getField(getSection('hero_section'), 'service_title') || getField(getSection('hero_section'), 'section_title')) ||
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
          url={typeof window !== 'undefined' ? window.location.href : ''}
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

  // WEB DEV / GENERIC PAGE
  const heroSection = getSection('hero_section');
  const whyChooseSection = getSection('why_choose_section');
  const webTextBlockSection = getSection('web_text_block');
  const webStrategySection = getSection('web_strategy_section');
  const servicesGridSection = getSection('services_grid_section');
  const webStaticCardsSection = getSection('web_static_cards');
  const webCampaignsSection = getSection('web_campaigns_section');
  const webLocalSection = getSection('web_local_section');
  const benefitsSection = getSection('benefits_section');
  const webProcessSection = getSection('web_process_section');
  const webFoundationSection = getSection('web_foundation_section');
  const webFaqSection = getSection('web_faq_section');
  const ctaSection = getSection('cta_section');

  const features = getCardItems(whyChooseSection);
  const serviceItems = [
    ...getCardItems(servicesGridSection),
    ...getCardItems(webStaticCardsSection),
  ];
  const benefitItems = getCardItems(benefitsSection);
  const processItems = getCardItems(webProcessSection);
  const faqItems = parseFaqItems(webFaqSection);
  const strategyPoints = getLineItems(getField(webStrategySection, 'right_points'));
  const campaignPoints = getLineItems(getField(webCampaignsSection, 'points'));
  const foundationPoints = getLineItems(getField(webFoundationSection, 'points'));
  const campaignsImage = getImageUrl(getField(webCampaignsSection, 'image')) || getAssetPath('/images/ppc-campaigns-img.png');
  const localImage = getImageUrl(getField(webLocalSection, 'image')) || getAssetPath('/images/ppc-marketing-img.png');
  const foundationImage = getImageUrl(getField(webFoundationSection, 'image')) || getAssetPath('/images/ppc-campaigns-img.png');

  const sectionHasFields = (section, fieldKeys) =>
    fieldKeys.some((key) => hasValue(getField(section, key)));

  const renderSectionTitle = (value) => {
    if (!hasValue(value)) return null;
    if (String(value).includes('<')) {
      return <div className="sub-h2" dangerouslySetInnerHTML={{ __html: value }} />;
    }
    return <div className="sub-h2"><h2>{value}</h2></div>;
  };

  const renderCardTitle = (value) => {
    if (!hasValue(value)) return null;
    if (String(value).includes('<')) {
      return <div dangerouslySetInnerHTML={{ __html: value }} />;
    }
    return <h4>{value}</h4>;
  };

  const renderRichText = (value, className = 'disc') =>
    hasValue(value) ? (
      <div className={className} dangerouslySetInnerHTML={{ __html: value }} />
    ) : null;

  const TickIcon = () => (
    <span className="tick-icon">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect width="24" height="24" rx="12" fill="#31A347" />
        <path d="M7.47656 12.0468L10.3325 14.9027C10.3749 14.9451 10.4324 14.9689 10.4923 14.9689C10.5523 14.9689 10.6098 14.9451 10.6522 14.9027L16.5239 9.03101" stroke="white" strokeWidth="1.2" />
      </svg>
    </span>
  );

  const renderPointList = (items) =>
    items.length > 0 ? (
      <ul className="seo-benefits-list">
        {items.map((item, index) => (
          <li key={`${item}-${index}`}>
            <TickIcon />
            <span className="list-text">{item}</span>
          </li>
        ))}
      </ul>
    ) : null;

  return (
    <>
      <SEO
        title={metaData?.meta_title || ''}
        description={metaData?.meta_description || ''}
          url={typeof window !== 'undefined' ? window.location.href : ''}
      />

      {(hasValue(getField(heroSection, 'section_title')) || hasValue(getField(whyChooseSection, 'section_description'))) && (
        <section className="bussiness-block define_float ppc-digital-section web-developement-digital-section built-for-louisville-sec">
          <div className="container">
            <div className="heading-wrapper text-center">
              {renderSectionTitle(getField(heroSection, 'section_title'))}
            </div>
          </div>
          <div className="container">
            <div className="business-inner-grid ppc-inner-grid seo-high-quality-grid">
              <div className="left-img-col-td image-wrapper">
                <img src={getImageUrl(getField(whyChooseSection, 'section_image')) || getAssetPath('/images/seo-service-img.png')} alt="service" />
              </div>
              <div className="ryt-content-td">
                {renderRichText(getField(whyChooseSection, 'section_description'))}
                <div className="main-btn-all">
                  <a className="awesome-btn" href="/contact">
                    <span className="btn-text">Start Your Website Project</span>
                    <span className="btn-icon">
                      <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                        <path d="M0.74932 11.6218L11.3559 1.01522M11.3559 1.01522L3.13581 0.750059M11.3559 1.01522L11.6211 9.23534" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </a>
                </div>
              </div>
            </div>
            {features.length > 0 && (
              <div className="why-choose-ppc-box-wrapper ppc-campaigns-offer-box web-development-box-wrapper d-none">
                <div className="ppc-campaigns-offer-left">
                  {features.slice(0, 2).map((item, index) => (
                    <div key={index} className="why-choose-ppc-box white-box">
                      {renderCardTitle(item.title)}
                      {renderRichText(item.description)}
                    </div>
                  ))}
                </div>
                <div className="ppc-campaigns-offer-right">
                  {features.slice(2).map((item, index) => (
                    <div key={index} className="why-choose-ppc-box white-box">
                      {renderCardTitle(item.title)}
                      {renderRichText(item.description)}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {sectionHasFields(webTextBlockSection, ['title', 'description']) && (
        <section className="bussiness-block define_float local-business-sec bg-grey m-b-zero">
          <div className="container">
            <div className="heading-wrapper">
              {renderSectionTitle(getField(webTextBlockSection, 'title'))}
            </div>
            <div className="bottom-content-td">
              {renderRichText(getField(webTextBlockSection, 'description'), 'disp-blk disc')}
            </div>
          </div>
        </section>
      )}

      {(sectionHasFields(webStrategySection, ['title', 'left_description']) || strategyPoints.length > 0) && (
        <section className="bussiness-block define_float seo-strategy-section bg-white built-for-louisville-sec">
          <div className="container">
            <div className="heading-wrapper text-center heading-container-sm">
              {renderSectionTitle(getField(webStrategySection, 'title'))}
            </div>
          </div>
          <div className="container">
            <div className="business-inner-grid commitment-inner-grid seo-strategy-grid seo-high-quality-grid">
              <div className="left-content-td">
                {renderRichText(getField(webStrategySection, 'left_description'), 'disp-blk disc')}
              </div>
              {strategyPoints.length > 0 && (
                <div className="ryt-content-td white-box">
                  <div className="disp-blk disc">
                    <h3>{getField(webStrategySection, 'right_title') || 'Our website design approach focuses on:'}</h3>
                    {renderPointList(strategyPoints)}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {serviceItems.length > 0 && (
        <section className="bussiness-block define_float ppc-strategy-section why-choose-ppc-section web-development-services-section bg-grey">
          <div className="container">
            <div className="heading-wrapper text-center heading-container-sm">
              {renderSectionTitle(getField(servicesGridSection, 'section_title'))}
              {renderRichText(getField(servicesGridSection, 'section_description'))}
            </div>
            <div className="why-choose-ppc-box-wrapper web-development-services-box-wrapper">
              {serviceItems.map((item, index) => (
                <div key={index} className="why-choose-ppc-box white-box">
                  {renderCardTitle(item.title)}
                  {renderRichText(item.description)}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {sectionHasFields(webCampaignsSection, ['title', 'description', 'points', 'bottom_description', 'image']) && (
        <section className="bussiness-block define_float ppc-campaigns-section p-b-zero">
          <div className="container">
            <div className="business-inner-grid ppc-campaigns-grid reverse-grid">
              {campaignsImage && (
                <div className="left-img-col-td image-wrapper">
                  <img src={campaignsImage} alt={stripHtml(getField(webCampaignsSection, 'title')) || 'Website strategy'} />
                </div>
              )}
              <div className="ryt-content-td">
                {renderSectionTitle(getField(webCampaignsSection, 'title'))}
                {renderRichText(getField(webCampaignsSection, 'description'), 'disp-blk disc')}
                {(campaignPoints.length > 0 || hasValue(getField(webCampaignsSection, 'bottom_description'))) && (
                  <div className="disp-blk">
                    {campaignPoints.length > 0 && (
                      <div className="white-box">
                        {renderPointList(campaignPoints)}
                      </div>
                    )}
                    {renderRichText(getField(webCampaignsSection, 'bottom_description'), 'disp-blk disc')}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {sectionHasFields(webLocalSection, ['title', 'description', 'image']) && (
        <section className="bussiness-block define_float seo-high-quality-section ppc-marketing-section bg-grey web-dev-icon built-for-louisville-sec">
          <div className="container">
            <div className="business-inner-grid commitment-inner-grid seo-strategy-grid seo-high-quality-grid">
              {localImage && (
                <div className="left-content-td">
                  <div className="image-wrapper">
                    <img src={localImage} alt={stripHtml(getField(webLocalSection, 'title')) || 'Local web development'} />
                  </div>
                </div>
              )}
              <div className="ryt-content-td">
                <div className="disp-blk">
                  {renderSectionTitle(getField(webLocalSection, 'title'))}
                  {renderRichText(getField(webLocalSection, 'description'))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {benefitItems.length > 0 && (
        <section className="bussiness-block define_float ppc-digital-section web-developement-digital-section web-developement-benefits-section our-paids-section">
          <div className="container">
            <div className="heading-wrapper text-center">
              {renderSectionTitle(getField(benefitsSection, 'section_title'))}
            </div>
          </div>
          <div className="container">
            <div className="why-choose-ppc-box-wrapper ppc-campaigns-offer-box web-development-box-wrapper web-development-benefits-box-wrapper ppc-strategy-grid">
              {benefitItems.map((item, index) => (
                <div key={index} className="why-choose-ppc-box web-development-benefits-box white-box">
                  {renderCardTitle(item.title)}
                  {renderRichText(item.description)}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {processItems.length > 0 && (
        <section className="bussiness-block define_float ppc-strategy-section why-choose-ppc-section web-development-services-section bg-grey">
          <div className="container">
            <div className="heading-wrapper text-center heading-container-sm">
              {renderSectionTitle(getField(webProcessSection, 'section_title') || getField(webProcessSection, 'title') || 'Our Website Design and Development Process')}
            </div>
            <div className="why-choose-ppc-box-wrapper web-development-services-box-wrapper">
              {processItems.map((item, index) => (
                <div key={index} className="why-choose-ppc-box white-box">
                  {renderCardTitle(item.title)}
                  {renderRichText(item.description)}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {sectionHasFields(webFoundationSection, ['title', 'description', 'points', 'bottom_description', 'image']) && (
        <section className="bussiness-block define_float ppc-campaigns-section p-b-zero web-dev-col-sec">
          <div className="container">
            <div className="business-inner-grid ppc-campaigns-grid reverse-grid">
              {foundationImage && (
                <div className="left-img-col-td image-wrapper">
                  <img src={foundationImage} alt={stripHtml(getField(webFoundationSection, 'title')) || 'Website growth foundation'} />
                </div>
              )}
              <div className="ryt-content-td">
                {renderSectionTitle(getField(webFoundationSection, 'title'))}
                {renderRichText(getField(webFoundationSection, 'description'), 'disp-blk disc')}
                {(foundationPoints.length > 0 || hasValue(getField(webFoundationSection, 'bottom_description'))) && (
                  <div className="disp-blk">
                    {foundationPoints.length > 0 && (
                      <div className="white-box">
                        <h3>{getField(webFoundationSection, 'points_title') || 'A strong website can support:'}</h3>
                        {renderPointList(foundationPoints)}
                      </div>
                    )}
                    {renderRichText(getField(webFoundationSection, 'bottom_description'), 'disp-blk disc')}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {faqItems.length > 0 && (
        <section className="bussiness-block define_float faq-section">
          <div className="container">
            <div className="bottom-blog-form faq-section">
              <div className="faq-outer-wrapper" style={{ marginTop: '40px', marginBottom: '40px' }}>
                <h3 style={{ marginBottom: '20px' }}>
                  {getField(webFaqSection, 'title') || 'Frequently Asked Questions'}
                </h3>
                <div className="accordion faq-inner">
                  {faqItems.map((item, index) => (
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
                              <svg width="35" height="35" viewBox="0 0 35 35" fill="none">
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
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {ctaSection && (
        <section className="bussiness-block define_float rank-higher-section ready-to-work-sec giving-back-bottom-joinus-sec">
          <div className="container">
            <div className="rank-higher-wrapper">
              <div className="rank-higher-inner-content">
                <div className="rank-higher-heading-blk rank-block">
                  {renderSectionTitle(getField(ctaSection, 'section_title'))}
                </div>
                <div className="rank-higher-content rank-block">
                  {renderRichText(getField(ctaSection, 'section_description'))}
                </div>
              </div>
              {getField(ctaSection, 'button_text') && (
                <div className="main-btn-all more-news-btn">
                  <a className="awesome-btn grey-border" href={getField(ctaSection, 'button_url') || '/contact'}>
                    <span className="btn-text">{getField(ctaSection, 'button_text')}</span>
                    <span className="btn-icon">
                      <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M0.74932 11.6218L11.3559 1.01522M11.3559 1.01522L3.13581 0.750059M11.3559 1.01522L11.6211 9.23534" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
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
