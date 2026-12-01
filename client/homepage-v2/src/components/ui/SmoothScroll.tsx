'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SMOOTH_SCROLL } from '@/lib/animation/config';

/** the page's Lenis instance, so buttons can scroll with it (null until mounted / when disabled) */
let current: Lenis | null = null;

/** smooth-scroll the page to `top` (px) through Lenis, so it does not fight the native scroll */
export function scrollPageTo(top: number, duration = 1.6) {
  if (current) current.scrollTo(top, { duration, easing: (t) => 1 - Math.pow(1 - t, 3) });
  else window.scrollTo({ top, behavior: 'smooth' });
}

/**
 * Smooth scrolling for the whole page (Lenis), driven by GSAP's ticker so the scroll position,
 * the ScrollTrigger-driven 3D intro and every frame are updated in the same tick - no
 * double smoothing, no lag-then-catch-up jumps. Touchpad / wheel input is eased into one
 * fluid motion; the native scrollbar stays. Visitors with reduced motion keep 1:1 scrolling.
 */
export function SmoothScroll() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({
      lerp: SMOOTH_SCROLL.lerp,
      wheelMultiplier: SMOOTH_SCROLL.wheelMultiplier,
      smoothWheel: true,
      anchors: true,
      autoRaf: false,
      respectReducedMotion: true,
    });
    current = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    // pause while something locks page scrolling (the full-screen menu sets overflow: hidden)
    const html = document.documentElement;
    const lock = new MutationObserver(() => {
      if (html.style.overflow === 'hidden') lenis.stop();
      else lenis.start();
    });
    lock.observe(html, { attributes: true, attributeFilter: ['style'] });
    return () => {
      lock.disconnect();
      gsap.ticker.remove(tick);
      if (current === lenis) current = null;
      lenis.destroy();
    };
  }, []);
  return null;
}
