'use client';

/**
 * The Giving Back page. A cinematic 3D opening (Gus on a snowy summit at golden hour, lanterns
 * rising), then the copy as editorial sections whose light falls from afternoon to dusk: the
 * monthly retainer drawn as a stream of light with its 10% rising into a lantern, the causes as
 * lanterns to light, and a 3D dusk finale where Gus waves the visitor on to the contact button.
 * Copy: the live page (choolidigitalmarketing.com/giving-back), word for word; its closing
 * "Join Us in Making a Difference" block appears there twice and is shown once here.
 */
import dynamic from 'next/dynamic';
import { useCallback, useEffect, useId, useRef, useState, type CSSProperties, type RefObject } from 'react';
import { preload } from 'react-dom';
import { BrandButton } from '@/components/ui/BrandButton';
import { ScrollHint } from '@/components/ui/ScrollHint';
import { RevealOnView } from '@/components/service/RevealOnView';
import { CHARACTER, LINKS, MOUNTAIN } from '@/lib/animation/config';

const loadScene = () => import('./GivingScene');
const GivingScene = dynamic(loadScene, { ssr: false });
// the 3D code starts downloading as soon as this module runs, not after the page has started up
if (typeof window !== 'undefined') void loadScene();

/** stills of the opening scene, shown while it loads: one per camera framing (the scene frames tall screens differently) */
const POSTER = '/homepage-v2/images/giving-back-poster.webp';
const POSTER_TALL = '/homepage-v2/images/giving-back-poster-tall.webp';
const FINALE_POSTER = '/homepage-v2/images/giving-back-finale.webp';
const FINALE_POSTER_TALL = '/homepage-v2/images/giving-back-finale-tall.webp';
const SEO = `${LINKS.site}/seo`;
const WEB_DEV = `${LINKS.site}/web-dev`;
const PAID_ADS = `${LINKS.site}/paid-ads`;

/** the causes the copy names (its last: "or another mission close to your heart") */
const CAUSES = ['Education', 'Healthcare', 'Environmental Work', 'Community Programs', 'Another Mission Close to Your Heart'];
/** the same causes as they appear in the "What We Believe" sentence, marked like a highlighter */
const CAUSE_WORDS = ['education', 'healthcare', 'environmental work', 'community programs'];

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const smooth = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/* ------------------------------------------------------------------ shared bits */

const WRAP = 'relative mx-auto w-full max-w-[1280px] px-12 max-lg:px-8 max-md:px-6';
const BODY_DARK = 'font-sans text-[1.22rem] leading-[1.75] text-brand-navy/85 max-md:text-[1.05rem] max-md:leading-[1.7]';
const BODY_LIGHT = 'font-sans text-[1.22rem] leading-[1.75] text-white/85 max-md:text-[1.05rem] max-md:leading-[1.7]';
/** a soft highlighter stroke under key words, on the light and the night sections */
const MARK_DARK = 'bg-[linear-gradient(transparent_60%,rgba(245,134,42,0.24)_60%,rgba(245,134,42,0.24)_92%,transparent_92%)] font-semibold text-brand-navy';
const MARK_LIGHT = 'bg-[linear-gradient(transparent_62%,rgba(255,150,70,0.34)_62%,rgba(255,150,70,0.34)_92%,transparent_92%)] font-semibold text-white';
/** a fine orange rule beside a column of copy */
const RULE = 'pointer-events-none absolute inset-y-0 -left-7 w-px bg-gradient-to-b from-transparent to-transparent max-lg:hidden';
/** lanterns keep to the outer edges of a section, clear of the copy (and fade at its top and bottom) */
const EDGES = ['linear-gradient(to right, #000, transparent 15%, transparent 85%, #000)', 'linear-gradient(to bottom, transparent, #000 15%, #000 85%, transparent)'];
const H2_BASE = 'font-display font-extrabold leading-[1.02] tracking-[-0.035em] text-[clamp(2.6rem,4.6vw,4.6rem)] max-md:text-[2.4rem]';
const HERO_LINK = 'font-semibold text-white underline decoration-[#ffb067] decoration-2 underline-offset-4 hover:text-[#ffe0b8]';

function Kicker({ n, light = false }: { n: string; light?: boolean }) {
  return (
    <span aria-hidden className={`mb-6 flex items-center gap-4 font-sans text-[0.8rem] font-extrabold tracking-[0.28em] ${light ? 'text-[#ffc58a]' : 'text-brand-orange'}`}>
      {n}
      <span className={`h-px w-14 ${light ? 'bg-[#ffc58a]/60' : 'bg-brand-orange/60'}`} />
    </span>
  );
}

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

type Device = { gl: boolean; lite: boolean; still: boolean } | null;

/** device facts the 3D scenes need, read once on the client */
function useDevice(): Device {
  const [d, setD] = useState<Device>(null);
  useEffect(() => {
    setD({
      gl: hasWebGL(),
      lite: window.innerWidth < 1024,
      still: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    });
  }, []);
  return d;
}

/**
 * Calls `fn(rect, vh)` for `ref`'s element on every scrolled frame (and on resize), so callers
 * can turn its position into a progress value without re-rendering.
 */
function useScrollFrame(ref: RefObject<HTMLElement | null>, fn: (r: DOMRect, vh: number) => void) {
  const cb = useRef(fn);
  useEffect(() => {
    cb.current = fn;
  });
  useEffect(() => {
    let raf = 0;
    const run = () => {
      raf = 0;
      const el = ref.current;
      if (el) cb.current(el.getBoundingClientRect(), window.innerHeight);
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(run);
    };
    queue();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      cancelAnimationFrame(raf);
    };
  }, [ref]);
}

