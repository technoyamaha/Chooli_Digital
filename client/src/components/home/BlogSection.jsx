import { Link } from 'react-router-dom'
import PropTypes from 'prop-types'
import BlogCard from './BlogCard'

const BlogSection = ({ title, posts, ctaText = "Read more blogs", ctaLink }) => {
  return (
    <section className="latest-news-blk define_float">
      <div className="container">
        <div className="latest-news-blk-inner">
          <div className="top-heading">
            <h2 className="sub-h2" dangerouslySetInnerHTML={{ __html: title }} />
            <div class="disp-blk disc">
              <p>Stay informed with practical marketing advice for small businesses.</p>
              </div>
          </div>
          <div className="new-grid-main">
            {posts && posts.length > 0 && (
              <>
                <div className="main-news">
                  <BlogCard post={posts[0]} featured />
                </div>

                {posts.length > 1 && (
                  <div className="main-news-grid">
                    {posts.slice(1, 3).map((post) => (
                      <BlogCard key={post.id} post={post} />
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
          {ctaLink && (
            <div className="main-btn-all more-news-btn">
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
