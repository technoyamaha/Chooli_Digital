'use client';

import { useEffect, useState } from 'react';
import { DESKTOP_QUERY, TIMELINE } from './config';

type ScrollMap = [number, number][];

/** the intro's scroll length (vh) and scroll -> progress map for this screen size */
export function introTimeline(desktop: boolean): { scrollLengthVh: number; scrollMap: ScrollMap } {
  return desktop ? TIMELINE.desktop : { scrollLengthVh: TIMELINE.scrollLengthVh, scrollMap: TIMELINE.scrollMap };
}

/** the desktop layout right now (read once on the client; false on the server) */
export function isDesktopNow() {
  return typeof window !== 'undefined' && window.matchMedia(DESKTOP_QUERY).matches;
}

/** scroll fraction (0..1 of the scrubbed range) -> timeline progress, piecewise linear */
export function mapScroll(s: number, m: ScrollMap) {
  for (let i = 1; i < m.length; i++) {
    const [s0, p0] = m[i - 1];
    const [s1, p1] = m[i];
    if (s <= s1) return p0 + ((p1 - p0) * (s - s0)) / Math.max(1e-6, s1 - s0);
  }
  return m[m.length - 1][1];
}

/** timeline progress -> scroll fraction (inverse of mapScroll) */
export function scrollForProgress(p: number, m: ScrollMap) {
  for (let i = 1; i < m.length; i++) {
    const [s0, p0] = m[i - 1];
    const [s1, p1] = m[i];
    if (p <= p1) return s0 + ((p - p0) * (s1 - s0)) / Math.max(1e-6, p1 - p0);
  }
  return 1;
}

/** true while the viewport is at least the desktop width; follows resizes */
export function useIsDesktop() {
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY);
    const update = () => setDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return desktop;
}
