'use client';

/**
 * The blog: Gus walks up through the snow on a bright day, stops left of centre and turns to
 * present the newest post, a cover story on the right; he presents it again every few seconds.
 * The rest of the posts follow as a magazine: rows of one large story and two smaller ones,
 * mirrored row by row, with "Load More" as on the live page.
 *
 * The scene is the Giving Back summit (components/giving/GivingScene, blog mode). A still of its
 * first frame shows while it loads, and the canvas fades in over it.
 *
 * Copy: the live blog page's heading and labels ("Read Time", "Read More", "Load More"), word for
 * word. Titles show capitalised, as the live page shows them.
 */

import dynamic from 'next/dynamic';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { preload } from 'react-dom';
import { BrandButton } from '@/components/ui/BrandButton';
import { CHARACTER, MOUNTAIN } from '@/lib/animation/config';
import { postDate, postUrl, toPost, type BlogPost } from '@/lib/blog';
import { PostArt } from './covers';

const loadScene = () => import('@/components/giving/GivingScene');
const GivingScene = dynamic(loadScene, { ssr: false });
// the 3D code starts downloading as soon as this module runs
if (typeof window !== 'undefined') void loadScene();

const POSTER = '/homepage-v2/images/blog-poster.webp';
const POSTER_TALL = '/homepage-v2/images/blog-poster-tall.webp';
/** posts the magazine shows at first, and how many more each "Load More" adds */
const STEP = 6;

const WRAP = 'relative mx-auto w-full max-w-[1320px] px-12 max-lg:px-8 max-md:px-5';

/* ------------------------------------------------------------------ device */

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

type Device = { gl: boolean; lite: boolean; still: boolean } | null;

function useDevice(): Device {
  const [d, setD] = useState<Device>(null);
  useEffect(() => {
    setD({ gl: hasWebGL(), lite: window.innerWidth < 1024, still: window.matchMedia('(prefers-reduced-motion: reduce)').matches });
  }, []);
  return d;
}

/** true while the element is on screen (the scene stops drawing when the page is scrolled past it) */
function useOnScreen(ref: React.RefObject<HTMLElement | null>) {
  const [on, setOn] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { rootMargin: '10% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return on;
}

/** true once the element's top has come into view, or it is above the screen (cards rise in as they're reached) */
function useSeen<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    // reached, or already scrolled past (a jump to the end skips cards an observer would miss)
    const check = () => el.getBoundingClientRect().top < window.innerHeight * 0.88 && setSeen(true);
    check();
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    return () => {
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };
  }, [seen]);
  return [ref, seen] as const;
}

/** Gus and the mountain start downloading with the page (links in its head) */
function usePreloadModels() {
  const opts = { as: 'fetch', crossOrigin: 'anonymous', fetchPriority: 'high' } as const;
  preload(CHARACTER.url, opts);
  preload(MOUNTAIN.url, { ...opts, media: '(min-width: 1024px)' } as Parameters<typeof preload>[1]);
  preload(MOUNTAIN.urlLite, { ...opts, media: '(max-width: 1023.98px)' } as Parameters<typeof preload>[1]);
}

/** the live posts, read again in the browser on the live site; keeps the built list if that fails */
function useLivePosts(initial: BlogPost[]) {
  const [posts, setPosts] = useState(initial);
  useEffect(() => {
    let off = false;
    fetch('/api/public/posts?page=1&limit=100')
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        const list = (json?.posts ?? []).map(toPost) as BlogPost[];
        if (!off && list.length) setPosts(list);
      })
      .catch(() => {});
    return () => {
      off = true;
    };
  }, []);
  return posts;
}

/* ------------------------------------------------------------------ motion */

