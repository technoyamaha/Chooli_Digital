import { Link } from 'react-router-dom'
import PropTypes from 'prop-types'
import { getAssetPath } from '../../utils/assetPath'

const ClimbingSection = ({
  title = "Let's Start Climbing That Mountain Together",
  description = '',
  ctaText = "Get Started",
  ctaLink = "/contact",
  backgroundImage = '/images/chooli/everst-img.png'
}) => {
  return (
    <section className="lets-start-blk define_float">
      <div className="main-bg-img">
        <img src={getAssetPath(backgroundImage)} alt="bg-img" />
      </div>
      <div className="container">
        <div className="lets-start-blk-content">
          <div className="left-col">
            <div className="sub-h2" dangerouslySetInnerHTML={{ __html: title }} />
            <div className="main-btn-all">
              <Link to={ctaLink} className="awesome-btn">
                <span className="btn-text">{ctaText}</span>
                <span className="btn-icon">
                  <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0.74932 11.6218L11.3559 1.01522M11.3559 1.01522L3.13581 0.750059M11.3559 1.01522L11.6211 9.23534" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              </Link>
            </div>
          </div>
          <div className="ryt-col">
            <div className="disp-blk" dangerouslySetInnerHTML={{ __html: description || `
              <p class="disc">
                Ready to take your business to the next level? At Chooli Digital Marketing, we're committed to helping small businesses in Louisville thrive with transparent, effective digital marketing solutions. Whether you need SEO, PPC or Web Development, our team is here to deliver real results that make a difference.
              </p>
              <p class="disc">
                With our affordable pricing, fast turnaround times and dedication to your success, you can trust us to be the partner you need.
              </p>
              <p class="disc">
                <span class="bold">Contact us today</span> to schedule a free consultation or submit the form below. Let's start driving more leads and growing your business—together!
              </p>
            ` }} />
          </div>
        </div>
      </div>
    </section>
  )
}

ClimbingSection.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  ctaText: PropTypes.string,
  ctaLink: PropTypes.string,
  backgroundImage: PropTypes.string
}

export default ClimbingSection
