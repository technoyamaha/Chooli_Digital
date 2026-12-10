'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

/**
 * Fades and lifts its children in the first time they scroll into view.
 *
 * Content is always in the server HTML and visible without JavaScript: the hidden starting state
 * is only applied after mount, and only when the element is still below the fold. Reduced-motion
 * users get the content without movement.
 */
export function RevealOnView({
  children,
  delay = 0,
  from = 'up',
  className = '',
  as: Tag = 'div',
}: {
  children: ReactNode;
  /** ms before this item starts, for staggering siblings */
  delay?: number;
  /** direction the item travels in from */
  from?: 'up' | 'left' | 'right';
  className?: string;
  as?: 'div' | 'li' | 'figure' | 'article';
}) {
  const ref = useRef<HTMLElement>(null);
  const [state, setState] = useState<'static' | 'armed' | 'shown'>('static');

  // once the entrance has played, drop the inline styles so the element's own hover transitions take over
  useEffect(() => {
    if (state !== 'shown') return;
    const t = setTimeout(() => setState('static'), delay + 950);
    return () => clearTimeout(t);
  }, [state, delay]);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return; // already on screen: leave it be
    setState('armed');
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState('shown');
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -12% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const offset = from === 'left' ? 'translate3d(-36px,0,0)' : from === 'right' ? 'translate3d(36px,0,0)' : 'translate3d(0,32px,0)';
  const style: CSSProperties =
    state === 'static'
      ? {}
      : {
          opacity: state === 'shown' ? 1 : 0,
          transform: state === 'shown' ? 'none' : offset,
          transition: 'opacity 700ms cubic-bezier(.2,.7,.2,1), transform 900ms cubic-bezier(.2,.7,.2,1)',
          transitionDelay: `${delay}ms`,
        };

  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Tag ref={ref as any} className={className} style={style} data-reveal-state={state}>
      {children}
    </Tag>
  );
}
