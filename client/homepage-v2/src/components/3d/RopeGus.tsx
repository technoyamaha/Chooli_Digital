'use client';

import { Suspense, useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { clone as cloneSkinned } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { CHARACTER, ROPE_GUS } from '@/lib/animation/config';
import { ropeState } from '@/lib/animation/ropeState';

/**
 * PARKED (not used yet): Gus climbing down the How We Work line. Not wired into the page - it
 * mounted but did not show Gus yet; to be finished later.
 *
 * Gus climbing down, hands on the line; the clip time follows the scrolled distance.
 */
function Climber() {
  const gltf = useGLTF(CHARACTER.url, false, true);
  const invalidate = useThree((s) => s.invalidate);
  const seen = useRef(-1);

  // own copy of the skinned model and its materials (the 3D intro uses the cached original)
  const { scene, action } = useMemo(() => {
    const scene = cloneSkinned(gltf.scene) as THREE.Group;
    scene.traverse((o) => {
      const m = o as THREE.Mesh;
      if (!m.isMesh) return;
      m.frustumCulled = false;
      const mat = (m.material as THREE.MeshStandardMaterial).clone();
      mat.transparent = false;
      mat.opacity = 1;
      mat.depthWrite = true;
      mat.color.setScalar(CHARACTER.look.brightness);
      if (mat.map && CHARACTER.look.fill > 0) {
        mat.emissiveMap = mat.map;
        mat.emissive.setScalar(1);
        mat.emissiveIntensity = CHARACTER.look.fill;
      }
      m.material = mat;
    });
    const clip = gltf.animations.find((c) => c.name === ROPE_GUS.clip);
    const mixer = new THREE.AnimationMixer(scene);
    const action = clip ? mixer.clipAction(clip) : null;
    if (action) {
      action.play();
      action.paused = true;
    }
    return { scene, action };
  }, [gltf]);

  // redraw whenever the timeline moves the line
  useEffect(() => {
    let frame = 0;
    const tick = () => {
      if (ropeState.version !== seen.current) invalidate();
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [invalidate]);

  useFrame(() => {
    seen.current = ropeState.version;
    if (!action) return;
    const d = action.getClip().duration;
    // one full clip per ROPE_GUS.pxPerClip of line: hands move with the scroll, reverse going up
    const t = ((ropeState.distance / ROPE_GUS.pxPerClip) % 1) * d;
    action.time = t < 0 ? t + d : t;
    action.getMixer().update(0);
  });

  return (
    <group position={ROPE_GUS.offset} rotation-y={ROPE_GUS.turn} scale={ROPE_GUS.scale}>
      <primitive object={scene} />
    </group>
  );
}

/** Transparent canvas that rides the tip of the timeline line (desktop only). */
export default function RopeGusCanvas() {
  return (
    <Canvas
      frameloop="demand"
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      camera={{ fov: ROPE_GUS.fov, near: 0.1, far: 50, position: ROPE_GUS.camera }}
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      aria-hidden
    >
      <hemisphereLight args={['#e8f1fb', '#43506a', 1.4]} />
      <directionalLight position={[2.5, 4, 3]} intensity={1.6} />
      <Suspense fallback={null}>
        <Climber />
      </Suspense>
    </Canvas>
  );
}
