'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { POINTING_GUS } from '@/lib/animation/config';
import { useIsDesktop } from '@/lib/animation/introScroll';
import { pointState } from '@/components/3d/PointingGus';

const PointingGus = dynamic(() => import('@/components/3d/PointingGus'), { ssr: false });

/**
 * Desktop: the real 3D Gus pointing at "See Our Case Studies" (the button is the next element
 * in the same row). Loads when the section is near, renders only while it is on screen, points
 * when it comes into view and again when the button is hovered. Phones keep the drawing.
 */
export function PointingGusSlot({ className }: { className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const desktop = useIsDesktop();
  const [near, setNear] = useState(false);
  const [onScreen, setOnScreen] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!desktop || !el) return;
    const ioNear = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: '150% 0px' });
    const ioOn = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting));
    const ioStart = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !pointState.startAt) pointState.startAt = performance.now();
      },
      { threshold: POINTING_GUS.threshold },
    );
    [ioNear, ioOn, ioStart].forEach((io) => io.observe(el));

    // hovering the button makes him point again (once he is pointing, and not mid-nudge)
    const button = el.parentElement?.querySelector<HTMLElement>('.cb-btn');
    const again = () => {
      const now = performance.now();
      if (!pointState.startAt) pointState.startAt = now;
      else if (now - pointState.startAt > 1200 && now - pointState.nudgeAt > POINTING_GUS.nudge * 1000) pointState.nudgeAt = now;
    };
    button?.addEventListener('pointerenter', again);
    return () => {
      [ioNear, ioOn, ioStart].forEach((io) => io.disconnect());
      button?.removeEventListener('pointerenter', again);
    };
  }, [desktop]);

  return (
    <div ref={box} aria-hidden className={className}>
      {desktop && near && <PointingGus active={onScreen} />}
    </div>
  );
}
