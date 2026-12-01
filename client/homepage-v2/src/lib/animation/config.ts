/**
 * Single source of truth for the cinematic introduction.
 * Everything a designer may want to tune lives here: assets, world scale, the walking
 * route, the scroll timeline, the four camera compositions, lighting and text timing.
 */

export const BRAND = {
  navy: '#082D58',
  navyDeep: '#041A35',
  orange: '#FF7100',
  lightBlue: '#B6E3F6',
  offWhite: '#F5F7FA',
  charcoal: '#1F2937',
} as const;

export const LINKS = {
  site: 'https://choolidigitalmarketing.com',
  about: 'https://choolidigitalmarketing.com/about-us',
  contact: 'https://choolidigitalmarketing.com/contact',
  givingBack: 'https://choolidigitalmarketing.com/giving-back',
  /** placeholder until the white label page's address is confirmed */
  whiteLabel: 'https://choolidigitalmarketing.com/white-label',
  seo: 'https://choolidigitalmarketing.com/seo',
  locations: 'https://choolidigitalmarketing.com/locations',
  industries: 'https://choolidigitalmarketing.com/industries',
  blog: 'https://choolidigitalmarketing.com/blog',
  phone: 'tel:+18129877007',
  email: 'mailto:support@choolidigitalmarketing.com',
  /** PLACEHOLDER: replace with the real Google Business Profile share link (g.page / maps link) */
  googleBusiness: 'https://www.google.com/search?q=Chooli+Digital+Marketing',
} as const;

/** PLACEHOLDER: social profile URLs ('#' until the real ones are supplied) */
export const SOCIAL = [
  { label: 'Facebook', icon: 'facebook', href: '#' },
  { label: 'Instagram', icon: 'instagram', href: '#' },
  { label: 'LinkedIn', icon: 'linkedin', href: '#' },
  { label: 'YouTube', icon: 'youtube', href: '#' },
] as const;

/** PLACEHOLDER: business hours - confirm before launch */
export const HOURS = [
  { days: 'Monday - Friday', time: '9:00 AM - 5:00 PM' },
  { days: 'Saturday', time: 'By appointment' },
  { days: 'Sunday', time: 'Closed' },
] as const;

/* ------------------------------------------------------------------ assets */

export const MOUNTAIN = {
  /** built from assets/mountain-new-latest.glb by scripts/convert_mountain_glb.py */
  url: '/homepage-v2/models/mountain.glb',
  urlLite: '/homepage-v2/models/mountain-lite.glb',
  /**
   * The source is 2.9 x 2.6 m. Its southern border is cut 0.37 m above its low northern
   * foot, and the summit rises 0.235 m above that cut. The ground plane is placed at the
   * height of the southern cut (see `anchor`), so the low, holed northern half sits below
   * the plain and only the peak rises out of it. At 150x the summit stands ~35 m above the
   * plain, ~105 m behind the route.
   */
  scale: 150,
  /**
   * Point of the source mesh (Blender coordinates, metres) that is placed at the world
   * origin: x of the summit, height of the southern cut (= ground plane), and the straight
   * southern border. The character walks on the plain just south of it (+z), facing the camera,
   * with the summit straight behind.
   */
  anchor: [0.387, 1.322, -2.4] as [number, number, number],
  /** turns the mountain around its anchor; 0 = summit behind the route */
  rotationY: 0,
  /** the flat ground plane the character walks on; the mountain rises out of it */
  groundY: 0,
  /** optional dusk grade of the mountain texture (0 = original photo colours) */
  grade: 0,
  gradeLow: '#262331',
  gradeHigh: '#d7b592',
  /** how strongly the mountain's border fades into the ground texture (0 = off) */
  edgeFade: 1,
};

/** Procedural snow-and-rock texture of the ground plane (also used at the mountain's foot); colours are per theme. */
export const GROUND = {
  /** 0 = bare rock, 1 = mostly snow */
  snowCover: 0.5,
  /** strength of the surface relief (bump) close to the camera */
  bump: 0.9,
};

