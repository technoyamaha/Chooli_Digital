import React, { useRef, useState, useEffect, useCallback } from 'react';
import './MobileCarousel.css';

const classNames = (...values) => values.filter(Boolean).join(' ');

/**
 * MobileCarousel
 * Renders a standard element grid on desktop (>=768px).
 * Transforms into a smooth, swipeable scroll-snap carousel with indicator dots
 * and prev/next navigation controls on mobile (<768px).
 */
export default function MobileCarousel({
  children,
  itemCount,
  className = '',
  wrapperClassName = '',
  ariaLabel = 'Carousel',
  showDots = true,
  showArrows = true,
}) {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeftStart = useRef(0);

  const count = itemCount || React.Children.count(children);

  // Detect mobile viewport
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(typeof window !== 'undefined' && window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Update active dot index based on scroll position
  const updateActiveIndex = useCallback(() => {
    const el = trackRef.current;
    if (!el || !el.children.length) return;
    const scrollLeft = el.scrollLeft;
    const trackCenter = scrollLeft + el.clientWidth / 2;
    const childrenArr = Array.from(el.children);

    let closestIdx = 0;
    let minDistance = Infinity;

    childrenArr.forEach((child, idx) => {
      const childCenter = child.offsetLeft + child.offsetWidth / 2;
      const dist = Math.abs(trackCenter - childCenter);
      if (dist < minDistance) {
        minDistance = dist;
        closestIdx = idx;
      }
    });

    if (closestIdx !== activeIndex) {
      setActiveIndex(closestIdx);
    }
  }, [activeIndex]);

  const handleScroll = () => {
    updateActiveIndex();
  };

  const goToSlide = (idx) => {
    const el = trackRef.current;
    if (!el || !el.children[idx]) return;
    const targetChild = el.children[idx];
    const offset =
      targetChild.offsetLeft -
      el.offsetLeft -
      (el.clientWidth - targetChild.clientWidth) / 2;

    const targetLeft = Math.max(0, offset);
    if (typeof el.scrollTo === 'function') {
      el.scrollTo({
        left: targetLeft,
        behavior: 'smooth',
      });
    } else {
      el.scrollLeft = targetLeft;
    }
    setActiveIndex(idx);
  };

  const handlePrev = () => {
    const prevIdx = Math.max(0, activeIndex - 1);
    goToSlide(prevIdx);
  };

  const handleNext = () => {
    const nextIdx = Math.min(count - 1, activeIndex + 1);
    goToSlide(nextIdx);
  };

  // Mouse drag support for desktop browsers testing mobile mode
  const handleMouseDown = (e) => {
    if (!isMobile || !trackRef.current) return;
    if (e.target.closest('a, button, input, textarea, select')) return;
    isDragging.current = true;
    startX.current = e.pageX - trackRef.current.offsetLeft;
    scrollLeftStart.current = trackRef.current.scrollLeft;
  };

  const handleMouseMove = (e) => {
    if (!isDragging.current || !trackRef.current) return;
    const x = e.pageX - trackRef.current.offsetLeft;
    const walk = x - startX.current;
    trackRef.current.scrollLeft = scrollLeftStart.current - walk;
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  return (
    <div className={classNames('mobile-carousel-wrapper', wrapperClassName)}>
      <div
        ref={trackRef}
        className={classNames('mobile-carousel-track', className)}
        aria-label={ariaLabel}
        onScroll={handleScroll}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {children}
      </div>

      {count > 1 && (
        <div className="mobile-carousel-controls" aria-label="Carousel navigation">
          {showArrows && (
            <button
              type="button"
              className="mobile-carousel-btn mobile-carousel-prev"
              onClick={handlePrev}
              disabled={activeIndex === 0}
              aria-label="Previous slide"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
          )}

          {showDots && (
            <div className="mobile-carousel-dots" role="tablist" aria-label="Slides">
              {Array.from({ length: count }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={activeIndex === idx}
                  aria-label={`Go to slide ${idx + 1} of ${count}`}
                  className={classNames(
                    'mobile-carousel-dot',
                    activeIndex === idx && 'active'
                  )}
                  onClick={() => goToSlide(idx)}
                />
              ))}
            </div>
          )}

          {showArrows && (
            <button
              type="button"
              className="mobile-carousel-btn mobile-carousel-next"
              onClick={handleNext}
              disabled={activeIndex >= count - 1}
              aria-label="Next slide"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
