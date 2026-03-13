import { useState, useEffect } from 'react'
import { useOutletContext } from 'react-router-dom'
import api from '../../services/api'
import Loading from '../../components/common/Loading'
import SEO from '../../components/common/SEO'

const Services = () => {
  const { setBannerTitle } = useOutletContext() || {}
  const [servicesData, setServicesData] = useState(null)
  const [metaData, setMetaData] = useState({ meta_title: '', meta_description: '' })
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('tab-content-1')

  useEffect(() => {
    fetchServicesData()
  }, [])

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

  return (
    <>
      <SEO 
        title={metaData.meta_title}
        description={metaData.meta_description}
        url={window.location.href}
      />
      
      {/* SEO Service Section */}
      <section className="bussiness-block define_float seo-service-section">
        <div className="container">
          <div className="heading-wrapper text-center">
            <div className="sub-h2" dangerouslySetInnerHTML={{ 
              __html: getFieldValue(heroSection, 'service_title') || 'SEO Services in Louisville' 
            }} />
          </div>
        </div>
        <div className="botm-aset-col">
          <img src="images/chooli/graphic-ast-ryt.png" alt="img" />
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
              <div className="sub-h2" dangerouslySetInnerHTML={{ 
                __html: getFieldValue(subHeadingSection, 'sub_title') || 'Expert SEO Marketing Services' 
              }} />
              <div className="disp-blk disc" dangerouslySetInnerHTML={{ 
                __html: getFieldValue(subHeadingSection, 'sub_description') || '<p>Our SEO services help your business grow.</p>' 
              }} />
            </div>
          </div>
        </div>
      </section>

      {/* SEO Strategy Section */}
      <section className="bussiness-block define_float seo-strategy-section bg-grey">
        <div className="container">
          <div className="heading-wrapper text-center heading-container-sm">
            <div className="sub-h2" dangerouslySetInnerHTML={{ 
              __html: getFieldValue(strategySection, 'section_title') || 'How Our SEO Strategies Drive Results' 
            }} />
            <div className="disc" dangerouslySetInnerHTML={{ 
              __html: getFieldValue(strategySection, 'section_description') || '' 
            }} />
          </div>
        </div>

        <div className="container">
          <div className="business-inner-grid commitment-inner-grid seo-strategy-grid">
            <div className="left-content-td">
              <div className="disp-blk disc">
                <h3 dangerouslySetInnerHTML={{ __html: getFieldValue(strategySection, 'left_title') || 'What is SEO?' }} />
                <div dangerouslySetInnerHTML={{ 
                  __html: getFieldValue(strategySection, 'left_description') || '' 
                }} />
              </div>
            </div>
            <div className="ryt-content-td white-box">
              <div className="disp-blk disc">
                <h4 dangerouslySetInnerHTML={{ __html: getFieldValue(strategySection, 'benefits_title') || 'Benefits of SEO include:' }} />
                <ul className="seo-benefits-list">
                  {[1, 2, 3].map(num => {
                    const benefit = getFieldValue(strategySection, `benefit_${num}`)
                    if (!benefit) return null
                    const [title, ...desc] = benefit.split(':')
                    return (
                      <li key={num}>
                        <span className="tick-icon">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect width="24" height="24" rx="12" fill="#31A347" />
                            <path d="M7.47656 12.0468L10.3325 14.9027C10.3749 14.9451 10.4324 14.9689 10.4923 14.9689C10.5523 14.9689 10.6098 14.9451 10.6522 14.9027L16.5239 9.03101" stroke="white" strokeWidth="1.2" />
                          </svg>
                        </span>
                        <span className="list-text">
                          <strong>{title}:</strong> {desc.join(':')}
                        </span>
                      </li>
                    )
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
          <div className="heading-wrapper text-center">
            <div className="sub-h2" dangerouslySetInnerHTML={{ 
              __html: getFieldValue(tabsSection, 'services_tabs_title') || 'Our Comprehensive SEO Services' 
            }} />
            <div className="disc" dangerouslySetInnerHTML={{ 
              __html: getFieldValue(tabsSection, 'services_tabs_description') || '' 
            }} />
          </div>
          <div className="seo-services-tab-wrapper">
            <nav className="seo-services-nav">
              <div className="nav nav-tabs seo-service-nav-tabs" id="nav-tab" role="tablist">
                {getFieldValue(tabsSection, 'tab_1_title') && (
                  <button 
                    className={`nav-link ${activeTab === 'tab-content-1' ? 'active' : ''}`} 
                    id="tab-1" 
                    type="button" 
                    role="tab"
                    onClick={() => setActiveTab('tab-content-1')}
                  >
                    {getFieldValue(tabsSection, 'tab_1_title')}
                  </button>
                )}
                {getFieldValue(tabsSection, 'tab_2_title') && (
                  <button 
                    className={`nav-link ${activeTab === 'tab-content-2' ? 'active' : ''}`} 
                    id="tab-2" 
                    type="button" 
                    role="tab"
                    onClick={() => setActiveTab('tab-content-2')}
                  >
                    {getFieldValue(tabsSection, 'tab_2_title')}
                  </button>
                )}
                {getFieldValue(tabsSection, 'tab_3_title') && (
                  <button 
                    className={`nav-link ${activeTab === 'tab-content-3' ? 'active' : ''}`} 
                    id="tab-3" 
                    type="button" 
                    role="tab"
                    onClick={() => setActiveTab('tab-content-3')}
                  >
                    {getFieldValue(tabsSection, 'tab_3_title')}
                  </button>
                )}
                {getFieldValue(tabsSection, 'tab_4_title') && (
                  <button 
                    className={`nav-link ${activeTab === 'tab-content-4' ? 'active' : ''}`} 
                    id="tab-4" 
                    type="button" 
                    role="tab"
                    onClick={() => setActiveTab('tab-content-4')}
                  >
                    {getFieldValue(tabsSection, 'tab_4_title')}
                  </button>
                )}
                {getFieldValue(tabsSection, 'tab_5_title') && (
                  <button 
                    className={`nav-link ${activeTab === 'tab-content-5' ? 'active' : ''}`} 
                    id="tab-5" 
                    type="button" 
                    role="tab"
                    onClick={() => setActiveTab('tab-content-5')}
                  >
                    {getFieldValue(tabsSection, 'tab_5_title')}
                  </button>
                )}
              </div>
            </nav>
            <div className="tab-content seo-service-tab-content">
              {getFieldValue(tabsSection, 'tab_1_description') && (
                <div className={`tab-pane fade ${activeTab === 'tab-content-1' ? 'show active' : ''}`} id="tab-content-1" role="tabpanel">
                  <div className="seo-service-tab-inner-box-wrapper">
                    <div className="left-content-td seo-inner-tab-content-left">
                      <div className="disp-blk disc" dangerouslySetInnerHTML={{ __html: getFieldValue(tabsSection, 'tab_1_description') }} />
                    </div>
                    <div className="ryt-content-td seo-inner-tab-content-right">
                      <div className="image-wrapper">
                        <img src={getImageUrl(getFieldValue(tabsSection, 'tab_1_image'), '/images/chooli/tab-img.png')} alt="tab" />
                      </div>
                    </div>
                  </div>
                </div>
              )}
              {getFieldValue(tabsSection, 'tab_2_description') && (
                <div className={`tab-pane fade ${activeTab === 'tab-content-2' ? 'show active' : ''}`} id="tab-content-2" role="tabpanel">
                  <div className="seo-service-tab-inner-box-wrapper">
                    <div className="left-content-td seo-inner-tab-content-left">
                      <div className="disp-blk disc" dangerouslySetInnerHTML={{ __html: getFieldValue(tabsSection, 'tab_2_description') }} />
                    </div>
                    <div className="ryt-content-td seo-inner-tab-content-right">
                      <div className="image-wrapper">
                        <img src={getImageUrl(getFieldValue(tabsSection, 'tab_2_image'), '/images/chooli/blog-small1.png')} alt="tab" />
                      </div>
                    </div>
                  </div>
                </div>
              )}
              {getFieldValue(tabsSection, 'tab_3_description') && (
                <div className={`tab-pane fade ${activeTab === 'tab-content-3' ? 'show active' : ''}`} id="tab-content-3" role="tabpanel">
                  <div className="seo-service-tab-inner-box-wrapper">
                    <div className="left-content-td seo-inner-tab-content-left">
                      <div className="disp-blk" dangerouslySetInnerHTML={{ __html: getFieldValue(tabsSection, 'tab_3_description') }} />
                    </div>
                    <div className="ryt-content-td seo-inner-tab-content-right">
                      <div className="image-wrapper">
                        <img src={getImageUrl(getFieldValue(tabsSection, 'tab_3_image'), '/images/chooli/blog-img.png')} alt="tab" />
                      </div>
                    </div>
                  </div>
                </div>
              )}
              {getFieldValue(tabsSection, 'tab_4_description') && (
                <div className={`tab-pane fade ${activeTab === 'tab-content-4' ? 'show active' : ''}`} id="tab-content-4" role="tabpanel">
                  <div className="seo-service-tab-inner-box-wrapper">
                    <div className="left-content-td seo-inner-tab-content-left">
                      <div className="disp-blk" dangerouslySetInnerHTML={{ __html: getFieldValue(tabsSection, 'tab_4_description') }} />
                    </div>
                    <div className="ryt-content-td seo-inner-tab-content-right">
                      <div className="image-wrapper">
                        <img src={getImageUrl(getFieldValue(tabsSection, 'tab_4_image'), '/images/chooli/blog-small1.png')} alt="tab" />
                      </div>
                    </div>
                  </div>
                </div>
              )}
              {getFieldValue(tabsSection, 'tab_5_description') && (
                <div className={`tab-pane fade ${activeTab === 'tab-content-5' ? 'show active' : ''}`} id="tab-content-5" role="tabpanel">
                  <div className="seo-service-tab-inner-box-wrapper">
                    <div className="left-content-td seo-inner-tab-content-left">
                      <div className="disp-blk" dangerouslySetInnerHTML={{ __html: getFieldValue(tabsSection, 'tab_5_description') }} />
                    </div>
                    <div className="ryt-content-td seo-inner-tab-content-right">
                      <div className="image-wrapper">
                        <img src={getImageUrl(getFieldValue(tabsSection, 'tab_5_image'), '/images/chooli/blog-small2.png')} alt="tab" />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="bussiness-block define_float seo-high-quality-section bg-grey">
        <div className="container">
          <div className="heading-wrapper text-center heading-container-sm">
            <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getFieldValue(reviewsSection, 'section_title') }} />
          </div>
        </div>
        <div className="container">
          <div className="business-inner-grid commitment-inner-grid seo-strategy-grid seo-high-quality-grid">
            <div className="left-content-td">
              <div className="disp-blk disc">
                <h3 dangerouslySetInnerHTML={{ __html: getFieldValue(reviewsSection, 'left_title') }} />
                <div dangerouslySetInnerHTML={{ __html: getFieldValue(reviewsSection, 'left_description') }} />
              </div>
              <div className="seo-review-bottom-content">
                <div className="ryt-content-td seo-review-bottom">
                  <div className="disp-blk disc">
                    <div className="white-box">
                      <ul className="seo-benefits-list">
                        {parsePoints(getFieldValue(reviewsSection, 'left_points')).map((point, idx) => {
                          const [title, ...desc] = point.split(':')
                          return (
                            <li key={idx}>
                              <span className="tick-icon">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect width="24" height="24" rx="12" fill="#31A347" /><path d="M7.47656 12.0468L10.3325 14.9027C10.3749 14.9451 10.4324 14.9689 10.4923 14.9689C10.5523 14.9689 10.6098 14.9451 10.6522 14.9027L16.5239 9.03101" stroke="white" strokeWidth="1.2" /></svg>
                              </span>
                              <span className="list-text"><strong>{title}:</strong>{desc.join(':')}</span>
                            </li>
                          )
                        })}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="ryt-content-td">
              <div className="disp-blk"><p className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(reviewsSection, 'right_title') }} /></div>
              <div className="disp-blk disc">
                <div className="white-box">
                  <ul className="seo-benefits-list">
                    {parsePoints(getFieldValue(reviewsSection, 'right_points')).map((point, idx) => {
                      const [title, ...desc] = point.split(':')
                      return (
                        <li key={idx}>
                          <span className="tick-icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect width="24" height="24" rx="12" fill="#31A347" /><path d="M7.47656 12.0468L10.3325 14.9027C10.3749 14.9451 10.4324 14.9689 10.4923 14.9689C10.5523 14.9689 10.6098 14.9451 10.6522 14.9027L16.5239 9.03101" stroke="white" strokeWidth="1.2" /></svg>
                          </span>
                          <span className="list-text"><strong>{title}:</strong>{desc.join(':')}</span>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              </div>
              <div className="disp-blk disc" dangerouslySetInnerHTML={{ __html: getFieldValue(reviewsSection, 'right_description') }} />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="bussiness-block define_float seo-comprehensive-section seo-digital-marketing-section">
        <div className="container">
          <div className="heading-wrapper text-center">
            <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getFieldValue(whyChooseSection, 'section_title') }} />
            <div className="disc" dangerouslySetInnerHTML={{ __html: getFieldValue(whyChooseSection, 'section_description') }} />
          </div>
          <div className="seo-digital-wrapper">
            <div className="seo-digital-left-box">
              <div className="image-wrapper">
                <img 
                  src={getImageUrl(getFieldValue(whyChooseSection, 'left_image'), '/images/chooli/seo-digital-img.png')} 
                  alt="seo-digital" 
                />
              </div>
            </div>
            <div className="seo-digital-middle-box">
              <ul className="seo-benefits-list">
                {parsePoints(getFieldValue(whyChooseSection, 'points')).map((point, idx) => {
                  const [title, ...desc] = point.split(':')
                  return (
                    <li key={idx}>
                      <span className="tick-icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect width="24" height="24" rx="12" fill="#31A347" /><path d="M7.47656 12.0468L10.3325 14.9027C10.3749 14.9451 10.4324 14.9689 10.4923 14.9689C10.5523 14.9689 10.6098 14.9451 10.6522 14.9027L16.5239 9.03101" stroke="white" strokeWidth="1.2" /></svg>
                      </span>
                      <span className="list-text"><strong>{title}:</strong>{desc.join(':')}</span>
                    </li>
                  )
                })}
              </ul>
            </div>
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

      {/* CTA Section */}
      <section className="bussiness-block define_float rank-higher-section ">
        <div className="container">
          <div className="rank-higher-wrapper">
            <div className="rank-higher-inner-content">
              <div className="rank-higher-heading-blk rank-block">
                <div className="sub-h2" dangerouslySetInnerHTML={{ __html: getFieldValue(ctaSection, 'cta_title') || 'Ready to Rank Higher?' }} />
              </div>
              <div className="rank-higher-content rank-block disc">
                <div dangerouslySetInnerHTML={{ __html: getFieldValue(ctaSection, 'cta_description') }} />
              </div>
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
    </>
  )
}

export default Services