/**
 * Copies of the mountain placed around the scene so there is a mountain on the horizon in
 * every direction. `angle` (degrees) is measured around the end of the route, 0 = straight
 * behind the character (where the main mountain is), +90 = screen-right in the opening shot.
 * Each copy is turned to show its good southern face toward the route; `mirror` flips it so
 * repeats are less recognisable. Distances are from the route end to the copy's southern
 * border, in metres; the summit is another ~105 m x `scale` further out.
 */
export const RANGE: { angle: number; distance: number; scale: number; mirror?: boolean; spin?: number }[] = [
  { angle: -34, distance: 230, scale: 1.15, mirror: true, spin: 8 },
  { angle: 33, distance: 225, scale: 1.1, spin: -10 },
  { angle: -95, distance: 210, scale: 0.95, spin: 12 },
  { angle: 92, distance: 200, scale: 1.0, mirror: true, spin: -6 },
  { angle: -150, distance: 230, scale: 1.1, mirror: true, spin: 15 },
  { angle: 150, distance: 240, scale: 1.0, spin: -12 },
  { angle: 180, distance: 270, scale: 1.2, mirror: true },
];

/** world position of the mountain group (anchor at the origin) */
export const mountainPosition: [number, number, number] = [
  -MOUNTAIN.anchor[0] * MOUNTAIN.scale,
  -MOUNTAIN.anchor[1] * MOUNTAIN.scale,
  MOUNTAIN.anchor[2] * MOUNTAIN.scale,
];

export const CHARACTER = {
  /**
   * Gus as generated on Meshy (assets/gus-new/Gus-Crosed-Arms-Pose.glb: mesh, SmartRig skeleton,
   * PBR material and the CrossArms loop, unchanged), Meshy's own walk from Walking-new.glb, and
   * an Idle retargeted from the Mixamo Waving.fbx, built by scripts/gus-new/convert.mjs.
   */
  url: '/homepage-v2/models/gus-new.glb',
  clips: { idle: 'Idle', walk: 'Walk', gesture: 'CrossArms', wave: 'Wave', point: 'Point' },
  /**
   * When Gus reaches the "It's me, Gus." screen he folds his arms and keeps them crossed
   * (the clip loops, a slight breathing sway) through the "Meet Chooli" shot. They unfold
   * if the visitor scrolls back up the walk.
   */
  gesture: {
    /** active while scroll progress is between the end of the walk and this value */
    until: 1.01,
    /** true: blend in and stay, looping the clip; false: play once, then blend out */
    hold: true,
    blendIn: 0.6,
    blendOut: 0.7,
    /** blend-out time when the visitor scrolls away mid-gesture */
    leave: 0.35,
  },
  /** metres travelled per walk cycle (measured on the retargeted walk) */
  stride: 1.4408,
  scale: 1,
  /** extra Y rotation if a model does not face +Z in its rest pose */
  facingOffset: 0,
  /** approximate standing height, used for camera framing */
  height: 1.7,
  /**
   * hidden at the very top; materialises inside the cloud bank (CINEMATIC.cloudBank) over this
   * scroll range, before he starts walking out of it at TIMELINE.walk[0]
   */
  fadeIn: [0, 0.08] as [number, number],
  /** subtle breathing while standing; the walk itself is always scroll-scrubbed */
  idleBreathing: true,
  /** material overrides keyed by material name (none: Gus uses his own textures) */
  materials: {} as Record<string, { color: string; roughness: number; metalness: number }>,
  /**
   * Brings the fur closer to how it looks in the Meshy viewer (bright studio light) inside the
   * cool, misty scene. `brightness` multiplies the texture colour (1 = as exported); `fill`
   * adds a little self-lighting from the same texture so the shaded side does not go muddy.
   */
  look: { brightness: 1.5, fill: 0.15 },
};

/**
 * Gus climbing down the orange line in the How We Work timeline (desktop only). He uses the
 * RopeDown clip in CHARACTER.url (added by scripts/gus-rope/add-rope-clip.mjs) and rides the
 * line's tip; the clip advances with the scrolled distance.
 */
