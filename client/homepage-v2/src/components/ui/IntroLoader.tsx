'use client';

import { useEffect, useRef, useState } from 'react';
import { preload } from 'react-dom';
import styles from './IntroLoader.module.css';

/** if the scene is ready this quickly, the loader leaves without showing the fill */
const FAST_MS = 500;
/** never keep the visitor waiting longer than this, even if the 3D scene fails to load */
const GIVE_UP_MS = 10000;
const LOGO = '/homepage-v2/brand/chooli-logo.svg';
/**
 * Behind the logo: a still of the 3D scene exactly as the loader reveals it (camera close to the
 * mountain, CHOOLI not risen yet), softly blurred; it sharpens as the loader fades into the
 * live scene. Captured from the scene at 1920x1080 and saved at 1600 px (about 60 KB).
 */
const BACKDROP = '/homepage-v2/images/loader-bg.webp';

/**
 * The liquid surface as a CSS polygon: everything below a gentle wave at `fill` (0..1) is
 * shown. `phase` (radians) rolls the wave sideways.
 */
function liquid(fill: number, phase: number) {
  const level = 103 - fill * 106; // % from the top: just below the logo -> just above it
  const pts: string[] = [];
  for (let i = 0; i <= 24; i++) {
    const x = (i / 24) * 100;
    const y = level + 2.2 * Math.sin((x / 50) * Math.PI * 2 + phase);
    pts.push(`${x.toFixed(1)}% ${y.toFixed(2)}%`);
  }
  return `polygon(${pts.join(', ')}, 100% 100%, 0% 100%)`;
}

/**
 * Loading screen for the 3D intro: the Chooli logo, drawn faintly, fills with its colours from
 * the bottom up like rising liquid (a gentle wave on the surface) while the scene downloads,
 * with "Loading… 64%" underneath. At 100% it settles with a soft glow and fades out to reveal
 * the opening shot. Progress is the real share of model bytes downloaded (`real`), eased so it
 * never stalls or jumps; `ready` is the scene's first frame.
 */
export function IntroLoader({
  real,
  ready,
  onReveal,
  onDone,
}: {
  real: number;
  ready: boolean;
  /** the loader starts fading: begin the opening now, so it plays as the loader clears */
  onReveal: () => void;
  /** the loader has gone */
  onDone: () => void;
}) {
  const [fill, setFill] = useState(0);
  const [phase, setPhase] = useState<'loading' | 'full' | 'leaving'>('loading');
  const live = useRef({ real, ready });
  live.current = { real, ready };
  const done = useRef(onDone);
  done.current = onDone;
  const reveal = useRef(onReveal);
  reveal.current = onReveal;
  const colour = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = 'hidden'; // no scrolling the page underneath (also pauses Lenis)
    const start = performance.now();
    let shown = 0;
    let fullAt = 0;
    let last = start;
    let frame = 0;
    const timers: ReturnType<typeof setTimeout>[] = [];

    const finish = (quick: boolean) => {
      const leave = () => {
        setPhase('leaving');
        reveal.current();
        timers.push(setTimeout(() => done.current(), 700));
      };
      if (quick) return leave();
      setFill(1);
      setPhase('full');
      timers.push(setTimeout(leave, 250)); // a short beat at 100%, then reveal
    };

    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      const age = now - start;
      const { real: r, ready: isReady } = live.current;
      if (isReady && age < FAST_MS) return finish(true);
      if (age > GIVE_UP_MS) return finish(false);

      // `r` is the share of model bytes downloaded (0..1). Downloading fills up to 85%; after
      // that the scene is being prepared (models parsed, first frame drawn), and the fill keeps
      // rising gently toward 97% so it never sits still. A small creep at the start shows
      // movement before the first bytes arrive.
      const creep = Math.min(0.08, (age / 1000) * 0.05);
      if (r >= 1 && !fullAt) fullAt = now;
      const settle = fullAt ? 0.12 * (1 - Math.exp(-(now - fullAt) / 1800)) : 0;
      const target = isReady ? 1 : Math.min(0.97, Math.max(creep, 0.04 + 0.81 * Math.min(1, r)) + settle);
      // once the scene is ready, finish the fill quickly (about 0.3 s) instead of easing slowly
      shown = Math.max(shown, shown + (target - shown) * Math.min(1, dt * (isReady ? 9 : 3)));
      setFill(shown);
      if (colour.current) colour.current.style.clipPath = liquid(shown, (now / 1000) * 4);
      if (isReady && shown > 0.995) {
        if (colour.current) colour.current.style.clipPath = 'none';
        return finish(false);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      timers.forEach(clearTimeout);
      html.style.overflow = prevOverflow;
    };
  }, []);

  // fetched with the page, ahead of the scripts, so the sky shows from the first paint
  preload(BACKDROP, { as: 'image', fetchPriority: 'high' });

  const pct = Math.round(fill * 100);
  return (
    <div
      className={`${styles.loader} ${phase === 'full' ? styles.full : ''} ${phase === 'leaving' ? styles.leaving : ''}`}
      role="status"
      aria-live="polite"
      aria-label={`Loading ${pct}%`}
    >
      <div aria-hidden className={styles.backdrop} style={{ backgroundImage: `url(${BACKDROP})` }} />
      <div aria-hidden className={styles.logo}>
        {/* empty: the logo as a faint silhouette */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={LOGO} alt="" className={styles.ghost} />
        {/* filled part, in full colour, cut along the liquid surface */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img ref={colour} src={LOGO} alt="" className={styles.colour} style={{ clipPath: liquid(0, 0) }} />
      </div>

      <p aria-hidden className={styles.status}>
        Loading<span className={styles.dots}>&hellip;</span> <span className={styles.pct}>{pct}%</span>
      </p>
    </div>
  );
}
