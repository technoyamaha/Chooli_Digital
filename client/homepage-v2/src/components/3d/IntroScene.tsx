'use client';

import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { CAMERA, CHARACTER, CINEMATIC, ENVIRONMENT, MOUNTAIN, ROUTE, TIMELINE } from '@/lib/animation/config';

const MOUNTAIN_GROUND = MOUNTAIN.groundY;
import { clamp, smoothstep } from '@/lib/animation/math';
import { progress } from '@/lib/animation/progress';
import { HEADING, ROUTE_END, ROUTE_LENGTH, characterState, routePoint, shotState } from '@/lib/animation/timeline';
import { Fog, Sky, toWorld, type SkyClouds } from './Atmosphere';
import { BrandWord } from './BrandWord';
import { Footprints } from './Landscape';
import { Mist } from './Mist';
import { PostFX } from './PostFX';
import { live, theme } from '@/lib/animation/theme';
import { introClock } from '@/lib/animation/introClock';

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
import { Character, type CharacterHandle } from './Character';
import { Ground, Mountain, type Terrain } from './Mountain';

interface IntroSceneProps {
  /** lighter mountain, no shadows (phones / low-power devices) */
  lite?: boolean;
  reducedMotion?: boolean;
  /** render one fixed moment of the sequence instead of following scroll */
  fixedProgress?: number;
  onReady?: () => void;
  /**
   * Gus's model is downloaded: add him. The scene (mountain, sky, camera) shows without him,
   * so the loader only has to wait for the mountain; he is hidden in the opening shot anyway.
   */
  withCharacter?: boolean;
  /** the CHOOLI word behind the peak (the service-page banner leaves it out) */
  brandWord?: boolean;
  /** mouse parallax even on a fixed moment (service-page banner) */
  parallax?: boolean;
  /**
   * service-page banner: a point of the scene to follow on screen ('summit', or [x, z] on the
   * terrain); `on` gets its position on the canvas (px from the top left) whenever it moves,
   * so a figure drawn over the canvas can stand there
   */
  track?: { at: 'summit' | [number, number]; on: (x: number, y: number) => void };
  /**
   * service-page banner: Gus stands still on the ground at `screen` (share of the canvas
   * width / height, his feet), facing the camera, arms folded (the gesture loop), at `scale`
   * and with `haze` (see Character); visible from the first frame, never moved by scroll
   */
  stand?: { screen: [number, number]; scale: number; haze: number };
  /** service-page banner: fuller, larger, faster sky clouds (see Sky) */
  skyClouds?: SkyClouds;
}

/**
 * a waiting look-around for the standing Gus: [head turn (rad, + = his left), seconds held].
 * He looks ahead, turns slowly to one side, glances back, checks the other side... Turns ease
 * in and out and take longer the further they go, so it never looks mechanical.
 */
const WAIT_LOOKS: [number, number][] = [
  [0, 1.8],
  [0.85, 2.2],
  [0.66, 0.9],
  [0.05, 1.5],
  [-0.9, 2.4],
  [-0.7, 0.8],
  [-0.08, 2.1],
  [0.45, 1.1],
  [-0.28, 1.3],
];
const turnTime = (from: number, to: number) => 0.6 + Math.abs(to - from) * 1.5;
const WAIT_LOOP = WAIT_LOOKS.reduce((t, [yaw, hold], i) => t + hold + turnTime(yaw, WAIT_LOOKS[(i + 1) % WAIT_LOOKS.length][0]), 0);
function waitingYaw(time: number) {
  let t = time % WAIT_LOOP;
  for (let i = 0; i < WAIT_LOOKS.length; i++) {
    const [yaw, hold] = WAIT_LOOKS[i];
    if (t < hold) return yaw;
    t -= hold;
    const next = WAIT_LOOKS[(i + 1) % WAIT_LOOKS.length][0];
    const turn = turnTime(yaw, next);
    if (t < turn) {
      const k = t / turn;
      return yaw + (next - yaw) * (k * k * (3 - 2 * k));
    }
    t -= turn;
  }
  return 0;
}