export const ROPE_GUS = {
  clip: 'RopeDown',
  /** pixels of line per full play of the clip (lower = faster hands) */
  pxPerClip: 240,
  /** size of the transparent view in px [width, height]; its top sits `above` px over the tip */
  box: [180, 260] as [number, number],
  above: 46,
  /** framing inside the view */
  camera: [0, 1.25, 5.2] as [number, number, number],
  fov: 30,
  /** model placement: move so his hands meet the line at the top of the view */
  offset: [0, -0.6, 0] as [number, number, number],
  turn: 0,
  scale: 1,
};

/**
 * The end of the footer (desktop): a big CHOOLI word. When it comes into view Gus walks in from
 * the right edge across the whole screen - each letter rises as he passes it - stops at the left
 * end, turns to the visitor, waves and folds his arms. A "Scroll to top" ring wraps him: hover
 * makes him wave again, a click makes him hop and the page glides back to the top.
 */
/**
 * The small Gus beside "See Our Case Studies" (desktop only): the real Gus in his own
 * transparent view, playing the Meshy "Point" clip (scripts/gus-point/add-point-clip.mjs)
 * toward the button when the section comes into view, then holding it. Hovering the button
 * makes him point again.
 */
export const POINTING_GUS = {
  /** world units visible from the bottom to the top of the view (Gus is ~1.7 tall) */
  viewHeight: 2.05,
  /** feet above the bottom of the view, and sideways offset (negative = left, room for the arm) */
  ground: 0.04,
  x: -0.12,
  /** the clip turns him side-on toward the button; this turns him back toward the visitor
   * (radians, - = toward the visitor) so his face shows in a three-quarter view */
  turn: -0.55,
  /**
   * The clip (3.47 s) stands still for ~1 s, raises the right arm (fully out 1.6-2.1 s), then
   * lowers it. We play from `from` to `hold` and keep that frame, so he stays pointing.
   * (scripts/gus-point/arm-angles.mjs prints the arm angles over the clip.)
   */
  from: 1.0,
  hold: 1.75,
  /** seconds to blend from standing into the clip */
  blend: 0.25,
  /** hover: pull the arm back this far (clip seconds) and point again, over `nudge` seconds */
  nudgeBack: 0.3,
  nudge: 0.7,
  /** start pointing once this share of the view is on screen */
  threshold: 0.5,
};

export const FAREWELL = {
  word: 'CHOOLI',
  /** walking speed in metres per second (the walk clip is scrubbed by distance, so legs match) */
  speed: 2.1,
  /** where he stops, as a share of the screen width (centre of Gus) */
  stopX: 0.085,
  /** world units visible from the bottom to the top of the band (Gus is ~1.7 tall) */
  viewHeight: 2.5,
  /** where his feet stand, in world units above the bottom of the band */
  ground: 0.16,
  scale: 1,
  label: 'Scroll to top',
};

/* ------------------------------------------------------------------- route */

/**
 * Straight route on the flat plain at the southern foot of the mountain.
 * World units (metres), [x, z]. The character walks from `start` toward the camera (+z);
 * the mountain's southern border is at z = 0 and its summit ~105 m behind it.
 * The length is `cycles` whole walk cycles so the walk ends in a neutral passing pose.
 */
export const ROUTE = {
  start: [0, 12] as [number, number],
  direction: [0, 1] as [number, number],
  cycles: 4,
  /** distance over which standing <-> walking is blended at each end */
  blendDistance: 0.55,
  /** share of the walk spent accelerating / decelerating */
  easePortion: 0.2,
};

/**
 * Gus's footprints in the snow, so the walk does not cross an empty field.
 * Generated in code (no image files).
 */
export const LANDSCAPE = {
  footprints: {
    /** distance between the left and right feet (half, metres) */
    gauge: 0.15,
    /** print width x length (metres): a big Bigfoot foot */
    size: [0.3, 0.56] as [number, number],
    /** a print forms this far after the foot that made it (metres along the walk) */
    formAfter: 0.3,
    color: '#46607f',
    opacity: 0.78,
  },
};

/** Lenis smooth scrolling for the whole page. */
export const SMOOTH_SCROLL = {
  /** 0..1: lower = smoother / longer glide, higher = snappier */
  lerp: 0.06,
  /** scales wheel / touchpad distance per gesture */
  wheelMultiplier: 0.8,
};

/* ---------------------------------------------------------------- timeline */

