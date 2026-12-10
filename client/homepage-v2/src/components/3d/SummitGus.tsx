'use client';

import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { clone as cloneSkinned } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { CHARACTER } from '@/lib/animation/config';
import { normalizeClip } from '@/components/3d/Character';

/**
 * Gus standing on the summit of the service-page banner (desktop only), as he stands on the
 * homepage: the Idle clip held at its first frame. On top of that pose he breathes, looks about
 * slowly, and every few seconds raises his right hand to wave (the arm is turned to point in a
 * set direction in model space: x = Gus's left, y = up, z = forward, the technique FarewellGus
 * uses for his raised arm).
 * The soles of his feet are pinned to the scene origin; the banner places the canvas so that
 * origin lands on the mountain's summit.
 */

export const SUMMIT_GUS = {
  /** canvas size in px; the feet sit at `feet` (fractions of width / height) */
  box: [190, 190] as [number, number],
  feet: [0.5, 0.94] as [number, number],
  /** pixels per metre (Gus is about 1.7 m tall) */
  zoom: 74,
  /** turned a little to his right */
  turn: -0.2,
  /** ankle bones above the soles (metres) */
  ankle: 0.07,
  /** first wave after this many seconds, then every `waveEvery` */
  waveAt: 1.6,
  waveEvery: 8,
  waveLength: 2.6,
};

const UP = new THREE.Vector3(0, 1, 0);
const _q = new THREE.Quaternion();
const _qp = new THREE.Quaternion();
const _qd = new THREE.Quaternion();
const _v = new THREE.Vector3();
const _dir = new THREE.Vector3();
const _root = new THREE.Quaternion();
const _rootInv = new THREE.Quaternion();
const _p = new THREE.Vector3();
const _a = new THREE.Vector3();
const _b = new THREE.Vector3();

/** turns `bone` (which runs along its local +Y) to point along `dir` in model space */
function aim(bone: THREE.Object3D | undefined, dir: THREE.Vector3, root: THREE.Quaternion) {
  if (!bone || !bone.parent) return;
  bone.getWorldQuaternion(_q);
  _v.copy(UP).applyQuaternion(_q).normalize();
  _dir.copy(dir).normalize().applyQuaternion(root);
  _qd.setFromUnitVectors(_v, _dir);
  const target = _qd.multiply(_q);
  bone.parent.getWorldQuaternion(_qp).invert();
  bone.quaternion.copy(target.premultiply(_qp));
  bone.updateMatrixWorld(true);
}

/** the direction `bone` points in, in model space */
function dirOf(bone: THREE.Object3D | undefined, rootInv: THREE.Quaternion, out: THREE.Vector3) {
  if (!bone) return out.set(0, -1, 0);
  bone.getWorldQuaternion(_q);
  return out.copy(UP).applyQuaternion(_q).applyQuaternion(rootInv).normalize();
}

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** right arm raised for the wave; the forearm swings side to side */
const WAVE_ARM = new THREE.Vector3(-0.9, 0.42, 0.22);
const WAVE_FORE = new THREE.Vector3(-0.3, 1, 0.12);
/** neck and head upright, the chin level */
const NECK = new THREE.Vector3(0, 1, 0.12);
const HEAD = new THREE.Vector3(0, 1, 0.02);

/** wave: standing, waving now and then. folded: arms crossed (the homepage's CrossArms loop), facing the camera */
export type GusPose = 'wave' | 'folded';

