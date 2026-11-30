'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { FAREWELL } from '@/lib/animation/config';
import { farewellState } from '@/lib/animation/farewellState';
import { scrollPageTo } from '@/components/ui/SmoothScroll';
import styles from './FooterFinale.module.css';

const FarewellGus = dynamic(() => import('@/components/3d/FarewellGus'), { ssr: false });

const RING_TEXT = `${FAREWELL.label} • ${FAREWELL.label} • `;

/**
 * The last band of the footer (desktop): a big CHOOLI word. When it comes into view Gus walks in
 * from the right edge across the screen and each letter rises as he passes it; at the left end
 * he turns, waves and folds his arms, and a hand-lettered "Scroll to top" ring wraps round him.
 */
export function FooterFinale() {
  const band = useRef<HTMLDivElement>(null);
  const letters = useRef<(HTMLSpanElement | null)[]>([]);
  const [near, setNear] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [arrived, setArrived] = useState(false);

  useEffect(() => {
    const el = band.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    let fallback = 0;

    // each letter rises once Gus has walked past its centre
    const showAll = () => letters.current.forEach((l) => l?.setAttribute('data-on', ''));
    const track = () => {
      const box = el.getBoundingClientRect();
      letters.current.forEach((l) => {
        if (!l || l.hasAttribute('data-on')) return;
        const r = l.getBoundingClientRect();
        if (farewellState.x <= (r.left + r.width * 0.5 - box.left) / box.width) l.setAttribute('data-on', '');
      });
      frame = requestAnimationFrame(track);
    };

    const start = () => {
      if (farewellState.walkAt > 0) return;
      farewellState.walkAt = performance.now() + 200;
      if (reduce) showAll();
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(track);
      // never leave the word hidden (e.g. if WebGL is unavailable)
      window.clearTimeout(fallback);
      fallback = window.setTimeout(showAll, 14000);
    };
    const reset = () => {
      farewellState.walkAt = -1;
      farewellState.x = 1.1;
      cancelAnimationFrame(frame);
      window.clearTimeout(fallback);
      letters.current.forEach((l) => l?.removeAttribute('data-on'));
    };

    const ioNear = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: '150% 0px' });
    const ioStart = new IntersectionObserver(([e]) => e.isIntersecting && start(), { threshold: 0.6 });
    // fully out of view: render nothing and get ready to walk in again next time
    const ioOn = new IntersectionObserver(([e]) => {
      setOnScreen(e.isIntersecting);
      if (!e.isIntersecting) reset();
    });
    ioNear.observe(el);
    ioStart.observe(el);
    ioOn.observe(el);
    const off = farewellState.subscribe(() => setArrived(farewellState.arrived));
    return () => {
      ioNear.disconnect();
      ioStart.disconnect();
      ioOn.disconnect();
      off();
      reset();
    };
  }, []);

  const hover = (on: boolean) => {
    farewellState.hover = on;
  };
  const toTop = () => {
    farewellState.hover = false;
    farewellState.jumpAt = performance.now();
    window.setTimeout(() => scrollPageTo(0), 520);
  };

  return (
    <div ref={band} className={styles.band}>
      <p className={styles.word} aria-label="Chooli">
        {FAREWELL.word.split('').map((ch, i) => (
          <span
            key={i}
            aria-hidden
            ref={(n) => {
              letters.current[i] = n;
            }}
            className={styles.letter}
            style={{ animationDelay: `${(i * 0.18).toFixed(2)}s` }}
          >
            {ch}
          </span>
        ))}
      </p>

      <div aria-hidden className={styles.stage}>
        {near && <FarewellGus active={onScreen} />}
      </div>

      {/* the "Scroll to top" ring, wrapped round Gus where he stops */}
      <button
        type="button"
        className={`${styles.ring} ${arrived ? styles.ringOn : ''}`}
        style={{ left: `${FAREWELL.stopX * 100}%` }}
        onClick={toTop}
        onMouseEnter={() => hover(true)}
        onMouseLeave={() => hover(false)}
        onFocus={() => hover(true)}
        onBlur={() => hover(false)}
        aria-label={FAREWELL.label}
        tabIndex={arrived ? 0 : -1}
      >
        <svg aria-hidden viewBox="0 0 200 200" className={styles.ringSvg}>
          <defs>
            <path id="finale-ring" d="M100 100m-84 0a84 84 0 1 1 168 0a84 84 0 1 1-168 0" />
          </defs>
          <circle cx="100" cy="100" r="98" className={styles.ringDisc} />
          <circle cx="100" cy="100" r="70" className={styles.ringInner} />
          <g className={styles.ringSpin}>
            <text className={styles.ringText}>
              <textPath href="#finale-ring" textLength={2 * Math.PI * 84 - 4} lengthAdjust="spacing">
                {RING_TEXT}
              </textPath>
            </text>
          </g>
        </svg>
        <span aria-hidden className={styles.ringArrow}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 19V5M6 11l6-6 6 6" />
          </svg>
        </span>
      </button>
    </div>
  );
}