const CSS = `
@keyframes bl-word { from { transform: translateY(40%) rotate(3deg); opacity: 0; filter: blur(8px); } to { transform: none; opacity: 1; filter: none; } }
@keyframes bl-shine { to { background-position: 200% 50%; } }
@keyframes bl-draw { to { stroke-dashoffset: 0; } }
@keyframes bl-gleam { 0% { left: -45%; } 30%, 100% { left: 130%; } }
/* glass: a rim that catches the light at the top left and fades round the sides (a masked border) */
.bl-rim {
  position: absolute; inset: 0; border-radius: inherit; padding: 1.5px; pointer-events: none;
  background: linear-gradient(140deg, rgba(255,255,255,0.95), rgba(255,255,255,0.3) 22%, rgba(255,255,255,0.06) 50%, rgba(255,255,255,0.18) 78%, rgba(255,255,255,0.65));
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor;
  mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0);
}
/* frosted grain on the glass */
.bl-grain {
  position: absolute; inset: 0; border-radius: inherit; pointer-events: none; opacity: 0.22; mix-blend-mode: overlay;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.9 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}
@media (prefers-reduced-motion: reduce) {
  .bl-anim { animation: none !important; }
}
`;

/** a heading word: rises in out of a blur; the warm ones carry a slowly moving shimmer */
function Word({ on, i, warm, children }: { on: boolean; i: number; warm?: boolean; children: ReactNode }) {
  return (
    <span className="inline-block">
      <span
        className={`inline-block ${on ? 'bl-anim [animation:bl-word_1100ms_cubic-bezier(0.16,1,0.3,1)_both]' : 'opacity-0'}`}
        style={on ? { animationDelay: `${i * 110}ms` } : undefined}
      >
        {warm ? (
          <span className="bl-anim inline-block bg-[linear-gradient(90deg,#ffd59a,#ffb067_25%,#ff7a4a_50%,#ffb067_75%,#ffd59a)] bg-[length:200%_100%] bg-clip-text text-transparent [animation:bl-shine_6s_linear_infinite] [filter:drop-shadow(0_6px_28px_rgba(255,130,50,0.35))]">
            {children}
          </span>
        ) : (
          children
        )}
      </span>
    </span>
  );
}

/* ------------------------------------------------------------------ pieces */

const ClockIcon = () => (
  <svg viewBox="0 0 24 24" className="h-[14px] w-[14px] shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <circle cx="12" cy="12" r="9.5" />
    <path d="M12 6.8V12l3.6 3.6" />
  </svg>
);
const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" className="h-[13px] w-[13px]" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

/**
 * "Read Time · 10 Minutes" and the date, as on the live cards, in the theme's small-label style
 * (the FAQ's "• FAQ"). `stack` puts the date on its own line, for narrow cards.
 */
export function Meta({ post, tone = 'light', stack }: { post: BlogPost; tone?: 'light' | 'dark'; stack?: boolean }) {
  const dark = tone === 'dark';
  return (
    <div className={`flex font-sans ${stack ? 'flex-col items-start gap-1.5' : 'flex-wrap items-center justify-between gap-x-4 gap-y-1.5'}`}>
      <span className={`inline-flex items-center gap-2 whitespace-nowrap text-[0.7rem] font-extrabold uppercase tracking-[0.16em] ${dark ? 'text-[#ffb067]' : 'text-[#b9510f]'}`}>
        <ClockIcon />
        <span>Read Time</span>
        <span aria-hidden className="h-1 w-1 rounded-full bg-brand-orange" />
        <span className={dark ? 'text-white' : 'text-brand-navy'}>{post.readTime}</span>
      </span>
      <time dateTime={post.date} className={`text-[0.8rem] font-semibold ${dark ? 'text-white/75' : 'text-brand-ink/55'}`}>
        {postDate(post.date)}
      </time>
    </div>
  );
}

/**
 * The post's picture at 16:9: a drawing about what the post says (components/blog/covers), in place
 * of the uploaded images. A slow zoom on hover.
 */
function Cover({ post, className = '', fill = false }: { post: BlogPost; className?: string; eager?: boolean; fill?: boolean }) {
  // `fill`: takes the height its card gives it, the whole drawing centred in it
  return (
    <div className={`relative overflow-clip bg-[#f7f9fc] ${fill ? '' : 'aspect-video'} ${className}`}>
      <PostArt slug={post.slug} fit={fill ? 'contain' : 'cover'} className="transition-transform duration-[1200ms] ease-[cubic-bezier(0.2,0.9,0.2,1)] group-hover:scale-[1.04]" />
    </div>
  );
}

