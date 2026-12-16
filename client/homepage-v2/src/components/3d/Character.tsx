'use client';

import { forwardRef, useEffect, useImperativeHandle, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useGLTF } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { CHARACTER } from '@/lib/animation/config';

export interface CharacterHandle {
  /** the object to position / rotate in the world */
  group: THREE.Group | null;
  /**
   * Deterministic pose: `phase` = walk cycles completed (fraction = position in cycle),
   * `walkWeight` 0..1 blends standing -> walking, `idleTime` = seconds into the idle clip.
   */
  setPose: (phase: number, walkWeight: number, idleTime: number, gestureTime?: number, gestureWeight?: number, holdTime?: number, holdWeight?: number) => void;
  /** length of the gesture clip in seconds (0 if the model has none) */
  gestureDuration: number;
  /** length of the second gesture, the one held after it (`clips.hold`; 0 if none) */
  holdDuration: number;
  /** 0 = invisible, 1 = fully visible (fades the materials, drops the shadow when faint) */
  setOpacity: (opacity: number) => void;
  /**
   * turns his head around the vertical axis by `yaw` radians (+ = to his left), shared between
   * upper spine, neck and head so it reads as a natural look. Call after `setPose`.
   */
  lookYaw: (yaw: number) => void;
}

/** how a look-around turn is shared out, from the chest up */
const LOOK_BONES: [string, number][] = [
  ['Spine02', 0.15],
  ['neck', 0.35],
  ['Head', 0.5],
];
const _up = new THREE.Vector3(0, 1, 0);
const _axis = new THREE.Vector3();
const _pq = new THREE.Quaternion();

export interface CharacterProps {
  url?: string;
  /** `hold`: an optional second gesture the parent can blend in after the first (the blog's Gus points, then folds his arms) */
  clips?: { idle: string; walk: string; gesture?: string; hold?: string };
  scale?: number;
  facingOffset?: number;
  castShadow?: boolean;
  materials?: Record<string, { color: string; roughness: number; metalness: number }>;
  /**
   * distance haze (service-page banner): the final colour is mixed this much (0..1) toward
   * `hazeColor`, so a figure far back takes on the mist's colour like the mountains
   */
  haze?: number;
  hazeColor?: string;
}

const noCompile = () => {};

/**
 * Shifts a clip so it starts at t = 0 (Blender exports start at frame 1).
 * Every track gets its own copy of the key times first: glTF clips share one time array
 * across all of their channels, so shifting in place would shift that array once per track.
 * Clips are cloned so the cached GLTF result is never modified (safe across remounts).
 */
export function normalizeClip(source: THREE.AnimationClip) {
  const clip = source.clone();
  clip.tracks.forEach((t) => {
    t.times = t.times.slice();
  });
  let t0 = Infinity;
  clip.tracks.forEach((t) => (t0 = Math.min(t0, t.times[0])));
  if (t0 > 0 && Number.isFinite(t0)) clip.tracks.forEach((t) => t.shift(-t0));
  clip.resetDuration();
  return clip;
}

/**
 * Rigged character with a standing clip and an in-place walk clip.
 * It never plays on its own clock: the parent calls `setPose` every frame.
 *
 * To replace the Mixamo stand-in with Gus, export a GLB that contains an idle clip and an
 * in-place walk clip, then update CHARACTER in config.ts (url, clip names, stride, scale).
 */