function Gus({ onReady, pose }: { onReady: () => void; pose: GusPose }) {
  const gltf = useGLTF(CHARACTER.url, false, true);
  const group = useRef<THREE.Group>(null);
  const offset = useRef<THREE.Group>(null);
  const ready = useRef(false);
  const start = useRef(-1);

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
        mat.emissiveIntensity = 0.14;
      }
      m.material = mat;
    });
    const mixer = new THREE.AnimationMixer(scene);
    const idleClip = gltf.animations.find((a) => a.name === CHARACTER.clips.idle);
    const idle = idleClip ? mixer.clipAction(normalizeClip(idleClip)) : null;
    const crossClip = gltf.animations.find((a) => a.name === CHARACTER.clips.gesture);
    const cross = pose === 'folded' && crossClip ? mixer.clipAction(normalizeClip(crossClip)) : null;
    if (cross) {
      cross.setLoop(THREE.LoopRepeat, Infinity);
      cross.play();
    } else if (idle) {
      idle.play();
      idle.paused = true;
      idle.time = 0;
    }
    const bone = (n: string) => scene.getObjectByName(n);
    return {
      scene,
      mixer,
      spine02: bone('Spine02'),
      neck: bone('neck'),
      head: bone('Head'),
      footL: bone('LeftFoot'),
      footR: bone('RightFoot'),
      armR: bone('RightArm'),
      foreR: bone('RightForeArm'),
    };
  }, [gltf, pose]);

  useFrame((_, delta) => {
    const g = group.current;
    const o = offset.current;
    if (!g || !o) return;
    // seconds since his first frame, on the page clock (R3F's clock also counts the model's
    // download, and jumps when rendering resumes after the banner was off screen)
    const now = performance.now() / 1000;
    if (start.current < 0) start.current = now;
    const t = now - start.current;

    // the homepage's standing pose, then small additive motions
    const folded = pose === 'folded';
    // folded: the crossed-arms loop plays on (its own slight breathing sway); wave: held pose
    rig.mixer.update(folded ? Math.min(delta, 0.1) : 0);
    if (!folded && rig.spine02) rig.spine02.rotation.x += Math.sin(t * 1.5) * 0.02;

    g.rotation.y = folded ? 0 : SUMMIT_GUS.turn + Math.sin(t * 0.3) * 0.05;
    g.updateMatrixWorld(true);
    g.getWorldQuaternion(_root);
    _rootInv.copy(_root).invert();

    // the Idle clip's first frame bows the head; hold the neck and head up, looking about slowly
    if (!folded) {
      aim(rig.neck, NECK, _root);
      _a.copy(HEAD);
      _a.x += Math.sin(t * 0.45) * 0.12;
      _a.z += Math.sin(t * 0.31 + 1) * 0.04;
      aim(rig.head, _a, _root);
    }

    // feet on the origin: the lower ankle, less the depth of the sole
    rig.footL?.getWorldPosition(_a);
    rig.footR?.getWorldPosition(_b);
    const low = Math.min(_a.y, _b.y);
    _p.copy(_a).lerp(_b, 0.5);
    _p.y = low;
    g.worldToLocal(_p);
    o.position.x -= _p.x;
    o.position.y -= _p.y - SUMMIT_GUS.ankle;
    o.position.z -= _p.z;
    g.updateMatrixWorld(true);

    // wave: raise the right arm from where the pose holds it, swing the forearm, lower it
    const age = folded || t < SUMMIT_GUS.waveAt ? -1 : (t - SUMMIT_GUS.waveAt) % SUMMIT_GUS.waveEvery;
    const L = SUMMIT_GUS.waveLength;
    const w = age < 0 ? 0 : smooth(0, 0.45, age) * (1 - smooth(L - 0.5, L, age));
    if (w > 0) {
      dirOf(rig.armR, _rootInv, _a).lerp(WAVE_ARM, w);
      aim(rig.armR, _a, _root);
      dirOf(rig.foreR, _rootInv, _b).lerp(WAVE_FORE, w);
      _b.x += w * Math.sin(age * 9) * 0.45;
      aim(rig.foreR, _b, _root);
    }

    if (!ready.current) {
      ready.current = true;
      onReady();
    }
  });

  return (
    <>
      <hemisphereLight args={['#eaf2fc', '#3a4a6e', 1.35]} />
      {/* key light from the warm, low sun on the right of the photograph */}
      <directionalLight position={[3, 2.2, 2.5]} color="#ffe2c4" intensity={1.9} />
      <directionalLight position={[-3, 1.5, 2]} color="#cfe0f7" intensity={0.7} />
      <group ref={group}>
        <group ref={offset}>
          <primitive object={rig.scene} />
        </group>
      </group>
    </>
  );
}

/** transparent canvas; the feet are at SUMMIT_GUS.feet of the box. `zoom`: pixels per metre */
export default function SummitGus({ pose = 'wave', zoom = SUMMIT_GUS.zoom }: { pose?: GusPose; zoom?: number }) {
  const k = zoom / SUMMIT_GUS.zoom;
  const w = Math.round(SUMMIT_GUS.box[0] * k);
  const h = Math.round(SUMMIT_GUS.box[1] * k);
  const [shown, setShown] = useState(false);
  const [active, setActive] = useState(true);
  const host = useRef<HTMLDivElement>(null);

  // stop rendering once the banner is off screen
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // the camera looks straight down -Z; shift it so the origin lands on `feet`
  const camY = ((SUMMIT_GUS.feet[1] - 0.5) * h) / zoom;
  const camX = ((0.5 - SUMMIT_GUS.feet[0]) * w) / zoom;

  return (
    <div
      ref={host}
      aria-hidden
      className="pointer-events-none absolute"
      style={{
        width: w,
        height: h,
        left: -SUMMIT_GUS.feet[0] * w,
        top: -SUMMIT_GUS.feet[1] * h,
        opacity: shown ? 1 : 0,
        transform: shown ? 'none' : 'translateY(10px)',
        transition: 'opacity 0.9s ease, transform 0.9s ease',
      }}
    >
      <Canvas
        orthographic
        frameloop={active ? 'always' : 'never'}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
        // an explicit rotation stops R3F from aiming the camera at the origin, which would
        // pull the feet back to the middle of the box
        camera={{ position: [camX, camY, 10], rotation: [0, 0, 0], near: 0.1, far: 50, zoom }}
      >
        <Suspense fallback={null}>
          <Gus onReady={() => setShown(true)} pose={pose} />
        </Suspense>
      </Canvas>
    </div>
  );
}