/** "Read More": navy small caps that turn orange, with the button's orange dot and arrow */
function ReadMore() {
  return (
    <span className="inline-flex items-center gap-2.5 font-sans text-[0.72rem] font-extrabold uppercase tracking-[0.16em] text-brand-navy transition-colors duration-300 group-hover:text-brand-orange">
      Read More
      <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-orange text-white shadow-[0_6px_14px_-6px_rgba(245,134,42,0.9)] transition-transform duration-500 ease-[cubic-bezier(0.2,0.9,0.2,1)] group-hover:translate-x-1">
        <ArrowIcon />
      </span>
    </span>
  );
}

/* ------------------------------------------------------------------ the newest post (hero) */

/**
 * A pane of frosted glass over the scene: the sky and snow show through, blurred and a little
 * brighter; a rim that catches the light at the top left; the glass's thickness as a faint inner
 * glow and a darker lower edge; fine grain; a reflection band along the top; and a gleam that
 * crosses now and then. A navy shade sits only under the type, so it reads over bright snow.
 */
function CoverStory({ post, on }: { post: BlogPost; on: boolean }) {
  return (
    <article
      className={`group relative rounded-[28px] transition-[opacity,transform,filter] delay-[500ms] duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${on ? 'translate-y-0 opacity-100 blur-0' : 'translate-y-8 opacity-0 blur-[6px]'}`}
    >
      {/* the shadow the pane casts, soft and a little blue */}
      <span aria-hidden className="pointer-events-none absolute inset-x-6 -bottom-6 top-10 rounded-[40px] bg-[rgba(10,24,60,0.45)] blur-3xl" />
      <div className="relative overflow-clip rounded-[28px] bg-[linear-gradient(160deg,rgba(255,255,255,0.22),rgba(255,255,255,0.06)_45%,rgba(255,255,255,0.10))] p-3.5 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.10),inset_0_0_14px_rgba(255,255,255,0.22),inset_0_0_40px_rgba(255,255,255,0.08),inset_0_-12px_24px_-14px_rgba(10,24,60,0.4),0_1px_0_rgba(255,255,255,0.25)] backdrop-blur-[12px] backdrop-brightness-[1.12] backdrop-saturate-[1.8]">
        <span aria-hidden className="bl-grain" />
        {/* the navy shade under the type */}
        <span aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(16,30,64,0)_40%,rgba(16,30,64,0.26)_72%,rgba(16,30,64,0.36))] max-md:[@media(max-height:780px)]:bg-[linear-gradient(to_bottom,rgba(16,30,64,0.26),rgba(16,30,64,0.36))]" />
        {/* a reflection band across the top of the glass */}
        <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[38%] bg-[linear-gradient(to_bottom,rgba(255,255,255,0.22),rgba(255,255,255,0)_100%)] [clip-path:ellipse(85%_100%_at_30%_0%)]" />
        {/* the gleam */}
        <span aria-hidden className="bl-anim pointer-events-none absolute -top-1/4 left-[-45%] h-[150%] w-[22%] rotate-[18deg] bg-[linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,0.28),rgba(255,255,255,0))] [animation:bl-gleam_7s_ease-in-out_2.4s_infinite]" />
        {/* the picture, set into the glass (left out on short phone screens, so Gus stays in view) */}
        <div className="relative rounded-[18px] p-[1px] shadow-[0_16px_34px_-20px_rgba(8,20,50,0.8)] max-md:[@media(max-height:780px)]:hidden">
          <span aria-hidden className="bl-rim" />
          <Cover post={post} eager className="rounded-[17px]" />
        </div>
        <div className="relative px-3 pb-2 pt-5 max-md:[@media(max-height:780px)]:pt-3">
          <Meta post={post} tone="dark" />
          <h2 className="mt-3 font-display text-[clamp(1.5rem,1.85vw,1.95rem)] font-extrabold capitalize leading-[1.12] tracking-[-0.02em] text-white [text-shadow:0_2px_18px_rgba(8,20,50,0.5)]">
            <a href={postUrl(post.slug)} className="outline-none after:absolute after:inset-0 after:content-[''] focus-visible:underline">
              {post.title}
            </a>
          </h2>
          <div className="relative mt-5 pt-5">
            {/* an etched line: dark under light, as cut into glass */}
            <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-[rgba(8,20,50,0.22)] shadow-[0_1px_0_rgba(255,255,255,0.22)]" />
            {/* a frosted pill, like the post cards' Read More: navy small caps and the orange arrow dot */}
            <a
              href={postUrl(post.slug)}
              tabIndex={-1}
              aria-hidden
              className="group/cta relative z-10 inline-flex items-center gap-3 rounded-full border border-white/70 bg-white/85 py-1.5 pl-5 pr-1.5 shadow-[0_12px_26px_-14px_rgba(8,20,50,0.65),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-md transition-[background-color,box-shadow] duration-300 hover:bg-white hover:shadow-[0_16px_30px_-14px_rgba(8,20,50,0.7),inset_0_1px_0_rgba(255,255,255,1)]"
            >
              <span className="font-sans text-[0.74rem] font-extrabold uppercase tracking-[0.16em] text-brand-navy">Read More</span>
              <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-orange text-white shadow-[0_6px_14px_-6px_rgba(245,134,42,0.9)] transition-transform duration-500 ease-[cubic-bezier(0.2,0.9,0.2,1)] group-hover/cta:translate-x-1 group-hover:translate-x-1">
                <ArrowIcon />
              </span>
            </a>
          </div>
        </div>
        <span aria-hidden className="bl-rim" />
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ the posts */

