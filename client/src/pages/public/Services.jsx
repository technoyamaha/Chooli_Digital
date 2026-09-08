import { useState, useEffect } from 'react'
import { useOutletContext } from 'react-router-dom'
import api from '../../services/api'
import Loading from '../../components/common/Loading'
import SEO from '../../components/common/SEO'
import { useInitialData } from '../../context/InitialDataContext'

// FAQ accordion for SEO page
const SeoFaqSection = ({ faqItems }) => {
  const [openFaq, setOpenFaq] = useState(null)
  return (
    <section className="bussiness-block define_float faq-section-seo">
      <div className="container">
        <div class="bottom-blog-form faq-section">

        <div className="faq-outer-wrapper" style={{ marginTop: '40px', marginBottom: '40px' }}>
          <h3 style={{ marginBottom: '20px' }}>Frequently Asked Questions</h3>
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
              </div>
            ))}
          </div>
        </div>
        </div>
      </div>
    </section>
  )
}

const Services = () => {
  const initialData = useInitialData()
  const initialServices = initialData.route?.type === 'services' ? initialData.route : null
  const { setBannerTitle } = useOutletContext() || {}
  const [servicesData, setServicesData] = useState(initialServices?.servicesData || null)
  const [metaData, setMetaData] = useState(initialServices?.metaData || { meta_title: '', meta_description: '' })
  const [loading, setLoading] = useState(!initialServices)
  const [activeTab, setActiveTab] = useState('tab-content-1')

  useEffect(() => {
    if (initialServices) return
    fetchServicesData()
  }, [initialServices])

  const fetchServicesData = async () => {
    try {
      setLoading(true)
      const response = await api.get('/services-page')
      setServicesData(response.data.data)
      
      // Set meta data from API response
      if (response.data.meta) {
        setMetaData({
          meta_title: response.data.meta.meta_title || 'SEO Services | Chooli Digital Marketing',
          meta_description: response.data.meta.meta_description || 'Expert SEO services to boost your business'
        })
      }
      
      // Set banner title to just "SEO Service" (short title for banner)
      if (setBannerTitle) {
        setBannerTitle('SEO Service')
      }
    } catch (err) {
      console.error('Error fetching services data:', err)
      if (setBannerTitle) {
        setBannerTitle('SEO Service')
      }
    } finally {
      setLoading(false)
    }
  }

  // Helper to get section by key
  const getSection = (sectionKey) => {
    return servicesData?.find(section => section.section_key === sectionKey)
  }

  // Helper to get field value
  const getFieldValue = (section, fieldKey) => {
    const field = section?.fields?.find(f => f.field_key === fieldKey)
    return field?.field_value || ''
  }

  const hasValue = (value) => {
    if (!value) return false
    return String(value)
      .replace(/<p><br><\/p>/g, '')
      .replace(/<br\s*\/?>/g, '')
      .replace(/&nbsp;/g, ' ')
      .replace(/<[^>]*>/g, '')
      .trim().length > 0
  }

  // Strips trailing empty <p><br></p> and <p></p> tags from rich text HTML
  const cleanHtml = (value) => {
    if (!value) return ''
    return String(value)
      .replace(/(<p>(\s|&nbsp;)*<br\s*\/?>(\s|&nbsp;)*<\/p>\s*)+$/gi, '')
      .replace(/(<p>(\s|&nbsp;)*<\/p>\s*)+$/gi, '')
      .trim()
  }

  // Helper to parse points (newline separated)
  const parsePoints = (pointsString) => {
    if (!pointsString) return []
    return pointsString.split('\n').filter(p => p.trim())
  }

  // Helper to get image URL (handles blob URLs and uploaded images)
  const getImageUrl = (imageValue, fallbackImage) => {
    if (!imageValue || imageValue.startsWith('blob:')) {
      return fallbackImage
    }
    if (imageValue.startsWith('/uploads/')) {
      return `${import.meta.env.VITE_API_URL.replace('/api', '')}${imageValue}`
    }
    return imageValue
  }

  if (loading) {
    return <Loading />
  }

  // Get all sections
  const heroSection = getSection('hero_section')
  const subHeadingSection = getSection('services_sub_heading')
  const strategySection = getSection('seo_strategy_section')
  const tabsSection = getSection('services_tabs_section')
  const reviewsSection = getSection('reviews_content_section')
  const whyChooseSection = getSection('why_choose_section')
  const ctaSection = getSection('cta_section')
const subTitle = getFieldValue(subHeadingSection, 'sub_title');
  return (
    <>
      <SEO 
        title={metaData.meta_title}
        description={metaData.meta_description}
        url={typeof window !== 'undefined' ? window.location.href : ''}
      />
      
      {/* SEO Service Section */}
      <section className="bussiness-block define_float seo-service-section ">
        <div className="container">
          {hasValue(getFieldValue(heroSection, 'service_title') || 'SEO Services in Louisville') && (
            <div className="heading-wrapper text-center">
              <div className="sub-h2" dangerouslySetInnerHTML={{ 
                __html: getFieldValue(heroSection, 'service_title') || 'SEO Services in Louisville' 
              }} />
            </div>
          )}
        </div>
        <div className="botm-aset-col">
          <img src="images/graphic-ast-ryt.webp" alt="img" />
        </div>
        <div className="container">
          <div className="business-inner-grid">
            <div className="left-img-col-td image-wrapper">
              <img 
                src={getImageUrl(getFieldValue(subHeadingSection, 'sub_image'), '/images/chooli/seo-service-img.png')} 
                alt="img" 
              />
            </div>
            <div className="ryt-content-td">
              {hasValue(subTitle) && (
                <div
                  className="sub-h2"
                  dangerouslySetInnerHTML={{ __html: cleanHtml(subTitle) }}
                />
              )}
              {hasValue(getFieldValue(subHeadingSection, 'sub_description') || '<p>Our SEO services help your business grow.</p>') && (
                <div className="disp-blk disc" dangerouslySetInnerHTML={{ 
                  __html: cleanHtml(getFieldValue(subHeadingSection, 'sub_description') || '<p>Our SEO services help your business grow.</p>') 
                }} />
              )}
              {(getFieldValue(subHeadingSection, 'sub_button_text') || getFieldValue(subHeadingSection, 'sub_button_url')) && (
                <div className="main-btn-all">
                  <a className="awesome-btn" href={getFieldValue(subHeadingSection, 'sub_button_url') || '/contact'}>
                    <span className="btn-text">{getFieldValue(subHeadingSection, 'sub_button_text') || 'Start Your SEO Strategy'}</span>
                    <span className="btn-icon">
                      <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0.74932 11.6218L11.3559 1.01522M11.3559 1.01522L3.13581 0.750059M11.3559 1.01522L11.6211 9.23534" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg>
                    </span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SEO Strategy Section */}
      <section className="bussiness-block define_float seo-strategy-section bg-grey built-for-louisville-sec">
        <div className="container">
          {(hasValue(getFieldValue(strategySection, 'section_title') || 'How Our SEO Strategies Drive Results') || hasValue(getFieldValue(strategySection, 'section_description'))) && (
            <div className="heading-wrapper text-center heading-container-sm">
              {hasValue(getFieldValue(strategySection, 'section_title') || 'How Our SEO Strategies Drive Results') && (
                <div className="sub-h2" dangerouslySetInnerHTML={{ 
                  __html: getFieldValue(strategySection, 'section_title') || 'How Our SEO Strategies Drive Results' 
                }} />
              )}
              {hasValue(getFieldValue(strategySection, 'section_description')) && (
                <div className="disc" dangerouslySetInnerHTML={{ 
                  __html: cleanHtml(getFieldValue(strategySection, 'section_description')) 
                }} />
              )}
            </div>
          )}
        </div>

        <div className="container">
          <div className="business-inner-grid commitment-inner-grid seo-strategy-grid seo-high-quality-grid">
            <div className="left-content-td">
              <div className="disp-blk disc">
                {hasValue(getFieldValue(strategySection, 'left_title') || 'What is SEO?') && (
                  <h3 dangerouslySetInnerHTML={{ __html: getFieldValue(strategySection, 'left_title') || 'What is SEO?' }} />
                )}
                {hasValue(getFieldValue(strategySection, 'left_description')) && (
                  <div dangerouslySetInnerHTML={{ 
                    __html: cleanHtml(getFieldValue(strategySection, 'left_description')) 
                  }} />
                )}
              </div>
            </div>
            <div className="ryt-content-td white-box test">
              <div className="disp-blk disc">
                {hasValue(getFieldValue(strategySection, 'benefits_title') || 'Benefits of SEO include:') && (
                  <h4 dangerouslySetInnerHTML={{ __html: getFieldValue(strategySection, 'benefits_title') || 'Benefits of SEO include:' }} />
                )}
                <ul className="seo-benefits-list">
                  {strategySection?.fields
                    ?.filter(field => field.field_key.startsWith('benefit_'))
                    ?.sort((a, b) => {
                      const aNum = Number(a.field_key.split('_')[1]);
                      const bNum = Number(b.field_key.split('_')[1]);
                      return aNum - bNum;
                    })
                    ?.map(field => {
                      const benefit = field.field_value;
                      if (!benefit) return null;
                      const [title] = benefit.split(':');
                      return (
                        <li key={field.id}>
                          <span className="tick-icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <rect width="24" height="24" rx="12" fill="#31A347" />
                              <path d="M7.47656 12.0468L10.3325 14.9027C10.3749 14.9451 10.4324 14.9689 10.4923 14.9689C10.5523 14.9689 10.6098 14.9451 10.6522 14.9027L16.5239 9.03101" stroke="white" strokeWidth="1.2" />
                            </svg>
                          </span>
                          <span className="list-text">{title}</span>
                        </li>
                      );
                    })}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Tabs - All tabs dynamic */}
      <section className="bussiness-block define_float seo-comprehensive-section">
        <div className="container">
          {(hasValue(getFieldValue(tabsSection, 'services_tabs_title') || 'Our Comprehensive SEO Services') || hasValue(getFieldValue(tabsSection, 'services_tabs_description'))) && (
            <div className="heading-wrapper text-center">
              {hasValue(getFieldValue(tabsSection, 'services_tabs_title') || 'Our Comprehensive SEO Services') && (
                <div className="sub-h2" dangerouslySetInnerHTML={{ 
                  __html: getFieldValue(tabsSection, 'services_tabs_title') || 'Our Comprehensive SEO Services' 
                }} />
              )}
              {hasValue(getFieldValue(tabsSection, 'services_tabs_description')) && (
                <div className="disc" dangerouslySetInnerHTML={{ 
                  __html: cleanHtml(getFieldValue(tabsSection, 'services_tabs_description')) 
                }} />
              )}
            </div>
          )}
          <div className="seo-services-tab-wrapper">
            <nav className="seo-services-nav">
              <div className="nav nav-tabs seo-service-nav-tabs" id="nav-tab" role="tablist">
                {Array.from({ length: 20 }, (_, i) => i + 1).map(num => {
                  const title = getFieldValue(tabsSection, `tab_${num}_title`)
                  if (!title) return null
                  return (
                    <button
                      key={num}
                      className={`nav-link ${activeTab === `tab-content-${num}` ? 'active' : ''}`}
                      id={`tab-${num}`}
                      type="button"
                      role="tab"
                      onClick={() => setActiveTab(`tab-content-${num}`)}
                    >
                      {title}
                    </button>
                  )
                })}
              </div>
            </nav>
            <div className="tab-content seo-service-tab-content">
              {Array.from({ length: 20 }, (_, i) => i + 1).map(num => {
                const desc = getFieldValue(tabsSection, `tab_${num}_description`)
                if (!desc) return null
                return (
                  <div
                    key={num}
                    className={`tab-pane fade ${activeTab === `tab-content-${num}` ? 'show active' : ''}`}
                    id={`tab-content-${num}`}
                    role="tabpanel"
                  >
                    <div className="seo-service-tab-inner-box-wrapper">
                      <div className="left-content-td seo-inner-tab-content-left">
                        <div className="disp-blk disc" dangerouslySetInnerHTML={{ __html: cleanHtml(desc) }} />
                      </div>
                      <div className="ryt-content-td seo-inner-tab-content-right">
                        <div className="image-wrapper">
                          <img src={getImageUrl(getFieldValue(tabsSection, `tab_${num}_image`), '/images/chooli/tab-img.png')} alt="tab" />
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="bussiness-block define_float seo-high-quality-section bg-grey built-for-louisville-sec">
        <div className="container">
          {hasValue(getFieldValue(reviewsSection, 'section_title')) && (
            <div className="heading-wrapper text-center heading-container-sm">
              <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getFieldValue(reviewsSection, 'section_title') }} />
            </div>
          )}
        </div>
        <div className="container">
          <div className="business-inner-grid commitment-inner-grid seo-strategy-grid seo-high-quality-grid">
            <div className="left-content-td">
              <div className="disp-blk disc">
                {hasValue(getFieldValue(reviewsSection, 'left_title')) && (
                  <div className="disp-blk disc" dangerouslySetInnerHTML={{ __html: cleanHtml(getFieldValue(reviewsSection, 'left_title')) }} />
                )}
                {hasValue(getFieldValue(reviewsSection, 'left_top_description') || getFieldValue(reviewsSection, 'left_description')) && (
                  <div dangerouslySetInnerHTML={{ __html: cleanHtml(getFieldValue(reviewsSection, 'left_top_description') || getFieldValue(reviewsSection, 'left_description')) }} />
                )}
              </div>
              {hasValue(getFieldValue(reviewsSection, 'left_card_points')) && (
                <div className="seo-review-bottom-content">
                  <div className="ryt-content-td seo-review-bottom">
                    <div className="disp-blk disc">
                      <div className="white-box">
                        <div dangerouslySetInnerHTML={{ __html: cleanHtml(getFieldValue(reviewsSection, 'left_card_points')) }} />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div className="ryt-content-td">
              {hasValue(getFieldValue(reviewsSection, 'right_top_description') || getFieldValue(reviewsSection, 'right_title')) && (
                <div className="disp-blk disc" dangerouslySetInnerHTML={{ __html: cleanHtml(getFieldValue(reviewsSection, 'right_top_description') || getFieldValue(reviewsSection, 'right_title')) }} />
              )}
              {hasValue(getFieldValue(reviewsSection, 'right_card_points')) && (
                <div className="disp-blk disc">
                  <div className="white-box">
                    <div dangerouslySetInnerHTML={{ __html: cleanHtml(getFieldValue(reviewsSection, 'right_card_points')) }} />
                  </div>
                </div>
              )}
              {hasValue(getFieldValue(reviewsSection, 'right_bottom_description') || getFieldValue(reviewsSection, 'right_description')) && (
                <div className="disp-blk disc" dangerouslySetInnerHTML={{ __html: cleanHtml(getFieldValue(reviewsSection, 'right_bottom_description') || getFieldValue(reviewsSection, 'right_description')) }} />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="bussiness-block define_float seo-comprehensive-section seo-digital-marketing-section">
        <div className="container">
          {(hasValue(getFieldValue(whyChooseSection, 'section_title')) || hasValue(getFieldValue(whyChooseSection, 'section_description'))) && (
            <div className="heading-wrapper text-center">
              {hasValue(getFieldValue(whyChooseSection, 'section_title')) && (
                <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getFieldValue(whyChooseSection, 'section_title') }} />
              )}
              {hasValue(getFieldValue(whyChooseSection, 'section_description')) && (
                <div className="disc" dangerouslySetInnerHTML={{ __html: cleanHtml(getFieldValue(whyChooseSection, 'section_description')) }} />
              )}
            </div>
          )}
          <div className="seo-digital-wrapper">
            <div className="seo-digital-left-box">
              <div className="image-wrapper">
                <img 
                  src={getImageUrl(getFieldValue(whyChooseSection, 'left_image'), '/images/chooli/seo-digital-img.png')} 
                  alt="seo-digital" 
                />
              </div>
            </div>
            {hasValue(getFieldValue(whyChooseSection, 'points')) && (
              <div className="seo-digital-middle-box">
                <div className="disc" dangerouslySetInnerHTML={{ __html: cleanHtml(getFieldValue(whyChooseSection, 'points')) }} />
              </div>
            )}
            <div className="seo-digital-right-box">
              <div className="image-wrapper">
                <img 
                  src={getImageUrl(getFieldValue(whyChooseSection, 'right_image'), '/images/chooli/seo-digital-small-img.png')} 
                  alt="seo-digital" 
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEO Text Block — Dynamic */}
      {(() => {
        const seoTextSection = getSection('seo_text_block_section')
        const blockTitle = getFieldValue(seoTextSection, 'block_title')
        const blockDescription = getFieldValue(seoTextSection, 'block_description')
        if (!blockTitle && !blockDescription) return null
        return (
          <section className="bussiness-block define_float local-business-sec bg-grey">
            <div className="container">
              {blockTitle && (
                <div className="heading-wrapper">
                  <div className="sub-h2" dangerouslySetInnerHTML={{ __html: blockTitle }} />
                </div>
              )}
              {blockDescription && (
                <div className="bottom-content-td">
                  <div className="disp-blk disc" dangerouslySetInnerHTML={{ __html: blockDescription }} />
                </div>
              )}
            </div>
          </section>
        )
      })()}


      

      {/* CTA Section */}
      <section className="bussiness-block define_float rank-higher-section ready-to-work-sec giving-back-bottom-joinus-sec">
        <div className="container">
          <div className="rank-higher-wrapper">
            <div className="rank-higher-inner-content">
              {hasValue(getFieldValue(ctaSection, 'cta_title') || 'Ready to Rank Higher?') && (
                <div className="rank-higher-heading-blk rank-block">
                  <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getFieldValue(ctaSection, 'cta_title') || 'Ready to Rank Higher?' }} />
                </div>
              )}
              {hasValue(getFieldValue(ctaSection, 'cta_description')) && (
                <div className="rank-higher-content rank-block disc">
                  <div dangerouslySetInnerHTML={{ __html: cleanHtml(getFieldValue(ctaSection, 'cta_description')) }} />
                </div>
              )}
            </div>
            <div className="main-btn-all more-news-btn">
              <a className="awesome-btn grey-border" href={getFieldValue(ctaSection, 'cta_button_url') || '/contact'}>
                <span className="btn-text">{getFieldValue(ctaSection, 'cta_button_text') || 'Get Started'}</span>
                <span className="btn-icon">
                  <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M0.74932 11.6218L11.3559 1.01522M11.3559 1.01522L3.13581 0.750059M11.3559 1.01522L11.6211 9.23534" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SEO Page FAQ */}
      {(() => {
        const seoFaqSection = getSection('seo_faq_section')
        const faqField = seoFaqSection?.fields?.find(f => f.field_key === 'faq_items')
        let faqItems = []
        if (faqField?.field_value) {
          try { faqItems = typeof faqField.field_value === 'string' ? JSON.parse(faqField.field_value) : faqField.field_value } catch { faqItems = [] }
        }
        if (!Array.isArray(faqItems) || faqItems.length === 0) return null
        return <SeoFaqSection faqItems={faqItems} />
      })()}
    </>
  )
}

export default Services