/** progress 0..1 through a tall section whose child is pinned (sticky) */
const pinProgress = (r: DOMRect, vh: number) => clamp01(-r.top / Math.max(1, r.height - vh));

/** true while the element is within `margin` of the screen */
function useNear(ref: RefObject<HTMLElement | null>, margin = '0px') {
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, margin]);
  return near;
}

/* ------------------------------------------------------------------ paper lanterns (DOM) */

/** a paper sky lantern drawn in SVG; `lit` 0..1 */
function PaperLantern({ lit = 1, className = '', style }: { lit?: number; className?: string; style?: CSSProperties }) {
  const id = `gbl${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  return (
    <span aria-hidden className={`relative inline-block ${className}`} style={style}>
      <span
        className="absolute left-1/2 top-[62%] h-[190%] w-[190%] -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-700"
        style={{ background: 'radial-gradient(circle, rgba(255,160,70,0.55) 0%, rgba(255,120,40,0.18) 38%, rgba(255,120,40,0) 70%)', opacity: 0.12 + lit * 0.88 }}
      />
      <svg viewBox="0 0 60 80" className="relative block h-full w-full overflow-visible">
        <defs>
          <linearGradient id={`${id}l`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffe2b0" />
            <stop offset="0.55" stopColor="#ffb25c" />
            <stop offset="1" stopColor="#ff7a2e" />
          </linearGradient>
          <linearGradient id={`${id}u`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f6e6d8" />
            <stop offset="1" stopColor="#d9b49c" />
          </linearGradient>
        </defs>
        <path d="M15 67 C8 50 8 27 15 14 C21 4 39 4 45 14 C52 27 52 50 45 67 Z" fill={`url(#${id}u)`} />
        <path d="M15 67 C8 50 8 27 15 14 C21 4 39 4 45 14 C52 27 52 50 45 67 Z" fill={`url(#${id}l)`} style={{ opacity: lit, transition: 'opacity 700ms' }} />
        <path d="M30 6 C27 26 27 50 30 67 M21 9 C17 28 17 50 22 67 M39 9 C43 28 43 50 38 67" stroke="#a8562a" strokeOpacity="0.22" strokeWidth="0.9" fill="none" />
        <ellipse cx="30" cy="67" rx="15" ry="3.2" fill="#8a3f1a" opacity="0.55" />
        <ellipse cx="30" cy="63" rx="4.2" ry="5.4" fill="#fff6d8" style={{ opacity: lit, transition: 'opacity 700ms' }} />
      </svg>
    </span>
  );
}

const PAGE_CSS = `
@keyframes gb-rise {
  0% { transform: translate3d(0, 0, 0); opacity: 0; }
  8% { opacity: var(--o); }
  85% { opacity: var(--o); }
  100% { transform: translate3d(var(--dx), -125vh, 0); opacity: 0; }
}
@keyframes gb-sway { 0%, 100% { rotate: -4deg; } 50% { rotate: 4deg; } }
@keyframes gb-flow { to { stroke-dashoffset: -1; } }
@keyframes gb-twinkle { 0%, 100% { opacity: 0.35; } 50% { opacity: 1; } }
@keyframes gb-bob { 0%, 100% { translate: 0 0; } 50% { translate: 0 -7px; } }
@keyframes gb-release {
  0% { transform: translate(-50%, 0) scale(0.9); opacity: 0; }
  10% { opacity: 1; }
  30% { transform: translate(-46%, -60%) scale(0.92); }
  75% { opacity: 1; }
  100% { transform: translate(-30%, -380%) scale(0.55); opacity: 0; }
}
@keyframes gb-glow { 0%, 100% { opacity: 0.75; transform: translate(-50%, -50%) scale(1); } 50% { opacity: 1; transform: translate(-50%, -50%) scale(1.08); } }
@media (prefers-reduced-motion: reduce) {
  .gb-anim, .gb-anim * { animation: none !important; }
}
`;

function seeded(seed: number) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

/** lanterns drifting up through a section, behind its copy */
function LanternField({ count, seed, className = '', tone = 1, mask = ['linear-gradient(to bottom, transparent, #000 22%, #000 78%, transparent)'] }: { count: number; seed: number; className?: string; tone?: number; /** where they show, as mask layers that all apply (by default: fading at the section's top and bottom) */ mask?: string[] }) {
  const [items] = useState(() => {
    const r = seeded(seed);
    return Array.from({ length: count }, () => {
      const z = r();
      return {
        left: r() * 100,
        size: 14 + z * 34,
        dur: 26 + (1 - z) * 30,
        delay: -r() * 56,
        dx: `${(r() - 0.5) * 12}vw`,
        o: (0.35 + z * 0.65) * tone,
        blur: z < 0.3 ? 1.2 : 0,
      };
    });
  });
  return (
    <div aria-hidden className={`gb-anim pointer-events-none absolute inset-0 overflow-hidden ${className}`} style={{ maskImage: mask.join(', '), WebkitMaskImage: mask.join(', '), maskComposite: 'intersect', WebkitMaskComposite: 'source-in' }}>
      {items.map((it, i) => (
        <span
          key={i}
          className="absolute top-full"
          style={
            {
              left: `${it.left}%`,
              width: it.size,
              height: it.size * 1.33,
              filter: it.blur ? `blur(${it.blur}px)` : undefined,
              animation: `gb-rise ${it.dur}s linear ${it.delay}s infinite`,
              '--dx': it.dx,
              '--o': it.o,
            } as CSSProperties
          }
        >
          <PaperLantern className="h-full w-full" style={{ animation: `gb-sway ${5 + (i % 5)}s ease-in-out ${-i}s infinite` }} />
        </span>
      ))}
    </div>
  );
}

