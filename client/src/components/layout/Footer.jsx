import { Link, useLocation } from 'react-router-dom'
import { getAssetPath } from '../../utils/assetPath'
import { hasDisplayContent } from '../../utils/flexiblePage'

const Footer = ({
  logo = '/images/footer-logo.svg',
  contactInfo = {
    address: '',
    phone: '812-987-7007',
    email: 'support@choolidigitalmarketing.com'
  },
  socialLinks = [],
  footerNavigation = [],
  copyrightText = 'Designed by Chooli Digital Marketing',
  preFooterCtaText,
  preFooterCtaButtonText,
  preFooterCtaButtonUrl,
  showPreFooterCta = true,
  variant = 'default',
}) => {
  const location = useLocation()
  const currentYear = new Date().getFullYear()

  if (variant === 'landing') {
    return (
      <footer className="landing-copyright-sec define_float bg-grey" role="contentinfo">
        <div className="container">
          <p className="disc">{copyrightText} {currentYear}</p>
        </div>
      </footer>
    )
  }

  const isContactPage = location.pathname === '/contact'
  const ctaText = hasDisplayContent(preFooterCtaText)
    ? preFooterCtaText
    : "Let's start driving more leads and growing your business—together!"
  const ctaButtonText = preFooterCtaButtonText?.trim() || "Let's Get Started!"
  const ctaButtonUrl = preFooterCtaButtonUrl?.trim() || '/contact'
  const ctaHref = isContactPage && ctaButtonUrl === '/contact' ? '#contact-form' : ctaButtonUrl
  const apiBase = import.meta.env.VITE_API_URL?.replace(/\/api\/?$/, '') || 'http://localhost:5001'
  const ctaHtml = ctaText.replaceAll('src="/uploads/', `src="${apiBase}/uploads/`)

  // Get logo URL - handle uploaded images
  const getLogoUrl = () => {
    if (!logo) return '/images/footer-logo.svg'
    if (logo.startsWith('/uploads/')) {
      return `${import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5001'}${logo}`
    }
    return getAssetPath(logo)
  }

  return (
    <footer className="site-footer define_float" role="contentinfo">
      {/* Top CTA Section */}
      {showPreFooterCta && <div className="top-grid-main">
        <div className="container">
          <div className="top-inner-col">
            <div className="left-content">
              <div className="pre-footer-cta-text" dangerouslySetInnerHTML={{ __html: ctaHtml }} />
            </div>
            <div className="center-img">
              <img src={getAssetPath('/images/foot.svg')} alt="icon" />
            </div>
            <div className="ryt-btn">
              <div className="main-btn-all more-news-btn">
                <a href={ctaHref} className="awesome-btn">
                  <span className="btn-text">{ctaButtonText}</span>
                  <span className="btn-icon" aria-hidden="true">
                    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M0.74932 11.6218L11.3559 1.01522M11.3559 1.01522L3.13581 0.750059M11.3559 1.01522L11.6211 9.23534" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>}

      {/* Bottom Footer Section */}
      <div className="footer-botom-grid">
        <div className="container">
          <div className="footer-inner-btm-col">
            {/* Left Column */}
            <div className="left-col-footer">
              {/* Logo and Description */}
              <div className="top-col">
                <div className="footer-logo">
                  <Link to="/" aria-label="Home">
                    <img src={getLogoUrl()} alt="Site Logo" />
                  </Link>
                </div>
                <div className="footer-disc">
                  <p>Traversing the ups and downs of digital marketing to reach the mountain top together</p>
                </div>
              </div>

              {/* Contact Details */}
              <div className="footer-contact-details">
                {/* Phone */}
                {contactInfo.phone && (
                  <div className="contact-list">
                    <p>Phone</p>
                    <div className="call-btn">
                      <a href={`tel:${contactInfo.phone}`} aria-label={`Call us at ${contactInfo.phone}`}>
                        <span className="icon" aria-hidden="true">
                          <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M7.04317 1C7.73382 1 10.4964 7.21583 10.4964 7.90648C10.4964 9.28778 8.42447 10.6691 7.73382 12.0504C7.04317 13.4317 8.42447 14.813 9.80577 16.1943C10.3445 16.733 12.5684 18.9569 13.9497 18.2662C15.331 17.5756 16.7122 15.5036 18.0935 15.5036C18.7842 15.5036 25 18.2662 25 18.9569C25 21.7194 22.9281 23.7914 20.8561 24.482C18.7842 25.1727 17.4029 25.1727 14.6403 24.482C11.8777 23.7914 9.80577 23.1007 6.35252 19.6475C2.89928 16.1943 2.20863 14.1223 1.51799 11.3597C0.827338 8.59713 0.827338 7.21583 1.51799 5.14389C2.20863 3.07194 4.28058 1 7.04317 1Z" stroke="#17376A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M15.332 6.58154C16.2437 7.00975 17.0725 7.58989 17.7631 8.29435C18.4399 8.97119 19.0063 9.78615 19.4207 10.6702" stroke="#17376A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M16.7109 1.34619C18.6586 1.85727 20.399 2.86562 21.7803 4.24691C23.1478 5.62821 24.1561 7.35483 24.6534 9.28865" stroke="#17376A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </span>
                        {contactInfo.phone}
                      </a>
                    </div>
                  </div>
                )}

                {/* Email */}
                {contactInfo.email && (
                  <div className="contact-list">
                    <p>E-mail address</p>
                    <div className="call-btn">
                      <a href={`mailto:${contactInfo.email}`} aria-label={`Email us at ${contactInfo.email}`}>
                        <span className="icon" aria-hidden="true">
                          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M5.50077 8.5L3.67379 9.71949C2.36281 10.5925 1.70731 11.029 1.35182 11.695C0.996323 12.3625 0.999323 13.1454 1.00532 14.7099C1.01132 16.5969 1.02932 18.5169 1.07732 20.4609C1.19282 25.0733 1.24982 27.3788 2.9463 29.0738C4.64128 30.7687 6.97826 30.8287 11.6522 30.9457C14.5512 31.0182 17.4516 31.0182 20.3506 30.9457C25.0246 30.8287 27.3615 30.7702 29.0565 29.0738C30.7515 27.3788 30.81 25.0733 30.9255 20.4609C30.9735 18.5169 30.9915 16.5969 30.9975 14.7114C31.002 13.1454 31.005 12.3625 30.6495 11.6965C30.2955 11.029 29.64 10.5925 28.329 9.71949L26.5005 8.5" stroke="#17376A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M1 13L11.3694 19.2219C13.6254 20.5749 14.7533 21.2499 15.9998 21.2499C17.2463 21.2499 18.3743 20.5749 20.6303 19.2204L30.9997 13" stroke="#17376A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M5.5 15.9998V6.99993C5.5 4.17096 5.5 2.75798 6.37899 1.87899C7.25798 1 8.67096 1 11.4999 1H20.4998C23.3288 1 24.7418 1 25.6208 1.87899C26.4998 2.75798 26.4998 4.17096 26.4998 6.99993V15.9998M12.9999 12.9999H18.9998M12.9999 6.99993H18.9998" stroke="#17376A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </span>
                        {contactInfo.email}
                      </a>
                    </div>
                  </div>
                )}
              </div>

              {/* Copyright and Social Links */}
              <div className="footer-copyright-blok">
                <span>{copyrightText} {currentYear}</span>
                <span className="blnk" aria-hidden="true"></span>
                {socialLinks.length > 0 && (
                  <span>
                    Follow Us: {' '}
                    {socialLinks.map((link, index) => (
                      <span key={index} className='black'>
                        {index > 0 && ', '}
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="black"
                          aria-label={`Follow us on ${link.platform}`}
                        >
                          {link.platform}
                        </a>
                      </span>
                    ))}
                  </span>
                )}
              </div>
            </div>

            {/* Right Column - Navigation */}
            <div className="ryt-col-footer">
              <div className="footer-links">
                <nav aria-label="Footer navigation">
                  <ul>
                    {footerNavigation.map((item, index) => (
                      <li key={index}>
                        <Link to={item.href}>{item.label}</Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
