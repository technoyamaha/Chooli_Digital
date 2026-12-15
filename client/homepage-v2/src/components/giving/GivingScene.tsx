'use client';

/**
 * The Giving Back page's 3D: the homepage's own world (sky, mountain, snow ground, mist, colour
 * grade and Gus, from components/3d) in this page's light, with paper lanterns rising over it.
 *
 *  hero    late afternoon. Gus walks along the homepage's route to his mark, folds
 *          his arms and looks around; scrolling eases the camera in and lifts a lantern beside him.
 *  finale  dusk (the homepage's night palette). The sky is full of lanterns; Gus waves.
 *
 * The scene parts read the shared `live` palette, so each canvas puts its own palette in place
 * while it draws (only one of the two is ever on screen) and the theme's comes back on unmount.
 */
import { Suspense, useEffect, useMemo, useRef, useState, type MutableRefObject } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { CAMERA, CHARACTER, ENVIRONMENT, MOUNTAIN, THEMES, type ThemePalette } from '@/lib/animation/config';
import { live, setLivePalette } from '@/lib/animation/theme';
import { HEADING, ROUTE_END, ROUTE_LENGTH, routePoint } from '@/lib/animation/timeline';
import { Fog, Sky, toWorld } from '@/components/3d/Atmosphere';
import { Mist } from '@/components/3d/Mist';
import { PostFX } from '@/components/3d/PostFX';
import { Character, type CharacterHandle } from '@/components/3d/Character';
import { Ground, Mountain, type Terrain } from '@/components/3d/Mountain';

export type SceneMode = 'hero' | 'finale' | 'contact' | 'blog';

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const smooth = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/* ------------------------------------------------------------------ palettes */

/** late afternoon: the homepage morning with a lower, warmer sun and a peach horizon */
const AFTERNOON: ThemePalette = {
  ...THEMES.morning,
  sky: { zenith: '#21457f', mid: '#7a8fc6', horizon: '#ffc9a3', glow: '#ff9d58' },
  fogColor: '#d9c9cc',
  sunDirection: [22, 7.5, 7],
  sunColor: '#ffc796',
  sunIntensity: 4.8,
  rimColor: '#ffc8a0',
  rimIntensity: 1.15,
  hemiSky: '#b4bde0',
  hemiGround: '#6b5b5f',
  clouds: { lit: '#ffdcc4', shade: '#8a87a9', rim: '#ff9b5c', cover: 0.46 },
  ground: { snow: '#efe7ea', rock: '#8a7a74', rockDark: '#4f4650' },
  glow: { warm: '#ffc9a0', cool: '#b6bfe0', strength: 0.5 },
  mist: { color: '#f1e3e6', opacity: 0.5 },
};
const PALETTE: Record<SceneMode, ThemePalette> = { hero: AFTERNOON, finale: THEMES.night, contact: THEMES.night, blog: THEMES.morning };
/** which palette `live` holds right now (shared by both canvases) */
let applied: SceneMode | null = null;

/* ------------------------------------------------------------------ shots */

