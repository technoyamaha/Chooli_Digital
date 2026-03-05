import { Link } from 'react-router-dom'
import PropTypes from 'prop-types'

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

  return (
    <div className="news-item">
      <div className="news-img">
        <img
          src={post.featured_image || '/images/news-img.png'}
          alt={post.title}
        />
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
            {formatDate(post.created_at)}
          </span>
          <Link to={`/blog/${post.slug}`} className="read-more">
            Read more
            <img src="/images/orng-arrow.svg" alt="icon" />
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
