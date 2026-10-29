import { getImageUrl, hasRichText } from '../../utils/flexiblePage';
import MobileCarousel from '../../components/common/MobileCarousel';

export default function LandingTestimonials({ testimonials }) {
  const reviews = (testimonials || []).filter((item) => hasRichText(item?.quote) || item?.author?.trim());

  if (!reviews.length) return null;

  return (
    <MobileCarousel
      itemCount={reviews.length}
      className="landing-review-grid"
      ariaLabel="Customer reviews"
    >
      {reviews.map((review, index) => {
        const rating = Math.round(Math.min(5, Math.max(1, Number(review.rating) || 5)));
        return (
          <figure className="landing-review-card" key={review.id || index}>
            <figcaption className="landing-review-author">
              {review.image ? (
                <img src={getImageUrl(review.image)} alt={review.imageAlt || ''} />
              ) : (
                <span className="landing-review-avatar" aria-hidden="true">
                  {review.author?.trim().charAt(0).toUpperCase() || '—'}
                </span>
              )}
              <div className="author-details">
                <div className="author-name">
                  <strong>{review.author}</strong>
                  <img
                    src="/images/verified-badge.png"
                    alt="Verified"
                    className="verified-badge"
                  />
                </div>

                {(review.role || review.company) && (
                  <small>
                    {[review.role, review.company].filter(Boolean).join(' · ')}
                  </small>
                )}

                {review.industry && <small>{review.industry}</small>}
              </div>
              {(review.source === 'Google' || /reviews|local guide/i.test(review.role || '')) && (
                <span className="landing-review-google" aria-label="Google">G</span>
              )}
            </figcaption>
            <div className="landing-review-rating" aria-label={`${rating} out of 5 stars`}>
              {'★'.repeat(rating)}
            </div>
            <blockquote dangerouslySetInnerHTML={{ __html: review.quote || '' }} />
          </figure>
        );
      })}
    </MobileCarousel>
  );
}
