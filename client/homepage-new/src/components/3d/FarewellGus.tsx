'use client';

import { Suspense, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { clone as cloneSkinned } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { CHARACTER, FAREWELL } from '@/lib/animation/config';
import { farewellState as fs } from '@/lib/animation/farewellState';
import { normalizeClip } from '@/components/3d/Character';

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

const UP = new THREE.Vector3(0, 1, 0);
const _q = new THREE.Quaternion();
const _qp = new THREE.Quaternion();
const _qd = new THREE.Quaternion();
const _v = new THREE.Vector3();
const _dir = new THREE.Vector3();
const _root = new THREE.Quaternion();
const _upper = new THREE.Vector3();
const _fore = new THREE.Vector3();

/**
 * Turns `bone` so it points along `dir` (model space), blended by `w`. Bones run along their
 * local +Y, so this works on top of whatever pose the clip has put the arm in.
 */
function aim(bone: THREE.Object3D | undefined, dir: THREE.Vector3, w: number, root: THREE.Quaternion) {
  if (!bone || !bone.parent || w <= 0) return;
  bone.getWorldQuaternion(_q);
  _v.copy(UP).applyQuaternion(_q).normalize();
  _dir.copy(dir).normalize().applyQuaternion(root);
  _qd.setFromUnitVectors(_v, _dir);
  const target = _qd.multiply(_q);
  bone.parent.getWorldQuaternion(_qp).invert();
  target.premultiply(_qp);
  bone.quaternion.slerp(target, Math.min(1, w));
  bone.updateMatrixWorld(true);
}

const FACE_LEFT = -Math.PI / 2; // walking toward -X
const FACE_VISITOR = 0.35; // turned to the visitor, a little toward the page

function Gus() {
  const gltf = useGLTF(CHARACTER.url, false, true);
  const group = useRef<THREE.Group>(null);
  const state = useRef({ last: -1, x: 0, walked: 0, arrivedAt: -1, started: -2, waveAt: -1 });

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
    const walk = clip(CHARACTER.clips.walk);
    const arms = clip(CHARACTER.clips.gesture);
    // Meshy's one-hand wave (scripts/gus-wave/add-wave-clip.mjs)
    const wave = clip(CHARACTER.clips.wave);
    [idle, walk, arms, wave].forEach((a) => {
      if (!a) return;
      a.play();
      a.paused = true;
    });
    const bone = (n: string) => scene.getObjectByName(n);
    return {
      scene,
      mixer,
      idle,
      walk,
      arms,
      wave,
      upper: bone('RightArm'),
      fore: bone('RightForeArm'),
      spine: bone('Spine02'),
      head: bone('Head'),
    };
  }, [gltf]);

  useFrame(({ camera, size, clock }) => {
    const g = group.current;
    if (!g) return;
    const cam = camera as THREE.OrthographicCamera;
    // the band shows FAREWELL.viewHeight world units top to bottom, at any screen size
    const zoom = size.height / FAREWELL.viewHeight;
    if (Math.abs(cam.zoom - zoom) > 1e-3) {
      cam.zoom = zoom;
      cam.updateProjectionMatrix();
    }
    const halfW = size.width / zoom / 2;
    const now = performance.now();
    const t = clock.elapsedTime;
    const s = state.current;
    const dt = s.last < 0 ? 0 : Math.min(0.05, (now - s.last) / 1000);
    s.last = now;

    // ---- walk in from beyond the right edge to stopX (restarts when the footer is re-entered)
    const startX = halfW + 0.8;
    const stopX = (FAREWELL.stopX - 0.5) * halfW * 2;
    if (fs.walkAt !== s.started) {
      s.started = fs.walkAt;
      s.x = startX;
      s.walked = 0;
      s.arrivedAt = -1;
      s.waveAt = -1;
      fs.arrived = false;
      fs.emit();
    }
    if (fs.walkAt > 0 && now >= fs.walkAt && s.arrivedAt < 0) {
      const step = Math.min(FAREWELL.speed * dt, s.x - stopX);
      s.x -= step;
      s.walked += step;
      if (s.x <= stopX + 1e-4) {
        s.arrivedAt = now;
        s.waveAt = now + 450; // wave as he finishes turning round
      }
    }
    fs.x = s.x / (halfW * 2) + 0.5;
    const remaining = s.x - stopX;

    // ---- after arriving: turn to the visitor, wave, fold the arms
    const since = s.arrivedAt > 0 ? (now - s.arrivedAt) / 1000 : -1;
    const turn = since < 0 ? 0 : smooth(0, 0.55, since);
    if (since > 0.55 && !fs.arrived) {
      fs.arrived = true;
      fs.emit();
    }
    // the wave clip plays once on arrival; hovering the ring plays it again (and keeps
    // repeating while the pointer stays)
    const waveDur = rig.wave ? rig.wave.getClip().duration : 0;
    let waveAge = s.waveAt > 0 ? (now - s.waveAt) / 1000 : 99;
    if (fs.hover && turn > 0.9 && waveDur > 0 && waveAge > waveDur - 0.35) {
      s.waveAt = now;
      waveAge = 0;
    }
    const wave =
      waveAge >= 0 && waveAge < waveDur ? smooth(0, 0.3, waveAge) * (1 - smooth(waveDur - 0.45, waveDur, waveAge)) : 0;

    // ---- the hop (Scroll to top click): crouch, jump with the arm pointing up, land
    const jumpAge = fs.jumpAt > 0 ? (now - fs.jumpAt) / 1000 : 99;
    const hop = jumpAge < 0.75 ? Math.sin(Math.PI * Math.min(1, Math.max(0, (jumpAge - 0.12) / 0.6))) : 0;
    const crouch = jumpAge < 0.14 ? Math.sin((Math.PI * jumpAge) / 0.14) : 0;
    const point = jumpAge < 1.1 ? smooth(0, 0.15, jumpAge) * (1 - smooth(0.85, 1.1, jumpAge)) : 0;

    const sc = FAREWELL.scale;
    // the camera looks at the origin, the middle of the band
    g.position.set(s.x, FAREWELL.ground - FAREWELL.viewHeight / 2 + hop * 0.42, 0);
    g.scale.set(sc * (1 + crouch * 0.05), sc * (1 - crouch * 0.08), sc * (1 + crouch * 0.05));
    g.rotation.y = FACE_LEFT + (FACE_VISITOR - FACE_LEFT) * turn + (turn > 0.99 ? Math.sin(t * 0.5) * 0.04 : 0);

    // ---- clips: walking (scrubbed by distance), standing, then arms folded
    const { idle, walk, arms, mixer } = rig;
    const walkW = s.arrivedAt > 0 ? 1 - smooth(0, 0.3, since) : fs.walkAt > 0 ? smooth(0, 0.25, remaining) : 0;
    const standing = 1 - walkW;
    const folded = smooth(0.2, 0.9, since) * (1 - Math.max(wave, point * 0.85));
    if (walk) {
      walk.time = ((s.walked / CHARACTER.stride) % 1) * walk.getClip().duration;
      walk.setEffectiveWeight(walkW);
    }
    if (arms) {
      arms.time = (t * 0.9) % arms.getClip().duration;
      arms.setEffectiveWeight(folded * standing);
    }
    if (rig.wave) {
      rig.wave.time = Math.min(Math.max(waveAge, 0), waveDur);
      rig.wave.setEffectiveWeight(wave * standing);
    }
    if (idle) {
      idle.time = 0;
      idle.setEffectiveWeight(Math.max(0, standing * (1 - folded - wave)));
    }
    mixer.update(0);
    if (rig.spine) rig.spine.rotation.x += Math.sin(t * 1.6) * 0.015 * (1 - walkW);
    rig.scene.updateMatrixWorld(true);

    // ---- right arm pointing straight up during the hop
    if (point > 0) {
      g.getWorldQuaternion(_root);
      _upper.set(-0.12, 1.15, 0.1);
      _fore.set(-0.05, 1, 0);
      aim(rig.upper, _upper, point, _root);
      aim(rig.fore, _fore, point, _root);
    }
  });

  return (
    <>
      <hemisphereLight args={['#e8f1fb', '#2b3f66', 1.3]} />
      <directionalLight position={[-1.5, 2.5, 4]} intensity={1.7} />
      <directionalLight position={[2, 2, -3]} color="#ffb36b" intensity={1.4} />
      <group ref={group}>
        <primitive object={rig.scene} />
      </group>
    </>
  );
}

/** Transparent full-width band Gus walks across (desktop only). Renders only while on screen. */
export default function FarewellGus({ active }: { active: boolean }) {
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