/** a field of small twinkling stars (for the night sections) */
function Stars({ count = 140, className = '' }: { count?: number; className?: string }) {
  const [stars] = useState(() => {
    const r = seeded(4242 + count);
    return Array.from({ length: count }, () => ({ x: r() * 1000, y: r() * 600, r: 0.5 + r() * 1.3, d: r() * 5, g: r() < 0.3 }));
  });
  return (
    <svg aria-hidden viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice" className={`gb-anim pointer-events-none absolute inset-x-0 h-full w-full ${className}`}>
      {stars.map((st, i) => (
        <circle key={i} cx={st.x} cy={st.y} r={st.r} fill="#fff2dc" style={st.g ? { animation: `gb-twinkle ${3 + st.d}s ease-in-out ${-st.d}s infinite` } : { opacity: 0.55 }} />
      ))}
    </svg>
  );
}

/* ------------------------------------------------------------------ 1. the opening */

const STEP_DELAY = ['delay-0', 'delay-200', 'delay-[450ms]', 'delay-[650ms]'];
const stepClass = (on: boolean, i: number) =>
  `transition-[opacity,transform,filter] duration-[1600ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${on ? 'translate-y-0 opacity-100 blur-0' : 'translate-y-8 opacity-0 blur-[6px]'} ${STEP_DELAY[i]}`;