export const Character = forwardRef<CharacterHandle, CharacterProps>(function Character(
  {
    url = CHARACTER.url,
    clips = CHARACTER.clips as NonNullable<CharacterProps["clips"]>,
    scale = CHARACTER.scale,
    facingOffset = CHARACTER.facingOffset,
    castShadow = true,
    materials = CHARACTER.materials,
    haze = 0,
    hazeColor = '#dde5ef',
  },
  ref,
) {
  const group = useRef<THREE.Group>(null);
  const fade = useRef(1);
  const gltf = useGLTF(url, false, true);
  const hazeUniforms = useMemo(
    () => ({
      uHaze: { value: new THREE.Color(hazeColor) },
      uHazeAmount: { value: haze },
      uFeet: { value: 0 },
      uBodyH: { value: 1 },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );
  const bounds = useMemo(() => new THREE.Box3(), []);
  // feet and height in world space, for the haze's dissolve from the feet up
  const boundsTick = useRef(0);
  useFrame(() => {
    // skinned bounds walk every vertex, so they are refreshed a few times a second, not every frame
    if (haze <= 0 || boundsTick.current++ % 20 !== 0) return;
    bounds.setFromObject(gltf.scene);
    if (bounds.isEmpty()) return;
    hazeUniforms.uFeet.value = bounds.min.y;
    hazeUniforms.uBodyH.value = bounds.max.y - bounds.min.y;
  });

  const rig = useMemo(() => {
    const mixer = new THREE.AnimationMixer(gltf.scene);
    const find = (name: string) => gltf.animations.find((c) => c.name === name);
    const idleClip = find(clips.idle);
    const walkClip = find(clips.walk);
    if (!walkClip) console.warn(`[Character] walk clip "${clips.walk}" not found in ${url}`);
    const gestureClip = clips.gesture ? find(clips.gesture) : undefined;
    const idle = idleClip ? mixer.clipAction(normalizeClip(idleClip)) : null;
    const walk = walkClip ? mixer.clipAction(normalizeClip(walkClip)) : null;
    const gesture = gestureClip ? mixer.clipAction(normalizeClip(gestureClip)) : null;
    const holdClip = clips.hold ? find(clips.hold) : undefined;
    const hold = holdClip ? mixer.clipAction(normalizeClip(holdClip)) : null;
    return { mixer, idle, walk, gesture, hold };
  }, [gltf, clips.idle, clips.walk, clips.gesture, clips.hold, url]);

  useEffect(() => {
    gltf.scene.traverse((o) => {
      const m = o as THREE.Mesh;
      if (!m.isMesh) return;
      m.castShadow = castShadow;
      m.receiveShadow = false;
      m.frustumCulled = false; // skinned bounds are unreliable while animating
      const mat = m.material as THREE.MeshStandardMaterial;
      // the body is solid: some exports arrive in "blend" mode with depth writing off,
      // which lets the ground draw over the character
      mat.transparent = false;
      mat.depthWrite = true;
      mat.needsUpdate = true;
      const { brightness, fill } = CHARACTER.look;
      mat.color.setScalar(brightness);
      if (mat.map && fill > 0) {
        mat.emissiveMap = mat.map;
        mat.emissive.setScalar(1);
        mat.emissiveIntensity = fill;
      }
      const override = materials?.[mat.name];
      if (override) {
        mat.color.set(override.color);
        mat.roughness = override.roughness;
        mat.metalness = override.metalness;
      }
      // the model is shared (three's cache), so the haze is set or cleared on every mount.
      // Hazed, he is drawn in the transparent pass after the mist curtains (which would
      // otherwise wash him out completely), tinted toward the mist and dissolving into it
      // from the feet up, so he reads as standing inside the fog bank.
      if (haze > 0) {
        hazeUniforms.uHaze.value.set(hazeColor);
        hazeUniforms.uHazeAmount.value = haze;
        m.renderOrder = 6;
        mat.transparent = true;
        mat.onBeforeCompile = (shader) => {
          Object.assign(shader.uniforms, hazeUniforms);
          shader.vertexShader = shader.vertexShader
            .replace('void main() {', 'varying float vHazeY;\nvoid main() {')
            .replace(
              '#include <project_vertex>',
              '#include <project_vertex>\nvHazeY = (modelMatrix * vec4(transformed, 1.0)).y;',
            );
          shader.fragmentShader = shader.fragmentShader
            .replace(
              'void main() {',
              'uniform vec3 uHaze;\nuniform float uHazeAmount;\nuniform float uFeet;\nuniform float uBodyH;\nvarying float vHazeY;\nvoid main() {',
            )
            .replace(
              '#include <fog_fragment>',
              [
                '#include <fog_fragment>',
                'float hazeRel = clamp((vHazeY - uFeet) / max(uBodyH, 1e-3), 0.0, 1.0);',
                'gl_FragColor.rgb = mix(gl_FragColor.rgb, uHaze, mix(0.85, uHazeAmount, smoothstep(0.0, 0.5, hazeRel)));',
                'gl_FragColor.a *= smoothstep(0.02, 0.3, hazeRel);',
              ].join('\n'),
            );
        };
        mat.customProgramCacheKey = () => 'haze';
      } else {
        m.renderOrder = 0;
        mat.onBeforeCompile = noCompile;
        mat.customProgramCacheKey = () => '';
      }
    });
  }, [gltf, castShadow, materials, haze, hazeColor]);

  // actions are started here (not in useMemo) so React strict-mode remounts restart them
  useEffect(() => {
    [rig.idle, rig.walk, rig.gesture, rig.hold].forEach((a) => {
      if (!a) return;
      a.reset();
      a.play();
      a.paused = true; // time is always written by setPose
    });
    return () => {
      rig.mixer.stopAllAction();
    };
  }, [rig]);

  useImperativeHandle(
    ref,
    () => ({
      get group() {
        return group.current;
      },
      get gestureDuration() {
        return rig.gesture ? rig.gesture.getClip().duration : 0;
      },
      get holdDuration() {
        return rig.hold ? rig.hold.getClip().duration : 0;
      },
      setPose(phase, walkWeight, idleTime, gestureTime = 0, gestureWeight = 0, holdTime = 0, holdWeight = 0) {
        const { mixer, idle, walk, gesture, hold } = rig;
        let g1 = gesture ? Math.min(1, Math.max(0, gestureWeight)) : 0;
        let h = hold ? Math.min(1, Math.max(0, holdWeight)) : 0;
        // the two gestures share what the body clips give up
        if (g1 + h > 1) [g1, h] = [g1 / (g1 + h), h / (g1 + h)];
        const g = g1 + h;
        if (walk) {
          const d = walk.getClip().duration;
          const cycle = phase - Math.floor(phase);
          walk.time = cycle * d;
          walk.setEffectiveWeight((idle ? walkWeight : 1) * (1 - g));
        }
        if (idle) {
          const d = idle.getClip().duration;
          idle.time = d > 0 ? idleTime % d : 0;
          idle.setEffectiveWeight((walk ? 1 - walkWeight : 1) * (1 - g));
        }
        if (gesture) {
          gesture.time = Math.min(gestureTime, gesture.getClip().duration);
          gesture.setEffectiveWeight(g1);
        }
        if (hold) {
          hold.time = Math.min(holdTime, hold.getClip().duration);
          hold.setEffectiveWeight(h);
        }
        mixer.update(0);
      },
      lookYaw(yaw) {
        for (const [name, share] of LOOK_BONES) {
          const b = gltf.scene.getObjectByName(name);
          if (!b?.parent) continue;
          const st = (b.userData.look ??= { q: new THREE.Quaternion(), after: new THREE.Quaternion(), set: false }) as {
            q: THREE.Quaternion;
            after: THREE.Quaternion;
            set: boolean;
          };
          // a bone the clip does not animate keeps last frame's turn: take it off first
          if (st.set && b.quaternion.equals(st.after)) b.quaternion.premultiply(st.q.clone().invert());
          // the world's up axis, in the bone's parent space
          b.parent.updateWorldMatrix(true, false);
          b.parent.getWorldQuaternion(_pq).invert();
          _axis.copy(_up).applyQuaternion(_pq).normalize();
          st.q.setFromAxisAngle(_axis, yaw * share);
          b.quaternion.premultiply(st.q);
          st.after.copy(b.quaternion);
          st.set = true;
        }
      },
      setOpacity(o) {
        if (Math.abs(o - fade.current) < 1e-3) return;
        fade.current = o;
        if (group.current) group.current.visible = o > 0.005;
        gltf.scene.traverse((obj) => {
          const m = obj as THREE.Mesh;
          if (!m.isMesh) return;
          const mat = m.material as THREE.MeshStandardMaterial;
          const transparent = o < 0.999 || haze > 0;
          if (mat.transparent !== transparent) {
            mat.transparent = transparent;
            mat.needsUpdate = true;
          }
          mat.opacity = o;
          m.castShadow = castShadow && o > 0.45;
        });
      },
    }),
    [rig, gltf, castShadow, haze],
  );

  return (
    <group ref={group}>
      <group scale={scale} rotation-y={facingOffset}>
        <primitive object={gltf.scene} />
      </group>
    </group>
  );
});

// no useGLTF.preload here: the intro downloads the models itself (lib/animation/preloadModels.ts),
// with byte progress for the loader, and hands them to three's cache
