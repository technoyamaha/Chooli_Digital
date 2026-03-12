import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'
import { getAssetPath } from '../../utils/assetPath'

const Banner = ({ 
  title = 'Chooli Digital Marketing',
  description = 'Traversing the ups and downs of digital marketing to reach the mountain top together',
  ctaText = "Let's Get Started!",
  ctaLink = '/contact',
  backgroundImage = 'images/main-banner.png',
  showCta = true
}) => {
  
  return (
    <section className="site-main-banner define_float">
      <div className="banner-mina-img">
        <img src={backgroundImage} alt="banner" />
      </div>
      <div className="container">
        {/* <div className="banner-content"> */}
        <div className={`banner-content ${!location.pathname.includes("chooli") ? "about-banner-content" : ""}`}>
          {title && <h1 dangerouslySetInnerHTML={{ __html: title }} />}
          {showCta && (
            <div className="main-btn">
              <Link to={ctaLink} className="awesome-btn">
                <span className="btn-text">{ctaText}</span>
                <span className="btn-icon">
                  <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0.74932 11.6218L11.3559 1.01522M11.3559 1.01522L3.13581 0.750059M11.3559 1.01522L11.6211 9.23534" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              </Link>
            </div>
          )}
          {description && (
            <div className="banner-dis">
              <div dangerouslySetInnerHTML={{ __html: description }} />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

Banner.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  ctaText: PropTypes.string,
  ctaLink: PropTypes.string,
  backgroundImage: PropTypes.string,
  showCta: PropTypes.bool
}

export default Banner
