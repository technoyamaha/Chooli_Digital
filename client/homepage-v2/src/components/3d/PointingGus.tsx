'use client';

import { Suspense, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { clone as cloneSkinned } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { CHARACTER, POINTING_GUS as P } from '@/lib/animation/config';
import { normalizeClip } from '@/components/3d/Character';

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** shared with the section, in performance.now() ms (0 = not yet): when he first points, and
 * the last hover "point again" */
export const pointState = { startAt: 0, nudgeAt: 0 };

function Gus() {
  const gltf = useGLTF(CHARACTER.url, false, true);
  const group = useRef<THREE.Group>(null);

  // own copy of the skinned model and its materials (the intro scene owns the cached original)
  const rig = useMemo(() => {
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
      if (mat.map) {
        mat.emissiveMap = mat.map;
        mat.emissive.setScalar(1);
        mat.emissiveIntensity = 0.12;
      }
      m.material = mat;
    });
    const mixer = new THREE.AnimationMixer(scene);
    const clip = (name: string) => {
      const c = gltf.animations.find((a) => a.name === name);
      return c ? mixer.clipAction(normalizeClip(c)) : null;
    };
    const idle = clip(CHARACTER.clips.idle);
    const point = clip(CHARACTER.clips.point);
    [idle, point].forEach((a) => {
      if (!a) return;
      a.play();
      a.paused = true;
    });
    return { scene, mixer, idle, point, spine: scene.getObjectByName('Spine02') };
  }, [gltf]);

  useFrame(({ camera, size, clock }) => {
    const g = group.current;
    if (!g) return;
    const cam = camera as THREE.OrthographicCamera;
    const zoom = size.height / P.viewHeight;
    if (Math.abs(cam.zoom - zoom) > 1e-3) {
      cam.zoom = zoom;
      cam.updateProjectionMatrix();
    }
    const t = clock.elapsedTime;
    const { idle, point, mixer } = rig;
    const now = performance.now();
    // raise the arm (clip P.from -> P.hold), then keep that frame: he stays pointing
    const age = pointState.startAt > 0 ? (now - pointState.startAt) / 1000 : -1;
    const w = age < 0 || !point ? 0 : smooth(0, P.blend, age);
    // hover: pull back a little and point again
    const nAge = pointState.nudgeAt > 0 ? (now - pointState.nudgeAt) / 1000 : 99;
    const back = nAge < P.nudge ? Math.sin((Math.PI * nAge) / P.nudge) * P.nudgeBack : 0;
    if (point) {
      point.time = Math.min(P.from + Math.max(age, 0), P.hold) - back;
      point.setEffectiveWeight(w);
    }
    if (idle) {
      idle.time = 0;
      idle.setEffectiveWeight(1 - w);
    }
    mixer.update(0);
    // a little life while he holds the pose
    if (rig.spine) rig.spine.rotation.x += Math.sin(t * 1.6) * 0.015;

    g.position.set(P.x, P.ground - P.viewHeight / 2, 0);
    g.rotation.y = P.turn + Math.sin(t * 0.5) * 0.03;
  });

  return (
    <>
      <hemisphereLight args={['#f4f8fd', '#5a6f93', 1.4]} />
      <directionalLight position={[-1.5, 2.5, 4]} intensity={1.7} />
      <directionalLight position={[2, 2, -3]} color="#ffb36b" intensity={1.3} />
      <group ref={group}>
        <primitive object={rig.scene} />
      </group>
    </>
  );
}

/** Transparent view with Gus pointing to his left (screen right). Renders only while on screen. */
export default function PointingGus({ active }: { active: boolean }) {
  return (
    <Canvas
      orthographic
      frameloop={active ? 'always' : 'never'}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      camera={{ position: [0, 0, 10], near: 0.1, far: 50, zoom: 100 }}
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      aria-hidden
    >
      <Suspense fallback={null}>
        <Gus />
      </Suspense>
    </Canvas>
  );
}
