'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { preload } from 'react-dom';
import { CHARACTER, MOUNTAIN } from '@/lib/animation/config';
import { preloadModels } from '@/lib/animation/preloadModels';

const Experience = dynamic(() => import('@/components/3d/Experience'), { ssr: false });

/** the banner scene's models: the full mountain (the banner never uses the lite one) and Gus */
const MODELS = [MOUNTAIN.url, CHARACTER.url];

/**
 * Service-page banner ("Cloud Bank"): the homepage-v2 hero's world, seen a little differently.
 *
 * - The same live 3D scene (mountain, drifting sky clouds, mist), without the CHOOLI word,
 *   held on its opening wide shot with the camera window moved so the peak sits right of
 *   centre. It fades in once (no loader, no opening move) and never follows scroll; only the
 *   homepage's slight mouse tilt stays.
 * - Gus stands far back in the middle of the banner, where the range meets the clouds, arms
 *   folded, from the first frame. He is part of the 3D scene (as on the homepage): on the snowy
 *   plain with his shadow, tinted by the haze like the mountains, clouds rolling across him.
 *   He never moves.
 * - The lower part of the banner disappears into a slowly drifting white cloud bank, and the
 *   copy sits on it in navy and orange (the reverse of the homepage's white-on-dark).
 *
 * The shot is composed at the pixel scale of a 1440 x 900 homepage hero at any width: wider
 * screens show more on each side rather than a bigger mountain.
 */
/**
 * the shot: composed as on a 1200 x 750 screen (a wider, more distant shot than the homepage's
 * 1440 x 900 frame shows), the window lowered `lift` px for sky above the peak and moved so the
 * peak sits right of centre
 */
const FRAME = { width: 1200, height: 750, lift: 70, shift: 0.13 };
/**
 * Gus in the scene: his feet at this point of the banner (share of width / height: the middle,
 * where the range meets the cloud bank), scaled up so he reads at that distance (about 75 px),
 * with a medium distance haze
 */
const GUS_STAND = { screen: [0.5, 0.57] as [number, number], scale: 4.8, haze: 0.1 };
/**
 * the 3D sky's own clouds, fuller than on the homepage: shaded, sunlit cumulus that sit behind
 * the mountains and drift across the whole sky (cover: added to the theme's, lower = more cloud;
 * size: lower = bigger clouds; speed: x the homepage drift)
 */
const SKY_CLOUDS = { cover: -0.1, size: 1.1, speed: 3 };

/* ------------------------------------------------------------------ cloud bank */

interface Puff {
  id: string;
  left: number;
  top: number;
  width: number;
  height: number;
  freq: [number, number];
  seed: number;
  fill: number;
  opacity: number;
  drift: number;
  duration: number;
  delay?: number;
  /** edge softness (SVG blur, in viewBox units); default 8 */
  blur?: number;
}

/** the billowing top edge of the bank (positions in % of the bank layer) */
const PUFFS: Puff[] = [
  { id: 'cb-a', left: -12, top: 0, width: 62, height: 46, freq: [0.0036, 0.0058], seed: 3, fill: 1.0, opacity: 0.95, drift: 4, duration: 64 },
  { id: 'cb-b', left: 36, top: -6, width: 58, height: 46, freq: [0.004, 0.0062], seed: 19, fill: 0.95, opacity: 0.9, drift: -5, duration: 52, delay: -18 },
  { id: 'cb-c', left: 70, top: 2, width: 50, height: 42, freq: [0.0042, 0.0064], seed: 27, fill: 1.0, opacity: 0.95, drift: 4, duration: 58, delay: -30 },
  { id: 'cb-d', left: 12, top: 10, width: 70, height: 44, freq: [0.0034, 0.0055], seed: 41, fill: 1.15, opacity: 1, drift: -3, duration: 70, delay: -9 },
];
/**
 * thin, broken wisps drifting across Gus, in front of him: each travels the full width of the
 * banner and starts again, at its own speed (`duration`, s). They are light enough that he always
 * stays visible, just softened for a moment as one passes. Positions in % of the banner.
 */
