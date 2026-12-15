'use client';

/**
 * The contact page: Gus walks up through the snow at dusk and waves hello, between the heading and
 * the phone, email and hours on the left and the form on the right, which is a chat with Chooli:
 * its bubbles carry the page's line and ask for each field, and the visitor answers in white
 * bubbles. Gus looks toward the chat while it is being filled in and waves again when the message
 * is sent. Phones and upright tablets stack it: the scene with the heading over its sky, then the
 * chat and the contacts.
 *
 * The scene is the Giving Back summit (components/giving/GivingScene, contact mode). A still of its
 * first frame shows while it loads, and the canvas fades in over it.
 *
 * Copy: the live contact page, word for word. The form has its three fields and posts them, as it
 * does, to the site's /api/contact endpoint.
 */

import dynamic from 'next/dynamic';
import { useCallback, useEffect, useRef, useState, type FocusEvent, type FormEvent, type ReactNode } from 'react';
import { preload } from 'react-dom';
import { BrandButton } from '@/components/ui/BrandButton';
import { CHARACTER, MOUNTAIN } from '@/lib/animation/config';

const loadScene = () => import('@/components/giving/GivingScene');
const GivingScene = dynamic(loadScene, { ssr: false });
// the 3D code starts downloading as soon as this module runs
if (typeof window !== 'undefined') void loadScene();

const POSTER = '/homepage-v2/images/contact-poster.webp';
const POSTER_TALL = '/homepage-v2/images/contact-poster-tall.webp';

const PHONE = '812-987-7007';
const EMAIL = 'support@choolidigitalmarketing.com';
const HOURS = '9.00am – 5.00pm';
/** the site's contact endpoint (server/routes/contactRoutes.js); Vite proxies /api in development */
const ENDPOINT = '/api/contact';
/** the live page's own messages after a send */
const SENT = 'Thank you for your message! We will get back to you soon.';
const FAILED = 'Sorry, there was an error submitting your message. Please try again.';

/**
 * Wide screens (1024px+ held landscape) lay it out side by side over the full-screen scene;
 * everything else stacks. Every class below that differs between the two is written out with
 * this `lg:landscape:` prefix.
 */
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

/** Gus and the mountain start downloading with the page (links in its head) */
function usePreloadModels() {
  const opts = { as: 'fetch', crossOrigin: 'anonymous', fetchPriority: 'high' } as const;
  preload(CHARACTER.url, opts);
  preload(MOUNTAIN.url, { ...opts, media: '(min-width: 1024px)' } as Parameters<typeof preload>[1]);
  preload(MOUNTAIN.urlLite, { ...opts, media: '(max-width: 1023.98px)' } as Parameters<typeof preload>[1]);
}

/** the copy rises in, one step after another, once the page has started */
function rise(on: boolean, step: number) {
  const delay = ['delay-[0ms]', 'delay-[140ms]', 'delay-[280ms]', 'delay-[420ms]'][step];
  return `transition-[opacity,transform,filter] duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${delay} ${on ? 'translate-y-0 opacity-100 blur-0' : 'translate-y-6 opacity-0 blur-[6px]'}`;
}

/** a heading word: rises in out of a blur; the warm ones carry a slowly moving shimmer */
function Word({ on, i, warm, children }: { on: boolean; i: number; warm?: boolean; children: ReactNode }) {
  return (
    <span className="inline-block">
      <span
        className={`inline-block ${on ? 'ct-anim [animation:ct-word_1100ms_cubic-bezier(0.16,1,0.3,1)_both]' : 'opacity-0'}`}
        style={on ? { animationDelay: `${i * 110}ms` } : undefined}
      >
        {warm ? (
          <span className="ct-anim inline-block bg-[linear-gradient(90deg,#ffd59a,#ffb067_25%,#ff7a4a_50%,#ffb067_75%,#ffd59a)] bg-[length:200%_100%] bg-clip-text text-transparent [animation:ct-shine_6s_linear_infinite] [filter:drop-shadow(0_6px_28px_rgba(255,130,50,0.35))]">
            {children}
          </span>
        ) : (
          children
        )}
      </span>
    </span>
  );
}

/* ------------------------------------------------------------------ icons (line, in the brand orange) */

