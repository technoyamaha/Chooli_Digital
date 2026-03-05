import { useEffect } from 'react'
import { useOutletContext } from 'react-router-dom'

const Services = () => {
  const { setBannerTitle } = useOutletContext() || {}

  useEffect(() => {
    if (setBannerTitle) {
      setBannerTitle('SEO Service')
    }
  }, [setBannerTitle])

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