interface Shot {
  /** camera and look-at, in the route frame [side, up, front], from Gus's mark */
  cam: [number, number, number];
  look: [number, number, number];
  fov: number;
}
/** [start, end] of each scene's scroll move; wide screens and upright ones */
const SHOTS: Record<SceneMode, { wide: [Shot, Shot]; tall: [Shot, Shot] }> = {
  hero: {
    wide: [
      { cam: [2.4, 1.9, 11], look: [-2.6, 2.6, 0], fov: 38 },
      { cam: [1.8, 1.5, 8], look: [-1.9, 2.1, 0], fov: 36 },
    ],
    tall: [
      { cam: [0.4, 2.3, 12.5], look: [0, 4.2, 0], fov: 56 },
      { cam: [0.3, 2.0, 10], look: [0, 3.6, 0], fov: 54 },
    ],
  },
  finale: {
    wide: [
      { cam: [-2.6, 1.7, 12], look: [2.4, 3.6, 0], fov: 40 },
      { cam: [-2.2, 1.5, 10.5], look: [2.1, 3.3, 0], fov: 40 },
    ],
    tall: [
      { cam: [0.2, 2.4, 13], look: [0, 4.6, 0], fov: 56 },
      { cam: [0.2, 2.2, 11.5], look: [0, 4.3, 0], fov: 56 },
    ],
  },
  /**
   * the blog: bright day, no lanterns; Gus left of centre, presenting the newest post on the right.
   * A still camera at the wide view (the whole peak and the sky): no ease-in, so the mountain looks
   * the same in the loading still and once the scene runs
   */
  blog: {
    wide: [
      { cam: [0.2, 1.85, 11.7], look: [1.45, 2.55, 0], fov: 40 },
      { cam: [0.2, 1.85, 11.7], look: [1.45, 2.55, 0], fov: 40 },
    ],
    // phones and tablets: Gus in the band between the heading and the post at the foot
    tall: [
      { cam: [0.5, 1.9, 10.5], look: [0.2, -0.35, 0], fov: 50 },
      { cam: [0.5, 1.9, 10.5], look: [0.2, -0.35, 0], fov: 50 },
    ],
  },
  /** the contact page: one screen, no scroll move; Gus in the middle, between the copy and the form */
  contact: {
    wide: [
      { cam: [0.3, 1.35, 9.4], look: [0, 2.9, 0], fov: 40 },
      { cam: [0.3, 1.35, 9.4], look: [0, 2.9, 0], fov: 40 },
    ],
    tall: [
      { cam: [0.2, 2.0, 11], look: [0, 3.7, 0], fov: 50 },
      { cam: [0.2, 2.0, 11], look: [0, 3.7, 0], fov: 50 },
    ],
  },
};

/* ------------------------------------------------------------------ lanterns */

let _soft: THREE.Texture | null = null;
function softTexture() {
  if (_soft) return _soft;
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d')!;
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, 'rgba(255,255,255,1)');
  grd.addColorStop(0.3, 'rgba(255,255,255,0.55)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 128, 128);
  _soft = new THREE.CanvasTexture(c);
  return _soft;
}

/** a paper sky lantern: rounded shoulders, closed top, open at the bottom; glows from below */
function lanternGeometry() {
  const profile = [
    [0.17, -0.34],
    [0.22, -0.28],
    [0.28, -0.12],
    [0.32, 0.06],
    [0.33, 0.2],
    [0.3, 0.3],
    [0.2, 0.355],
    [0.0, 0.37],
  ].map(([x, y]) => new THREE.Vector2(x, y));
  const g = new THREE.LatheGeometry(profile, 16);
  const p = g.attributes.position as THREE.BufferAttribute;
  const col = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const t = (p.getY(i) + 0.34) / 0.71;
    col.set([1.7 - t * 0.85, 0.82 - t * 0.48, 0.26 - t * 0.18], i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return g;
}

function glowMaterial() {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    fog: false,
    uniforms: { uMap: { value: softTexture() }, uPx: { value: 500 }, uStrength: { value: 1 } },
    vertexShader: `
      attribute float aSize;
      uniform float uPx;
      void main(){
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = aSize * uPx / -mv.z;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      uniform sampler2D uMap; uniform float uStrength;
      void main(){
        float a = texture2D(uMap, gl_PointCoord).a * uStrength;
        gl_FragColor = vec4(vec3(1.0, 0.5, 0.16) * a, a);
      }`,
  });
}

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/**
 * lanterns rising from the valley beyond Gus. `share` (0..1) of them are up; the rest wait
 * (the hero's scroll and the finale's dusk raise more).
 */