const ICON = 'h-[22px] w-[22px] shrink-0';
const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" className={ICON} {...stroke} aria-hidden>
    <path d="M6.6 2.8c.6 0 3 5.4 3 6 0 1.2-1.8 2.4-2.4 3.6-.6 1.2.6 2.4 1.8 3.6.5.5 2.4 2.4 3.6 1.8 1.2-.6 2.4-2.4 3.6-2.4.6 0 6 2.4 6 3 0 2.4-1.8 4.2-3.6 4.8-1.8.6-3 .6-5.4 0s-4.2-1.2-7.2-4.2-3.6-4.8-4.2-7.2-.6-3.6 0-5.4S4.2 2.8 6.6 2.8Z" />
    <path d="M14.6 6.6c.8.4 1.5.9 2.1 1.5.6.6 1.1 1.3 1.4 2.1M15.8 2.6c1.7.4 3.2 1.3 4.4 2.5 1.2 1.2 2 2.7 2.5 4.4" />
  </svg>
);
const MailIcon = () => (
  <svg viewBox="0 0 24 24" className={ICON} {...stroke} aria-hidden>
    <rect x="2.5" y="4.5" width="19" height="15" rx="3" />
    <path d="m3.5 7 7.1 5.3c.8.6 2 .6 2.8 0L20.5 7" />
  </svg>
);
const ClockIcon = () => (
  <svg viewBox="0 0 24 24" className={ICON} {...stroke} aria-hidden>
    <circle cx="12" cy="12" r="9.5" />
    <path d="M12 6.8V12l3.6 3.6" />
  </svg>
);

/* ------------------------------------------------------------------ the contacts */

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" {...stroke} aria-hidden>
    <path d="M7 17 17 7M8.5 7H17v8.5" />
  </svg>
);

/* ------------------------------------------------------------------ the contacts */

/**
 * One way to reach Chooli, as an editorial row: the icon in a ring of lantern light, the detail in
 * large type, a fine rule between rows that draws itself in. The links show an arrow on hover.
 */
function Row({ icon, children, href, i, on }: { icon: ReactNode; children: ReactNode; href?: string; i: number; on: boolean }) {
  const inner = (
    <>
      <span
        className="ct-anim grid h-[52px] w-[52px] shrink-0 place-items-center rounded-full border-[1.5px] border-[#ffb067] bg-[radial-gradient(circle_at_35%_30%,rgba(255,176,103,0.18),rgba(20,26,74,0.6))] text-[#ffc085] [animation:ct-breathe_3.6s_ease-in-out_infinite] transition-colors duration-300 group-hover:border-[#ffd9b0] group-hover:text-[#ffe2c2]"
        style={{ animationDelay: `${i * 1.2}s` }}
      >
        {/* the phone gives a little ring every few seconds */}
        <span className={`grid place-items-center ${i === 0 ? 'ct-anim [animation:ct-ring_4.5s_ease-in-out_2.5s_infinite]' : ''}`}>{icon}</span>
      </span>
      <span className="relative min-w-0 whitespace-nowrap font-display text-[clamp(1.1rem,1.45vw,1.4rem)] font-bold tracking-[-0.015em] text-white [text-shadow:0_2px_16px_rgba(10,10,40,0.6)] transition-colors duration-300 group-hover:text-[#ffe2c2] max-md:whitespace-normal max-md:text-[1.02rem]">
        {children}
        {href && <span aria-hidden className="absolute -bottom-1 left-0 h-[2px] w-full origin-left scale-x-0 rounded-full bg-gradient-to-r from-[#ffd59a] to-[#ff8a5c] transition-transform duration-500 ease-[cubic-bezier(0.2,0.9,0.2,1)] group-hover:scale-x-100" />}
      </span>
      {href && (
        <span aria-hidden className="ml-auto -translate-x-2 text-[#ffb067] opacity-0 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.2,0.9,0.2,1)] group-hover:translate-x-0 group-hover:opacity-100">
          <ArrowIcon />
        </span>
      )}
    </>
  );
  const cls = 'group flex items-center gap-5 py-5 outline-none focus-visible:rounded-xl focus-visible:ring-2 focus-visible:ring-[#ffb067] max-md:gap-4 max-md:py-4';
  return (
    <li
      className={`relative ${on ? 'ct-anim [animation:ct-in-x_1000ms_cubic-bezier(0.16,1,0.3,1)_both]' : 'opacity-0'}`}
      style={on ? { animationDelay: `${650 + i * 140}ms` } : undefined}
    >
      {i > 0 && (
        <span
          aria-hidden
          className={`absolute inset-x-0 top-0 h-px origin-left bg-gradient-to-r from-white/30 via-white/15 to-transparent transition-transform duration-[1200ms] ease-[cubic-bezier(0.65,0,0.35,1)] ${on ? 'scale-x-100' : 'scale-x-0'}`}
          style={{ transitionDelay: `${900 + i * 160}ms` }}
        />
      )}
      {href ? (
        <a href={href} className={cls}>
          {inner}
        </a>
      ) : (
        <div className={cls}>{inner}</div>
      )}
    </li>
  );
}

