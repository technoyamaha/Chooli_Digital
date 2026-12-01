/**
 * A section divider: layered mountain ridges in brand blues with pine trees, like a soft
 * illustrated horizon (drawn in SVG, no image to download). It sits on a section's bottom edge;
 * the bottom fades into the next section's paper so there is no hard line.
 */

/** one pine: a trunk and three stacked triangles, base at (x, y), height h */
function pine(x: number, y: number, h: number) {
  const w = h * 0.42;
  const t = (top: number, bottom: number, half: number) =>
    `M${x} ${y - h * top} L${x + w * half} ${y - h * bottom} L${x - w * half} ${y - h * bottom} Z`;
  return [t(1, 0.62, 0.55), t(0.78, 0.36, 0.78), t(0.55, 0.06, 1)].join(' ') + ` M${x - h * 0.03} ${y - h * 0.08} h${h * 0.06} v${h * 0.08} h${-h * 0.06} Z`;
}

/** [x, height] of the trees on the near hills and in front (viewBox 1440 x 180) */
const NEAR_TREES: [number, number][] = [
  [212, 34], [236, 46], [258, 30], [610, 26], [628, 36], [646, 24], [1040, 30], [1062, 42], [1082, 28],
];
const FRONT_TREES: [number, number][] = [
  [28, 74], [62, 96], [98, 66], [1236, 70], [1270, 104], [1306, 82], [1342, 118], [1380, 90], [1414, 108],
];

export function MountainDivider({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none ${className}`}>
      <svg viewBox="0 0 1440 180" preserveAspectRatio="xMidYMax slice" className="block h-full w-full">
        <defs>
          {/* fade the whole picture out at the very bottom, into the next section */}
          <linearGradient id="md-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.7" stopColor="#fff" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <mask id="md-mask">
            <rect width="1440" height="180" fill="url(#md-fade)" />
          </mask>
        </defs>
        <g mask="url(#md-mask)">
          {/* far ridge: pale sky blue */}
          <path
            fill="#d6e5f3"
            d="M0 96 L90 70 L170 84 L260 52 L350 78 L430 62 L520 86 L610 44 L700 72 L780 58 L870 82 L960 48 L1050 74 L1130 56 L1220 80 L1320 40 L1440 70 V180 H0Z"
          />
          {/* middle ridge */}
          <path
            fill="#b3cde6"
            d="M0 118 L120 92 L210 106 L320 80 L420 104 L540 88 L640 110 L760 84 L860 102 L980 80 L1090 104 L1200 90 L1310 110 L1440 92 V180 H0Z"
          />
          {/* near hills, with small pines on them */}
          <path
            fill="#86acd3"
            d="M0 140 C 90 124, 170 128, 260 136 S 430 150, 540 138 S 720 120, 820 132 S 1000 152, 1110 140 S 1300 124, 1440 136 V180 H0Z"
          />
          <path fill="#6d98c4" d={NEAR_TREES.map(([x, h]) => pine(x, 140, h)).join(' ')} />
          {/* front: the brand's deeper blues and the tall pines at both ends */}
          <path
            fill="#5f8cba"
            d="M0 160 C 120 150, 260 154, 380 160 S 620 170, 760 162 S 1020 150, 1160 158 S 1360 166, 1440 158 V180 H0Z"
          />
          <path fill="#3f6e9e" d={FRONT_TREES.map(([x, h]) => pine(x, 168, h)).join(' ')} />
        </g>
      </svg>
    </div>
  );
}