/** finds the highest point of the terrain around the summit (coarse grid, then a fine one) */
function findSummit(terrain: Terrain) {
  let best = { x: 0, y: -Infinity, z: -105 };
  const scan = (x0: number, x1: number, z0: number, z1: number, step: number) => {
    for (let x = x0; x <= x1; x += step)
      for (let z = z0; z <= z1; z += step) {
        const y = terrain.heightAt(x, z);
        if (y > best.y) best = { x, y, z };
      }
  };
  scan(-30, 30, -140, -70, 1.5);
  const { x, z } = best;
  scan(x - 2, x + 2, z - 2, z + 2, 0.2);
  return new THREE.Vector3(best.x, best.y, best.z);
}

/** cloud bank curtains in world z (the route runs along +z from ROUTE.start) */
const cloudBankLayers = CINEMATIC.cloudBank.layers.map(
  ([d, h, speed]) => [ROUTE.start[1] + d, h, speed] as [number, number, number],
);

const SAMPLE_STEP = 0.1; // metres between ground samples along the route

/**
 * The one continuous scene: mountain + character + camera, all driven from a single
 * scroll-progress value. Nothing in here keeps its own animation clock except the
 * optional idle breathing and the one-time opening pull-back of the camera.
 */
export function IntroScene({
  lite = false,
  reducedMotion = false,
  fixedProgress,
  onReady,
  withCharacter = true,
  brandWord = true,
  parallax = false,
  track,
  stand,
  skyClouds,
}: IntroSceneProps) {
  const standAt = useRef<{ key: string; pos: THREE.Vector3 } | null>(null);
  const standRay = useMemo(() => new THREE.Raycaster(), []);
  const summit = useRef<{ world: THREE.Vector3 | null; screen: THREE.Vector3; x: number; y: number }>({
    world: null,
    screen: new THREE.Vector3(),
    x: NaN,
    y: NaN,
  });
  const character = useRef<CharacterHandle>(null);
  const sun = useRef<THREE.DirectionalLight>(null);
  const rim = useRef<THREE.DirectionalLight>(null);
  const fill = useRef<THREE.DirectionalLight>(null);
  const hemi = useRef<THREE.HemisphereLight>(null);
  const [terrain, setTerrain] = useState<Terrain | null>(null);
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const size = useThree((s) => s.size);
  const invalidate = useThree((s) => s.invalidate);
  const readySent = useRef(false);
  const mountedAt = useRef<number | null>(null);
  // mouse parallax: target from the pointer, smoothed every frame
  const pointer = useRef({ x: 0, y: 0, sx: 0, sy: 0 });
  const gesture = useRef({ active: false, t: 0, w: 0 });
  useEffect(() => {
    if (reducedMotion || (fixedProgress !== undefined && !parallax)) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    const leave = () => {
      pointer.current.x = 0;
      pointer.current.y = 0;
    };
    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    return () => {
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', leave);
    };
  }, [reducedMotion, fixedProgress, parallax]);

  // ground heights along the route, lightly smoothed so the body does not jitter
  const ground = useMemo(() => {
    if (!terrain) return null;
    const n = Math.ceil(ROUTE_LENGTH / SAMPLE_STEP) + 1;
    const raw = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const [x, z] = routePoint(Math.min(i * SAMPLE_STEP, ROUTE_LENGTH));
      raw[i] = terrain.heightAt(x, z);
    }
    const out = new Float32Array(n);
    const w = 6; // +-0.6 m
    for (let i = 0; i < n; i++) {
      let s = 0;
      let c = 0;
      for (let k = -w; k <= w; k++) {
        const j = i + k;
        if (j >= 0 && j < n) {
          s += raw[j];
          c++;
        }
      }
      out[i] = s / c;
    }
    return out;
  }, [terrain]);

  // dev helper: `__chooliTerrain.heightAt(x, z)` in the console, for planning routes
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production' && terrain) {
      (window as unknown as { __chooliTerrain?: Terrain }).__chooliTerrain = terrain;
    }
  }, [terrain]);

  const heightAtDistance = useCallback(
    (d: number) => {
      if (!ground) return 0;
      const f = clamp(d / SAMPLE_STEP, 0, ground.length - 1);
      const i = Math.floor(f);
      const j = Math.min(i + 1, ground.length - 1);
      return ground[i] + (ground[j] - ground[i]) * (f - i);
    },
    [ground],
  );

  const v = useMemo(
    () => ({
      char: new THREE.Vector3(),
      end: new THREE.Vector3(),
      cam: new THREE.Vector3(),
      look: new THREE.Vector3(),
      tmp: new THREE.Vector3(),
      sunDir: toWorld(live.sunDirection.toArray() as [number, number, number]).normalize(),
      rimDir: toWorld(ENVIRONMENT.rimDirection).normalize(),
      front: toWorld([0, 0, 1]),
    }),
    [],
  );

  // still frames (reduced motion) render on demand: ask for a frame when inputs change
  // still frames render on demand: a theme switch must request frames for its cross-fade
  useEffect(() => theme.subscribe(() => invalidate()), [invalidate]);

  useEffect(() => {
    invalidate();
  }, [ground, size, fixedProgress, invalidate]);

  useEffect(() => {
    camera.near = CAMERA.near;
    camera.far = CAMERA.far;
    camera.updateProjectionMatrix();
  }, [camera]);

  useFrame((state, delta) => {
    // theme cross-fade (morning <-> night): step the blend, then copy it to the lights
    if (theme.step(delta)) invalidate();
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

    if (!ground || !terrain) return;
    if (mountedAt.current === null) mountedAt.current = state.clock.elapsedTime;

    const p = fixedProgress ?? progress.value;

    // character ------------------------------------------------------------
    // where Gus is on the route (the camera frames this point, so it is needed before he loads)
    const cs = characterState(p);
    const [cx, cz] = routePoint(cs.distance);
    v.char.set(cx, heightAtDistance(cs.distance), cz);
    const rig = character.current;
    if (rig?.group && !stand) {
      rig.group.position.copy(v.char);
      rig.group.rotation.y = HEADING;
      rig.group.visible = true;
      const breathing = CHARACTER.idleBreathing && !reducedMotion && cs.walkWeight < 1;
      // gesture (crossed arms) when Gus arrives at the "It's me, Gus." screen
      const gs = gesture.current;
      const dur = rig.gestureDuration;
      const arrived = dur > 0 && !reducedMotion && fixedProgress === undefined && cs.walkWeight < 0.01 && p >= TIMELINE.walk[1] - 0.002 && p < CHARACTER.gesture.until;
      const dt = Math.min(delta, 0.1);
      if (arrived) {
        if (!gs.active) {
          gs.active = true;
          gs.t = 0;
        } else gs.t += dt;
        const G = CHARACTER.gesture;
        gs.w = G.hold
          ? smoothstep(0, G.blendIn, gs.t)
          : gs.t >= dur ? 0 : smoothstep(0, G.blendIn, gs.t) * (1 - smoothstep(dur - G.blendOut, dur, gs.t));
      } else {
        gs.active = false;
        gs.w = Math.max(0, gs.w - dt / CHARACTER.gesture.leave);
      }
      const gestureTime = CHARACTER.gesture.hold && dur > 0 ? gs.t % dur : Math.min(gs.t, dur);
      rig.setPose(cs.phase, cs.walkWeight, breathing ? state.clock.elapsedTime : 0, gestureTime, gs.w);
      // hidden in the opening shot, fades in out of the haze as the visitor starts scrolling
      rig.setOpacity(smoothstep(CHARACTER.fadeIn[0], CHARACTER.fadeIn[1], p));
    }

    // camera ---------------------------------------------------------------
    const aspect = size.width / Math.max(1, size.height);
    const shot = shotState(p, aspect);
    v.end.set(ROUTE_END[0], heightAtDistance(ROUTE_LENGTH), ROUTE_END[1]);
    v.cam.copy(v.end).add(toWorld(shot.cam, v.tmp));
    v.look.copy(v.char).add(toWorld(shot.look, v.tmp));

    if (!reducedMotion && fixedProgress === undefined) {
      // opening pull-back: starts close to the mountain and eases out to the wide shot.
      // Scrolling a little finishes it early (scroll takes over smoothly).
      const e = introClock.elapsed();
      const auto = e < 0 ? 0 : easeInOutCubic(clamp(e / CAMERA.pullBack.duration));
      const byScroll = smoothstep(0, CAMERA.pullBack.scroll, p);
      const close = 1 - Math.max(auto, byScroll);
      if (close > 0.0001) {
        v.cam.add(toWorld(CAMERA.pullBack.from, v.tmp).multiplyScalar(close));
        v.look.add(toWorld(CAMERA.pullBack.lookFrom, v.tmp).multiplyScalar(close));
      }
    }

    // mouse parallax, proportional to the camera's distance from what it looks at
    const pt = pointer.current;
    const k = 1 - Math.exp(-Math.min(delta, 0.1) * 2.5);
    pt.sx += (pt.x - pt.sx) * k;
    pt.sy += (pt.y - pt.sy) * k;
    if (Math.abs(pt.sx) + Math.abs(pt.sy) > 1e-4) {
      const dist = v.cam.distanceTo(v.look);
      v.cam.add(toWorld([pt.sx * CAMERA.parallax[0] * dist, pt.sy * CAMERA.parallax[1] * dist, 0], v.tmp));
    }

    const floor = terrain.heightAt(v.cam.x, v.cam.z) + CAMERA.minClearance;
    if (v.cam.y < floor) v.cam.y = floor;

    camera.position.copy(v.cam);
    camera.lookAt(v.look);
    if (Math.abs(camera.fov - shot.fov) > 0.001) {
      camera.fov = shot.fov;
      camera.updateProjectionMatrix();
    }

    // standing Gus (service-page banner): his spot on the ground is found once per canvas size,
    // from the camera's resting position, and then never changes
    if (stand && rig?.group) {
      const key = `${size.width}x${size.height}`;
      if (!standAt.current || standAt.current.key !== key) {
        camera.updateMatrixWorld();
        camera.updateProjectionMatrix();
        standRay.setFromCamera(new THREE.Vector2(stand.screen[0] * 2 - 1, 1 - stand.screen[1] * 2), camera);
        const { origin, direction } = standRay.ray;
        // march along the ray to the first ground it meets (the foothills rise before the plane would)
        const pos = origin.clone();
        let t = 2;
        for (; t < 300; t += 0.5) {
          pos.copy(origin).addScaledVector(direction, t);
          if (pos.y <= terrain.heightAt(pos.x, pos.z)) break;
        }
        if (t >= 300) pos.copy(origin).addScaledVector(direction, 60);
        pos.y = Math.max(MOUNTAIN_GROUND, terrain.heightAt(pos.x, pos.z));
        standAt.current = { key, pos };
      }
      const g = rig.group;
      g.position.copy(standAt.current.pos);
      // facing the camera
      g.rotation.y = Math.atan2(camera.position.x - g.position.x, camera.position.z - g.position.z);
      g.scale.setScalar(stand.scale);
      g.visible = true;
      const dur = rig.gestureDuration;
      // the folded-arms clip's last pose does not quite match its first (the whole body jumps
      // ~1.7 deg if it simply loops), so it plays forward, then glides back, easing to a stop at
      // each end: no seam, no sudden reversal
      const swing = dur > 0 ? (dur * (1 - Math.cos((Math.PI * state.clock.elapsedTime) / dur))) / 2 : 0;
      rig.setPose(0, 0, 0, swing, 1);
      // waiting: he slowly looks from side to side
      rig.lookYaw(reducedMotion ? 0 : waitingYaw(state.clock.elapsedTime));
      rig.setOpacity(1);
    }

    // the tracked point on screen, for a figure drawn over the canvas (service-page banner)
    if (track) {
      const s = summit.current;
      if (!s.world) {
        const at = track.at;
        s.world = at === 'summit' ? findSummit(terrain) : new THREE.Vector3(at[0], terrain.heightAt(at[0], at[1]), at[1]);
      }
      camera.updateMatrixWorld();
      camera.updateProjectionMatrix();
      s.screen.copy(s.world).project(camera);
      const x = ((s.screen.x + 1) / 2) * size.width;
      const y = ((1 - s.screen.y) / 2) * size.height;
      if (!(Math.abs(x - s.x) <= 0.25 && Math.abs(y - s.y) <= 0.25)) {
        s.x = x;
        s.y = y;
        track.on(x, y);
      }
    }

    // key light + its shadow frustum follow the character --------------------
    if (sun.current) {
      const focus = stand && standAt.current ? standAt.current.pos : v.char;
      sun.current.position.copy(focus).addScaledVector(v.sunDir, 60);
      sun.current.target.position.copy(focus);
      sun.current.target.updateMatrixWorld();
    }

    // the service-page banner fades the scene in on this, so there it waits for Gus too (he is
    // placed above in the frame his model arrives): the mountain and Gus appear together
    if (!readySent.current && (!stand || !withCharacter || rig?.group)) {
      readySent.current = true;
      onReady?.();
    }
  });

  const r = ENVIRONMENT.shadowRadius;
  return (
    <>
      <Sky animate={!reducedMotion} clouds={skyClouds} />
      {brandWord && <BrandWord fixedProgress={fixedProgress} />}
      <Fog />
      <hemisphereLight ref={hemi} args={[live.hemiSky.getHex(), live.hemiGround.getHex(), live.hemiIntensity]} />
      <directionalLight
        ref={sun}
        color={live.sunColor.getHex()}
        intensity={live.sunIntensity}
        castShadow={!lite}
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0003}
        shadow-normalBias={0.03}
      >
        <orthographicCamera attach="shadow-camera" args={[-r, r, r, -r, 1, 140]} />
      </directionalLight>
      <directionalLight
        ref={rim}
        color={live.rimColor.getHex()}
        intensity={live.rimIntensity}
        position={[v.rimDir.x * 50, v.rimDir.y * 50, v.rimDir.z * 50]}
      />
      <directionalLight
        ref={fill}
        color={live.fillColor.getHex()}
        intensity={live.fillIntensity}
        position={[v.front.x * 30, 14, v.front.z * 30]}
      />

      <Mountain lite={lite} receiveShadow={!lite} onReady={setTerrain} />
      <Ground />
      <Footprints fixedProgress={fixedProgress} />
      <Mist animate={!reducedMotion} />
      <Mist
        animate={!reducedMotion}
        layers={cloudBankLayers}
        width={CINEMATIC.cloudBank.width}
        x={ROUTE.start[0]}
        density={CINEMATIC.cloudBank.density}
        billows={CINEMATIC.cloudBank.billows}
        cover={CINEMATIC.cloudBank.cover}
        thin={CINEMATIC.cloudBank.thin}
        renderOrder={4}
      />
      {!lite && <PostFX />}
      {withCharacter && (
        // his own Suspense: the rest of the scene keeps rendering while his model is parsed
        <Suspense fallback={null}>
          <group visible={!!terrain}>
            <Character ref={character} castShadow={!lite} haze={stand?.haze ?? 0} />
          </group>
        </Suspense>
      )}
    </>
  );
}