/** Scroll progress (0..1) across the pinned introduction. */
export const TIMELINE = {
  /** Gus walks from the first scroll (he starts inside the cloud bank and pushes out of it) */
  walk: [0.02, 0.555] as [number, number],
  /**
   * total scroll length of the pinned intro, in viewport heights. The scrubbed range is this
   * minus 2 (the pinned first screen and the last one, where the next section slides over):
   * 3.5 viewport heights = 1.55 opening + walk + 1.95 for the "It's me, Gus." / about shots.
   */
  scrollLengthVh: 550,
  /**
   * Scroll position (0..1 of the scrubbed range) -> timeline progress, piecewise linear.
   *   0      -> 0.4429  Gus walks out of the cloud to the camera from the first scroll, while
   *                     the hero copy fades; "It's me, Gus." copy comes in over his last steps
   *                     (~1.55 viewport heights)
   *   0.4429 -> 1       "It's me, Gus." and the about shot       (~1.95, unchanged pace)
   * Balance: "It's me, Gus." arrives after ~1.5 viewport heights (about two touchpad swipes),
   * while the walk (ROUTE.cycles, kept short) still has enough scroll that a swipe does not
   * make him sprint.
   */
  scrollMap: [
    [0, 0],
    [0.4429, 0.555],
    [1, 1],
  ] as [number, number][],
  /**
   * ScrollTrigger scrub: `true` locks the intro to the scroll position. Lenis already
   * smooths the scroll itself, so adding a second delay here would only feel rubbery.
   */
  scrub: true as number | boolean,
  /**
   * Desktop (>= 1024 px): a shorter intro, about one scroll per screen, so the hero reaches
   * Services in about three scrolls:
   *   hero -> "It's me, Gus."   ~0.63 viewport heights (walk + Gus copy in)
   *   Gus  -> "Meet Chooli"     ~1.17 viewport heights (short hold, Gus copy out, camera turn)
   *   Chooli -> Services        ~1 viewport height  (Services slides over the scene)
   * Phones and tablets keep scrollLengthVh / scrollMap above.
   */
  desktop: {
    scrollLengthVh: 380,
    scrollMap: [
      [0, 0],
      [0.35, 0.58],
      [1, 1],
    ] as [number, number][],
  },
  /** "Keep exploring" on the Gus card: glide straight to the settled "Meet Chooli" screen */
  keepExploring: { target: 0.97, duration: 0.9 },
};

/** the desktop breakpoint the intro uses for its shorter scroll (matches Tailwind's `lg`) */
export const DESKTOP_QUERY = '(min-width: 1024px)';

/**
 * Camera compositions. Coordinates are in the route's local frame:
 *   [side, up, front]  -  side = screen-right when facing the character,
 *                         front = toward the opening camera.
 * `cam` is measured from the END of the route (where the character stops),
 * `look` is measured from the character's CURRENT position, so the camera keeps
 * tracking the character while it walks.
 */
export interface Shot {
  name: string;
  at: number;
  cam: [number, number, number];
  look: [number, number, number];
  fov: number;
}

export const SHOTS: Shot[] = [
  // Camera A - wide establishing shot
  { name: 'A  wide', at: 0.0, cam: [2.5, 8.6, 41], look: [0, 7, 0], fov: 38 },
  { name: 'A  settle', at: 0.12, cam: [2.0, 8.0, 39], look: [0, 6.5, 0], fov: 38 },
  // Camera B - lower, closer tracking shot while Gus walks in (slightly to his side)
  { name: 'B  track', at: 0.32, cam: [3.4, 2.3, 11.5], look: [0, 1.45, 0], fov: 37 },
  // Camera C - "It's me, Gus." medium shot
  { name: 'C  gus', at: 0.55, cam: [0.0, 0.95, 4.5], look: [0, 1.3, 0], fov: 40 },
  { name: 'C  hold', at: 0.72, cam: [-0.3, 0.95, 4.25], look: [0, 1.3, 0], fov: 40 },
  // Camera D - three-quarter view, ~30 degrees off frontal, character left of frame
  { name: 'D  about', at: 0.9, cam: [-2.3, 1.0, 3.98], look: [1.0, 1.3, 0.58], fov: 40 },
  { name: 'D  drift', at: 1.0, cam: [-2.48, 1.02, 3.86], look: [1.0, 1.3, 0.58], fov: 40 },
];