function Lanterns({ count, share, glow }: { count: number; share: MutableRefObject<number>; glow: number }) {
  const body = useRef<THREE.InstancedMesh>(null);
  const items = useMemo(() => {
    const r = rng(11);
    return Array.from({ length: count }, () => {
      const front = -8 - Math.pow(r(), 0.7) * 70;
      return {
        // route frame: side, front (Gus's mark at 0, the mountain ahead at -front)
        side: (r() - 0.5) * (50 + -front * 1.6),
        front,
        speed: 0.35 + r() * 0.5,
        phase: r(),
        sway: r() * 6.28,
        size: 0.7 + r() * 0.6,
        flick: r() * 20,
        order: r(),
      };
    });
  }, [count]);
  const points = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    g.setAttribute('aSize', new THREE.BufferAttribute(new Float32Array(count), 1));
    return g;
  }, [count]);
  const glowMat = useMemo(glowMaterial, []);
  const geo = useMemo(lanternGeometry, []);
  const size = useThree((s) => s.size);
  const t = useMemo(() => ({ m: new THREE.Matrix4(), q: new THREE.Quaternion(), v: new THREE.Vector3(), s: new THREE.Vector3(), o: new THREE.Vector3() }), []);
  useEffect(() => () => {
    geo.dispose();
    points.dispose();
    glowMat.dispose();
  }, [geo, points, glowMat]);

  useFrame(({ clock, camera }) => {
    const mesh = body.current;
    if (!mesh) return;
    const time = clock.elapsedTime;
    const cam = camera as THREE.PerspectiveCamera;
    glowMat.uniforms.uPx.value = size.height / (2 * Math.tan((cam.fov * Math.PI) / 360));
    glowMat.uniforms.uStrength.value = glow;
    const pos = points.attributes.position as THREE.BufferAttribute;
    const gs = points.attributes.aSize as THREE.BufferAttribute;
    const H = 46;
    const end = t.o.set(ROUTE_END[0], 0, ROUTE_END[1]);
    items.forEach((it, i) => {
      const on = smooth(it.order - 0.05, it.order, share.current);
      const rise = (time * it.speed + it.phase * H) % H;
      const fade = smooth(0, 4, rise) * (1 - smooth(H - 10, H, rise));
      const k = on * fade * it.size;
      toWorld([it.side + Math.sin(time * 0.3 + it.sway) * 0.6, 0, it.front], t.v).add(end);
      t.v.y = MOUNTAIN.groundY - 2 + rise;
      t.s.setScalar(Math.max(k, 1e-4));
      t.q.setFromAxisAngle(THREE.Object3D.DEFAULT_UP, it.sway + time * 0.1);
      mesh.setMatrixAt(i, t.m.compose(t.v, t.q, t.s));
      pos.setXYZ(i, t.v.x, t.v.y - 0.08 * k, t.v.z);
      gs.setX(i, k * 3 * (0.9 + 0.1 * Math.sin(time * 7 + it.flick)));
    });
    mesh.instanceMatrix.needsUpdate = true;
    pos.needsUpdate = true;
    gs.needsUpdate = true;
  });
  return (
    <>
      <instancedMesh ref={body} args={[geo, undefined, count]} frustumCulled={false}>
        <meshBasicMaterial vertexColors toneMapped={false} side={THREE.DoubleSide} />
      </instancedMesh>
      <points geometry={points} material={glowMat} frustumCulled={false} />
    </>
  );
}

/** the hero's own lantern, lifting off the snow beside Gus as the visitor scrolls */
function FirstLantern({ at, progress }: { at: THREE.Vector3; progress: MutableRefObject<number> }) {
  const group = useRef<THREE.Group>(null);
  const geo = useMemo(lanternGeometry, []);
  const v = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ clock }) => {
    const g = group.current;
    if (!g) return;
    const time = clock.elapsedTime;
    const p = progress.current;
    const lift = smooth(0.1, 1, p);
    toWorld([-1.1 - lift * 1.6 + Math.sin(time * 0.6) * 0.05, 0.35 + lift * 5 + Math.sin(time * 1.3) * 0.04, -0.5 - lift * 3], v);
    g.position.copy(at).add(v);
    g.scale.setScalar(Math.max(1e-4, smooth(0.01, 0.1, p) * 0.6));
    g.rotation.y = time * 0.2;
  });
  return (
    <group ref={group} scale={0.0001}>
      <mesh geometry={geo}>
        <meshBasicMaterial vertexColors toneMapped={false} side={THREE.DoubleSide} />
      </mesh>
      <sprite scale={[2, 2, 1]}>
        <spriteMaterial map={softTexture()} color="#ff8a30" opacity={0.55} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </sprite>
    </group>
  );
}

/* ------------------------------------------------------------------ the world */