function Opening({ device }: { device: Device }) {
  const section = useRef<HTMLElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const [ready, setReady] = useState(false);
  const [intro, setIntro] = useState(false);
  const near = useNear(section, '20% 0px');
  /**
   * each 3D scene is only loaded while it is near the screen: the opening and the finale share
   * one copy of Gus and the mountain (three's model cache), so they can never both be mounted
   */
  const mount = useNear(section, '60% 0px');
  useEffect(() => {
    if (!mount) setReady(false);
  }, [mount]);
  const onReady = useCallback(() => setReady(true), []);

  useEffect(() => {
    if (!device) return;
    const t = setTimeout(() => setIntro(true), device.still || !device.gl ? 100 : 500);
    return () => clearTimeout(t);
  }, [device]);

  useScrollFrame(section, (r, vh) => {
    const p = pinProgress(r, vh);
    progress.current = p;
    const el = copy.current;
    if (!el) return;
    // the copy gives the scene the stage for the second half of the pin
    const out = smooth(0.42, 0.72, p);
    el.style.opacity = String(1 - out);
    el.style.transform = `translate3d(0, ${-out * 60}px, 0)`;
    el.style.visibility = out > 0.99 ? 'hidden' : 'visible';
  });

  return (
    <section ref={section} aria-labelledby="gb-title" className="relative h-[210svh] bg-[#f6c5b0] max-md:h-[180svh]">
      <div className="sticky top-0 h-svh overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <picture>
          <source media="(max-aspect-ratio: 85/100)" srcSet={POSTER_TALL} />
          <img src={POSTER} alt="" aria-hidden fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-[70%_50%] [@media(max-aspect-ratio:85/100)]:object-center" />
        </picture>
        {/* the canvas stays hidden until the scene is ready, so the still shows meanwhile (not the canvas's bare background) */}
        <div aria-hidden className={`absolute inset-0 transition-opacity duration-1000 ${ready ? 'opacity-100' : 'opacity-0'}`}>
          {device?.gl && mount && <GivingScene mode="hero" progress={progress} active={near} lite={device.lite} still={device.still} onReady={onReady} />}
        </div>
        {/* a soft shade behind the copy (no box), and the clouds melting into the next section */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-[62%] bg-[radial-gradient(ellipse_at_18%_45%,rgba(84,36,64,0.3),rgba(84,36,64,0)_66%)] max-lg:portrait:w-full max-lg:portrait:bg-[radial-gradient(ellipse_at_50%_22%,rgba(54,34,78,0.42),rgba(54,34,78,0)_70%)] max-md:w-full max-md:bg-[radial-gradient(ellipse_at_50%_22%,rgba(54,34,78,0.45),rgba(54,34,78,0)_72%)]"
        />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[34svh] bg-[linear-gradient(to_bottom,rgba(251,241,234,0)_0%,rgba(251,241,234,0.55)_45%,rgba(251,241,234,0.92)_75%,#fbf1ea_100%)]" />

        <div className="absolute inset-0 flex items-center max-lg:portrait:items-start max-lg:portrait:pt-28 max-md:items-start max-md:pt-24 [@media(max-height:520px)]:items-start [@media(max-height:520px)]:pt-[76px]">
          <div className={WRAP}>
            <div ref={copy} className="max-w-[640px] max-lg:portrait:mx-auto max-lg:portrait:text-center max-md:mx-auto max-md:text-center [@media(max-height:520px)]:mx-0 [@media(max-height:520px)]:max-w-[60%] [@media(max-height:520px)]:text-left">
              <h1
                id="gb-title"
                className={`font-display text-[clamp(3.4rem,6.2vw,6.6rem)] font-extrabold leading-[0.96] tracking-[-0.045em] text-white [text-shadow:0_6px_40px_rgba(70,30,60,0.35)] max-md:text-[2.9rem] [@media(max-height:520px)]:text-[2.3rem] ${stepClass(intro, 0)}`}
              >
                Giving Back{' '}
                <br />
                <span className="bg-gradient-to-r from-[#fff1d6] via-[#ffd08f] to-[#ffb067] bg-clip-text text-transparent">To The Community</span>
              </h1>
              <p
                className={`mt-8 max-w-[560px] font-display text-[clamp(1.2rem,1.6vw,1.5rem)] font-bold leading-[1.4] text-white [text-shadow:0_2px_18px_rgba(60,25,60,0.45)] max-lg:portrait:mx-auto max-md:mx-auto max-md:mt-5 max-md:text-[1.08rem] [@media(max-height:520px)]:mx-0 [@media(max-height:520px)]:mt-3 [@media(max-height:520px)]:text-[1rem] ${stepClass(intro, 1)}`}
              >
                At Chooli Digital Marketing, we believe business growth should create a bigger impact.
              </p>
              <div
                className={`mt-6 max-w-[540px] space-y-3 font-sans text-[1.06rem] leading-[1.75] text-white/92 [text-shadow:0_1px_14px_rgba(60,25,60,0.55)] max-lg:portrait:mx-auto max-md:mx-auto max-md:mt-4 max-md:text-[0.94rem] [@media(max-height:520px)]:mx-0 max-md:leading-[1.6] [@media(max-height:520px)]:mt-2 [@media(max-height:520px)]:space-y-1 [@media(max-height:520px)]:text-[0.86rem] [@media(max-height:520px)]:leading-[1.5] ${stepClass(intro, 2)}`}
              >
                <p>
                  We help local businesses grow through{' '}
                  <a href={SEO} className={HERO_LINK}>
                    SEO
                  </a>
                  ,{' '}
                  <a href={WEB_DEV} className={HERO_LINK}>
                    web development
                  </a>
                  , Local SEO, and{' '}
                  <a href={PAID_ADS} className={HERO_LINK}>
                    paid ads
                  </a>
                  . However, our mission goes beyond marketing results.
                </p>
                <p>We also want the work we do to support the communities our clients care about.</p>
              </div>
            </div>
          </div>
        </div>
        <div className={`absolute bottom-8 left-1/2 -translate-x-1/2 transition-opacity duration-1000 ${intro ? 'opacity-100' : 'opacity-0'} max-md:hidden [@media(max-height:520px)]:hidden`}>
          <ScrollHint tone="dark" />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ 2. why, 3. believe */

function Why() {
  return (
    <section aria-labelledby="gb-why" className="relative overflow-hidden bg-[#fbf1ea] pb-[14svh] pt-[12svh] max-md:pb-20 max-md:pt-14">
      <div aria-hidden className="pointer-events-none absolute -right-[14vw] top-[4svh] h-[46vw] w-[46vw] rounded-full bg-[radial-gradient(circle,rgba(255,190,120,0.42),rgba(255,190,120,0)_62%)] [mask-image:linear-gradient(to_bottom,#000_35%,transparent_70%)]" />
      <LanternField count={9} seed={11} tone={0.75} mask={EDGES} />
      <div className={`${WRAP} grid grid-cols-12 gap-x-10 gap-y-10 max-lg:gap-x-0`}>
        <RevealOnView className="col-span-6 max-lg:col-span-12">
          <Kicker n="01" />
          <h2 id="gb-why" className={`${H2_BASE} text-brand-navy`}>
            Why We Do{' '}
            <br />
            <span className="text-brand-orange">What We Do</span>
          </h2>
        </RevealOnView>
        <RevealOnView delay={150} className="relative col-span-5 col-start-8 pt-[3.2rem] max-lg:col-span-12 max-lg:col-start-1 max-lg:pt-0">
          <span aria-hidden className={`${RULE} via-brand-orange/45`} />
          <p className="font-display text-[clamp(1.35rem,1.9vw,1.75rem)] font-bold leading-[1.35] tracking-[-0.01em] text-brand-navy max-md:text-[1.2rem]">
            Chooli was built around transparency, real results, and community impact.
          </p>
          <p className={`${BODY_DARK} mt-6`}>
            As a digital marketing agency serving Louisville and Southern Indiana businesses, we understand that growth is not only about more leads, better
            rankings, or stronger websites. It is also about helping create <span className={MARK_DARK}>the kind of community we all want to live in</span>.
          </p>
        </RevealOnView>
      </div>

      <RevealOnView className={`${WRAP} mt-[12svh] max-md:mt-16`}>
        <div className="flex items-center gap-8 max-md:flex-col max-md:gap-5">
          <span aria-hidden className="h-px flex-1 bg-gradient-to-r from-transparent to-brand-orange/70 max-md:hidden" />
          <p className="max-w-[900px] text-center font-display text-[clamp(1.9rem,3.6vw,3.4rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-brand-navy max-md:text-[1.75rem]">
            That is why <span className="bg-gradient-to-r from-[#f5862a] to-[#e8566b] bg-clip-text text-transparent">giving back</span> is part of how we do
            business.
          </p>
          <span aria-hidden className="h-px flex-1 bg-gradient-to-l from-transparent to-brand-orange/70 max-md:hidden" />
        </div>
      </RevealOnView>
    </section>
  );
}

/** the real 3D Gus as a still (rendered from the model): his palm is open, and a lantern lifts off it on a loop */
const GUS_STILL = '/homepage-v2/images/giving-back-gus.webp';
/** where his open palm is in the still, as a share of its width and height */
const PALM = { x: 14, y: 19 };

function GusWithLanterns() {
  return (
    <div aria-hidden className="gb-anim relative mx-auto aspect-[524/1100] h-[clamp(400px,38vw,560px)] max-md:h-[310px] [@media(max-height:520px)]:h-[74svh]">
      {/* a patch of soft snow and his shadow, so he stands on something */}
      <div className="absolute -bottom-[3%] left-1/2 h-[12%] w-[190%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.95),rgba(255,247,241,0.6)_40%,rgba(255,247,241,0)_70%)]" />
      <div className="absolute bottom-[0.5%] left-[54%] h-[4%] w-[78%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(ellipse,rgba(120,62,40,0.32),rgba(120,62,40,0)_70%)]" />
      {/* the lantern's warm light around his hand */}
      <div
        className="absolute h-[46%] w-[120%] rounded-full bg-[radial-gradient(circle,rgba(255,168,84,0.5),rgba(255,140,60,0.16)_38%,rgba(255,140,60,0)_64%)] [mask-image:linear-gradient(to_bottom,transparent_8%,#000_48%)]"
        style={{ left: `${PALM.x}%`, top: `${PALM.y - 2}%`, animation: 'gb-glow 4.5s ease-in-out infinite', transform: 'translate(-50%, -50%)' }}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={GUS_STILL} alt="" width={524} height={1100} loading="lazy" decoding="async" className="relative h-full w-full object-contain" />
      {/* lanterns lifting off his palm, one after another */}
      {[0, -4.5].map((delay) => (
        <span
          key={delay}
          className="absolute h-[9%] w-[17%] max-md:h-[10%] max-md:w-[19%]"
          style={{ left: `${PALM.x + 1}%`, top: `${PALM.y - 9}%`, transform: 'translate(-50%, -40%)', animation: `gb-release 9s cubic-bezier(0.35,0,0.4,1) ${delay}s infinite` }}
        >
          <PaperLantern className="h-full w-full" />
        </span>
      ))}
    </div>
  );
}

function Believe() {
  return (
    <section aria-labelledby="gb-believe" className="relative overflow-hidden bg-gradient-to-b from-[#fbf1ea] to-[#f8dccb] pb-[12svh] pt-[10svh] max-md:pb-20 max-md:pt-10">
      <LanternField count={7} seed={29} mask={['linear-gradient(to bottom, transparent, #000 15%, #000 45%, transparent 62%)']} />
      <div className={WRAP}>
        <div className="grid grid-cols-12 items-end gap-x-10 max-md:grid-cols-1 max-md:gap-y-6">
          <div className="col-span-8 max-md:col-span-1">
            <RevealOnView>
              <Kicker n="02" />
              <h2 id="gb-believe" className="font-display text-[1.5rem] font-extrabold uppercase tracking-[0.12em] text-brand-navy max-md:text-[1.2rem]">
                What We <span className="text-brand-orange">Believe</span>
              </h2>
            </RevealOnView>
            <RevealOnView delay={120}>
              <p className="mt-8 font-display text-[clamp(2.9rem,5.6vw,6.2rem)] font-extrabold leading-[0.98] tracking-[-0.05em] text-brand-navy max-md:mt-6 max-md:text-[2.6rem]">
                Success should go beyond <span className="bg-gradient-to-r from-[#f5862a] via-[#ef6f4f] to-[#d9507a] bg-clip-text text-transparent">business growth.</span>
              </p>
            </RevealOnView>
          </div>
          <RevealOnView delay={200} from="right" className="col-span-4 flex justify-center pl-[6%] max-md:col-span-1 max-md:pl-[12%]">
            <GusWithLanterns />
          </RevealOnView>
        </div>
        <div className="relative mt-[10svh] grid grid-cols-[1fr_auto_1fr] gap-x-14 max-lg:gap-x-10 max-md:mt-10 max-md:grid-cols-1 max-md:gap-y-8">
          <RevealOnView delay={100}>
            <p className={BODY_DARK}>
              <span className="font-display font-bold text-brand-navy">At Chooli Digital Marketing, we believe that when our clients grow, local communities should benefit too.</span> By
              supporting nonprofit organizations chosen by our clients, we help turn monthly marketing partnerships into something more meaningful.
            </p>
          </RevealOnView>
          <span aria-hidden className="w-px self-stretch bg-gradient-to-b from-transparent via-brand-orange/45 to-transparent max-md:hidden" />
          <RevealOnView delay={220}>
            <p className={BODY_DARK}>
              Whether the cause supports {CAUSE_WORDS.map((w, i) => (
                <span key={w}>
                  <span className={`whitespace-nowrap ${MARK_DARK}`}>{w}</span>
                  {i < CAUSE_WORDS.length - 1 ? ', ' : ''}
                </span>
              ))}, or another mission close to your heart, we want your growth to help make a positive difference.
            </p>
          </RevealOnView>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ 4. how it works: the stream */

/** the monthly retainer flowing on; its 10% peels off and rises into a lantern (viewBox 1000 x 440) */
const MAIN_D = 'M -20 340 C 110 300 230 380 360 340 C 470 306 560 286 660 318 C 780 356 900 372 1020 330';
const BRANCH_D = 'M 514 304 C 600 282 640 226 696 176 C 752 126 800 112 846 100';

function Stream({ still }: { still: boolean }) {
  const wrap = useRef<HTMLDivElement>(null);
  const mainMask = useRef<SVGPathElement>(null);
  const branchMask = useRef<SVGPathElement>(null);
  const tenth = useRef<HTMLSpanElement>(null);
  const retainer = useRef<HTMLSpanElement>(null);
  const [lit, setLit] = useState(false);

  useScrollFrame(wrap, (r, vh) => {
    const p = still ? 1 : clamp01((vh - r.top) / (vh * 0.55 + r.height * 0.55));
    const a = smooth(0, 0.5, p);
    const b = smooth(0.45, 0.85, p);
    mainMask.current?.setAttribute('stroke-dashoffset', String(1 - a));
    branchMask.current?.setAttribute('stroke-dashoffset', String(1 - b));
    if (retainer.current) retainer.current.style.opacity = String(smooth(0.12, 0.3, p));
    if (tenth.current) {
      tenth.current.style.opacity = String(smooth(0.6, 0.78, p));
      tenth.current.style.transform = `translate(-50%, -50%) scale(${0.85 + 0.15 * smooth(0.6, 0.85, p)})`;
    }
    setLit(p > 0.86);
  });

  return (
    <div ref={wrap} className="relative mt-[8svh] max-md:-mx-6 max-md:mt-10 max-md:overflow-hidden">
      <div className="relative aspect-[1000/440] w-full max-md:w-[165%] max-md:-translate-x-[33%]">
        <svg viewBox="0 0 1000 440" className="gb-anim absolute inset-0 h-full w-full overflow-visible" aria-hidden>
          <defs>
            <linearGradient id="gb-flow-g" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#ffcf8a" />
              <stop offset="0.55" stopColor="#ff9a4d" />
              <stop offset="1" stopColor="#ff86a6" />
            </linearGradient>
            {/* every filter and mask works in the whole drawing's space, so no glow is ever clipped to a box */}
            <filter id="gb-blur-s" filterUnits="userSpaceOnUse" x="-200" y="-200" width="1400" height="840">
              <feGaussianBlur stdDeviation="6" />
            </filter>
            <filter id="gb-blur-l" filterUnits="userSpaceOnUse" x="-200" y="-200" width="1400" height="840">
              <feGaussianBlur stdDeviation="18" />
            </filter>
            <filter id="gb-soft-edge" filterUnits="userSpaceOnUse" x="-200" y="-200" width="1400" height="840">
              <feGaussianBlur stdDeviation="16" />
            </filter>
            {/* the stream fades in from nothing at its left end and out again at its right end */}
            <linearGradient id="gb-main-fade" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1000" y2="0">
              <stop offset="0" stopColor="#000" />
              <stop offset="0.16" stopColor="#fff" />
              <stop offset="0.84" stopColor="#fff" />
              <stop offset="1" stopColor="#000" />
            </linearGradient>
            {/* the 10% strand grows out of the stream, and softens where it meets the lantern */}
            <linearGradient id="gb-branch-fade" gradientUnits="userSpaceOnUse" x1="514" y1="304" x2="846" y2="100">
              <stop offset="0" stopColor="#000" />
              <stop offset="0.2" stopColor="#fff" />
              <stop offset="0.86" stopColor="#fff" />
              <stop offset="1" stopColor="#555" />
            </linearGradient>
            <mask id="gb-main-m" maskUnits="userSpaceOnUse" x="-200" y="-200" width="1400" height="840">
              <g filter="url(#gb-soft-edge)">
                <path ref={mainMask} d={MAIN_D} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1} stroke="#fff" strokeWidth="130" fill="none" />
              </g>
            </mask>
            <mask id="gb-main-f" maskUnits="userSpaceOnUse" x="-200" y="-200" width="1400" height="840">
              <rect x="-200" y="-200" width="1400" height="840" fill="url(#gb-main-fade)" />
            </mask>
            <mask id="gb-branch-m" maskUnits="userSpaceOnUse" x="-200" y="-200" width="1400" height="840">
              <g filter="url(#gb-soft-edge)">
                <path ref={branchMask} d={BRANCH_D} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1} stroke="#fff" strokeWidth="130" fill="none" />
              </g>
            </mask>
            <mask id="gb-branch-f" maskUnits="userSpaceOnUse" x="-200" y="-200" width="1400" height="840">
              <rect x="-200" y="-200" width="1400" height="840" fill="url(#gb-branch-fade)" />
            </mask>
          </defs>
          <g mask="url(#gb-main-m)">
            <g mask="url(#gb-main-f)">
              <path d={MAIN_D} stroke="#ff9a4d" strokeOpacity="0.22" strokeWidth="50" fill="none" filter="url(#gb-blur-l)" />
              <path d={MAIN_D} stroke="url(#gb-flow-g)" strokeOpacity="0.8" strokeWidth="14" fill="none" filter="url(#gb-blur-s)" />
              <path d={MAIN_D} stroke="#fff3dc" strokeWidth="2.6" fill="none" strokeLinecap="round" />
              <path d={MAIN_D} pathLength={1} stroke="#fffaf0" strokeOpacity="0.7" strokeWidth="3.2" strokeLinecap="round" strokeDasharray="0.012 0.11" fill="none" filter="url(#gb-blur-s)" style={{ animation: 'gb-flow 10s linear infinite' }} />
            </g>
          </g>
          <g mask="url(#gb-branch-m)">
            <g mask="url(#gb-branch-f)">
              <path d={BRANCH_D} stroke="#ffb35c" strokeOpacity="0.32" strokeWidth="36" fill="none" filter="url(#gb-blur-l)" />
              <path d={BRANCH_D} stroke="#ffc27a" strokeOpacity="0.85" strokeWidth="9" fill="none" filter="url(#gb-blur-s)" />
              <path d={BRANCH_D} stroke="#fff6e4" strokeWidth="2.2" fill="none" strokeLinecap="round" />
              <path d={BRANCH_D} pathLength={1} stroke="#ffffff" strokeOpacity="0.8" strokeWidth="3" strokeLinecap="round" strokeDasharray="0.03 0.22" fill="none" filter="url(#gb-blur-s)" style={{ animation: 'gb-flow 5s linear infinite' }} />
            </g>
          </g>
        </svg>

        <span
          ref={retainer}
          className="absolute left-[25%] top-[57%] -translate-x-1/2 whitespace-nowrap rounded-full bg-white/10 px-4 py-1.5 font-sans text-[0.78rem] font-extrabold uppercase tracking-[0.2em] text-[#ffe2bd] ring-1 ring-inset ring-white/25 backdrop-blur-sm max-md:left-[47%] max-md:text-[0.62rem]"
          style={{ opacity: 0 }}
        >
          Monthly Retainer
        </span>
        <span
          ref={tenth}
          className="absolute left-[64%] top-[33%] font-display text-[clamp(2.6rem,5vw,4.6rem)] font-extrabold tracking-[-0.04em] text-[#fff1da] [text-shadow:0_0_30px_rgba(255,150,70,0.9),0_0_80px_rgba(255,120,60,0.6)] max-md:text-[2.2rem]"
          style={{ opacity: 0, transform: 'translate(-50%, -50%)' }}
        >
          10%
        </span>
        <span className={`absolute left-[84.6%] top-[22.7%] h-[18%] -translate-x-1/2 transition-transform duration-[1200ms] ease-[cubic-bezier(0.2,0.9,0.2,1)] ${lit ? '-translate-y-[125%]' : '-translate-y-full'}`} style={{ aspectRatio: '60 / 80' }}>
          <PaperLantern lit={lit ? 1 : 0.15} className="h-full w-full" />
        </span>
      </div>
    </div>
  );
}

function How({ still }: { still: boolean }) {
  return (
    <section
      aria-labelledby="gb-how"
      className="relative overflow-hidden bg-[linear-gradient(to_bottom,#f8dccb_0%,#f2ad92_10%,#c9718a_22%,#6c4c8c_36%,#2a2d6a_50%,#161c47_64%,#141a44_100%)] pb-[14svh] pt-[34svh] max-md:pb-16 max-md:pt-[26svh]"
    >
      <Stars className="top-[38%] h-[62%]" />
      <LanternField count={12} seed={53} className="h-[55%]" />
      <div className={WRAP}>
        <div className="grid grid-cols-12 gap-x-10 gap-y-8 max-lg:gap-x-0">
          <RevealOnView className="col-span-6 max-lg:col-span-12">
            <Kicker n="03" light />
            <h2 id="gb-how" className={`${H2_BASE} text-white`}>
              How It{' '}
              <br />
              <span className="text-[#ffb067]">Works</span>
            </h2>
          </RevealOnView>
          <RevealOnView delay={150} className="relative col-span-5 col-start-8 pt-[3.2rem] max-lg:col-span-12 max-lg:col-start-1 max-lg:pt-0">
            <span aria-hidden className={`${RULE} via-[#ffb067]/45`} />
            <p className="font-display text-[clamp(1.35rem,1.9vw,1.75rem)] font-bold leading-[1.38] tracking-[-0.01em] text-white max-md:text-[1.2rem]">
              For every monthly client we work with, Chooli donates <span className="text-[#ffb067]">10% of the monthly retainer</span> to a nonprofit
              organization of the client&rsquo;s choice.
            </p>
            <p className={`${BODY_LIGHT} mt-6`}>
              That means when you invest in your business through <span className={MARK_LIGHT}>SEO services</span>,{' '}
              <span className={MARK_LIGHT}>website development</span>, <span className={MARK_LIGHT}>Local SEO services</span>, or{' '}
              <span className={MARK_LIGHT}>paid advertising</span>, you are also helping support a cause that matters to you.
            </p>
          </RevealOnView>
        </div>
        <Stream still={still} />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ 5. your choice: lanterns to light */

function Choice() {
  const [choice, setChoice] = useState(-1);
  return (
    <section aria-labelledby="gb-choice" className="relative overflow-hidden bg-[#141a44] pb-[18svh] pt-[10svh] max-md:pb-20 max-md:pt-12">
      <Stars count={110} className="top-0" />
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-[48%] h-[70vh] w-[110vw] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse,rgba(120,80,170,0.35),rgba(120,80,170,0)_65%)]" />
      <div className={`${WRAP} text-center`}>
        <RevealOnView>
          <div className="flex justify-center">
            <Kicker n="04" light />
          </div>
          <h2 id="gb-choice" className={`${H2_BASE} text-white`}>
            Your Choice,{' '}
            <br />
            <span className="text-[#ffb067]">Your Impact</span>
          </h2>
          <p className="mx-auto mt-7 max-w-[640px] font-display text-[clamp(1.2rem,1.6vw,1.45rem)] font-bold leading-[1.45] text-white max-md:text-[1.1rem]">
            When you partner with Chooli, you choose the nonprofit you want to support.
          </p>
        </RevealOnView>

        <RevealOnView delay={150}>
          <ul aria-label="Causes" className="gb-anim mx-auto mt-[9svh] flex max-w-[1060px] flex-wrap items-start justify-center gap-x-6 gap-y-10 max-md:mt-12 max-md:gap-x-3 max-md:gap-y-8">
            {CAUSES.map((c, i) => {
              const on = choice === i;
              return (
                <li key={c} className="w-[180px] max-md:w-[30%]">
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => setChoice(on ? -1 : i)}
                    className="group flex w-full flex-col items-center gap-4 rounded-2xl pb-2 pt-4 outline-none focus-visible:ring-2 focus-visible:ring-[#ffb067]"
                  >
                    {/* all on one line, floating together (the same gentle bob, in step) */}
                    <span className="block" style={{ animation: 'gb-bob 6s ease-in-out infinite' }}>
                      <PaperLantern
                        lit={on ? 1 : 0.28}
                        className={`h-[104px] w-[78px] transition-transform duration-700 ease-[cubic-bezier(0.2,0.9,0.2,1)] max-md:h-[78px] max-md:w-[58px] ${on ? '-translate-y-6 scale-110' : 'group-hover:-translate-y-2'}`}
                      />
                    </span>
                    {/* room for two lines on every label, so the labels start on one line too */}
                    <span className={`flex min-h-[2.6em] items-start justify-center text-center font-sans text-[0.95rem] font-bold leading-[1.3] transition-colors duration-500 max-md:text-[0.78rem] ${on ? 'text-[#ffb067]' : 'text-white/75 group-hover:text-white'}`}>
                      {c}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </RevealOnView>

        <RevealOnView delay={100}>
          <p className={`${BODY_LIGHT} mx-auto mt-[9svh] max-w-[780px] max-md:mt-12`}>
            <span className="font-display font-bold text-white">This gives you the opportunity to connect your business growth with your values.</span> Instead
            of marketing being only about visibility, traffic, and leads, it also becomes a way to support{' '}
            <span className={MARK_LIGHT}>meaningful work in the community</span>.
          </p>
        </RevealOnView>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ 6. the finale */

function Finale({ device }: { device: Device }) {
  const section = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const [shown, setShown] = useState(false);
  const [ready, setReady] = useState(false);
  // loaded only while near the screen (see Opening); early enough to be ready on arrival
  const mount = useNear(section, '120% 0px');
  const near = useNear(section, '10% 0px');
  useEffect(() => {
    if (!mount) setReady(false);
  }, [mount]);
  const onReady = useCallback(() => setReady(true), []);
  useScrollFrame(section, (r, vh) => {
    progress.current = pinProgress(r, vh);
    if (r.top < vh * 0.3) setShown(true);
  });
  return (
    <section ref={section} aria-labelledby="gb-join" className="relative h-[165svh] bg-[#141a44]">
      <div className="sticky top-0 h-svh overflow-hidden">
        {/* the scene's first frame, shown while it loads (the scene fades in over it) */}
        <picture>
          <source media="(max-aspect-ratio: 85/100)" srcSet={FINALE_POSTER_TALL} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={FINALE_POSTER} alt="" aria-hidden fetchPriority="low" decoding="async" className="absolute inset-0 h-full w-full bg-[#2a2550] object-cover" />
        </picture>
        <div aria-hidden className={`absolute inset-0 transition-opacity duration-1000 ${ready ? 'opacity-100' : 'opacity-0'}`}>
          {device?.gl && mount && <GivingScene mode="finale" progress={progress} active={near} lite={device.lite} still={device.still} onReady={onReady} />}
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[24svh] bg-gradient-to-b from-[#141a44] to-transparent" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[70svh] bg-[radial-gradient(ellipse_at_50%_30%,rgba(20,18,60,0.45),rgba(20,18,60,0)_62%)]" />
        <div className={`${WRAP} pt-[15svh] text-center max-md:pt-[13svh] [@media(max-height:520px)]:pt-[64px]`}>
          <div className={`flex justify-center ${stepClass(shown, 0)}`}>
            <Kicker n="05" light />
          </div>
          <h2
            id="gb-join"
            className={`font-display text-[clamp(2.8rem,5.4vw,5.6rem)] font-extrabold leading-[1] tracking-[-0.045em] text-white [text-shadow:0_6px_40px_rgba(20,15,60,0.5)] max-md:text-[2.4rem] [@media(max-height:520px)]:text-[2.1rem] ${stepClass(shown, 0)}`}
          >
            Join Us in Making{' '}
            <br />
            <span className="bg-gradient-to-r from-[#ffd59a] via-[#ffb067] to-[#ff8a6a] bg-clip-text text-transparent">a Difference</span>
          </h2>
          <p
            className={`mx-auto mt-7 max-w-[600px] font-display text-[clamp(1.15rem,1.5vw,1.4rem)] font-bold leading-[1.45] text-white [text-shadow:0_2px_16px_rgba(20,15,60,0.55)] max-md:mt-5 max-md:text-[1.04rem] [@media(max-height:520px)]:mt-2 [@media(max-height:520px)]:text-[0.98rem] ${stepClass(shown, 1)}`}
          >
            Together, we can grow your business and give back to the causes that matter.
          </p>
          <p className={`mx-auto mt-4 max-w-[580px] font-sans text-[1.06rem] leading-[1.7] text-white/88 [text-shadow:0_2px_14px_rgba(20,15,60,0.6)] max-md:text-[0.94rem] [@media(max-height:520px)]:mt-2 [@media(max-height:520px)]:text-[0.85rem] [@media(max-height:520px)]:leading-[1.5] ${stepClass(shown, 2)}`}>
            If you are ready to build a stronger marketing strategy while supporting your community, Chooli Digital Marketing is ready to help.
          </p>
          <div className={stepClass(shown, 3)}>
            <BrandButton href={LINKS.contact} className="mt-9 max-md:mt-7 [@media(max-height:520px)]:mt-4">
              Contact Chooli Digital Marketing
            </BrandButton>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ the page */

/**
 * Gus and the mountain start downloading with the page (links in its head), not only once the 3D
 * code has loaded and asked for them, so the opening scene is ready sooner. The mountain matches
 * the scene's choice: the lite one below 1024px.
 */
function usePreloadModels() {
  const fetchOpts = { as: 'fetch', crossOrigin: 'anonymous', fetchPriority: 'high' } as const;
  preload(CHARACTER.url, fetchOpts);
  preload(MOUNTAIN.url, { ...fetchOpts, media: '(min-width: 1024px)' } as Parameters<typeof preload>[1]);
  preload(MOUNTAIN.urlLite, { ...fetchOpts, media: '(max-width: 1023.98px)' } as Parameters<typeof preload>[1]);
}

export function GivingBackStory() {
  usePreloadModels();
  const device = useDevice();
  return (
    <>
      <style href="gb-anim" precedence="default">
        {PAGE_CSS}
      </style>
      <Opening device={device} />
      <Why />
      <Believe />
      <How still={!!device?.still} />
      <Choice />
      <Finale device={device} />
    </>
  );
}
