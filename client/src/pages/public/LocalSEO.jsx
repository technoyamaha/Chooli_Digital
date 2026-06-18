import { useEffect, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import SEO from '../../components/common/SEO'
import { getAssetPath } from '../../utils/assetPath'

const serviceCards = [
  {
    title: 'Google Business Profile',
    description:
      'We help improve the details, categories, services, photos, posts, and signals that support stronger map visibility.',
  },
  {
    title: 'Local Keyword Strategy',
    description:
      'We focus your content around the searches people use when they are looking for nearby businesses like yours.',
  },
  {
    title: 'Location Page Content',
    description:
      'We create useful local pages that explain who you serve, where you serve them, and why your business is a smart choice.',
  },
  {
    title: 'Reviews and Reputation',
    description:
      'We help you build a clearer review strategy so customers see recent, relevant proof before they contact you.',
  },
  {
    title: 'Local Citations',
    description:
      'We clean up and align your business name, address, phone number, and website across trusted local directories.',
  },
  {
    title: 'Tracking and Reporting',
    description:
      'We connect local SEO work to real visibility, calls, direction requests, form fills, and website traffic.',
  },
]

const localAreas = [
  'Louisville, KY',
  'Jeffersonville, IN',
  'New Albany, IN',
  'Clarksville, IN',
  'Sellersburg, IN',
  'Southern Indiana',
]

const processSteps = [
  'Audit your website, Google Business Profile, reviews, and local listings.',
  'Identify the local keywords and service areas that matter most.',
  'Improve the on-page content, map signals, and technical foundation.',
  'Track local visibility, calls, leads, and the work completed each month.',
]

const faqItems = [
  {
    question: 'What is local SEO?',
    answer:
      'Local SEO improves how your business appears when people nearby search for your services on Google Search and Google Maps.',
  },
  {
    question: 'How long does local SEO take?',
    answer:
      'Most businesses need consistent work over several months. The timeline depends on your market, competition, website, review profile, and existing local signals.',
  },
  {
    question: 'Do I need local SEO if I already have a website?',
    answer:
      'Yes, if customers search locally for what you offer. Your website and Google Business Profile should work together so searchers can find, trust, and contact you.',
  },
  {
    question: 'Can local SEO help service-area businesses?',
    answer:
      'Yes. Local SEO can support businesses that serve customers at their homes, offices, job sites, or other local locations.',
  },
]

const CheckIcon = () => (
  <span className="tick-icon" aria-hidden="true">
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="24" height="24" rx="12" fill="#31A347" />
      <path
        d="M7.47656 12.0468L10.3325 14.9027C10.3749 14.9451 10.4324 14.9689 10.4923 14.9689C10.5523 14.9689 10.6098 14.9451 10.6522 14.9027L16.5239 9.03101"
        stroke="white"
        strokeWidth="1.2"
      />
    </svg>
  </span>
)

const ArrowIcon = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 13 13"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M0.74932 11.6218L11.3559 1.01522M11.3559 1.01522L3.13581 0.750059M11.3559 1.01522L11.6211 9.23534"
      stroke="white"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

const FaqArrowIcon = () => (
  <span className="faq-arrow-icon" aria-hidden="true">
    <svg
      width="35"
      height="35"
      viewBox="0 0 35 35"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M17.5 2.08685e-07C22.1413 2.64032e-07 26.5925 1.84374 29.8744 5.12563C33.1563 8.40752 35 12.8587 35 17.5C35 22.1413 33.1563 26.5925 29.8744 29.8744C26.5925 33.1563 22.1413 35 17.5 35C12.8587 35 8.40752 33.1563 5.12563 29.8744C1.84375 26.5925 1.53339e-07 22.1413 2.08685e-07 17.5C2.64032e-07 12.8587 1.84375 8.40752 5.12563 5.12563C8.40752 1.84374 12.8587 1.53339e-07 17.5 2.08685e-07ZM9.84375 16.4063C9.55367 16.4063 9.27547 16.5215 9.07035 16.7266C8.86523 16.9317 8.75 17.2099 8.75 17.5C8.75 17.7901 8.86523 18.0683 9.07035 18.2734C9.27547 18.4785 9.55367 18.5938 9.84375 18.5938L22.5159 18.5938L17.8194 23.2881C17.614 23.4935 17.4986 23.7721 17.4986 24.0625C17.4986 24.3529 17.614 24.6315 17.8194 24.8369C18.0248 25.0423 18.3033 25.1576 18.5938 25.1576C18.8842 25.1576 19.1627 25.0423 19.3681 24.8369L25.9306 18.2744C26.0325 18.1728 26.1133 18.0521 26.1684 17.9192C26.2236 17.7863 26.252 17.6439 26.252 17.5C26.252 17.3561 26.2236 17.2137 26.1684 17.0808C26.1133 16.9479 26.0325 16.8272 25.9306 16.7256L19.3681 10.1631C19.1627 9.95775 18.8842 9.84237 18.5938 9.84237C18.3033 9.84237 18.0248 9.95775 17.8194 10.1631C17.614 10.3685 17.4986 10.6471 17.4986 10.9375C17.4986 11.2279 17.614 11.5065 17.8194 11.7119L22.5159 16.4063L9.84375 16.4063Z"
        fill="#F07027"
      />
    </svg>
  </span>
)

const LocalSEO = () => {
  const { setBannerTitle } = useOutletContext() || {}
  const [openFaq, setOpenFaq] = useState(0)

  useEffect(() => {
    if (setBannerTitle) {
      setBannerTitle('Local SEO')
    }
  }, [setBannerTitle])

  return (
    <div className="local-seo-page">
      <SEO
        title="Local SEO Services | Chooli Digital Marketing"
        description="Local SEO services for Louisville and Southern Indiana businesses that want better Google Maps visibility, local rankings, calls, and leads."
        image={getAssetPath('/images/seo-service-img.png')}
        url={typeof window !== 'undefined' ? window.location.href : ''}
      />

      <section className="bussiness-block define_float seo-service-section local-seo-intro">
        <div className="container">
          <div className="heading-wrapper text-center">
            <h2 className="sub-h2">
              Local SEO That Helps Nearby Customers Find You
            </h2>
          </div>
        </div>
        <div className="botm-aset-col">
          <img src={getAssetPath('/images/graphic-ast-ryt.webp')} alt="" />
        </div>
        <div className="container">
          <div className="business-inner-grid">
            <div className="left-img-col-td image-wrapper">
              <img
                src={getAssetPath('/images/seo-service-img.png')}
                alt="Local SEO strategy workspace"
              />
            </div>
            <div className="ryt-content-td">
              <h2 className="sub-h2">
                Show Up Where Local Decisions Happen
              </h2>
              <div className="disp-blk disc">
                <p>
                  Local search is often the moment a customer is ready to call,
                  book, visit, or compare nearby options. Chooli helps local
                  businesses improve their visibility in Google Search, Google
                  Maps, and the places customers use to decide who to trust.
                </p>
                <p>
                  We focus on practical SEO work that supports phone calls,
                  form fills, direction requests, and qualified local traffic.
                </p>
              </div>
              <ul className="seo-benefits-list local-seo-checklist">
                <li>
                  <CheckIcon />
                  <span className="list-text">Improve Google Maps visibility</span>
                </li>
                <li>
                  <CheckIcon />
                  <span className="list-text">Strengthen local service pages</span>
                </li>
                <li>
                  <CheckIcon />
                  <span className="list-text">Track calls, leads, and rankings</span>
                </li>
              </ul>
              <div className="main-btn-all">
                <a className="awesome-btn" href="/contact">
                  <span className="btn-text">Get Local SEO Help</span>
                  <span className="btn-icon">
                    <ArrowIcon />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bussiness-block define_float seo-strategy-section local-seo-why bg-grey">
        <div className="container">
          <div className="heading-wrapper text-center heading-container-sm">
            <h2 className="sub-h2">Why Local SEO Matters</h2>
          </div>
        </div>
        <div className="container">
          <div className="business-inner-grid commitment-inner-grid seo-strategy-grid">
            <div className="left-content-td">
              <div className="disp-blk disc">
                <h3>Being nearby is not enough if customers cannot find you.</h3>
                <div>
                  <p>
                    Strong local SEO helps Google understand what you do, where
                    you operate, and why your business should appear for
                    relevant nearby searches.
                  </p>
                  <p>
                    The goal is simple: make it easier for qualified customers
                    to find your business and take the next step.
                  </p>
                </div>
              </div>
            </div>
            <div className="ryt-content-td white-box">
              <div className="disp-blk disc">
                <h4>Local SEO can help with:</h4>
                <ul className="seo-benefits-list">
                  <li>
                    <CheckIcon />
                    <span className="list-text">More visibility in map results</span>
                  </li>
                  <li>
                    <CheckIcon />
                    <span className="list-text">Better rankings for city and service searches</span>
                  </li>
                  <li>
                    <CheckIcon />
                    <span className="list-text">Clearer trust signals from reviews and listings</span>
                  </li>
                  <li>
                    <CheckIcon />
                    <span className="list-text">More calls, website visits, and direction requests</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bussiness-block define_float ppc-strategy-section why-choose-ppc-section local-seo-services">
        <div className="container">
          <div className="heading-wrapper text-center heading-container-sm">
            <h2 className="sub-h2">What We Improve</h2>
          </div>
          <div className="why-choose-ppc-box-wrapper local-seo-card-grid">
            {serviceCards.map((card, index) => (
              <div className="why-choose-ppc-box white-box local-seo-card" key={card.title}>
                <span className="local-seo-card-index">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h4>{card.title}</h4>
                <p className="disc">{card.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bussiness-block define_float ppc-campaigns-section local-seo-process bg-grey">
        <div className="container">
          <div className="business-inner-grid ppc-campaigns-grid reverse-grid">
            <div className="left-img-col-td image-wrapper">
              <img
                src={getAssetPath('/images/seo-digital-img.png')}
                alt="Digital marketing reports and local SEO planning"
              />
            </div>
            <div className="ryt-content-td">
              <h2 className="sub-h2">A Clear Local SEO Plan</h2>
              <div className="disp-blk disc">
                <p>
                  Local SEO works best when the foundation is clear, the work is
                  consistent, and the results are measured. We keep the process
                  understandable so you know what is changing and why it matters.
                </p>
              </div>
              <div className="white-box">
                <ol className="local-seo-process-list">
                  {processSteps.map((step, index) => (
                    <li key={step}>
                      <span>{index + 1}</span>
                      <p>{step}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bussiness-block define_float local-business-sec local-seo-areas">
        <div className="container">
          <div className="heading-wrapper">
            <h2 className="sub-h2">
              Built for Louisville and Southern Indiana Businesses
            </h2>
          </div>
          <div className="bottom-content-td">
            <div className="disp-blk disc">
              <p>
                Chooli helps local businesses improve search visibility across
                Louisville, Southern Indiana, and surrounding communities.
              </p>
            </div>
            <ul className="local-seo-area-list">
              {localAreas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bussiness-block define_float rank-higher-section local-seo-cta">
        <div className="container">
          <div className="rank-higher-wrapper">
            <div className="rank-higher-inner-content">
              <div className="rank-higher-heading-blk rank-block">
                <h2 className="sub-h2">Ready to Be Found Locally?</h2>
              </div>
              <div className="rank-higher-content rank-block disc">
                <p>
                  If your local visibility feels inconsistent or hard to track,
                  we can help you build a clearer plan for rankings, maps,
                  calls, and leads.
                </p>
              </div>
            </div>
            <div className="main-btn-all more-news-btn">
              <a className="awesome-btn grey-border" href="/contact">
                <span className="btn-text">Start Your Local SEO Strategy</span>
                <span className="btn-icon">
                  <ArrowIcon />
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bussiness-block define_float faq-section-seo local-seo-faq">
        <div className="container">
          <div className="bottom-blog-form faq-section">
            <div className="faq-outer-wrapper">
              <h3>Local SEO FAQs</h3>
              <div className="accordion faq-inner">
                {faqItems.map((item, index) => (
                  <div key={item.question} className="card faq-card-box">
                    <div className="card-header faq-head">
                      <h2 className="mb-0">
                        <button
                          className="btn btn-link btn-block faq-btn"
                          type="button"
                          onClick={() => setOpenFaq(openFaq === index ? null : index)}
                          aria-expanded={openFaq === index}
                        >
                          {item.question}
                          <FaqArrowIcon />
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
    </div>
  )
}

export default LocalSEO