/** a slow look from side to side while he waits: [head turn (rad), seconds held] */
const LOOKS: [number, number][] = [
  [0, 2.2],
  [0.7, 2.4],
  [0.1, 1.6],
  [-0.75, 2.6],
  [-0.1, 2],
];
function lookYaw(time: number) {
  const turn = 1.4;
  const loop = LOOKS.reduce((s, [, h]) => s + h + turn, 0);
  let t = time % loop;
  for (let i = 0; i < LOOKS.length; i++) {
    const [yaw, hold] = LOOKS[i];
    if (t < hold) return yaw;
    t -= hold;
    if (t < turn) {
      const k = t / turn;
      return yaw + (LOOKS[(i + 1) % LOOKS.length][0] - yaw) * k * k * (3 - 2 * k);
    }
    t -= turn;
  }
  return 0;
}

/** walk along the route to his mark (metres per second, seconds before he sets off) */
/** the finale's wave: every `every` seconds */
/** counted from when the finale had faded in over its loading still (which shows him at rest) */
const WAVE = { every: 8.5, first: 0.8 };
/**
 * the blog's Gus points to the newest post once: seconds after arriving; when in the Point clip his
 * arm is out at the post; how long he holds it there (the clip slowed to `slow`); then he folds his
 * arms straight from the point, over `blend` seconds
 */
const POINT = { after: 0.5, out: 1.75, hold: 1.2, slow: 0.15, blend: 0.8 };

/** `from`: he starts this share of the way along his path, near enough to be seen soon after the scene appears */
const WALK = { speed: 1.1, delay: 0, from: 0.4 };
/** the scene holds its first frame (the loading still) this long into the canvas's 1 s fade over that still */
const FADE_IN = 0.35;
/** the blog holds it until the fade is over, so the still and the live Gus never show at once (a ghost) */
const FADE_IN_BLOG = 1.05;

