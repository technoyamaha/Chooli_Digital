'use client';

import { Suspense, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import type { PerspectiveCamera } from 'three';
import { useProgress } from '@react-three/drei';
import { SHOTS } from '@/lib/animation/config';
import { IntroScene } from './IntroScene';
import type { SkyClouds } from './Atmosphere';

export interface ExperienceProps {
  lite?: boolean;
  reducedMotion?: boolean;
  fixedProgress?: number;
  /** stop rendering while the intro is off-screen */
  active?: boolean;
  onReady?: () => void;
  /** 0..1 share of the 3D files (models, textures) downloaded so far, for the loader */
  onProgress?: (share: number) => void;
  /** Gus's model is downloaded: add him to the scene (see IntroScene) */
  withCharacter?: boolean;
  /** keep drawing every frame even for a fixed moment (the clouds keep drifting) */
  continuous?: boolean;
  /**
   * service-page banner: compose the shot for a full frame of `width` x `height` px (the
   * homepage hero at that screen size), then show a canvas-sized window of it, centred
   * across and starting `lift` px above the frame's top edge. The scene keeps that pixel
   * scale at any canvas size: a wider banner shows more on each side, not a bigger mountain.
   * `shift` (share of the canvas width) moves the window left, so the peak sits right of centre.
   */
  frame?: { width: number; height: number; lift: number; shift?: number };
  /** service-page banner options, see IntroScene */
  brandWord?: boolean;
  parallax?: boolean;
  track?: { at: 'summit' | [number, number]; on: (x: number, y: number) => void };
  stand?: { screen: [number, number]; scale: number; haze: number };
  skyClouds?: SkyClouds;
}

/** applies `frame`: the camera keeps the full frame's proportions and draws a window of it */
function FrameWindow({ width, height, lift, shift = 0 }: { width: number; height: number; lift: number; shift?: number }) {
  const camera = useThree((s) => s.camera) as PerspectiveCamera;
  const size = useThree((s) => s.size);
  useFrame(() => {
    const aspect = width / height;
    const x = (width - size.width) / 2 - shift * size.width;
    if (camera.aspect !== aspect) camera.aspect = aspect;
    const v = camera.view;
    if (!v || v.fullWidth !== width || v.fullHeight !== height || v.offsetX !== x || v.offsetY !== -lift || v.width !== size.width || v.height !== size.height) {
      camera.setViewOffset(width, height, x, -lift, size.width, size.height);
    }
  });
  return null;
}

/** Passes the loading manager's progress (files done / files requested) up to the page. */
function LoadProgress({ onProgress }: { onProgress?: (share: number) => void }) {
  const { loaded, total } = useProgress();
  useEffect(() => {
    if (total > 0) onProgress?.(loaded / total);
  }, [loaded, total, onProgress]);
  return null;
}

/** The WebGL canvas. Loaded with next/dynamic (ssr: false) by the intro section. */
export default function Experience({
  lite = false,
  reducedMotion = false,
  fixedProgress,
  active = true,
  onReady,
  onProgress,
  withCharacter = true,
  continuous = false,
  frame,
  brandWord,
  parallax,
  track,
  stand,
  skyClouds,
}: ExperienceProps) {
  const still = fixedProgress !== undefined;
  return (
    <Canvas
      shadows={!lite}
      // capped below the screen's full density: the post effects make every extra pixel costly,
      // and a steady frame rate matters more than the last bit of sharpness while scrolling
      dpr={lite ? [1, 1.25] : [1, 1.5]}
      frameloop={!active ? 'never' : still && !continuous ? 'demand' : 'always'}
      gl={{ antialias: true, powerPreference: 'high-performance', alpha: false }}
      camera={{ fov: SHOTS[0].fov, near: 0.1, far: 600, position: [0, 10, 80] }}
      style={{ position: 'absolute', inset: 0 }}
      aria-hidden
    >
      <color attach="background" args={['#041A35']} />
      {/* only when someone listens: the intro's loader now gets byte progress from preloadModels */}
      {onProgress && <LoadProgress onProgress={onProgress} />}
      {frame && <FrameWindow width={frame.width} height={frame.height} lift={frame.lift} shift={frame.shift} />}
      <Suspense fallback={null}>
        <IntroScene
          lite={lite}
          reducedMotion={reducedMotion}
          fixedProgress={fixedProgress}
          onReady={onReady}
          withCharacter={withCharacter}
          brandWord={brandWord}
          parallax={parallax}
          track={track}
          stand={stand}
          skyClouds={skyClouds}
        />
      </Suspense>
    </Canvas>
  );
}
