'use client';

import dynamic from 'next/dynamic';
import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CHARACTER, COPY, INTRO, LINKS, MOUNTAIN, TEXT, TIMELINE } from '@/lib/animation/config';
import { preloadModels } from '@/lib/animation/preloadModels';
import { BrandButton } from '@/components/ui/BrandButton';
import { introClock } from '@/lib/animation/introClock';
import { progress } from '@/lib/animation/progress';
import { applyReveal, visibility } from '@/lib/animation/reveal';
import { useDeviceProfile } from '@/lib/hooks/useDeviceProfile';
import { introTimeline, mapScroll, useIsDesktop } from '@/lib/animation/introScroll';
import { ScrollHint } from '@/components/ui/ScrollHint';
import { IntroLoader } from '@/components/ui/IntroLoader';
import { GusIntro } from './GusIntro';
import { AboutChooli } from './AboutChooli';

const Experience = dynamic(() => import('@/components/3d/Experience'), { ssr: false });

/** the moment shown when the sequence cannot be scrubbed (reduced motion / no WebGL) */
const STILL_PROGRESS = 0.985;

/**
 * The pinned, scroll-controlled 3D introduction.
 *
 * Pinning uses `position: sticky` (no scroll hijacking, no layout shift); one GSAP
 * ScrollTrigger maps the section's scroll range to a single 0..1 progress value that
 * drives the camera, the character and every text reveal.
 *
 * All copy is real HTML in the document, so it is readable without WebGL.
 */