function World({ mode, progress, lite, still, onReady, attention, cue }: Omit<SceneProps, 'active'>) {
  const [terrain, setTerrain] = useState<Terrain | null>(null);
  const character = useRef<CharacterHandle>(null);
  const sun = useRef<THREE.DirectionalLight>(null);
  const rim = useRef<THREE.DirectionalLight>(null);
  const fill = useRef<THREE.DirectionalLight>(null);
  const hemi = useRef<THREE.HemisphereLight>(null);
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const size = useThree((s) => s.size);
  const share = useRef(mode === 'hero' ? 0.35 : mode === 'contact' ? 0.55 : 0.85);
  /**
   * `shown` is when the canvas had faded in over the loading still. Until then the hero holds its
   * first frame (camera pulled back, Gus not yet in sight), which is what the still shows, so the
   * hand-over can't be seen; then Gus walks in and the camera eases in.
   */
  const walkIn = mode !== 'finale' && !still;
  const st = useRef({ frames: 0, shown: -1, walked: walkIn ? ROUTE_LENGTH * WALK.from : ROUTE_LENGTH, arrivedAt: walkIn ? -1 : 0, arms: 0, yaw: HEADING, waveFrom: -1, cue: 0, look: 0 });
  const readySent = useRef(false);
  const mouse = useRef({ x: 0, y: 0, sx: 0, sy: 0 });

  const v = useMemo(
    () => ({ mark: new THREE.Vector3(), gus: new THREE.Vector3(), cam: new THREE.Vector3(), look: new THREE.Vector3(), a: new THREE.Vector3(), b: new THREE.Vector3(), sunDir: new THREE.Vector3(), rimDir: toWorld(ENVIRONMENT.rimDirection).normalize(), front: toWorld([0, 0, 1]) }),
    [],
  );

  useEffect(() => {
    camera.near = CAMERA.near;
    camera.far = CAMERA.far;
    camera.updateProjectionMatrix();
  }, [camera]);
  useEffect(() => {
    if (still) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, [still]);
  // the theme's own palette comes back when the page is left
  useEffect(
    () => () => {
      applied = null;
      setLivePalette(null);
    },
    [],
  );

  useFrame((state, delta) => {
    if (applied !== mode) {
      setLivePalette(PALETTE[mode]);
      applied = mode;
    }
    if (hemi.current) {
      hemi.current.color.copy(live.hemiSky);
      hemi.current.groundColor.copy(live.hemiGround);
      hemi.current.intensity = live.hemiIntensity;
    }
    if (sun.current) {
      sun.current.color.copy(live.sunColor);
      sun.current.intensity = live.sunIntensity;
    }
    if (rim.current) {
      rim.current.color.copy(live.rimColor);
      rim.current.intensity = live.rimIntensity;
    }
    if (fill.current) {
      fill.current.color.copy(live.fillColor);
      fill.current.intensity = live.fillIntensity;
    }
    toWorld(live.sunDirection.toArray() as [number, number, number], v.sunDir).normalize();
    if (!terrain) return;

    const time = state.clock.elapsedTime;
    const dt = Math.min(delta, 0.05);
    const s = st.current;
    const p = progress.current;
    const t = s.shown < 0 ? 0 : time - s.shown; // scene time since the canvas was fully shown

    // Gus ------------------------------------------------------------------
    v.mark.set(ROUTE_END[0], terrain.heightAt(ROUTE_END[0], ROUTE_END[1]), ROUTE_END[1]);
    if (s.arrivedAt < 0 && t > WALK.delay) {
      // eases in over the first metre and out over the last one
      const left = ROUTE_LENGTH - s.walked;
      // the blog's Gus keeps a steady pace and slows only a little into his last step (scrubbing the
      // legs by distance, a crawl at the end reads as slow motion)
      const pace =
        mode === 'blog'
          ? WALK.speed * (0.6 + 0.4 * smooth(0, 0.7, left))
          : WALK.speed * (0.35 + 0.65 * smooth(0, 1, s.walked)) * (0.25 + 0.75 * smooth(0, 0.9, left));
      s.walked = Math.min(ROUTE_LENGTH, s.walked + pace * dt);
      if (s.walked >= ROUTE_LENGTH - 1e-3) s.arrivedAt = time;
    }
    const [gx, gz] = routePoint(s.walked);
    v.gus.set(gx, terrain.heightAt(gx, gz), gz);
    const rig = character.current;
    if (rig?.group) {
      const g = rig.group;
      g.position.copy(v.gus);
      const walking = s.arrivedAt < 0;
      const walkW = walking ? smooth(0, 0.5, s.walked) * smooth(0, mode === 'blog' ? 0.28 : 0.45, ROUTE_LENGTH - s.walked) : 0;
      // the blog's walk is timed so his last step lands with his feet together (the clip's first frame),
      // so he settles into standing without sliding
      const phase = mode === 'blog' ? (s.walked - ROUTE_LENGTH) / CHARACTER.stride : s.walked / CHARACTER.stride;
      // once arrived he turns a little toward the camera
      const want = walking ? HEADING : Math.atan2(camera.position.x - g.position.x, camera.position.z - g.position.z) * 0.35 + HEADING * 0.65;
      // the finale's Gus is already on his mark, turned as in the loading still
      s.yaw += (want - s.yaw) * (!walkIn && s.frames === 0 ? 1 : Math.min(1, dt * 2.5));
      g.rotation.y = s.yaw;

      const dur = rig.gestureDuration;
      const since = s.arrivedAt >= 0 ? time - s.arrivedAt : -1;
      let gTime = 0;
      let gWeight = 0;
      let hTime = 0;
      let hWeight = 0;
      if (mode === 'hero') {
        // arms fold after he arrives; the clip glides forward and back with no seam (as on the service pages)
        s.arms += ((since > 0.4 ? 1 : 0) - s.arms) * Math.min(1, dt * 2);
        gWeight = s.arms;
        gTime = dur > 0 ? (dur * (1 - Math.cos((Math.PI * Math.max(0, since)) / dur))) / 2 : 0;
      } else if (mode === 'contact' && dur > 0 && !still) {
        // he waves hello on arriving and every so often after; and again whenever the page cues it
        // (the message was sent)
        if (s.waveFrom < 0 && since >= 0) s.waveFrom = time + 0.2;
        const c = cue?.current ?? 0;
        if (c !== s.cue) {
          s.cue = c;
          if (since >= 0) s.waveFrom = time;
        }
        const w = s.waveFrom >= 0 && time >= s.waveFrom ? (time - s.waveFrom) % WAVE.every : -1;
        gTime = Math.min(Math.max(w, 0), dur);
        gWeight = w >= 0 ? smooth(0, 0.35, w) * (1 - smooth(dur - 0.5, dur, w)) : 0;
      } else if (mode === 'blog' && dur > 0 && !still) {
        // a moment after he arrives he points to the newest post beside him, once; while his arm is
        // still out at the post he folds his arms (the hero's CrossArms hold, folded all through)
        // and keeps them folded, so he never drops back to standing with his arms down
        if (s.waveFrom < 0 && since >= 0) s.waveFrom = time + POINT.after;
        const w = s.waveFrom >= 0 && time >= s.waveFrom ? time - s.waveFrom : -1;
        // once his arm is out at the post the clip runs slowly, so he holds the point
        const at = Math.max(w, 0);
        gTime = Math.min(at < POINT.out ? at : POINT.out + (at - POINT.out) * POINT.slow, dur);
        const fold = POINT.out + POINT.hold;
        gWeight = w >= 0 ? smooth(0, 0.4, w) * (1 - smooth(fold, fold + POINT.blend, w)) : 0;
        const f = w - fold;
        const hd = rig.holdDuration;
        hWeight = f >= 0 ? smooth(0, POINT.blend, f) : 0;
        hTime = f >= 0 && hd > 0 ? (hd * (1 - Math.cos((Math.PI * f) / hd))) / 2 : 0;
      } else if (dur > 0 && !still) {
        // the wave plays through, then he rests, and waves again
        const w = Math.max(0, t - WAVE.first) % WAVE.every;
        gTime = Math.min(w, dur);
        gWeight = t > WAVE.first ? smooth(0, 0.35, w) * (1 - smooth(dur - 0.5, dur, w)) : 0;
      }
      rig.setPose(phase, walkW, still ? 0 : time, gTime, gWeight, hTime, hWeight);
      if (mode === 'hero' && walkIn && since > 2.5) rig.lookYaw(lookYaw(since - 2.5) * s.arms);
      if (mode === 'contact' && !still) {
        // he turns his head toward the form while the visitor is filling it in (+ = his left, the screen's right)
        s.look += ((since >= 0 ? (attention?.current ?? 0) * 0.6 : 0) - s.look) * Math.min(1, dt * 3);
        rig.lookYaw(s.look);
      }
      // always fully solid: he comes into view with the canvas's own fade over the loading still
      // (fading the body itself draws his fur see-through over itself, which looks broken)
      rig.setOpacity(1);
      g.visible = true;
    }

    // camera ---------------------------------------------------------------
    const set = size.width / Math.max(1, size.height) < 0.85 ? SHOTS[mode].tall : SHOTS[mode].wide;
    const k = still ? 0 : smooth(0, 1, p);
    v.cam.copy(toWorld(set[0].cam, v.a)).lerp(toWorld(set[1].cam, v.b), k).add(v.mark);
    v.look.copy(toWorld(set[0].look, v.a)).lerp(toWorld(set[1].look, v.b), k).add(v.mark);
    const fov = set[0].fov + (set[1].fov - set[0].fov) * k;
    if (!still) {
      const m = mouse.current;
      const e = 1 - Math.exp(-dt * 2.5);
      m.sx += (m.x - m.sx) * e;
      m.sy += (m.y - m.sy) * e;
      const dist = v.cam.distanceTo(v.look);
      v.cam.add(toWorld([m.sx * CAMERA.parallax[0] * dist, m.sy * CAMERA.parallax[1] * dist, 0], v.a));
      // the hero eases in as Gus arrives
      if (walkIn && mode !== 'blog') v.cam.add(toWorld([0.6, 0.5, 3.5], v.a).multiplyScalar(1 - smooth(0, 6, t)));
    }
    const floor = terrain.heightAt(v.cam.x, v.cam.z) + CAMERA.minClearance;
    if (v.cam.y < floor) v.cam.y = floor;
    camera.position.copy(v.cam);
    camera.lookAt(v.look);
    if (Math.abs(camera.fov - fov) > 1e-3) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }

    // lanterns: more rise as the hero scrolls on
    share.current = mode === 'hero' ? 0.3 + 0.35 * p : mode === 'contact' ? 0.55 : 0.85 + 0.15 * p;

    // key light and its shadow follow Gus
    if (sun.current) {
      sun.current.position.copy(v.gus).addScaledVector(v.sunDir, 60);
      sun.current.target.position.copy(v.gus);
      sun.current.target.updateMatrixWorld();
    }
    // shown only after a few drawn frames (shaders compiled, textures uploaded), so it never pops in half-built
    if (rig?.group) s.frames++;
    if (!readySent.current && s.frames > 6) {
      readySent.current = true;
      onReady();
      s.shown = time + (mode === 'blog' ? FADE_IN_BLOG : FADE_IN);
    }
  });

  const r = ENVIRONMENT.shadowRadius;
  return (
    <>
      <Sky animate={!still} />
      <Fog />
      <hemisphereLight ref={hemi} args={[live.hemiSky.getHex(), live.hemiGround.getHex(), live.hemiIntensity]} />
      <directionalLight ref={sun} color={live.sunColor.getHex()} intensity={live.sunIntensity} castShadow={!lite} shadow-mapSize={[2048, 2048]} shadow-bias={-0.0003} shadow-normalBias={0.03}>
        <orthographicCamera attach="shadow-camera" args={[-r, r, r, -r, 1, 140]} />
      </directionalLight>
      <directionalLight ref={rim} color={live.rimColor.getHex()} intensity={live.rimIntensity} position={[v.rimDir.x * 50, v.rimDir.y * 50, v.rimDir.z * 50]} />
      <directionalLight ref={fill} color={live.fillColor.getHex()} intensity={live.fillIntensity} position={[v.front.x * 30, 14, v.front.z * 30]} />

      <Mountain lite={lite} receiveShadow={!lite} onReady={setTerrain} />
      <Ground />
      {/* the blog has no mist: it rolled in once the scene ran and veiled the mountain in a white layer */}
      {mode !== 'blog' && <Mist animate={!still} />}
      {/* lanterns belong to Giving Back (and the Contact page's sky); the blog has none */}
      {mode !== 'blog' && <Lanterns count={lite ? 70 : 140} share={share} glow={mode === 'hero' ? 0.75 : 1.1} />}
      {mode === 'hero' && terrain && <FirstLantern at={v.mark} progress={progress} />}
      {!lite && <PostFX samples={mode === 'blog' ? 4 : 0} />}
      <Suspense fallback={null}>
        <group visible={!!terrain}>
          <Character
            ref={character}
            castShadow={!lite}
            clips={
              mode === 'hero'
                ? undefined
                : mode === 'blog'
                  ? { idle: CHARACTER.clips.idle, walk: CHARACTER.clips.walk, gesture: CHARACTER.clips.point, hold: CHARACTER.clips.gesture }
                  : { idle: CHARACTER.clips.idle, walk: CHARACTER.clips.walk, gesture: CHARACTER.clips.wave }
            }
          />
        </group>
      </Suspense>
    </>
  );
}