const SHELL =
  'group relative overflow-clip rounded-[18px] border border-[#e1e9f2] bg-white shadow-[0_22px_50px_-36px_rgba(23,55,106,0.5)] outline-none transition-[transform,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.2,0.9,0.2,1)] hover:-translate-y-1 hover:border-brand-orange/35 hover:shadow-[0_30px_60px_-32px_rgba(23,55,106,0.55)] focus-visible:ring-2 focus-visible:ring-brand-orange';

/** the theme's orange top rule (as on the SEO services panel), drawn across on hover */
const TopRule = () => (
  <span aria-hidden className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-brand-orange transition-transform duration-700 ease-[cubic-bezier(0.2,0.9,0.2,1)] group-hover:scale-x-100" />
);

export function Card({ post, size }: { post: BlogPost; size: 'large' | 'small' | 'wide' }) {
  const [ref, seen] = useSeen<HTMLAnchorElement>();
  const rise = `transition-[opacity,translate] duration-[1000ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${seen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`;

  if (size === 'small') {
    return (
      <a ref={ref} href={postUrl(post.slug)} className={`${SHELL} ${rise} flex flex-1 gap-6 p-3 max-md:flex-col max-md:gap-0 max-md:p-0`}>
        <TopRule />
        {/* the picture runs the card's full height; the story fills the rest, Read More at the foot.
            Phones: the picture on top, as on the large cards */}
        <Cover post={post} fill className="w-[48%] shrink-0 rounded-[12px] max-md:aspect-video max-md:w-full max-md:rounded-none max-md:border-b max-md:border-[#e1e9f2]" />
        <div className="flex min-w-0 flex-1 flex-col py-3 pr-3 max-md:px-5 max-md:pb-5 max-md:pt-5">
          <Meta post={post} stack />
          <h3 className="mb-4 mt-3 font-display text-[1.3rem] font-extrabold max-md:text-[1.3rem] capitalize leading-[1.2] tracking-[-0.018em] text-brand-navy">{post.title}</h3>
          <div className="mt-auto border-t border-[#e1e9f2] pt-4">
            <ReadMore />
          </div>
        </div>
      </a>
    );
  }
  if (size === 'wide') {
    // a lone post at the end: picture on the left, the story beside it
    return (
      <a ref={ref} href={postUrl(post.slug)} className={`${SHELL} ${rise} grid grid-cols-12 items-center gap-8 p-3 max-md:grid-cols-1 max-md:gap-0 max-md:p-0`}>
        <TopRule />
        <Cover post={post} className="col-span-7 rounded-[12px] max-md:col-span-1 max-md:rounded-none max-md:border-b max-md:border-[#e1e9f2]" />
        <div className="col-span-5 py-4 pr-6 max-md:col-span-1 max-md:px-5 max-md:pb-5 max-md:pt-5">
          <Meta post={post} stack />
          <h3 className="mt-3 font-display text-[1.85rem] font-extrabold max-md:text-[1.4rem] capitalize leading-[1.12] tracking-[-0.025em] text-brand-navy">{post.title}</h3>
          <div className="mt-6 border-t border-[#e1e9f2] pt-5">
            <ReadMore />
          </div>
        </div>
      </a>
    );
  }
  return (
    <a ref={ref} href={postUrl(post.slug)} className={`${SHELL} ${rise} flex h-full flex-col`}>
      <TopRule />
      <Cover post={post} className="border-b border-[#e1e9f2]" />
      <div className="flex flex-1 flex-col px-6 pb-5 pt-5 max-md:px-5">
        <Meta post={post} />
        <h3 className="mb-5 mt-3 font-display text-[1.5rem] font-extrabold max-md:text-[1.4rem] capitalize leading-[1.15] tracking-[-0.02em] text-brand-navy">{post.title}</h3>
        <div className="mt-auto border-t border-[#e1e9f2] pt-4">
          <ReadMore />
        </div>
      </div>
    </a>
  );
}

