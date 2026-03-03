import { useNavigate } from 'react-router-dom'
import PropTypes from 'prop-types'
import Button from '../common/Button'
import BlogCard from './BlogCard'
import styles from './BlogSection.module.css'

const BlogSection = ({ title, posts, ctaText, ctaLink }) => {
  const navigate = useNavigate()

  const handleViewAllClick = () => {
    if (ctaLink) {
      // Check if it's an external link
      if (ctaLink.startsWith('http://') || ctaLink.startsWith('https://')) {
        window.location.href = ctaLink
      } else {
        navigate(ctaLink)
      }
    }
  }

  // Check if we have posts to display
  const hasPosts = posts && posts.length > 0

  return (
    <section className={styles.latestNewsBlock}>
      <div className={styles.container}>
        <div className={styles.latestNewsInner}>
          <div className={styles.topHeading}>
            {title && (
              <h2 
                className={styles.subHeading}
                dangerouslySetInnerHTML={{ __html: title }}
              />
            )}
          </div>

          {hasPosts ? (
            <>
              <div className={styles.newsGridMain}>
                {/* First post - large variant */}
                <div className={styles.mainNews}>
                  <BlogCard post={posts[0]} variant="large" />
                </div>

                {/* Remaining posts - small variant */}
                {posts.length > 1 && (
                  <div className={styles.mainNewsGrid}>
                    {posts.slice(1, 3).map((post) => (
                      <BlogCard key={post.id} post={post} variant="small" />
                    ))}
                  </div>
                )}
              </div>

              {ctaText && (
                <div className={styles.buttonWrapper}>
                  <Button 
                    variant="primary" 
                    onClick={handleViewAllClick}
                    className={styles.ctaButton}
                  >
                    <span className={styles.btnText}>{ctaText}</span>
                    <span className={styles.btnIcon}>→</span>
                  </Button>
                </div>
              )}
            </>
          ) : (
            <div className={styles.emptyState}>
              <p>No blog posts are currently available. Check back soon for updates!</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

BlogSection.propTypes = {
  title: PropTypes.string.isRequired,
  posts: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      title: PropTypes.string.isRequired,
      featuredImage: PropTypes.string.isRequired,
      slug: PropTypes.string.isRequired,
      createdAt: PropTypes.string.isRequired,
      readTime: PropTypes.string.isRequired
    })
  ).isRequired,
  ctaText: PropTypes.string,
  ctaLink: PropTypes.string
}

export default BlogSection