/* ------------------------------------------------------------------ canvas */

export interface SceneProps {
  mode: SceneMode;
  /** 0..1 scroll progress through the scene's section (moves the camera, raises lanterns) */
  progress: MutableRefObject<number>;
  /** false while off screen: stop drawing */
  active: boolean;
  /** phones and small tablets: lighter mountain, fewer lanterns, no shadows or post effects */
  lite: boolean;
  /** reduced motion: Gus starts on his mark, the camera holds still */
  still: boolean;
  onReady: () => void;
  /** contact: 0..1, how much Gus looks toward the form (1 while it is being filled in) */
  attention?: MutableRefObject<number>;
  /** contact: bump the number to make Gus wave (the message was sent) */
  cue?: MutableRefObject<number>;
}

export default function GivingScene(props: SceneProps) {
  return (
    <Canvas
      shadows={!props.lite}
      dpr={props.lite ? [1, 1.25] : [1, 1.5]}
      frameloop={props.active ? 'always' : 'never'}
      gl={{ antialias: true, powerPreference: 'high-performance', alpha: false }}
      camera={{ fov: 38, near: CAMERA.near, far: CAMERA.far, position: [0, 4, 40] }}
      style={{ position: 'absolute', inset: 0 }}
      aria-hidden
    >
      <color attach="background" args={['#041A35']} />
      <Suspense fallback={null}>
        <World mode={props.mode} progress={props.progress} lite={props.lite} still={props.still} onReady={props.onReady} attention={props.attention} cue={props.cue} />
      </Suspense>
    </Canvas>
  );
}
