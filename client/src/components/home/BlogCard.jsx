import { useNavigate } from 'react-router-dom'
import PropTypes from 'prop-types'
import styles from './BlogCard.module.css'

const BlogCard = ({ post, variant = 'large' }) => {
  const navigate = useNavigate()

  const handleReadMore = (e) => {
    e.preventDefault()
    navigate(`/blog/${post.slug}`)
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    const options = { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }
    return date.toLocaleDateString('en-US', options)
  }

  // Get the full image URL
  const getImageUrl = (imagePath) => {
    if (!imagePath) return '/placeholder-image.jpg'
    if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
      return imagePath
    }
    const baseUrl = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5001'
    return `${baseUrl}${imagePath}`
  }

  return (
    <div className={`${styles.newsItem} ${variant === 'small' ? styles.small : styles.large}`}>
      <div className={styles.newsImg}>
        <img 
          src={getImageUrl(post.featuredImage)} 
          alt={post.title}
          loading="lazy"
          onError={(e) => {
            e.target.src = '/placeholder-image.jpg'
          }}
        />
      </div>
      <div className={styles.newsContent}>
        <div className={styles.readingTiming}>
          <span>Read Time</span>
          <span className={styles.blnk}></span>
          <span>{post.readTime}</span>
        </div>
        <div className={styles.newsHeading}>
          <h3>{post.title}</h3>
        </div>
        <div className={styles.newsBtmBlk}>
          <span className={styles.dateTimeCol}>
            {formatDate(post.createdAt)}
          </span>
          <a 
            className={styles.readMore} 
            href={`/blog/${post.slug}`}
            onClick={handleReadMore}
            aria-label={`Read more about ${post.title}`}
          >
            Read more
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0.74932 11.6218L11.3559 1.01522M11.3559 1.01522L3.13581 0.750059M11.3559 1.01522L11.6211 9.23534" stroke="#F07027" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>
    </div>
  )
}

BlogCard.propTypes = {
  post: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    featuredImage: PropTypes.string.isRequired,
    slug: PropTypes.string.isRequired,
    createdAt: PropTypes.string.isRequired,
    readTime: PropTypes.string.isRequired
  }).isRequired,
  variant: PropTypes.oneOf(['large', 'small'])
}

export default BlogCard