function Rows({ on, className = '' }: { on: boolean; className?: string }) {
  return (
    <ul className={className}>
      <Row icon={<PhoneIcon />} href={`tel:${PHONE}`} i={0} on={on}>
        {PHONE}
      </Row>
      <Row icon={<MailIcon />} href={`mailto:${EMAIL}`} i={1} on={on}>
        {/* on phones the address goes onto two lines after the @, never breaking mid-word */}
        {EMAIL.split('@')[0]}@<span className="max-md:block">{EMAIL.split('@')[1]}</span>
      </Row>
      <Row icon={<ClockIcon />} i={2} on={on}>
        {HOURS}
      </Row>
    </ul>
  );
}

/* ------------------------------------------------------------------ the chat */

/** the page's own small motions (all switched off for reduced motion) */
const CSS = `
@keyframes ct-in-x { from { opacity: 0; transform: translateX(-28px); filter: blur(6px); } to { opacity: 1; transform: none; filter: none; } }
@keyframes ct-word { from { transform: translateY(40%) rotate(3deg); opacity: 0; filter: blur(8px); } to { transform: none; opacity: 1; filter: none; } }
@keyframes ct-pop { from { opacity: 0; transform: translateY(12px) scale(0.94); } to { opacity: 1; transform: none; } }
@keyframes ct-dot { 0%, 60%, 100% { transform: translateY(0); opacity: 0.45; } 30% { transform: translateY(-4px); opacity: 1; } }
@keyframes ct-shine { to { background-position: 200% 50%; } }
@keyframes ct-draw { to { stroke-dashoffset: 0; } }
@keyframes ct-ring { 0%, 14%, 100% { rotate: 0deg; } 2%, 6%, 10% { rotate: -14deg; } 4%, 8%, 12% { rotate: 14deg; } }
@keyframes ct-spin { to { rotate: 360deg; } }
@keyframes ct-sheen { 0% { left: -45%; } 28%, 100% { left: 130%; } }
@keyframes ct-breathe { 0%, 100% { box-shadow: 0 0 16px -6px rgba(255,150,70,0.45); } 50% { box-shadow: 0 0 34px -2px rgba(255,150,70,0.85); } }
@keyframes ct-halo { 0%, 100% { opacity: 0.55; } 50% { opacity: 0.85; } }
@keyframes ct-lantern {
  0% { transform: translate(-50%, 0) scale(0.5); opacity: 0; }
  12% { opacity: 1; }
  70% { opacity: 1; }
  100% { transform: translate(calc(-50% + var(--dx)), -560px) scale(0.85) rotate(var(--r)); opacity: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .ct-anim { animation: none !important; }
}
`;

/** a bubble's way in: they pop up one after another once Chooli has "typed" */
function pop(on: boolean, step: number) {
  return on ? { className: 'ct-anim origin-bottom-left [animation:ct-pop_600ms_cubic-bezier(0.2,0.9,0.25,1.15)_both]', style: { animationDelay: `${step * 140}ms` } } : { className: 'hidden', style: undefined };
}