/** Animated clouds drawn in the sky dome (behind every mountain); colours and cover are per theme. */
export const CLOUDS = {
  /** larger = smaller, more numerous clouds */
  size: 1.5,
  opacity: 1,
  /** drift direction in the route frame [side, front] and overall speed */
  wind: [0.022, -0.01] as [number, number],
  speed: 1,
};

/** Soft filled brand word standing behind the main peak in the opening shot. */
export const BRAND_WORD = {
  text: 'CHOOLI',
  /** world position of the centre of the word (metres); the summit is at z = -105 */
  position: [0, 64, -300] as [number, number, number],
  /** plane size in metres; the word fills ~94% of the width */
  size: [420, 105] as [number, number],
  /** extra space between letters, in em */
  letterSpacing: 0.14,
  /** colours and transparency of the letters are per theme (THEMES[...].word) */
  /**
   * white outline of the letters, drawn over the mountain so the word reads across the peak.
   * `brightness` stays under the bloom threshold (CINEMATIC.bloom) so the line does not glow;
   * `fade` (share of the letter height, from the top) is where it starts dissolving towards the base.
   */
  outline: { width: 6, opacity: 0.9, brightness: 0.78, fade: 0.35 },
  /** seconds between light sweeps across the word */
  sweepEvery: 6,
  /** on load the word rises this many metres from behind the mountain */
  riseFrom: 70,
  /** scroll progress over which the word fades out */
  fade: [0.1, 0.3] as [number, number],
};

/** One-time opening sequence, in seconds from the moment the scene is first shown. */
export const INTRO = {
  /** the mountain alone, then CHOOLI rises from behind it (quick after the loader: was 1.0 / 2.6) */
  wordAt: 0.3,
  wordDuration: 1.8,
  /** the floating header slides in (was 3.0) */
  headerAt: 1.8,
  /** the hero copy and scroll hint appear (was 3.6) */
  copyAt: 2.2,
};

export const CAMERA = {
  /** mouse parallax: camera offset as a share of its distance to the subject [side, up] */
  parallax: [0.035, 0.018] as [number, number],
  near: 0.1,
  far: 600,
  /** camera never drops closer than this to the terrain */
  minClearance: 0.7,
  /**
   * Opening pull-back (disabled for reduced motion): the camera starts this far from the
   * wide shot, in the route frame [side, up, front] (negative front = toward the mountain),
   * and eases back over `duration` seconds. Scrolling to `scroll` progress finishes it.
   */
  pullBack: {
    from: [0, 9, -40] as [number, number, number],
    /** while close, the camera aims this much further up/out (toward the summit) */
    lookFrom: [0, 26, -95] as [number, number, number],
    duration: 3.0, // seconds (was 4.5)
    scroll: 0.07,
  },
};

/* ------------------------------------------------------------- environment */

export const ENVIRONMENT = {
  /** where the sun's glow sits on the horizon, route frame [side, front] */
  glowDirection: [20, -13] as [number, number],
  rimDirection: [-12, 9, -16] as [number, number, number],
  shadowRadius: 8,
};

/* ------------------------------------------------------------------ themes */

export type ThemeName = 'morning' | 'night';

/**
 * The two looks of the scene. Everything that changes between them lives here; switching
 * cross-fades every value over THEME_TRANSITION seconds.
 */
