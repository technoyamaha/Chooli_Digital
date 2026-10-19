import { useState } from 'react';
import { getImageUrl, hasRichText } from '../../utils/flexiblePage';

export default function LandingTestimonials({ testimonials }) {
  const [index, setIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(null);
  const reviews = testimonials.filter((item) => hasRichText(item?.quote) || item?.author?.trim());
  const count = reviews.length;
  const start = count ? index % count : 0;
  const move = (direction) => setIndex((current) => (current + direction + count) % count);

  if (!count) return null;

  return (
    <div className="landing-review-carousel" role="region" aria-roledescription="carousel" aria-label="Customer reviews"
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          move(event.key === 'ArrowLeft' ? -1 : 1);
        }
      }}>
      <button className="landing-review-prev" type="button" aria-label="Previous reviews" disabled={count < 2} onClick={() => move(-1)}>←</button>
      <div className="landing-review-viewport"
        onTouchStart={(event) => setTouchStart(event.touches[0].clientX)}
        onTouchEnd={(event) => {
          if (touchStart !== null) {
            const distance = event.changedTouches[0].clientX - touchStart;
            if (Math.abs(distance) > 50) move(distance > 0 ? -1 : 1);
          }
          setTouchStart(null);
        }}>
        <div className="landing-review-slides" key={start}>
          {Array.from({ length: Math.min(count, 2) }, (_, slot) => {
            const reviewIndex = (start + slot) % count;
            const review = reviews[reviewIndex];
            const rating = Math.round(Math.min(5, Math.max(1, Number(review.rating) || 5)));
            return (
              <figure className="landing-review-card" key={review.id || reviewIndex} role="group" aria-roledescription="slide" aria-label={`Review ${reviewIndex + 1} of ${count}`}>
                <figcaption className="landing-review-author">
                  {review.image ? <img src={getImageUrl(review.image)} alt={review.imageAlt || ''} /> : <span className="landing-review-avatar" aria-hidden="true">{review.author?.trim().charAt(0).toUpperCase() || '—'}</span>}
                  <div>
                    <strong>{review.author}</strong>
                    {(review.role || review.company) && <small>{[review.role, review.company].filter(Boolean).join(' · ')}</small>}
                    {review.industry && <small>{review.industry}</small>}
                  </div>
                  {(review.source === 'Google' || /reviews|local guide/i.test(review.role || '')) && <span className="landing-review-google" aria-label="Google">G</span>}
                </figcaption>
                <div className="landing-review-rating" aria-label={`${rating} out of 5 stars`}>{'★'.repeat(rating)}</div>
                <blockquote dangerouslySetInnerHTML={{ __html: review.quote || '' }} />
              </figure>
            );
          })}
        </div>
      </div>
      <button className="landing-review-next" type="button" aria-label="Next reviews" disabled={count < 2} onClick={() => move(1)}>→</button>
      <span className="landing-review-status" role="status">Showing review {start + 1} of {count}</span>
    </div>
  );
}
