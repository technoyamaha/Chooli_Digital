import { useState, useEffect } from 'react'
import { useOutletContext } from 'react-router-dom'
import api from '../../services/api'
import Loading from '../../components/common/Loading'

const Services = () => {
  const { setBannerTitle } = useOutletContext() || {}
  const [servicesData, setServicesData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchServicesData()
  }, [])

  const fetchServicesData = async () => {
    try {
      setLoading(true)
      const response = await api.get('/services-page')
      setServicesData(response.data)
      
      // Set banner title from API if available
      if (setBannerTitle && response.data?.page_title) {
        setBannerTitle(response.data.page_title)
      }
    } catch (err) {
      console.error('Error fetching services data:', err)
      // Set default banner title on error
      if (setBannerTitle) {
        setBannerTitle('SEO Service')
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    // Set default banner title if no API data
    if (setBannerTitle && !servicesData) {
      setBannerTitle('SEO Service')
    }
  }, [setBannerTitle, servicesData])

  if (loading) {
    return <Loading />
  }

  return (
    <>
      {/* SEO Service Section */}
      <section className="bussiness-block define_float seo-service-section">
        <div className="container">
          <div className="heading-wrapper text-center">
            <h2 className="sub-h2">
              <span className="orange">SEO Services</span> in Louisville | Boost Your Business with{' '}
              <span className="orange">Chooli Digital Marketing 123</span>
            </h2>
          </div>
        </div>
        <div className="botm-aset-col">
          <img src="images/graphic-ast-ryt.png" alt="img" />
        </div>
        <div className="container">
          <div className="business-inner-grid">
            <div className="left-img-col-td image-wrapper">
              <img src="images/seo-service-img.png" alt="img" />
            </div>
            <div className="ryt-content-td">
              <h2 className="sub-h2">
                <span className="orange">Expert</span> SEO Marketing Services for Louisville{' '}
                <span className="orange">Business Growth</span>
              </h2>
              <div className="disp-blk">
                <p className="disc">
                  At Chooli Digital Marketing 123, we understand that search engine optimization (SEO) is more than just a
                  tool to improve rankings—it's the cornerstone of online success. As a trusted Louisville SEO company,
                  we specialize in delivering tailored SEO solutions designed to boost online visibility, attract organic
                  traffic, and help businesses achieve measurable growth.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEO Strategy Section */}
      <section className="bussiness-block define_float seo-strategy-section bg-grey">
        <div className="container">
          <div className="heading-wrapper text-center heading-container-sm">
            <h2 className="sub-h2">
              <span className="orange">How</span> Our SEO Strategies Drive Results for{' '}
              <span className="orange">Louisville Businesses</span>
            </h2>
            <p className="disc">
              Effective SEO begins with understanding your unique needs and goals. Our Louisville SEO services combine
              proven strategies, in-depth research, and cutting-edge techniques to ensure your business stands out in a
              competitive digital landscape.
            </p>
          </div>
        </div>

        <div className="container">
          <div className="business-inner-grid commitment-inner-grid seo-strategy-grid">
            <div className="left-content-td">
              <div className="disp-blk">
                <h3>What is SEO and Why is it Important?</h3>
                <p className="disc">
                  Search engine optimization is the process of optimizing your website to rank higher on search engines
                  like Google. This makes it easier for potential customers to find your business when they're searching
                  for products or services you offer.
                </p>
                <p className="disc">
                  SEO is essential because most people start their buying journey with a search engine. Being visible in
                  the search results ensures that your business is seen first, giving you a competitive edge.
                </p>
              </div>
            </div>
            <div className="ryt-content-td white-box">
              <div className="disp-blk">
                <h4>Benefits of SEO include:</h4>
                <ul className="seo-benefits-list">
                  <li>
                    <span className="tick-icon">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect width="24" height="24" rx="12" fill="#31A347" />
                        <path
                          d="M7.47656 12.0468L10.3325 14.9027C10.3749 14.9451 10.4324 14.9689 10.4923 14.9689C10.5523 14.9689 10.6098 14.9451 10.6522 14.9027L16.5239 9.03101"
                          stroke="white"
                          strokeWidth="1.2"
                        />
                      </svg>
                    </span>
                    <span className="list-text">
                      <strong>Increased Online Visibility:</strong> Appear in front of more potential customers.
                    </span>
                  </li>
                  <li>
                    <span className="tick-icon">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect width="24" height="24" rx="12" fill="#31A347" />
                        <path
                          d="M7.47656 12.0468L10.3325 14.9027C10.3749 14.9451 10.4324 14.9689 10.4923 14.9689C10.5523 14.9689 10.6098 14.9451 10.6522 14.9027L16.5239 9.03101"
                          stroke="white"
                          strokeWidth="1.2"
                        />
                      </svg>
                    </span>
                    <span className="list-text">
                      <strong>Improved Website Traffic:</strong> Drive more relevant visitors to your site.
                    </span>
                  </li>
                  <li>
                    <span className="tick-icon">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect width="24" height="24" rx="12" fill="#31A347" />
                        <path
                          d="M7.47656 12.0468L10.3325 14.9027C10.3749 14.9451 10.4324 14.9689 10.4923 14.9689C10.5523 14.9689 10.6098 14.9451 10.6522 14.9027L16.5239 9.03101"
                          stroke="white"
                          strokeWidth="1.2"
                        />
                      </svg>
                    </span>
                    <span className="list-text">
                      <strong>Long-Term Results:</strong> SEO provides sustainable benefits compared to paid ads.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEO Comprehensive Services Tabs Section */}
      <section className="bussiness-block define_float seo-comprehensive-section">
        <div className="container">
          <div className="heading-wrapper text-center">
            <h2 className="sub-h2">
              Our Comprehensive<span className="orange"> SEO Services</span>
            </h2>
            <p className="disc">
              At Chooli Digital Marketing 123, we offer a full range of SEO services tailored to meet the needs of
              businesses in Louisville, KY, and Southern Indiana.
            </p>
          </div>
          <div className="seo-services-tab-wrapper">
            <nav className="seo-services-nav">
              <div className="nav nav-tabs seo-service-nav-tabs" id="nav-tab" role="tablist">
                <button
                  className="nav-link active"
                  id="local-seo-tab"
                  data-toggle="tab"
                  data-target="#local-seo"
                  type="button"
                  role="tab"
                  aria-controls="local-seo"
                  aria-selected="true"
                >
                  Local SEO
                </button>
                <button
                  className="nav-link"
                  id="on-page-tab"
                  data-toggle="tab"
                  data-target="#on-page"
                  type="button"
                  role="tab"
                  aria-controls="on-page"
                  aria-selected="false"
                >
                  On-Page SEO
                </button>
                <button
                  className="nav-link"
                  id="technical-seo-tab"
                  data-toggle="tab"
                  data-target="#technical-seo"
                  type="button"
                  role="tab"
                  aria-controls="technical-seo"
                  aria-selected="false"
                >
                  Technical SEO
                </button>
                <button
                  className="nav-link"
                  id="content-marketing-tab"
                  data-toggle="tab"
                  data-target="#content-marketing"
                  type="button"
                  role="tab"
                  aria-controls="content-marketing"
                  aria-selected="false"
                >
                  Content Marketing
                </button>
                <button
                  className="nav-link"
                  id="link-building-tab"
                  data-toggle="tab"
                  data-target="#link-building"
                  type="button"
                  role="tab"
                  aria-controls="link-building"
                  aria-selected="false"
                >
                  Link Building
                </button>
              </div>
            </nav>
            <div className="tab-content seo-service-tab-content" id="nav-tabContent">
              <div className="tab-pane fade show active" id="local-seo" role="tabpanel" aria-labelledby="local-seo-tab">
                <div className="seo-service-tab-inner-box-wrapper">
                  <div className="left-content-td seo-inner-tab-content-left">
                    <div className="disp-blk">
                      <p className="disc">
                        Local SEO ensures your business appears in search results for nearby customers. Whether you're a
                        small shop or a service-based business, local SEO connects you with customers in your area. Our
                        Local SEO services include:
                      </p>
                    </div>
                    <div className="disp-blk">
                      <ul className="seo-benefits-list">
                        <li>
                          <span className="tick-icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <rect width="24" height="24" rx="12" fill="#31A347" />
                              <path
                                d="M7.47656 12.0468L10.3325 14.9027C10.3749 14.9451 10.4324 14.9689 10.4923 14.9689C10.5523 14.9689 10.6098 14.9451 10.6522 14.9027L16.5239 9.03101"
                                stroke="white"
                                strokeWidth="1.2"
                              />
                            </svg>
                          </span>
                          <span className="list-text">
                            <strong>Google Business Profile Optimization:</strong>Keep your profile accurate, attractive,
                            and engaging to attract local customers.
                          </span>
                        </li>
                        <li>
                          <span className="tick-icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <rect width="24" height="24" rx="12" fill="#31A347" />
                              <path
                                d="M7.47656 12.0468L10.3325 14.9027C10.3749 14.9451 10.4324 14.9689 10.4923 14.9689C10.5523 14.9689 10.6098 14.9451 10.6522 14.9027L16.5239 9.03101"
                                stroke="white"
                                strokeWidth="1.2"
                              />
                            </svg>
                          </span>
                          <span className="list-text">
                            <strong>Localized Content Creation:</strong>Blog posts and landing pages written specifically
                            for your Louisville audience help your business stand out.
                          </span>
                        </li>
                        <li>
                          <span className="tick-icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <rect width="24" height="24" rx="12" fill="#31A347" />
                              <path
                                d="M7.47656 12.0468L10.3325 14.9027C10.3749 14.9451 10.4324 14.9689 10.4923 14.9689C10.5523 14.9689 10.6098 14.9451 10.6522 14.9027L16.5239 9.03101"
                                stroke="white"
                                strokeWidth="1.2"
                              />
                            </svg>
                          </span>
                          <span className="list-text">
                            <strong>Local Citations and Directory Listings:</strong>Ensure your business is consistently
                            listed on directories like Yelp, Yellow Pages, and more.
                          </span>
                        </li>
                        <li>
                          <span className="tick-icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <rect width="24" height="24" rx="12" fill="#31A347" />
                              <path
                                d="M7.47656 12.0468L10.3325 14.9027C10.3749 14.9451 10.4324 14.9689 10.4923 14.9689C10.5523 14.9689 10.6098 14.9451 10.6522 14.9027L16.5239 9.03101"
                                stroke="white"
                                strokeWidth="1.2"
                              />
                            </svg>
                          </span>
                          <span className="list-text">
                            <strong>NAP Consistency:</strong>Maintain consistent Name, Address, and Phone information
                            across all platforms, building trust with search engines and customers alike.
                          </span>
                        </li>
                      </ul>
                    </div>
                    <div className="disp-blk">
                      <p className="disc">
                        Local SEO is crucial because it helps your business compete where it matters most—your local
                        market. If your business isn't visible to people searching for services in Louisville, you're
                        missing out on significant opportunities.
                      </p>
                    </div>
                  </div>
                  <div className="ryt-content-td seo-inner-tab-content-right">
                    <div className="image-wrapper">
                      <img src="images/tab-img.png" alt="tab-img" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="tab-pane fade" id="on-page" role="tabpanel" aria-labelledby="on-page-tab">
                <div className="seo-service-tab-inner-box-wrapper">
                  <div className="left-content-td seo-inner-tab-content-left">
                    <div className="disp-blk">
                      <ul className="seo-benefits-list">
                        <li>
                          <span className="tick-icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <rect width="24" height="24" rx="12" fill="#31A347" />
                              <path
                                d="M7.47656 12.0468L10.3325 14.9027C10.3749 14.9451 10.4324 14.9689 10.4923 14.9689C10.5523 14.9689 10.6098 14.9451 10.6522 14.9027L16.5239 9.03101"
                                stroke="white"
                                strokeWidth="1.2"
                              />
                            </svg>
                          </span>
                          <span className="list-text">
                            <strong>Keyword Optimization:</strong>Strategic placement of relevant keywords throughout your
                            content.
                          </span>
                        </li>
                        <li>
                          <span className="tick-icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <rect width="24" height="24" rx="12" fill="#31A347" />
                              <path
                                d="M7.47656 12.0468L10.3325 14.9027C10.3749 14.9451 10.4324 14.9689 10.4923 14.9689C10.5523 14.9689 10.6098 14.9451 10.6522 14.9027L16.5239 9.03101"
                                stroke="white"
                                strokeWidth="1.2"
                              />
                            </svg>
                          </span>
                          <span className="list-text">
                            <strong>Meta Tags Optimization:</strong>Crafting compelling title tags and meta descriptions.
                          </span>
                        </li>
                        <li>
                          <span className="tick-icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <rect width="24" height="24" rx="12" fill="#31A347" />
                              <path
                                d="M7.47656 12.0468L10.3325 14.9027C10.3749 14.9451 10.4324 14.9689 10.4923 14.9689C10.5523 14.9689 10.6098 14.9451 10.6522 14.9027L16.5239 9.03101"
                                stroke="white"
                                strokeWidth="1.2"
                              />
                            </svg>
                          </span>
                          <span className="list-text">
                            <strong>Content Structure:</strong>Proper use of headers, bullet points, and formatting.
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="ryt-content-td seo-inner-tab-content-right">
                    <div className="image-wrapper">
                      <img src="images/blog-small1.png" alt="tab-img" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="tab-pane fade" id="technical-seo" role="tabpanel" aria-labelledby="technical-seo-tab">
                <div className="seo-service-tab-inner-box-wrapper">
                  <div className="left-content-td seo-inner-tab-content-left">
                    <div className="disp-blk">
                      <p className="disc">
                        Technical SEO ensures your website is optimized for search engine crawlers. We handle site speed,
                        mobile optimization, and structured data to improve your rankings.
                      </p>
                    </div>
                  </div>
                  <div className="ryt-content-td seo-inner-tab-content-right">
                    <div className="image-wrapper">
                      <img src="images/blog-img.png" alt="tab-img" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="tab-pane fade" id="content-marketing" role="tabpanel" aria-labelledby="content-marketing-tab">
                <div className="seo-service-tab-inner-box-wrapper">
                  <div className="left-content-td seo-inner-tab-content-left">
                    <div className="disp-blk">
                      <ul className="seo-benefits-list">
                        <li>
                          <span className="tick-icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <rect width="24" height="24" rx="12" fill="#31A347" />
                              <path
                                d="M7.47656 12.0468L10.3325 14.9027C10.3749 14.9451 10.4324 14.9689 10.4923 14.9689C10.5523 14.9689 10.6098 14.9451 10.6522 14.9027L16.5239 9.03101"
                                stroke="white"
                                strokeWidth="1.2"
                              />
                            </svg>
                          </span>
                          <span className="list-text">
                            <strong>Blog Writing:</strong>Engaging articles that attract and retain visitors.
                          </span>
                        </li>
                        <li>
                          <span className="tick-icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <rect width="24" height="24" rx="12" fill="#31A347" />
                              <path
                                d="M7.47656 12.0468L10.3325 14.9027C10.3749 14.9451 10.4324 14.9689 10.4923 14.9689C10.5523 14.9689 10.6098 14.9451 10.6522 14.9027L16.5239 9.03101"
                                stroke="white"
                                strokeWidth="1.2"
                              />
                            </svg>
                          </span>
                          <span className="list-text">
                            <strong>Service Pages:</strong>Detailed descriptions of your offerings.
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="ryt-content-td seo-inner-tab-content-right">
                    <div className="image-wrapper">
                      <img src="images/blog-small1.png" alt="tab-img" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="tab-pane fade" id="link-building" role="tabpanel" aria-labelledby="link-building-tab">
                <div className="seo-service-tab-inner-box-wrapper">
                  <div className="left-content-td seo-inner-tab-content-left">
                    <div className="disp-blk">
                      <p className="disc">
                        Quality backlinks from authoritative sites boost your credibility and rankings. We build
                        relationships and earn links that matter.
                      </p>
                    </div>
                  </div>
                  <div className="ryt-content-td seo-inner-tab-content-right">
                    <div className="image-wrapper">
                      <img src="images/blog-small2.png" alt="tab-img" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEO High Quality Section */}
      <section className="bussiness-block define_float seo-high-quality-section bg-grey">
        <div className="container">
          <div className="heading-wrapper text-center heading-container-sm">
            <h2 className="sub-h2">
              <span className="orange">The Role</span> of Reviews & High-Quality Content in{' '}
              <span className="orange">SEO</span>
            </h2>
          </div>
        </div>
        <div className="container">
          <div className="business-inner-grid commitment-inner-grid seo-strategy-grid seo-high-quality-grid">
            <div className="left-content-td">
              <div className="disp-blk">
                <h3>Why Reviews Matter</h3>
                <p className="disc">
                  Customer reviews are a powerful way to build trust with both search engines and potential customers.
                  Positive reviews signal to search engines that your business is credible and relevant, improving your
                  rankings. Here's how we help:
                </p>
              </div>
              <div className="seo-review-bottom-content">
                <div className="ryt-content-td seo-review-bottom">
                  <div className="disp-blk">
                    <div className="white-box">
                      <ul className="seo-benefits-list">
                        <li>
                          <span className="tick-icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <rect width="24" height="24" rx="12" fill="#31A347" />
                              <path
                                d="M7.47656 12.0468L10.3325 14.9027C10.3749 14.9451 10.4324 14.9689 10.4923 14.9689C10.5523 14.9689 10.6098 14.9451 10.6522 14.9027L16.5239 9.03101"
                                stroke="white"
                                strokeWidth="1.2"
                              />
                            </svg>
                          </span>
                          <span className="list-text">
                            <strong>Reputation Management:</strong>Monitor and respond to reviews on Google, Yelp, and
                            other platforms to maintain a positive image.
                          </span>
                        </li>
                        <li>
                          <span className="tick-icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <rect width="24" height="24" rx="12" fill="#31A347" />
                              <path
                                d="M7.47656 12.0468L10.3325 14.9027C10.3749 14.9451 10.4324 14.9689 10.4923 14.9689C10.5523 14.9689 10.6098 14.9451 10.6522 14.9027L16.5239 9.03101"
                                stroke="white"
                                strokeWidth="1.2"
                              />
                            </svg>
                          </span>
                          <span className="list-text">
                            <strong>Encourage Positive Reviews:</strong>We design strategies to make it easy for satisfied
                            customers to share their experiences.
                          </span>
                        </li>
                        <li>
                          <span className="tick-icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <rect width="24" height="24" rx="12" fill="#31A347" />
                              <path
                                d="M7.47656 12.0468L10.3325 14.9027C10.3749 14.9451 10.4324 14.9689 10.4923 14.9689C10.5523 14.9689 10.6098 14.9451 10.6522 14.9027L16.5239 9.03101"
                                stroke="white"
                                strokeWidth="1.2"
                              />
                            </svg>
                          </span>
                          <span className="list-text">
                            <strong>Address Negative Reviews:</strong>Handling concerns professionally can turn unhappy
                            customers into loyal advocates.
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="ryt-content-td">
              <div className="disp-blk">
                <p className="disc">Content is at the heart of every SEO strategy. Well-crafted content can:</p>
              </div>
              <div className="disp-blk">
                <div className="white-box">
                  <ul className="seo-benefits-list">
                    <li>
                      <span className="tick-icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <rect width="24" height="24" rx="12" fill="#31A347" />
                          <path
                            d="M7.47656 12.0468L10.3325 14.9027C10.3749 14.9451 10.4324 14.9689 10.4923 14.9689C10.5523 14.9689 10.6098 14.9451 10.6522 14.9027L16.5239 9.03101"
                            stroke="white"
                            strokeWidth="1.2"
                          />
                        </svg>
                      </span>
                      <span className="list-text">
                        <strong>Engage Your Audience:</strong>Keep visitors on your site longer, reducing bounce rates.
                      </span>
                    </li>
                    <li>
                      <span className="tick-icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <rect width="24" height="24" rx="12" fill="#31A347" />
                          <path
                            d="M7.47656 12.0468L10.3325 14.9027C10.3749 14.9451 10.4324 14.9689 10.4923 14.9689C10.5523 14.9689 10.6098 14.9451 10.6522 14.9027L16.5239 9.03101"
                            stroke="white"
                            strokeWidth="1.2"
                          />
                        </svg>
                      </span>
                      <span className="list-text">
                        <strong>Improve Search Engine Rankings:</strong>Search engines prioritize sites with valuable,
                        relevant content.
                      </span>
                    </li>
                    <li>
                      <span className="tick-icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <rect width="24" height="24" rx="12" fill="#31A347" />
                          <path
                            d="M7.47656 12.0468L10.3325 14.9027C10.3749 14.9451 10.4324 14.9689 10.4923 14.9689C10.5523 14.9689 10.6098 14.9451 10.6522 14.9027L16.5239 9.03101"
                            stroke="white"
                            strokeWidth="1.2"
                          />
                        </svg>
                      </span>
                      <span className="list-text">
                        <strong>Drive Conversions:</strong>Informative and persuasive content encourages visitors to take
                        action.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="disp-blk">
                <p className="disc">
                  Whether it's blog posts, service pages, or landing pages, quality content establishes your authority
                  and keeps your audience coming back.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEO Digital Marketing Section */}
      <section className="bussiness-block define_float seo-comprehensive-section seo-digital-marketing-section">
        <div className="container">
          <div className="heading-wrapper text-center">
            <h2 className="sub-h2">
              <span className="orange"> Why Choose </span>Chooli Digital Marketing 123 as Your
              <span className="orange"> Louisville SEO Agency?</span>
            </h2>
            <p className="disc">
              As a Louisville SEO expert, Chooli Digital Marketing 123 is committed to helping businesses succeed online.
              Here's why we're the right partner for your SEO needs:
            </p>
          </div>
          <div className="seo-digital-wrapper">
            <div className="seo-digital-left-box">
              <div className="image-wrapper">
                <img src="images/seo-digital-img.png" alt="seo-digital-img" />
              </div>
            </div>
            <div className="seo-digital-middle-box">
              <ul className="seo-benefits-list">
                <li>
                  <span className="tick-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect width="24" height="24" rx="12" fill="#31A347" />
                      <path
                        d="M7.47656 12.0468L10.3325 14.9027C10.3749 14.9451 10.4324 14.9689 10.4923 14.9689C10.5523 14.9689 10.6098 14.9451 10.6522 14.9027L16.5239 9.03101"
                        stroke="white"
                        strokeWidth="1.2"
                      />
                    </svg>
                  </span>
                  <span className="list-text">
                    <strong>Local Expertise:</strong>We understand the Louisville market and know what works.
                  </span>
                </li>
                <li>
                  <span className="tick-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect width="24" height="24" rx="12" fill="#31A347" />
                      <path
                        d="M7.47656 12.0468L10.3325 14.9027C10.3749 14.9451 10.4324 14.9689 10.4923 14.9689C10.5523 14.9689 10.6098 14.9451 10.6522 14.9027L16.5239 9.03101"
                        stroke="white"
                        strokeWidth="1.2"
                      />
                    </svg>
                  </span>
                  <span className="list-text">
                    <strong>Transparent Pricing:</strong>No hidden fees, just honest and affordable services.
                  </span>
                </li>
                <li>
                  <span className="tick-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect width="24" height="24" rx="12" fill="#31A347" />
                      <path
                        d="M7.47656 12.0468L10.3325 14.9027C10.3749 14.9451 10.4324 14.9689 10.4923 14.9689C10.5523 14.9689 10.6098 14.9451 10.6522 14.9027L16.5239 9.03101"
                        stroke="white"
                        strokeWidth="1.2"
                      />
                    </svg>
                  </span>
                  <span className="list-text">
                    <strong>Proven Results:</strong>Our strategies deliver measurable improvements in traffic and
                    rankings.
                  </span>
                </li>
                <li>
                  <span className="tick-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect width="24" height="24" rx="12" fill="#31A347" />
                      <path
                        d="M7.47656 12.0468L10.3325 14.9027C10.3749 14.9451 10.4324 14.9689 10.4923 14.9689C10.5523 14.9689 10.6098 14.9451 10.6522 14.9027L16.5239 9.03101"
                        stroke="white"
                        strokeWidth="1.2"
                      />
                    </svg>
                  </span>
                  <span className="list-text">
                    <strong>Personalized Service:</strong>We treat your business like our own.
                  </span>
                </li>
              </ul>
            </div>
            <div className="seo-digital-right-box">
              <div className="image-wrapper">
                <img src="images/seo-digital-small-img.png" alt="seo-digital-img" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rank Higher Section */}
      <section className="bussiness-block define_float rank-higher-section">
        <div className="container">
          <div className="rank-higher-wrapper">
            <div className="rank-higher-inner-content">
              <div className="rank-higher-heading-blk rank-block">
                <h2 className="sub-h2">Ready to Rank Higher in Louisville?</h2>
              </div>
              <div className="rank-higher-content rank-block">
                <p className="disc">
                  If you're ready to take your business to the next level, contact Chooli Digital Marketing 123 today. Our
                  expert team is here to provide SEO services in Louisville that drive real results. Let's work together
                  to boost your online presence, attract more local customers, and grow your business.
                </p>
              </div>
            </div>

            <div className="main-btn-all more-news-btn">
              <a className="awesome-btn grey-border" href="/contact">
                <span className="btn-text">Get Started</span>
                <span className="btn-icon">
                  <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M0.74932 11.6218L11.3559 1.01522M11.3559 1.01522L3.13581 0.750059M11.3559 1.01522L11.6211 9.23534"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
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