/** Chooli's bubbles, on the left */
const THEM = 'max-w-[88%] self-start rounded-[18px] rounded-bl-[6px] bg-white/[0.1] px-4 font-sans text-[0.95rem] text-white/92 ring-1 ring-inset ring-white/[0.08]';
/** the visitor's answers: white bubbles on the right, lifting and ringing orange while in use */
const ME =
  'w-[82%] self-end rounded-[18px] rounded-br-[6px] border border-transparent bg-white px-4 font-sans text-[1rem] text-[#0f2147] shadow-[0_8px_20px_-12px_rgba(4,8,40,0.7)] outline-none transition-[border-color,box-shadow,transform] duration-300 ease-[cubic-bezier(0.2,0.9,0.2,1)] focus:-translate-y-[2px] focus:border-[#f5862a] focus:shadow-[0_0_0_4px_rgba(245,134,42,0.3),0_14px_28px_-14px_rgba(4,8,40,0.8)]';
/** a question bubble warms while its answer is being typed */
const ASK = `${THEM} py-2 font-semibold transition-[background-color,color] duration-300 group-focus-within/f:bg-[#ffb067]/20 group-focus-within/f:text-[#ffe2c2]`;

type Status = 'idle' | 'sending' | 'sent' | 'error';

function ChatForm({ intro, quick, onAttention, onSent }: { intro: boolean; quick: boolean; onAttention: (on: boolean) => void; onSent: () => void }) {
  const [status, setStatus] = useState<Status>('idle');
  // Chooli "types" for a moment before the first bubble
  const [typed, setTyped] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (!intro) return;
    const t = setTimeout(() => setTyped(true), quick ? 0 : 1300);
    return () => clearTimeout(t);
  }, [intro, quick]);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setStatus('sending');
    clearTimeout(timer.current);
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: data.name, email: data.email, message: data.message }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.success === false) throw new Error('failed');
      setStatus('sent');
      form.reset();
      onSent();
    } catch {
      setStatus('error');
    }
    // as on the live page, the note clears itself after a while
    timer.current = setTimeout(() => setStatus('idle'), 8000);
  }

  // Gus looks toward the chat while focus is anywhere inside it
  const focusIn = () => onAttention(true);
  const focusOut = (e: FocusEvent<HTMLFormElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) onAttention(false);
  };

  return (
    <>
      {/* the chat's top bar */}
      <div className="flex items-center gap-3 border-b border-white/10 bg-white/[0.05] px-5 py-4 max-md:px-4">
        <span className="ct-anim relative grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white [animation:ct-breathe_3.6s_ease-in-out_infinite]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/homepage-v2/brand/chooli-logo.svg" alt="" width={30} height={26} className="h-[26px] w-[30px] object-contain" />
        </span>
        <span className="font-display text-[0.98rem] font-bold tracking-[-0.01em] text-white">Chooli Digital Marketing</span>
      </div>

      <form onSubmit={submit} onFocus={focusIn} onBlur={focusOut} className="flex flex-col gap-3 p-5 max-md:p-4 [@media(max-height:820px)]:gap-2.5" aria-describedby="contact-status">
        {/* Chooli typing… */}
        {intro && !typed && (
          <span aria-hidden className="ct-anim flex w-fit items-center gap-1.5 self-start rounded-[18px] rounded-bl-[6px] bg-white/[0.1] px-4 py-3.5 [animation:ct-pop_400ms_ease-out_both]">
            {[0, 1, 2].map((k) => (
              <span key={k} className="ct-anim h-2 w-2 rounded-full bg-white [animation:ct-dot_1s_ease-in-out_infinite]" style={{ animationDelay: `${k * 0.15}s` }} />
            ))}
          </span>
        )}
        {!intro && <span aria-hidden className="h-[46px]" />}

        <p {...pop(typed, 0)} className={`${THEM} py-3 leading-[1.55] ${pop(typed, 0).className}`}>
          Here&rsquo;s how you can contact us for any questions or concerns. Feel free to submit a form over to the right or reach out with one of the methods below!
        </p>

        <div className="group/f flex flex-col gap-2">
          <label htmlFor="ct-name" {...pop(typed, 1)} className={`${ASK} ${pop(typed, 1).className}`}>
            Name
          </label>
          <input id="ct-name" name="name" type="text" required autoComplete="name" {...pop(typed, 2)} className={`h-12 ${ME} ${pop(typed, 2).className} origin-bottom-right`} />
        </div>
        <div className="group/f flex flex-col gap-2">
          <label htmlFor="ct-email" {...pop(typed, 3)} className={`${ASK} ${pop(typed, 3).className}`}>
            Email address
          </label>
          <input id="ct-email" name="email" type="email" required autoComplete="email" {...pop(typed, 4)} className={`h-12 ${ME} ${pop(typed, 4).className} origin-bottom-right`} />
        </div>
        <div className="group/f flex flex-col gap-2">
          <label htmlFor="ct-message" {...pop(typed, 5)} className={`${ASK} ${pop(typed, 5).className}`}>
            How can we help you?
          </label>
          <textarea
            id="ct-message"
            name="message"
            required
            rows={3}
            {...pop(typed, 6)}
            className={`block h-[92px] resize-none py-3 ${ME} ${pop(typed, 6).className} origin-bottom-right [@media(max-height:820px)]:h-[68px]`}
          />
        </div>

        {/* the button; once the message is sent, Chooli's reply (the live page's own words) takes its place for a while */}
        <div id="contact-status" aria-live="polite" className="contents">
          {status === 'sent' || status === 'error' ? (
            <p
              role={status === 'error' ? 'alert' : 'status'}
              className={`ct-anim mt-1 flex min-h-[54px] items-center gap-2.5 ${THEM} !max-w-none self-stretch py-3 leading-[1.5] [animation:ct-pop_600ms_cubic-bezier(0.2,0.9,0.25,1.15)_both] ${status === 'sent' ? '!bg-[#22c55e]/18 !ring-[#22c55e]/40' : '!bg-[#ef4444]/18 !ring-[#ef4444]/40'}`}
            >
              <span aria-hidden className={`mt-[2px] grid h-5 w-5 shrink-0 place-items-center rounded-full ${status === 'sent' ? 'bg-[#22c55e]' : 'bg-[#ef4444]'} text-[#0b1638]`}>
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
                  {status === 'sent' ? <path d="m5 12.5 4.5 4.5L19 7.5" /> : <path d="M12 7v6M12 17h.01" />}
                </svg>
              </span>
              {status === 'sent' ? SENT : FAILED}
            </p>
          ) : (
            <div {...pop(typed, 7)} className={`relative mt-1 overflow-clip rounded-full [&_.cb-btn]:shadow-[0_14px_34px_-12px_rgba(245,134,42,0.8)] ${pop(typed, 7).className}`}>
              <BrandButton type="submit" disabled={status === 'sending'} className={`!w-full justify-center ${status === 'sending' ? 'pointer-events-none opacity-70' : ''}`}>
                {status === 'sending' ? 'Sending…' : 'Send It Our Way'}
              </BrandButton>
              {/* a sheen that crosses the button every few seconds */}
              <span aria-hidden className="ct-anim pointer-events-none absolute inset-y-0 z-10 w-[38%] -skew-x-[20deg] bg-gradient-to-r from-transparent via-white/45 to-transparent [animation:ct-sheen_5s_ease-in-out_3.5s_infinite]" style={{ left: '-45%' }} />
            </div>
          )}
        </div>
      </form>
    </>
  );
}