/** one row: a large post and two smaller ones, the large one on the left or the right */
function Row({ group, flip }: { group: BlogPost[]; flip: boolean }) {
  const [main, ...side] = group;
  // a short last row: one post runs the full width; two share it
  if (group.length === 1) return <Card post={main} size="wide" />;
  if (group.length === 2)
    return (
      <div className="grid grid-cols-2 gap-7 max-md:grid-cols-1 max-md:gap-5">
        {group.map((p) => (
          <Card key={p.id} post={p} size="large" />
        ))}
      </div>
    );
  return (
    <div className="grid grid-cols-12 gap-7 max-lg:grid-cols-1 max-md:gap-5">
      <div className={`col-span-7 max-lg:col-span-1 ${flip ? 'order-2 max-lg:order-none' : ''}`}>
        <Card post={main} size="large" />
      </div>
      <div className={`col-span-5 flex h-full flex-col gap-7 max-lg:col-span-1 max-md:gap-5 ${flip ? 'order-1 max-lg:order-none' : ''}`}>
        {side.map((p) => (
          <Card key={p.id} post={p} size="small" />
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ the posts' backdrop */

/**
 * Behind the posts: the snowy range our other pages use behind their sections (how-we-work-bg),
 * held in place while the cards scroll over it. (No lanterns: they belong to Giving Back.)
 */
function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className="sticky top-0 h-svh overflow-clip">
        <div className="absolute inset-0 bg-cover bg-[center_38%] opacity-95" style={{ backgroundImage: "url('/homepage-v2/images/how-we-work-bg.webp')" }} />
        {/* warmth from the right and cool from the left, as on the service pages */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_100%_25%,rgba(245,134,42,0.12),rgba(245,134,42,0)_45%),radial-gradient(ellipse_at_0%_80%,rgba(96,160,204,0.14),rgba(96,160,204,0)_50%)]" />
      </div>
      {/* the hero's snow runs into the section, and the section settles to paper before the footer */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#f7f9fc] to-[#f7f9fc]/0" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#f7f9fc] to-[#f7f9fc]/0" />
    </div>
  );
}

/* ------------------------------------------------------------------ the page */

export function BlogStory({ initial }: { initial: BlogPost[] }) {
  usePreloadModels();
  const posts = useLivePosts(initial);
  const device = useDevice();
  const hero = useRef<HTMLElement>(null);
  const onScreen = useOnScreen(hero);
  const [ready, setReady] = useState(false);
  const [intro, setIntro] = useState(false);
  const [shown, setShown] = useState(STEP);
  const progress = useRef(0);
  const onReady = useCallback(() => setReady(true), []);

  useEffect(() => {
    if (!device) return;
    const t = setTimeout(() => setIntro(true), device.still || !device.gl ? 60 : 350);
    return () => clearTimeout(t);
  }, [device]);

  const [cover, ...rest] = posts;
  const visible = rest.slice(0, shown);
  const rows: BlogPost[][] = [];
  for (let i = 0; i < visible.length; i += 3) rows.push(visible.slice(i, i + 3));

  return (
    <>
      <style>{CSS}</style>
      <section ref={hero} aria-labelledby="blog-title" className="relative h-svh min-h-[720px] overflow-clip bg-[#b9c8e4] max-md:min-h-[680px]">
        {/* the scene, the whole screen */}
        <div aria-hidden className="absolute inset-0 overflow-clip">
          <picture>
            <source media="(max-aspect-ratio: 85/100)" srcSet={POSTER_TALL} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={POSTER} alt="" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
          </picture>
          <div className={`absolute inset-0 transition-opacity duration-1000 ${ready ? 'opacity-100' : 'opacity-0'}`}>
            {device?.gl && <GivingScene mode="blog" progress={progress} active={onScreen} lite={device.lite} still={device.still} onReady={onReady} />}
          </div>
          {/* shade at the top (header and heading) and the snow sinking into the page below */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[46%] bg-[linear-gradient(to_bottom,rgba(16,30,72,0.62),rgba(16,30,72,0.18)_60%,rgba(16,30,72,0))]" />
          <div className="pointer-events-none absolute inset-y-0 left-0 w-[55%] bg-[radial-gradient(ellipse_at_0%_20%,rgba(16,30,72,0.45),rgba(16,30,72,0)_65%)]" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[18%] bg-[linear-gradient(to_bottom,rgba(247,249,252,0),rgba(247,249,252,0.85)_70%,#f7f9fc)]" />
        </div>

        {/* phones and tablets: the heading at the top, Gus in the middle, the post at the foot */}
        <div className={`${WRAP} relative grid h-full grid-cols-12 gap-x-8 pb-[9svh] pt-[120px] max-lg:flex max-lg:flex-col max-lg:justify-between max-lg:pb-7 max-lg:pt-[112px] max-md:pt-[96px]`}>
          <div className="col-span-7 self-start max-lg:self-stretch">
            <h1
              id="blog-title"
              className="relative font-display text-[clamp(3rem,5vw,5.4rem)] font-extrabold max-lg:text-[clamp(2.3rem,9.6vw,4rem)] leading-[1.02] tracking-[-0.045em] text-white [text-shadow:0_6px_40px_rgba(10,16,50,0.45)]"
            >
              <Word on={intro} i={0}>
                Latest
              </Word>{' '}
              <Word on={intro} i={1} warm>
                News &amp;
              </Word>{' '}
              <br />
              <span className="relative inline-block">
                <Word on={intro} i={2} warm>
                  Marketing
                </Word>
                {/* a brush stroke that draws itself under "Marketing" */}
                <svg aria-hidden viewBox="0 0 300 24" preserveAspectRatio="none" className="pointer-events-none absolute -bottom-[0.12em] left-[1%] h-[0.2em] w-[98%] overflow-visible">
                  <defs>
                    <linearGradient id="bl-brush" x1="0" x2="1">
                      <stop offset="0" stopColor="#ffd59a" />
                      <stop offset="0.55" stopColor="#ffb067" />
                      <stop offset="1" stopColor="#ff7a4a" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M4 16C60 7 130 5 200 9s80 6 96 3"
                    pathLength={1}
                    fill="none"
                    stroke="url(#bl-brush)"
                    strokeWidth="7"
                    strokeLinecap="round"
                    strokeDasharray="1"
                    strokeDashoffset="1"
                    className={intro ? 'bl-anim [animation:bl-draw_1100ms_cubic-bezier(0.65,0,0.35,1)_900ms_forwards]' : ''}
                    style={{ filter: 'drop-shadow(0 0 8px rgba(255,150,70,0.6))' }}
                  />
                </svg>
              </span>{' '}
              <Word on={intro} i={3}>
                Tips
              </Word>
            </h1>
          </div>

          {/* the newest post, which Gus presents */}
          {cover && (
            <div className="col-span-5 col-start-8 row-start-1 self-center max-lg:mx-auto max-lg:w-full max-lg:max-w-[500px]">
              <CoverStory post={cover} on={intro} />
            </div>
          )}
        </div>
      </section>

      {/* the rest, as a magazine */}
      {rest.length > 0 && (
        <section aria-label="More posts" className="relative overflow-clip bg-[#f7f9fc] pb-28 pt-10 max-md:pb-20 max-md:pt-6">
          <Backdrop />
          <div className={`${WRAP} flex flex-col gap-7 max-md:gap-5`}>
            {rows.map((group, r) => (
              <Row key={group[0].id} group={group} flip={r % 2 === 1} />
            ))}
            {shown < rest.length && (
              <div className="mt-8 flex justify-center">
                <BrandButton type="button" icon="down" onClick={() => setShown((n) => n + STEP)}>
                  Load More
                </BrandButton>
              </div>
            )}
          </div>
        </section>
      )}
    </>
  );
}