export const THEMES = {
  morning: {
    label: 'Morning',
    /** sunrise: deep blue overhead, peach horizon, low warm sun lighting the peaks */
    sky: { zenith: '#1d4c9a', mid: '#5b8ed6', horizon: '#f2cdbb', glow: '#ffae74' },
    fogColor: '#c8cde2',
    fogDensity: 0.0027,
    /** key light direction in the route frame [side, up, front] */
    sunDirection: [22, 11, 7] as [number, number, number],
    sunColor: '#ffd9b8',
    sunIntensity: 5.0,
    rimColor: '#ffd6bd',
    rimIntensity: 1.0,
    fillColor: '#c9d6f0',
    fillIntensity: 0.55,
    hemiSky: '#a9c3ec',
    hemiGround: '#665a62',
    hemiIntensity: 1.05,
    clouds: { lit: '#ffe6d6', shade: '#7f90bb', rim: '#ffa877', cover: 0.46 },
    ground: { snow: '#e6e8f4', rock: '#8a7a74', rockDark: '#4f4650' },
    /** alpenglow: warm light on the upper mountain, cool blue toward its foot */
    glow: { warm: '#ffd8bd', cool: '#b3c3e8', strength: 0.42 },
    /** low mist rolling along the foot of the mountains */
    mist: { color: '#eee9f4', opacity: 0.72 },
    /** CHOOLI: deep sky blue that dissolves into the haze where it meets the mountain */
    word: { top: '#173f86', mid: '#1f5fb5', base: '#2f74c8', alphaTop: 0.92, alphaBase: 0.18, sweep: '#ffffff' },
  },
  night: {
    label: 'Night',
    /** navy dusk with an orange afterglow */
    sky: { zenith: '#03142c', mid: '#0B3A70', horizon: '#6a6a94', glow: '#FF7100' },
    fogColor: '#33456b',
    fogDensity: 0.003,
    sunDirection: [20, 9, 7] as [number, number, number],
    sunColor: '#ffb27a',
    sunIntensity: 4.2,
    rimColor: '#7fb4ff',
    rimIntensity: 1.3,
    fillColor: '#b9cbee',
    fillIntensity: 0.55,
    hemiSky: '#8fb0de',
    hemiGround: '#231f2b',
    hemiIntensity: 0.85,
    clouds: { lit: '#d9bfd6', shade: '#1b2a55', rim: '#ff8a4a', cover: 0.43 },
    ground: { snow: '#c9d1df', rock: '#7d6b62', rockDark: '#3e3536' },
    glow: { warm: '#ffb48c', cool: '#7084bb', strength: 0.4 },
    mist: { color: '#7d86b4', opacity: 0.6 },
    /** CHOOLI: warm white at the top glowing into Chooli orange */
    word: { top: '#ffffff', mid: '#ffc394', base: '#ff7100', alphaTop: 0.8, alphaBase: 0.14, sweep: '#ffe0bf' },
  },
} satisfies Record<ThemeName, unknown>;

export type ThemePalette = (typeof THEMES)['morning'];
export const DEFAULT_THEME: ThemeName = 'morning';
/**
 * Show the morning / night switch in the header. While it is hidden the scene always opens
 * in DEFAULT_THEME (a night choice saved earlier by a visitor is ignored, so nobody is stuck
 * in a theme they can no longer change).
 */
export const THEME_SWITCH = false;
/** seconds for the cross-fade between themes */
export const THEME_TRANSITION = 1.6;

/** Cinematic finish for the 3D scene (skipped on low-power devices). */
export const CINEMATIC = {
  /** alpenglow height range (world metres): fully cool below `low`, fully warm above `high` */
  glowHeight: [3, 42] as [number, number],
  mist: {
    /** curtains of mist standing along the mountains' foot, [z, height, speed] */
    layers: [
      [1, 14, 0.6],
      [5, 11, 0.9],
      [9, 8, 1.2],
    ] as [number, number, number][],
    width: 520,
  },
  /**
   * Low bank of cloud around Gus's starting point. In the opening shot he stands inside it
   * (curtains behind AND in front of him), so he reads as a shape blended into the cloud;
   * as the visitor scrolls he walks forward through the front curtains and out into the clear
   * space before them, with the bank staying behind him for depth. It thins a little once he
   * is out, so the later shots are not washed out.
   */
  cloudBank: {
    /** [distance from Gus's start along the route (+ = toward the camera), height, speed] */
    layers: [
      [-2.2, 7, 0.5],
      [-0.9, 6, 0.7],
      [0.5, 6.5, 0.9],
      [1.2, 6, 1.1],
      [1.9, 5.5, 1.3],
    ] as [number, number, number][],
    width: 90,
    /** multiplies the theme's mist opacity */
    density: 1.5,
    /** billows across the width (smaller = bigger, softer puffs) */
    billows: 7,
    /** 0 = patchy wisps, 1 = closed cloud */
    cover: 0.7,
    /** eases the density to `to` x between these progress values */
    thin: { from: [0.25, 0.55] as [number, number], to: 0.1 },
  },
  /** soft glow on the brightest highlights */
  bloom: { strength: 0.32, radius: 0.55, threshold: 0.82 },
  contrast: 1.06,
  saturation: 1.1,
  /** darkening toward the frame edges (0 = off) */
  vignette: 0.42,
};