const PASSING: Puff[] = [
  { id: 'pass-a', left: 0, top: 47, width: 24, height: 9, freq: [0.006, 0.014], seed: 61, fill: 0.7, opacity: 0.4, drift: 0, duration: 34, delay: -6 },
  { id: 'pass-b', left: 0, top: 51, width: 30, height: 8, freq: [0.0055, 0.013], seed: 67, fill: 0.72, opacity: 0.45, drift: 0, duration: 46, delay: -27 },
  { id: 'pass-c', left: 0, top: 43, width: 20, height: 7, freq: [0.0065, 0.015], seed: 73, fill: 0.65, opacity: 0.3, drift: 0, duration: 58, delay: -41 },
];


/** a cloud; `pass`: travels across the whole banner instead of drifting to and fro */
function CloudPuff({ p, pass = false }: { p: Puff; pass?: boolean }) {
  const W = 1600;
  const H = Math.round((W * p.height) / (p.width * 2.4));
  const gain = 3.2;
  const cut = gain * 0.5 - p.fill + 0.15;
  const style: CSSProperties & Record<'--drift', string> = {
    left: `${p.left}%`,
    top: `${p.top}%`,
    width: `${p.width}%`,
    height: `${p.height}%`,
    opacity: p.opacity,
    animationDuration: `${p.duration}s`,
    animationDelay: `${p.delay ?? 0}s`,
    '--drift': `${p.drift}%`,
  };
  return (
    <div className={`${pass ? 'cloudbank-pass' : 'cloudbank-puff'} absolute`} style={style}>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="h-full w-full">
        <defs>
          {p.blur ? (
            // free-floating cloud: fades out well inside its box, so no edge is ever cut off
            <radialGradient id={`${p.id}-m`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fff" stopOpacity="1" />
              <stop offset="40%" stopColor="#fff" stopOpacity="0.85" />
              <stop offset="78%" stopColor="#fff" stopOpacity="0" />
            </radialGradient>
          ) : (
            <radialGradient id={`${p.id}-m`} cx="50%" cy="60%" r="50%">
              <stop offset="0%" stopColor="#fff" stopOpacity="1" />
              <stop offset="60%" stopColor="#fff" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#fff" stopOpacity="0" />
            </radialGradient>
          )}
          <filter id={`${p.id}-f`} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency={`${p.freq[0]} ${p.freq[1]}`} numOctaves={4} seed={p.seed} result="n" />
            <feColorMatrix in="n" type="matrix" values={`0 0 0 0 0.97  0 0 0 0 0.98  0 0 0 0 1  ${gain} 0 0 0 ${-cut}`} result="c" />
            <feComposite in="c" in2="SourceGraphic" operator="in" result="m" />
            <feGaussianBlur in="m" stdDeviation={p.blur ?? 8} />
          </filter>
        </defs>
        <rect width={W} height={H} fill={`url(#${p.id}-m)`} filter={`url(#${p.id}-f)`} />
      </svg>
    </div>
  );
}

const CLOUD_CSS = `
@keyframes cloudbank-drift { from { transform: translate3d(0,0,0); } to { transform: translate3d(var(--drift),0,0); } }
.cloudbank-puff { will-change: transform; animation-name: cloudbank-drift; animation-timing-function: ease-in-out; animation-iteration-count: infinite; animation-direction: alternate; }
@keyframes cloudbank-pass { from { transform: translate3d(-100%,0,0); } to { transform: translate3d(calc(100vw + 10%),0,0); } }
.cloudbank-pass { will-change: transform; animation-name: cloudbank-pass; animation-timing-function: linear; animation-iteration-count: infinite; }
@media (prefers-reduced-motion: reduce) { .cloudbank-puff, .cloudbank-pass { animation: none; } .cloudbank-pass { display: none; } }
`;

/* ------------------------------------------------------------------ banner */

export function SummitBanner({ children }: { children: ReactNode }) {
  const host = useRef<HTMLElement>(null);
  const [active, setActive] = useState(true);
  const [ready, setReady] = useState(false);
  const [webgl, setWebgl] = useState(true);
  const [reduced, setReduced] = useState(false);

  // download the models from the start instead of once the 3D code has loaded (about 2.8 s in):
  // <link rel="preload"> tags in the page head start them while the HTML is still parsing, and
  // preloadModels hands the finished files to three's cache, where useGLTF finds them
  for (const url of MODELS) preload(url, { as: 'fetch', crossOrigin: 'anonymous' });

  useEffect(() => {
    preloadModels(MODELS, () => undefined).catch(() => undefined);
  }, []);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    // stop rendering once the banner is off screen
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting));
    io.observe(el);
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    try {
      const c = document.createElement('canvas');
      setWebgl(!!(c.getContext('webgl2') || c.getContext('webgl')));
    } catch {
      setWebgl(false);
    }
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={host}
      className="relative isolate h-[max(680px,90svh)] overflow-hidden bg-[linear-gradient(180deg,#3a6db8_0%,#6c97cf_34%,#b9cbe0_52%,#e6ebf1_66%,#ffffff_80%)]"
    >
      <style>{CLOUD_CSS}</style>

      {/*
        a still of the same shot (mountains, sky and mist, without Gus) so the page shows the
        mountain from its first paint, not a flat blue box, while the models download; the live
        scene, with Gus, fades in over it (and without WebGL it is all that shows). It was rendered
        from this scene on a 2560 x 1440 screen (banner 2560 x 1296). The 3D keeps a fixed pixel
        scale, anchored at the top and at 63% across (FRAME.shift), so the still is shown at its
        own size (object-fit: none) at 63% / 0: on any 16:9 screen the live scene lands exactly
        on it. Re-render it if FRAME, GUS_STAND, the sky or the mountain change.
      */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        aria-hidden
        alt=""
        src="/homepage-v2/images/seo-banner-poster.webp"
        width={2560}
        height={1296}
        fetchPriority="high"
        decoding="async"
        className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-none object-[63%_0%]"
      />

      {/* the homepage hero scene, live */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 transition-opacity duration-1000 ease-out"
        style={{ opacity: ready ? 1 : 0 }}
      >
        {webgl && (
          <Experience
            fixedProgress={0}
            continuous={!reduced}
            reducedMotion={reduced}
            parallax={!reduced}
            brandWord={false}
            active={active || !ready}
            withCharacter
            stand={GUS_STAND}
            skyClouds={SKY_CLOUDS}
            frame={FRAME}
            onReady={() => setReady(true)}
          />
        )}
      </div>
      {/* a light shade behind the floating header */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-40 bg-[linear-gradient(180deg,rgba(4,26,53,0.32),rgba(4,26,53,0))]" />

      {/* the cloud bank: billowing top edge, then solid white the copy sits on */}
      <div
        aria-hidden
        // opened up around Gus: only a light mist curls around his legs, the rest of him stays clear
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-[52%] [mask-image:radial-gradient(ellipse_9%_16%_at_50%_4%,rgba(0,0,0,0.25)_0%,rgba(0,0,0,0.5)_60%,#000_100%)]"
      >
        {PUFFS.map((p) => (
          <CloudPuff key={p.id} p={{ ...p, top: p.top + 6, opacity: p.opacity * 0.85 }} />
        ))}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,rgba(250,251,253,0.35)_10%,rgba(255,255,255,0.78)_24%,rgba(255,255,255,0.95)_38%,#ffffff_52%)]" />
      </div>

      {/* light wisps drifting across Gus, in front of him */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-[3]">
        {PASSING.map((p) => (
          <CloudPuff key={p.id} p={p} pass />
        ))}
      </div>

      <div className="relative z-10 h-full">{children}</div>
    </section>
  );
}
