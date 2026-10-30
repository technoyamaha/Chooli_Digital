import { Link } from 'react-router-dom'
import PropTypes from 'prop-types'
import { getAssetPath } from '../../utils/assetPath'


const BlogCard = ({ post, featured }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getReadTime = (content) => {
    if (!content) return '4 Minutes'
    const wordsPerMinute = 200
    const wordCount = content.split(/\s+/).length
    const minutes = Math.ceil(wordCount / wordsPerMinute)
    return `${minutes} Minute${minutes !== 1 ? 's' : ''}`
  }

  // Handle image URL - prepend API URL for uploaded images
  const getImageUrl = () => {
    if (post.featuredImage) {
      // If it's an uploaded image, prepend base URL (without /api)
      if (post.featuredImage.startsWith('/uploads/')) {
        const baseUrl = import.meta.env.VITE_API_URL.replace('/api', '')
        return `${baseUrl}${post.featuredImage}`
      }
      return post.featuredImage
    }
    return getAssetPath('/images/news-img.png')
  }

  return (
    <div className="news-item">
      <div className="news-img">
        <Link to={`/blog/${post.slug}`}>
          <img
            src={getImageUrl()}
            alt={post.title}
            loading="lazy"
          />
        </Link>
      </div>
      <div className="news-content">
        <div className="reading-timing">
          <span>Read Time</span>
          <span className="blnk"></span>
          <span>{getReadTime(post.content)}</span>
        </div>
        <div className="news-heading">
          <h3>{post.title}</h3>
        </div>
        <div className="news-btm-blk">
          <span className="date-time-col">
            {formatDate(post.createdAt || post.created_at)}
          </span>
          <Link to={`/blog/${post.slug}`} className="read-more">
            Read more
            <img src={getAssetPath('/images/orng-arrow.svg')} alt="icon" />
          </Link>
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
