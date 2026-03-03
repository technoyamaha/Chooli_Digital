import { useNavigate } from 'react-router-dom'
import Button from '../common/Button'
import styles from './BusinessSection.module.css'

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
    <section className={styles.businessBlock}>
      {decorativeImage && (
        <div className={styles.decorativeCol}>
          <img src={decorativeImage} alt="" />
        </div>
      )}
      <div className={styles.container}>
        <div className={styles.businessGrid}>
          <div className={styles.leftImageCol}>
            <img src={image} alt="Business" />
          </div>
          <div className={styles.rightContentCol}>
            {title && (
              <h2 
                className={styles.subHeading}
                dangerouslySetInnerHTML={{ __html: title }}
              />
            )}
            <div className={styles.paragraphBlock}>
              {paragraphs && paragraphs.map((paragraph, index) => (
                <p 
                  key={index} 
                  className={styles.description}
                  dangerouslySetInnerHTML={{ __html: paragraph }}
                />
              ))}
            </div>
            {ctaText && (
              <div className={styles.buttonWrapper}>
                <Button 
                  variant="primary" 
                  onClick={handleCtaClick}
                  className={styles.ctaButton}
                >
                  <span className={styles.btnText}>{ctaText}</span>
                  <span className={styles.btnIcon}>→</span>
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default BusinessSection
