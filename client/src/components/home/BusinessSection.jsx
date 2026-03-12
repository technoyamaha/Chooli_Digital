import { useNavigate } from 'react-router-dom'

const BusinessSection = ({
  title,
  paragraphs,
  ctaText,
  ctaLink,
  image,
  decorativeImage
}) => {
  const navigate = useNavigate()

  const handleCtaClick = () => {
    if (ctaLink) {
      // Check if it's an external link
      if (ctaLink.startsWith('http://') || ctaLink.startsWith('https://')) {
        window.location.href = ctaLink
      } else {
        navigate(ctaLink)
      }
    }
  }

  return (
    <section className="bussiness-block define_float">
      {decorativeImage && (
        <div className="botm-aset-col">
          <img src={decorativeImage} alt="" />
        </div>
      )}
      <div className="container">
        <div className="business-inner-grid">
          <div className="left-img-col-td">
            <img src={image} alt="Business" />
          </div>
          <div className="ryt-content-td">
            {title && (
              <div
                className="sub-h2"
                dangerouslySetInnerHTML={{ __html: title }}
              />
            )}
            <div className="disp-blk">
              {paragraphs && paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="disc"
                  dangerouslySetInnerHTML={{ __html: paragraph }}
                />
              ))}
            </div>
            {ctaText && (
              <div className="main-btn-all more-news-btn">
                <button
                  onClick={handleCtaClick}
                  className="awesome-btn"
                >
                  <span className="btn-text">{ctaText}</span>
                  <span className="btn-icon">
                    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M0.74932 11.6218L11.3559 1.01522M11.3559 1.01522L3.13581 0.750059M11.3559 1.01522L11.6211 9.23534" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default BusinessSection