export function IntroSequence() {
  const root = useRef<HTMLElement>(null);
  const device = useDeviceProfile();
  // desktop gets a shorter intro (about one scroll per screen); see TIMELINE.desktop
  const desktop = useIsDesktop();
  const timeline = introTimeline(desktop);
  const [sceneReady, setSceneReady] = useState(false);
  // loader (Gus's footprints) until the 3D scene is ready; the opening plays after it leaves
  const [loaded, setLoaded] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [loaderDone, setLoaderDone] = useState(false);
  const onLoadProgress = useCallback((share: number) => setLoaded((v) => Math.max(v, share)), []);
  // Both models download in parallel from the start. The loader (and the 3D scene) only wait
  // for the mountain: Gus is hidden in the opening shot, so he joins the scene when his own
  // download is in. Each falls back to loading normally if its preload fails.
  const [modelsIn, setModelsIn] = useState(false);
  const [gusIn, setGusIn] = useState(false);
  useEffect(() => {
    if (!device.ready) return;
    if (!device.webgl) return setModelsIn(true);
    let live = true;
    void import('@/components/3d/Experience'); // fetch the scene's code meanwhile
    preloadModels([device.lite ? MOUNTAIN.urlLite : MOUNTAIN.url], (share) => live && onLoadProgress(share))
      .catch(() => undefined)
      .finally(() => live && setModelsIn(true));
    preloadModels([CHARACTER.url], () => undefined)
      .catch(() => undefined)
      .finally(() => live && setGusIn(true));
    return () => {
      live = false;
    };
    // the device profile is measured once; lite does not change mid-visit
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [device.ready]);
  const [active, setActive] = useState(true);
  const [copyIn, setCopyIn] = useState(false);

  const scrub = device.ready && device.webgl && !device.reducedMotion;
  const still = device.ready && !scrub;

  const el = {
    hero: useRef<HTMLDivElement>(null),
    heroAside: useRef<HTMLDivElement>(null),
    hint: useRef<HTMLDivElement>(null),
    scrim: useRef<HTMLDivElement>(null),
    gusScrim: useRef<HTMLDivElement>(null),
  };

  // text reveals: pure function of progress, written straight to the DOM (no re-renders)
  useEffect(
    () =>
      progress.subscribe((p) => {
        applyReveal(el.hero.current, p, TEXT.hero, 16);
        applyReveal(el.heroAside.current, p, TEXT.hero, 16);
        applyReveal(el.hint.current, p, TEXT.scrollHint, 0);
        if (el.gusScrim.current) el.gusScrim.current.style.opacity = visibility(p, TEXT.gusScrim).toFixed(3);
        if (el.scrim.current) el.scrim.current.style.opacity = visibility(p, TEXT.aboutScrim).toFixed(3);
      }),
    // refs are stable
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  // opening sequence: starts once the scene is shown and the loader has gone (skipped without
  // motion / WebGL)
  useEffect(() => {
    if (still) introClock.skip();
    else if (sceneReady && revealed) introClock.start();
  }, [sceneReady, revealed, still]);
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const schedule = () => {
      clearTimeout(timer);
      const e = introClock.elapsed();
      timer = setTimeout(() => setCopyIn(true), Math.max(0, (INTRO.copyAt - Math.max(e, 0)) * 1000));
    };
    if (introClock.started) schedule();
    const off = introClock.onStart(schedule);
    const fallback = setTimeout(() => setCopyIn(true), 9500);
    return () => {
      off();
      clearTimeout(timer);
      clearTimeout(fallback);
    };
  }, []);

  // scroll -> progress (single ScrollTrigger, cleaned up with gsap.context)
  useEffect(() => {
    if (!device.ready) return;
    if (!scrub) {
      progress.set(STILL_PROGRESS);
      return;
    }
    const section = root.current;
    if (!section) return;
    gsap.registerPlugin(ScrollTrigger);
    const state = { value: 0 };
    const ctx = gsap.context(() => {
      gsap.to(state, {
        value: 1,
        ease: 'none',
        onUpdate: () => progress.set(mapScroll(state.value, timeline.scrollMap)),
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          // the last viewport of the section is where the next section slides over the scene
          end: () => `+=${Math.max(1, section.offsetHeight - window.innerHeight * 2)}`,
          scrub: TIMELINE.scrub,
          invalidateOnRefresh: true,
        },
      });
    }, section);
    return () => {
      ctx.revert();
      progress.set(0);
    };
    // rebuilt when the layout crosses the desktop breakpoint (section height and map change)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [device.ready, scrub, desktop]);

  // Stop rendering WebGL whenever none of the scene can be seen. The next section slides up
  // OVER the pinned scene, so "the intro section is on screen" is not enough: once that
  // section covers the whole viewport the scene is hidden, and rendering it anyway steals
  // GPU time from page scrolling (that was the jerk in the white sections).
  useEffect(() => {
    const section = root.current;
    if (!section) return;
    let frame = 0;
    const check = () => {
      frame = 0;
      const vh = window.innerHeight;
      const intro = section.getBoundingClientRect();
      const next = document.getElementById('after-intro')?.getBoundingClientRect();
      const introOnScreen = intro.bottom > 0 && intro.top < vh;
      // everything from the next section down is opaque, so once its top edge reaches the
      // top of the viewport no part of the scene is visible
      const coveredByNext = !!next && next.top <= 0;
      setActive(introOnScreen && !coveredByNext);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section
      ref={root}
      id="intro"
      aria-label="Introduction"
      className="relative"
      style={{ height: still ? '100svh' : `${timeline.scrollLengthVh}vh` }}
    >
      {!loaderDone && (
        <IntroLoader
          real={loaded}
          ready={sceneReady || (device.ready && !device.webgl)}
          onReveal={() => setRevealed(true)}
          onDone={() => setLoaderDone(true)}
        />
      )}
      <div className="intro-backdrop sticky top-0 h-[100svh] w-full overflow-clip">
        {/* 3D scene */}
        {device.ready && device.webgl && modelsIn && (
          <div
            className="absolute inset-0 transition-opacity duration-[1400ms] ease-out"
            style={{ opacity: sceneReady ? 1 : 0 }}
          >
            <Experience
              lite={device.lite}
              reducedMotion={device.reducedMotion}
              fixedProgress={still ? STILL_PROGRESS : undefined}
              // keep drawing until the first frame is out, even when the page was reloaded
              // scrolled down (the scene is then off screen and would never report ready)
              active={active || !sceneReady}
              onReady={() => setSceneReady(true)}
              withCharacter={gusIn}
            />
          </div>
        )}

        {/* legibility gradients (decorative) */}
        <div aria-hidden className="scrim-top pointer-events-none absolute inset-x-0 top-0 h-40" />
        <div aria-hidden className="scrim-bottom pointer-events-none absolute inset-x-0 bottom-0 h-[42%]" />
        <div
          ref={el.gusScrim}
          aria-hidden
          style={{ opacity: 0 }}
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/30 to-transparent md:bg-gradient-to-r md:from-navy-deep/80 md:via-navy-deep/25 md:to-transparent"
        />
        <div
          ref={el.scrim}
          aria-hidden
          style={{ opacity: 0 }}
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-deep/95 via-navy-deep/55 to-transparent md:bg-gradient-to-l md:from-navy-deep/90 md:via-navy-deep/45 md:to-transparent"
        />

        {/* Scene 01 - opening */}
        <div className={`intro-enter ${copyIn ? 'intro-entered' : ''} absolute inset-0 pointer-events-none`}>
        <div ref={el.hero} data-reveal className="absolute bottom-[17svh] left-6 right-6 md:bottom-[16svh] md:left-[5.5vw] md:right-auto md:max-w-[42rem]">
          {/* soft local wash behind the copy so it reads on bright snow and on the night sky */}
          <div aria-hidden className="hero-wash" />
          <p className="glass-chip relative inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-sans text-[0.68rem] font-extrabold uppercase tracking-[0.26em] text-brand-orange">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-brand-orange" />
            {COPY.hero.eyebrow}
          </p>
          {/* phones keep the original size; desktop: larger, narrower, wraps to 4 balanced lines */}
          <h1 className="text-legible relative mt-4 font-display text-[clamp(1.5rem,2.4vw,2.2rem)] font-bold leading-[1.22] text-paper md:max-w-[10.5em] md:text-balance md:text-[clamp(2rem,3.3vw,3.2rem)] md:leading-[1.12] md:tracking-[-0.01em]">
            {/* each sentence balanced on its own (desktop: 2 + 2 lines) */}
            <span className="block md:text-balance">{COPY.hero.line}</span>
            <span className="block text-brand-orange md:text-balance">{COPY.hero.lineRest}</span>
          </h1>
        </div>
        {/* positioning paragraph, bottom-right, level with the headline */}
        {/* a navy glass card (like "A word from Gus"), so the text reads on the bright mist */}
        <div ref={el.heroAside} data-reveal className="glass-panel absolute bottom-[16svh] right-[5.5vw] hidden max-w-[min(25rem,31vw)] rounded-[22px] px-7 py-6 md:block">
          <span aria-hidden className="block h-[3px] w-10 rounded-full bg-brand-orange" />
          <p className="relative mt-4 font-sans text-[clamp(1rem,1.1vw,1.12rem)] font-medium leading-relaxed text-white [text-shadow:0_1px_2px_rgba(4,26,53,0.35)]">
            {/* a non-breaking hyphen keeps "e-commerce" on one line */}
            {COPY.hero.aside.replace('e-commerce', 'e\u2011commerce')}
          </p>
          {/* same CTA as the header (navy on orange) */}
          <BrandButton href={LINKS.contact} className="pointer-events-auto relative mt-5">
            Talk About Your Business
          </BrandButton>
        </div>
        <div ref={el.hint} data-reveal className="absolute bottom-6 left-1/2 -translate-x-1/2 md:bottom-8">
          <ScrollHint />
        </div>
        {/* desktop: small brand logo, bottom left, through the intro's three screens. It lives in
            the pinned scene, so it leaves with it; after that the header shows the logo. */}
        <div className="absolute bottom-6 left-[3vw] hidden md:block">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/homepage-v2/brand/chooli-logo.svg"
            alt="Chooli Digital Marketing"
            width={168}
            height={166}
            className="h-auto w-[clamp(3rem,4vw,4.25rem)] drop-shadow-[0_8px_18px_rgba(4,26,53,0.45)]"
          />
        </div>
        </div>

        {/* Scene 03 - "It's me, Gus." */}
        <GusIntro />

        {/* Scene 05 - Meet Chooli + Why Choose Chooli */}
        <AboutChooli />
      </div>
    </section>
  );
}