/* -------------------------------------------------------------------- copy */

export const COPY = {
  hero: {
    eyebrow: 'Chooli Digital Marketing',
    /** headline, two lines: the second (orange) is the payoff */
    line: 'Digital Marketing Agencies Are Everywhere.',
    lineRest: 'Legends are Harder to Find.',
    /** short positioning paragraph, bottom-right of the opening screen */
    aside: 'Chooli is a results-driven digital marketing agency specializing in SEO, paid ads, web development, and e-commerce growth.',
  },
  gus: {
    eyebrow: 'Meet your guide',
    heading: "It's me, Gus.",
    sub: 'Your guide to smarter digital growth.',
    /** from the Chooli brand board v1.0 (identity block) */
    body: 'Bigfoot makes Chooli memorable. Real expertise and results make it worth hiring.',
    /** right-hand card (desktop): a note from Gus, with a button on to the next screen */
    note: {
      label: 'A word from Gus',
      heading: 'Well, Look Who Found Me!',
      body: [
        'Most people spend their lives searching for Bigfoot. You found me on your first scroll. Impressive!',
        'I\u2019m Gus, your guide through the Chooli adventure. Stick around\u2014there\u2019s a lot more to discover.',
        'Finding a marketing team that actually delivers should be that easy, too.',
      ],
      tagline: 'The adventure is just getting started.',
      cta: 'Keep exploring',
    },
  },
  about: {
    heading: 'Meet Chooli.',
    headingRest: 'A different kind of digital marketing agency.',
    bodyLead: 'No fluff. No nonsense.',
    body: 'Just thoughtful strategies, real expertise, and a team focused on helping businesses grow.',
    /** the four "why Chooli" points shown as cards (icons in AboutChooli, same order) */
    points: [
      { title: 'Focused Expertise', body: 'We stick to what we know and do it well.' },
      { title: 'Real Results', body: 'Measurable work backed by real performance.' },
      { title: 'Straightforward & Honest', body: 'No jargon. No smoke and mirrors.' },
      { title: 'Business With Purpose', body: 'We believe doing good is good business.' },
    ],
  },
};

/**
 * Stats row under the case-study slider.
 * PLACEHOLDER CONTENT: every stat marked `sample: true` is a SAMPLE number for layout review -
 * replace it with the real figure and set `sample: false`. "10% given back" is real (see the
 * Giving Back section). No badge is shown on the page, so check these flags before launch.
 */
export const STATS = [
  { value: 120, suffix: '+', label: 'Businesses helped', icon: 'briefcase', sample: true },
  { value: 8, suffix: '', label: 'Years in business', icon: 'calendar', sample: true },
  { value: 4.9, decimals: 1, suffix: '', label: 'Average client rating', icon: 'google', sample: true },
  { value: 10, suffix: '%', label: 'Of every retainer given back', icon: 'heart', sample: false },
];

/**
 * "Real results" case-study slider (section after the services).
 * PLACEHOLDER CONTENT: copied from the design mock-up so the layout can be reviewed. The
 * brand board forbids invented results and testimonials - replace every story with an
 * approved case study (client, numbers, quote, permission) before launch.
 */