/* ------------------------------------------------------------------ the page */

export function ContactStory() {
  usePreloadModels();
  const device = useDevice();
  const section = useRef<HTMLElement>(null);
  const onScreen = useOnScreen(section);
  const [ready, setReady] = useState(false);
  const [intro, setIntro] = useState(false);
  const progress = useRef(0);
  const attention = useRef(0);
  const cue = useRef(0);
  const onReady = useCallback(() => setReady(true), []);
  const onAttention = useCallback((on: boolean) => {
    attention.current = on ? 1 : 0;
  }, []);
  const [lanterns, setLanterns] = useState<number[]>([]);
  const onSent = useCallback(() => {
    cue.current += 1;
    const id = Date.now();
    setLanterns((l) => [...l, id]);
    setTimeout(() => setLanterns((l) => l.filter((x) => x !== id)), 4800);
  }, []);

  useEffect(() => {
    if (!device) return;
    const t = setTimeout(() => setIntro(true), device.still || !device.gl ? 60 : 350);
    return () => clearTimeout(t);
  }, [device]);

  return (
    <section
      ref={section}
      aria-labelledby="contact-title"
      className="relative overflow-clip bg-[linear-gradient(to_bottom,#141a44_0%,#18285a_55%,#1d3d6c_100%)] lg:landscape:h-svh lg:landscape:min-h-[700px]"
    >
      <style>{CSS}</style>
      {/* the scene: the top of the page when stacked, the whole screen when side by side */}
      <div aria-hidden className="absolute inset-x-0 top-0 h-[max(64svh,430px)] overflow-clip lg:landscape:inset-0 lg:landscape:h-auto">
        <picture>
          <source media="(max-aspect-ratio: 85/100)" srcSet={POSTER_TALL} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={POSTER} alt="" fetchPriority="high" className="absolute inset-0 h-full w-full bg-[#1b2357] object-cover" />
        </picture>
        <div className={`absolute inset-0 transition-opacity duration-1000 ${ready ? 'opacity-100' : 'opacity-0'}`}>
          {device?.gl && (
            <GivingScene mode="contact" progress={progress} active={onScreen} lite={device.lite} still={device.still} onReady={onReady} attention={attention} cue={cue} />
          )}
        </div>
        {/* shade at the top (header and heading), behind the copy on the left, and the snow sinking into the page's navy */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[42%] bg-[linear-gradient(to_bottom,rgba(12,14,48,0.6),rgba(12,14,48,0))]" />
        <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[58%] bg-[radial-gradient(ellipse_at_12%_50%,rgba(14,14,50,0.62),rgba(14,14,50,0)_68%)] lg:landscape:block" />
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] bg-[radial-gradient(ellipse_at_88%_55%,rgba(14,14,50,0.42),rgba(14,14,50,0)_66%)] lg:landscape:block" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[30%] bg-[linear-gradient(to_bottom,rgba(24,40,90,0),rgba(24,40,90,0.75)_60%,#18285a)] lg:landscape:h-[24%] lg:landscape:bg-[linear-gradient(to_bottom,rgba(29,61,108,0),rgba(29,61,108,0.7)_60%,#1d3d6c)]" />
      </div>

      <div
        className={`${WRAP} relative flex flex-col pb-20 lg:landscape:grid lg:landscape:h-full lg:landscape:grid-cols-12 lg:landscape:grid-rows-[1fr_auto_auto_1fr] lg:landscape:gap-x-8 lg:landscape:pb-[6svh] lg:landscape:pt-[96px]`}
      >
        {/* the heading: over the sky when stacked */}
        <div className="flex min-h-[max(64svh,430px)] flex-col items-center pt-[110px] text-center max-md:pt-[96px] lg:landscape:col-span-6 lg:landscape:row-start-2 lg:landscape:min-h-0 lg:landscape:items-start lg:landscape:pt-0 lg:landscape:text-left">
          <h1
            id="contact-title"
            className="relative font-display text-[clamp(3rem,6vw,6.4rem)] font-extrabold leading-[1.02] tracking-[-0.045em] text-white [text-shadow:0_6px_40px_rgba(10,10,40,0.45)] max-md:text-[2.8rem]"
          >
            {/* a warm glow behind the words */}
            <span aria-hidden className="ct-anim pointer-events-none absolute -inset-x-10 -inset-y-6 -z-10 rounded-full bg-[radial-gradient(ellipse_at_35%_60%,rgba(255,140,60,0.22),rgba(255,140,60,0)_65%)] blur-2xl [animation:ct-halo_6s_ease-in-out_infinite]" />
            <Word on={intro} i={0} warm>
              Send
            </Word>{' '}
            <Word on={intro} i={1}>
              Us
            </Word>{' '}
            <Word on={intro} i={2}>
              a
            </Word>{' '}
            <br className="hidden lg:landscape:block" />
            <span className="relative inline-block">
              <Word on={intro} i={3} warm>
                Message
              </Word>
              {/* a brush stroke that draws itself under the word */}
              <svg aria-hidden viewBox="0 0 300 24" preserveAspectRatio="none" className="pointer-events-none absolute -bottom-[0.12em] left-[2%] h-[0.2em] w-[96%] overflow-visible">
                <defs>
                  <linearGradient id="ct-brush" x1="0" x2="1">
                    <stop offset="0" stopColor="#ffd59a" />
                    <stop offset="0.55" stopColor="#ffb067" />
                    <stop offset="1" stopColor="#ff7a4a" />
                  </linearGradient>
                </defs>
                <path
                  d="M4 16C60 7 130 5 200 9s80 6 96 3"
                  pathLength={1}
                  fill="none"
                  stroke="url(#ct-brush)"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray="1"
                  strokeDashoffset="1"
                  className={intro ? 'ct-anim [animation:ct-draw_1100ms_cubic-bezier(0.65,0,0.35,1)_900ms_forwards]' : ''}
                  style={{ filter: 'drop-shadow(0 0 8px rgba(255,150,70,0.6))' }}
                />
              </svg>
            </span>
          </h1>
        </div>

        {/* the phone, email and hours: under the heading when side by side, after the chat when stacked */}
        <div className="order-3 mt-10 lg:landscape:order-none lg:landscape:col-span-5 lg:landscape:row-start-3 lg:landscape:mt-10">
          <Rows on={intro} className="mx-auto max-w-[560px] lg:landscape:mx-0 lg:landscape:max-w-[480px]" />
        </div>

        {/* the chat: on the right over the sky, or straight after the scene when stacked */}
        <div
          className={`order-2 mt-2 lg:landscape:order-none lg:landscape:col-span-5 lg:landscape:col-start-8 lg:landscape:row-span-2 lg:landscape:row-start-2 lg:landscape:mt-0 lg:landscape:self-center ${rise(intro, 1)}`}
        >
          <div className="relative mx-auto max-w-[520px] lg:landscape:ml-auto lg:landscape:mr-0">
            {/* a warm halo behind the chat, breathing slowly */}
            <span aria-hidden className="ct-anim pointer-events-none absolute -inset-5 rounded-[44px] bg-[radial-gradient(ellipse_at_85%_0%,rgba(255,150,70,0.45),rgba(255,150,70,0)_55%),radial-gradient(ellipse_at_10%_100%,rgba(90,140,255,0.3),rgba(90,140,255,0)_55%)] blur-2xl [animation:ct-halo_6s_ease-in-out_infinite]" />
            {/* the edge: a fine line with a light running round it */}
            <div className="relative overflow-clip rounded-[28px] bg-white/14 p-[1.5px] shadow-[0_40px_90px_-30px_rgba(4,6,30,0.9)] max-md:rounded-[22px]">
              <span aria-hidden className="ct-anim pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[160%] -translate-x-1/2 -translate-y-1/2 bg-[conic-gradient(from_0deg,transparent_0deg,transparent_240deg,rgba(255,176,103,0.85)_305deg,#fff3e2_330deg,transparent_358deg)] [animation:ct-spin_6s_linear_infinite]" />
              <div className="relative overflow-clip rounded-[26.5px] bg-[linear-gradient(170deg,#1d4380_0%,#17376a_55%,#122c58_100%)] max-md:rounded-[20.5px]">
                <span aria-hidden className="pointer-events-none absolute -right-24 -top-28 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(255,176,103,0.2),rgba(255,176,103,0)_65%)]" />
                <div className="relative">
                  <ChatForm intro={intro} quick={!!device?.still} onAttention={onAttention} onSent={onSent} />
                </div>
              </div>
            </div>
            {/* lanterns float up from the chat when a message is sent */}
            {lanterns.map((id) =>
              [-70, 10, 80].map((dx, k) => (
                <span
                  key={`${id}-${k}`}
                  aria-hidden
                  className="ct-anim pointer-events-none absolute bottom-24 z-20 h-8 w-6 rounded-[42%_42%_30%_30%] bg-[radial-gradient(circle_at_50%_72%,#fff3cf,#ffb24a_55%,#e2632a)] opacity-0 shadow-[0_0_26px_8px_rgba(255,170,80,0.55)] [animation:ct-lantern_3.6s_cubic-bezier(0.3,0.1,0.3,1)_both]"
                  style={{ left: `${50 + (k - 1) * 22}%`, animationDelay: `${k * 0.28}s`, ['--dx' as string]: `${dx}px`, ['--r' as string]: `${(k - 1) * 8}deg` }}
                />
              )),
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
