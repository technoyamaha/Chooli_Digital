import { useNavigate } from 'react-router-dom'
import PropTypes from 'prop-types'
import styles from './ServiceCard.module.css'

const ServiceCard = ({ service, isActive, stepNumber, onReadMore }) => {
  const navigate = useNavigate()

  const handleReadMore = () => {
    if (onReadMore) {
      onReadMore(service.id)
    } else if (service.slug) {
      navigate(`/services/${service.slug}`)
    }
  }

  const renderIcon = () => {
    if (!service.icon) return null

    // Check if icon is an SVG string
    if (typeof service.icon === 'string' && service.icon.includes('<svg')) {
      return (
        <div 
          className={styles.iconSvg}
          dangerouslySetInnerHTML={{ __html: service.icon }}
        />
      )
    }

    // Otherwise treat as image path
    return <img src={service.icon} alt={service.title} />
  }

  return (
    <div 
      className={`${styles.serviceCard} ${isActive ? styles.active : ''}`}
      data-step={stepNumber}
    >
      <div className={styles.iconBox}>
        <div className={styles.serviceIcon}>
          {renderIcon()}
        </div>
        <div className={styles.iconContent}>
          <h3 className={styles.title}>{service.title}</h3>
          <p className={styles.text}>{service.description}</p>
        </div>
      </div>
      <div className={styles.iconFooter}>
        <div className={styles.iconTags}>
          {service.tags && service.tags.map((tag, index) => (
            <span key={index} className={styles.tag}>
              {tag}
            </span>
          ))}
          <button 
            className={styles.readMoreBtn}
            onClick={handleReadMore}
            aria-label={`Read more about ${service.title}`}
          >
            Read more
          </button>
        </div>
      </div>
    </div>
  )
}

ServiceCard.propTypes = {
  service: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    icon: PropTypes.string,
    tags: PropTypes.arrayOf(PropTypes.string),
    slug: PropTypes.string.isRequired
  }).isRequired,
  isActive: PropTypes.bool,
  stepNumber: PropTypes.number,
  onReadMore: PropTypes.func
}

ServiceCard.defaultProps = {
  isActive: false,
  stepNumber: 1
}

export default ServiceCard