export const CASES = {
  eyebrow: 'Real results. No magic.',
  heading: "Here's the work and the results behind it.",
  placeholder: true,
  stories: [
    {
      client: 'Client A',
      mark: 'swirl',
      /** PLACEHOLDER photo (Unsplash, linked) - replace with the client's own image */
      photo: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=70',
      problem: 'Terra & Trail struggled with rising ad costs and an underperforming website.',
      quote: 'Chooli Digital Marketing excels above the rest! Kie and his team do stellar work and are unmatched when it comes to service. Build your SEO with Chooli Digital Marketing!',
      author: 'Alex Longest',
      metrics: [
        { value: '€130K', label: 'ARR in 30 days' },
        { value: '2500+', label: 'users signed up in two days' },
        { value: '€7.5M', label: 'ARR partnership announced' },
      ],
      href: '#',
    },
    {
      client: 'Client B',
      mark: 'clover',
      /** PLACEHOLDER photo (Unsplash, linked) - replace with the client's own image */
      photo: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=900&q=70',
      problem: 'Terra & Trail struggled with rising ad costs and an underperforming website.',
      quote: 'Chooli Digital Marketing excels above the rest! Kie and his team do stellar work and are unmatched when it comes to service. Build your SEO with Chooli Digital Marketing!',
      author: 'Alex Longest',
      metrics: [
        { value: '€130K', label: 'ARR in 30 days' },
        { value: '2500+', label: 'users signed up in two days' },
        { value: '€7.5M', label: 'ARR partnership announced' },
      ],
      href: '#',
    },
    {
      client: 'Client C',
      mark: 'wave',
      /** PLACEHOLDER photo (Unsplash, linked) - replace with the client's own image */
      photo: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=900&q=70',
      problem: 'Terra & Trail struggled with rising ad costs and an underperforming website.',
      quote: 'Chooli Digital Marketing excels above the rest! Kie and his team do stellar work and are unmatched when it comes to service. Build your SEO with Chooli Digital Marketing!',
      author: 'Alex Longest',
      metrics: [
        { value: '€130K', label: 'ARR in 30 days' },
        { value: '2500+', label: 'users signed up in two days' },
        { value: '€7.5M', label: 'ARR partnership announced' },
      ],
      href: '#',
    },
    {
      client: 'Client D',
      mark: 'step',
      /** PLACEHOLDER photo (Unsplash, linked) - replace with the client's own image */
      photo: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=70',
      problem: 'Terra & Trail struggled with rising ad costs and an underperforming website.',
      quote: 'Chooli Digital Marketing excels above the rest! Kie and his team do stellar work and are unmatched when it comes to service. Build your SEO with Chooli Digital Marketing!',
      author: 'Alex Longest',
      metrics: [
        { value: '€130K', label: 'ARR in 30 days' },
        { value: '2500+', label: 'users signed up in two days' },
        { value: '€7.5M', label: 'ARR partnership announced' },
      ],
      href: '#',
    },
    {
      client: 'Client E',
      mark: 'ring',
      /** PLACEHOLDER photo (Unsplash, linked) - replace with the client's own image */
      photo: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?auto=format&fit=crop&w=900&q=70',
      problem: 'Terra & Trail struggled with rising ad costs and an underperforming website.',
      quote: 'Chooli Digital Marketing excels above the rest! Kie and his team do stellar work and are unmatched when it comes to service. Build your SEO with Chooli Digital Marketing!',
      author: 'Alex Longest',
      metrics: [
        { value: '€130K', label: 'ARR in 30 days' },
        { value: '2500+', label: 'users signed up in two days' },
        { value: '€7.5M', label: 'ARR partnership announced' },
      ],
      href: '#',
    },
  ],
};

/** When each piece of text appears / leaves, in scroll progress. */
export const TEXT = {
  /** stays until Gus steps out of the cloud bank, then hands over to him (no empty moment) */
  hero: { in: [-1, -1], out: [0.2, 0.28] },
  scrollHint: { in: [-1, -1], out: [0.016, 0.054] },
  /** comes in over Gus's last steps (the walk ends at TIMELINE.walk[1] = 0.555) */
  gusHeading: { in: [0.42, 0.5], out: [0.72, 0.775] },
  /** final screen (Meet Chooli + Why Choose Chooli); its pieces follow each other from here */
  about: { in: [0.855, 0.89], out: [2, 2] },
  /** soft scrim behind the Gus copy */
  gusScrim: { in: [0.38, 0.48], out: [0.72, 0.8] },
  /** dark scrim behind the About copy */
  aboutScrim: { in: [0.8, 0.92], out: [2, 2] },
};
