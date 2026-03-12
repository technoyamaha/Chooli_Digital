import { useNavigate } from 'react-router-dom'
import PropTypes from 'prop-types'

const ServiceCard = ({ service, isActive, stepNumber, onReadMore }) => {
  const navigate = useNavigate()

  const handleReadMore = () => {
    if (onReadMore) {
      onReadMore(service.id)
    } else if (service.slug) {
      navigate(`/services/${service.slug}`)
    }
  }

  const readMoreUrl = service.slug ? `/services/${service.slug}` : '#'

  return (
    <>
      <div className="icon-box">
        {/* Visible icon in the card */}
        <div className="icon service-icon">
          {service.icon && (
            <div dangerouslySetInnerHTML={{ __html: service.icon }} />
          )}
        </div>
        <div className="icon-content">
          <h2 className="title" dangerouslySetInnerHTML={{ __html: service.title }} />
          <p className="text" dangerouslySetInnerHTML={{ __html: service.description }} />
        </div>
      </div>
      <div className="icon-footer">
        <div className="icon-tags">
          {service.tags && service.tags.map((tag, index) => (
            <span key={index} href="#" className="" dangerouslySetInnerHTML={{ __html: tag }} />
          ))}
          <a 
            href={readMoreUrl}
            className="read-more-tbn"
            onClick={(e) => {
              e.preventDefault()
              handleReadMore()
            }}
          >
            Read more
          </a>
        </div>
      </div>
    </>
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
