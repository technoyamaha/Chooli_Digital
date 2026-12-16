'use client';

/**
 * The blog's post pictures: one drawing per post, about what that post says (the user asked for
 * pictures "as per text", in our theme, without Gus). Same language as the SEO page's drawings:
 * light paper, white panels with soft shadows, navy and orange, dotted paths. Labels come from the
 * posts' own headings. Posts without a drawing of their own get the general one at the end.
 *
 * Every drawing is 640×360 (16:9) and scales with its card. Decorative: the card's heading carries
 * the title.
 */

import { useId, type ReactNode } from 'react';

const NAVY = '#17376a';
const DEEP = '#10366d';
const ORANGE = '#f5862a';
const WARM = '#ffb067';
const SKY = '#60a0cc';
const SKY_SOFT = '#dbeaf5';
const LINE = '#e1e9f2';
const INK = '#243349';

/* ------------------------------------------------------------------ pieces */

type Ids = { shadow: string; glow: string; area: string };

function Frame({ children, ids }: { children: ReactNode; ids: Ids }) {
  return (
    <>
      <defs>
        <filter id={ids.shadow} x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor={NAVY} floodOpacity="0.16" />
        </filter>
        <radialGradient id={ids.glow} cx="576" cy="18" r="480" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={ORANGE} stopOpacity="0.2" />
          <stop offset="1" stopColor={ORANGE} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={ids.area} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={ORANGE} stopOpacity="0.28" />
          <stop offset="1" stopColor={ORANGE} stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* the paper and the range run past the frame, so a box of another shape (fit="contain") is
          filled edge to edge around the drawing */}
      <rect x="-640" y="-640" width="1920" height="1640" fill="#f7f9fc" />
      <rect x="-640" y="-640" width="1920" height="1640" fill={`url(#${ids.glow})`} />
      {/* a faint range along the foot, as behind our sections */}
      <path d="M-640 300 L-560 286 L-480 310 L-400 280 L-300 306 L-200 284 L-100 312 L0 330 L70 292 L118 312 L190 262 L250 300 L318 250 L392 296 L450 270 L520 304 L590 268 L640 290 L740 312 L840 284 L940 308 L1040 288 L1140 310 L1280 296 V1000 H-640Z" fill="#e8eff7" />
      <path d="M190 262 L212 276 L226 272 L250 300 M318 250 L340 266 L356 262 L392 296 M590 268 L606 278 L620 276" fill="none" stroke="#fff" strokeWidth="2" opacity="0.8" />
      {children}
    </>
  );
}

const Panel = ({ x, y, w, h, r = 12, s, fill = '#fff' }: { x: number; y: number; w: number; h: number; r?: number; s: string; fill?: string }) => (
  <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke={LINE} filter={`url(#${s})`} />
);

const T = ({ x, y, children, size = 14, fill = NAVY, weight = 800, anchor, spacing }: { x: number; y: number; children: ReactNode; size?: number; fill?: string; weight?: number; anchor?: 'start' | 'middle' | 'end'; spacing?: number }) => (
  <text x={x} y={y} fontSize={size} fill={fill} fontWeight={weight} textAnchor={anchor} letterSpacing={spacing} className="font-display">
    {children}
  </text>
);

function Chip({ x, y, label, tone = 'orange', w }: { x: number; y: number; label: string; tone?: 'orange' | 'navy' | 'soft'; w?: number }) {
  const width = w ?? label.length * 7.6 + 22;
  const bg = tone === 'orange' ? ORANGE : tone === 'navy' ? NAVY : '#fdeadb';
  const fg = tone === 'soft' ? '#b9510f' : '#fff';
  return (
    <g>
      <rect x={x} y={y} width={width} height={22} rx={11} fill={bg} />
      <T x={x + width / 2} y={y + 15} size={11} fill={fg} anchor="middle" spacing={0.6}>
        {label}
      </T>
    </g>
  );
}

function SearchBar({ x, y, w, query, s }: { x: number; y: number; w: number; query: string; s: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={40} rx={20} fill="#fff" stroke={LINE} filter={`url(#${s})`} />
      <circle cx={x + 20} cy={y + 20} r={12} fill={ORANGE} />
      <circle cx={x + 18.5} cy={y + 18.5} r={4.6} fill="none" stroke="#fff" strokeWidth={2} />
      <path d={`M${x + 22} ${y + 22} l4 4`} stroke="#fff" strokeWidth={2.2} strokeLinecap="round" />
      <T x={x + 42} y={y + 25} size={14} fill={INK} weight={600}>
        {query}
      </T>
    </g>
  );
}

const Pin = ({ x, y, c = ORANGE, r = 9 }: { x: number; y: number; c?: string; r?: number }) => (
  <g>
    <path d={`M${x} ${y} c${-r} ${-r * 1.1} ${-r} ${-r * 2.3} 0 ${-r * 2.3} s${r} ${r * 1.2} 0 ${r * 2.3}z`} fill={c} />
    <circle cx={x} cy={y - r * 1.45} r={r * 0.38} fill="#fff" />
  </g>
);

const Star = ({ x, y, r = 6, on = true }: { x: number; y: number; r?: number; on?: boolean }) => {
  const p = Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const rr = i % 2 ? r * 0.45 : r;
    return `${(x + rr * Math.cos(a)).toFixed(1)},${(y + rr * Math.sin(a)).toFixed(1)}`;
  }).join(' ');
  return <polygon points={p} fill={on ? ORANGE : LINE} />;
};

const Person = ({ x, y, c = SKY, r = 9 }: { x: number; y: number; c?: string; r?: number }) => (
  <g>
    <circle cx={x} cy={y - r * 0.55} r={r * 0.5} fill={c} />
    <path d={`M${x - r * 0.85} ${y + r * 0.75} a${r * 0.85} ${r * 0.85} 0 0 1 ${r * 1.7} 0z`} fill={c} />
  </g>
);

const Dots = ({ d }: { d: string }) => <path d={d} fill="none" stroke={ORANGE} strokeWidth={2.4} strokeDasharray="1 7" strokeLinecap="round" />;

/** the top of a browser window */
function Browser({ x, y, w, h, s }: { x: number; y: number; w: number; h: number; s: string }) {
  return (
    <g>
      <Panel x={x} y={y} w={w} h={h} s={s} />
      <path d={`M${x} ${y + 12} a12 12 0 0 1 12 -12 h${w - 24} a12 12 0 0 1 12 12 v14 h${-w}z`} fill="#f1f5fa" />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={x + 16 + i * 13} cy={y + 13} r={4} fill={i === 0 ? ORANGE : LINE} />
      ))}
    </g>
  );
}

/* ------------------------------------------------------------------ the drawings */

type Draw = (ids: Ids) => ReactNode;

/** Google Ads gets traffic faster; SEO builds long-term visibility */
const googleAdsVsSeo: Draw = ({ shadow, area }) => (
  <>
    <SearchBar x={40} y={36} w={300} query="Roof Repair Near Me" s={shadow} />
    <Panel x={40} y={96} w={300} h={78} s={shadow} />
    <Chip x={58} y={112} label="Google Ads" />
    <T x={58} y={156} size={17}>Traffic Faster</T>
    <path d="M300 118 l-12 22 h12 l-8 20 l20 -28 h-12 l8 -14z" fill={ORANGE} />
    <Panel x={40} y={188} w={300} h={78} s={shadow} />
    <Chip x={58} y={204} label="SEO" tone="navy" />
    <T x={58} y={248} size={17}>Long-Term Visibility</T>
    <path d="M292 250 l14 -14 l10 8 l14 -18" fill="none" stroke={NAVY} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
    {/* the chart: ads rise at once and stop with the budget; SEO climbs and keeps going */}
    <Panel x={366} y={36} w={234} h={230} s={shadow} />
    <circle cx={386} cy={60} r={5} fill={ORANGE} />
    <T x={396} y={65} size={12}>Ads</T>
    <circle cx={440} cy={60} r={5} fill={NAVY} />
    <T x={450} y={65} size={12}>SEO</T>
    <path d="M384 240 H584" stroke={LINE} strokeWidth={2} />
    <path d="M384 236 C392 236 394 150 404 150 H500 C508 150 510 236 520 236 H584" fill={`url(#${area})`} stroke={ORANGE} strokeWidth={3} strokeLinejoin="round" />
    <path d="M510 96 V240" stroke={ORANGE} strokeWidth={1.5} strokeDasharray="4 5" opacity={0.7} />
    <T x={510} y={90} size={10} fill="#b9510f" anchor="middle">Budget Ends</T>
    <path d="M384 236 C440 232 470 200 510 160 S570 92 588 84" fill="none" stroke={NAVY} strokeWidth={3.4} strokeLinecap="round" />
    <circle cx={588} cy={84} r={5} fill={NAVY} />
  </>
);

/** SEO reaches searchers anywhere; Local SEO wins the map near you */
const seoVsLocalSeo: Draw = ({ shadow }) => (
  <>
    <Panel x={36} y={40} w={262} h={240} s={shadow} />
    <Chip x={54} y={56} label="SEO" tone="navy" />
    <circle cx={167} cy={170} r={76} fill={SKY_SOFT} />
    <ellipse cx={167} cy={170} rx={76} ry={28} fill="none" stroke={SKY} strokeWidth={1.4} opacity={0.6} />
    <ellipse cx={167} cy={170} rx={30} ry={76} fill="none" stroke={SKY} strokeWidth={1.4} opacity={0.6} />
    <path d="M91 170 H243 M167 94 V246" stroke={SKY} strokeWidth={1.4} opacity={0.6} />
    {[
      [120, 140],
      [200, 128],
      [150, 206],
      [216, 196],
      [176, 166],
      [118, 192],
    ].map(([x, y], i) => (
      <Pin key={i} x={x} y={y} c={NAVY} r={7} />
    ))}
    <Panel x={342} y={40} w={262} h={240} s={shadow} />
    <Chip x={360} y={56} label="Local SEO" />
    {/* a street map with the business at the centre of its service area */}
    <path d="M352 130 H594 M352 196 H594 M420 88 V270 M520 88 V270" stroke={LINE} strokeWidth={8} />
    <path d="M352 244 C410 226 460 262 594 232" stroke={SKY_SOFT} strokeWidth={14} fill="none" />
    <circle cx={470} cy={163} r={58} fill={ORANGE} opacity={0.1} stroke={ORANGE} strokeDasharray="5 6" strokeWidth={1.6} />
    <Pin x={470} y={170} r={12} />
    {/* the three listings beside the map */}
    <g>
      <rect x={360} y={226} width={226} height={42} rx={10} fill="#fff" stroke={LINE} />
      <T x={374} y={243} size={11}>Your Business</T>
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} x={380 + i * 14} y={256} r={5.5} />
      ))}
      <Chip x={508} y={236} label="Call" w={62} />
    </g>
    <circle cx={320} cy={160} r={24} fill="#fff" stroke={ORANGE} strokeWidth={3} filter={`url(#${shadow})`} />
    <T x={320} y={166} size={15} anchor="middle">VS</T>
  </>
);

/** traffic arrives, the form stays empty */
const websiteNotGettingLeads: Draw = ({ shadow }) => (
  <>
    <Browser x={150} y={34} w={250} h={250} s={shadow} />
    <T x={174} y={92} size={18}>Contact Us</T>
    {[110, 150, 190].map((y) => (
      <rect key={y} x={174} y={y} width={202} height={28} rx={8} fill="#f7f9fc" stroke={LINE} />
    ))}
    <rect x={174} y={234} width={110} height={32} rx={16} fill={ORANGE} />
    <T x={229} y={255} size={13} fill="#fff" anchor="middle">Send</T>
    {/* visitors arrive from the left; most turn round and leave */}
    {[78, 130, 182, 234].map((y, i) => (
      <g key={y}>
        <Person x={46} y={y} c={i % 2 ? NAVY : SKY} r={12} />
        <path d={`M66 ${y} H128`} stroke={SKY} strokeWidth={2.4} strokeDasharray="5 6" />
        <path d={`M124 ${y - 5} l6 5 l-6 5`} fill="none" stroke={SKY} strokeWidth={2.4} />
        {i !== 1 && <path d={`M130 ${y + 10} C140 ${y + 40} 90 ${y + 46} 70 ${y + 34}`} fill="none" stroke={ORANGE} strokeWidth={2} strokeDasharray="3 5" opacity={0.75} />}
      </g>
    ))}
    {/* the two numbers that matter */}
    <Panel x={428} y={40} w={176} h={112} s={shadow} />
    <T x={446} y={68} size={12} fill="#b9510f" spacing={1}>TRAFFIC</T>
    {[26, 38, 34, 50, 58, 70].map((h, i) => (
      <rect key={i} x={448 + i * 24} y={138 - h} width={14} height={h} rx={3} fill={i === 5 ? NAVY : SKY} />
    ))}
    <Panel x={428} y={170} w={176} h={112} s={shadow} />
    <T x={446} y={198} size={12} fill="#b9510f" spacing={1}>LEADS</T>
    <T x={446} y={262} size={52} fill={ORANGE}>0</T>
    <path d="M500 250 h82 M500 230 l20 0" stroke={LINE} strokeWidth={4} strokeLinecap="round" />
    <path d="M540 214 h40 v24 h-40z M540 214 l20 14 l20 -14" fill="none" stroke={NAVY} strokeWidth={2.4} strokeLinejoin="round" />
  </>
);

/** several months to meaningful progress; fixes first, then content, then steady growth */
const howLongDoesSeoTake: Draw = ({ shadow, area }) => (
  <>
    <Panel x={36} y={36} w={568} h={250} s={shadow} />
    {/* hourglass */}
    <g transform="translate(62 56)">
      <path d="M0 0 h28 M0 40 h28 M4 0 c0 14 20 14 20 20 c0 6 -20 6 -20 20 M24 0 c0 14 -20 14 -20 20 c0 6 20 6 20 20" fill="none" stroke={NAVY} strokeWidth={2.6} strokeLinecap="round" />
      <path d="M9 34 h10 l-5 -8z" fill={ORANGE} />
    </g>
    <T x={104} y={82} size={18}>Steady Growth Takes Months</T>
    <path d="M70 250 H580" stroke={LINE} strokeWidth={2} />
    {['Month 1', 'Month 3', 'Month 6', 'Month 9', 'Month 12'].map((m, i) => (
      <g key={m}>
        <path d={`M${80 + i * 120} 246 v8`} stroke={NAVY} strokeWidth={2} opacity={0.4} />
        <T x={80 + i * 120} y={272} size={11} fill={INK} weight={600} anchor="middle">
          {m}
        </T>
      </g>
    ))}
    <path d="M80 244 C170 242 230 232 300 214 S440 150 560 108 L560 250 L80 250z" fill={`url(#${area})`} />
    <path d="M80 244 C170 242 230 232 300 214 S440 150 560 108" fill="none" stroke={ORANGE} strokeWidth={3.4} strokeLinecap="round" />
    {[
      [170, 240, 'Technical Fixes'],
      [330, 204, 'Content'],
      [480, 138, 'Local SEO'],
    ].map(([x, y, label]) => (
      <g key={label as string}>
        <circle cx={x as number} cy={y as number} r={6} fill="#fff" stroke={NAVY} strokeWidth={3} />
        <path d={`M${x} ${(y as number) - 8} v-34`} stroke={NAVY} strokeWidth={1.6} />
        <Chip x={(x as number) - 4} y={(y as number) - 62} label={label as string} tone="navy" />
      </g>
    ))}
    <circle cx={560} cy={108} r={7} fill={ORANGE} />
  </>
);

/** the price depends on competition, the website, the area and the services */
const seoCost: Draw = ({ shadow }) => (
  <>
    {/* the price tag */}
    <g filter={`url(#${shadow})`}>
      <path d="M60 120 L130 60 H250 V250 H130 L60 190z" fill={NAVY} />
    </g>
    <circle cx={102} cy={155} r={10} fill="#f7f9fc" />
    <T x={178} y={150} size={60} fill="#fff" anchor="middle">$</T>
    <rect x={140} y={176} width={92} height={10} rx={5} fill="#ffffff33" />
    <rect x={140} y={176} width={56} height={10} rx={5} fill={ORANGE} />
    <T x={186} y={226} size={13} fill="#ffffffcc" weight={700} anchor="middle">Depends On</T>
    <Dots d="M256 154 C290 154 300 110 330 104" />
    <Dots d="M256 160 C300 170 300 226 330 236" />
    {/* the factors, as sliders */}
    <Panel x={330} y={40} w={274} h={244} s={shadow} />
    {[
      ['Competition', 0.78],
      ['Website Condition', 0.45],
      ['Service Area', 0.62],
      ['Services To Rank', 0.3],
    ].map(([label, v], i) => {
      const y = 82 + i * 56;
      return (
        <g key={label as string}>
          <T x={350} y={y} size={13}>
            {label}
          </T>
          <rect x={350} y={y + 12} width={234} height={8} rx={4} fill={LINE} />
          <rect x={350} y={y + 12} width={234 * (v as number)} height={8} rx={4} fill={i % 2 ? SKY : ORANGE} />
          <circle cx={350 + 234 * (v as number)} cy={y + 16} r={9} fill="#fff" stroke={i % 2 ? SKY : ORANGE} strokeWidth={3} />
        </g>
      );
    })}
  </>
);

/** the hunt: clues released on social, a trail across Southern Indiana, X marks the spot */
const theHunt: Draw = ({ shadow }) => (
  <>
    <Panel x={36} y={30} w={568} h={262} s={shadow} fill="#fffaf2" />
    {/* the Ohio River along the south */}
    <path d="M36 248 C110 222 170 262 250 240 S400 200 470 236 S570 254 604 230" fill="none" stroke="#bcd8ec" strokeWidth={18} />
    <path d="M90 60 C130 110 120 160 170 200 M300 40 V230 M420 60 C440 120 520 150 600 140" stroke="#efe3cf" strokeWidth={6} fill="none" />
    <T x={64} y={66} size={13} fill="#b98a4b" spacing={1.2}>SOUTHERN INDIANA</T>
    {/* the trail of big footprints */}
    {[
      [92, 202, -20],
      [126, 184, -10],
      [164, 172, -26],
      [204, 152, -6],
      [246, 146, -22],
      [290, 128, 0],
      [334, 126, -18],
      [378, 112, 6],
    ].map(([x, y, a], i) => (
      <g key={i} transform={`translate(${x} ${(y as number) + (i % 2 ? 7 : -7)}) rotate(${(a as number) + 90}) scale(${i % 2 ? -1 : 1} 1)`} opacity={0.4 + i * 0.075}>
        {/* a big bare foot: wide ball, narrow heel, five toes */}
        <path d="M-1 9 C-6 9 -7 3 -6 -2 C-5 -7 -6 -10 -2 -11 C4 -12 7 -8 6 -3 C5 2 4 9 -1 9Z" fill={NAVY} />
        {[
          [-5, -14, 2.4],
          [-1.4, -15.6, 2.2],
          [2, -15.2, 2],
          [4.8, -13.4, 1.8],
          [6.6, -10.6, 1.6],
        ].map(([tx, ty, r], k) => (
          <circle key={k} cx={tx} cy={ty} r={r} fill={NAVY} />
        ))}
      </g>
    ))}
    <Dots d="M378 112 C410 100 430 96 452 104" />
    {/* X marks the spot, under the magnifier */}
    <path d="M458 92 l24 24 M482 92 l-24 24" stroke={ORANGE} strokeWidth={6} strokeLinecap="round" />
    <circle cx={470} cy={104} r={34} fill="none" stroke={NAVY} strokeWidth={5} />
    <circle cx={470} cy={104} r={34} fill="#ffffff" opacity={0.25} />
    <path d="M494 128 l26 26" stroke={NAVY} strokeWidth={9} strokeLinecap="round" />
    {/* the clue cards */}
    {[
      [70, 'Clue #1', -6],
      [190, 'Clue #2', 4],
      [446, 'Final Clue', -4],
    ].map(([x, label, a], i) => (
      <g key={label as string} transform={`rotate(${a} ${(x as number) + 55} ${i === 2 ? 220 : 250})`}>
        <rect x={x as number} y={i === 2 ? 192 : 230} width={i === 2 ? 132 : 110} height={46} rx={8} fill="#fff" stroke={LINE} filter={`url(#${shadow})`} />
        <T x={(x as number) + 14} y={(i === 2 ? 192 : 230) + 28} size={14} fill={i === 2 ? ORANGE : NAVY}>
          {label}
        </T>
        {i === 2 && (
          <g transform={`translate(${(x as number) + 104} ${206})`}>
            <path d="M0 6 h14 v10 a7 7 0 0 1 -14 0z" fill={NAVY} />
            <path d="M14 9 a4 4 0 0 1 0 8" fill="none" stroke={NAVY} strokeWidth={2} />
            <path d="M4 0 c-2 2 2 3 0 5 M9 0 c-2 2 2 3 0 5" fill="none" stroke={ORANGE} strokeWidth={1.6} strokeLinecap="round" />
          </g>
        )}
      </g>
    ))}
  </>
);

/** not enemies but tools: paid for speed, organic for lasting growth */
const paidVsOrganic: Draw = ({ shadow, area }) => (
  <>
    <Panel x={36} y={40} w={250} h={240} s={shadow} />
    <Chip x={54} y={56} label="Paid Ads" />
    {/* the tap: traffic flows while the budget is on */}
    <rect x={62} y={110} width={150} height={36} rx={18} fill={NAVY} />
    <T x={80} y={133} size={13} fill="#fff">Budget On</T>
    <rect x={164} y={116} width={40} height={24} rx={12} fill={ORANGE} />
    <circle cx={191} cy={128} r={9} fill="#fff" />
    {[0, 1, 2, 3].map((i) => (
      <g key={i}>
        <path d={`M${110 + i * 30} 156 v${60 - i * 6}`} stroke={SKY} strokeWidth={3} strokeDasharray="6 6" strokeLinecap="round" />
        <Person x={110 + i * 30} y={238 - i * 6} c={i % 2 ? NAVY : SKY} r={11} />
      </g>
    ))}
    <circle cx={320} cy={160} r={22} fill={ORANGE} filter={`url(#${shadow})`} />
    <path d="M320 150 v20 M310 160 h20" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
    <Panel x={354} y={40} w={250} h={240} s={shadow} />
    <Chip x={372} y={56} label="Organic" tone="navy" />
    {/* growth that compounds: each step builds on the last */}
    {[0, 1, 2, 3, 4].map((i) => (
      <rect key={i} x={380 + i * 42} y={250 - (i + 1) * 28} width={30} height={(i + 1) * 28} rx={5} fill={i === 4 ? NAVY : SKY_SOFT} stroke={i === 4 ? 'none' : SKY} strokeOpacity={0.4} />
    ))}
    <path d="M380 250 H588" stroke={LINE} strokeWidth={2} />
    <path d="M396 210 C440 200 480 170 560 98" fill="none" stroke={ORANGE} strokeWidth={3} strokeLinecap="round" strokeDasharray="1 7" />
    {/* a sprout on the top step */}
    <path d="M563 110 v-20" stroke="#3f8f5a" strokeWidth={3} strokeLinecap="round" />
    <path d="M563 96 c-14 -2 -16 -14 -14 -18 c10 0 16 8 14 18z M563 92 c12 -4 16 -14 14 -18 c-10 0 -16 8 -14 18z" fill="#4fae6e" />
    <path d="M380 250 L588 250 L588 250" fill={`url(#${area})`} />
  </>
);

/** the three pillars of practical SEO hold up search */
const seoGuide: Draw = ({ shadow }) => (
  <>
    <SearchBar x={150} y={36} w={340} query="What Your Business Needs" s={shadow} />
    <rect x={96} y={96} width={448} height={20} rx={6} fill={NAVY} filter={`url(#${shadow})`} />
    {[
      [120, 'Content', 'doc'],
      [262, 'Technical Health', 'gear'],
      [404, 'Authority & Trust', 'star'],
    ].map(([x, label, icon]) => {
      const cx = (x as number) + 58;
      return (
        <g key={label as string}>
          <rect x={x as number} y={116} width={116} height={150} fill="#fff" stroke={LINE} filter={`url(#${shadow})`} />
          {[0, 1, 2, 3].map((k) => (
            <path key={k} d={`M${(x as number) + 22 + k * 24} 132 V250`} stroke={LINE} strokeWidth={3} />
          ))}
          <circle cx={cx} cy={170} r={22} fill="#fdeadb" />
          {icon === 'doc' && <path d={`M${cx - 9} ${158} h13 l6 6 v20 h-19z M${cx - 4} ${170} h10 M${cx - 4} ${176} h10`} fill="none" stroke={ORANGE} strokeWidth={2.4} strokeLinejoin="round" />}
          {icon === 'gear' && (
            <g>
              <circle cx={cx} cy={170} r={7} fill="none" stroke={ORANGE} strokeWidth={3} />
              {[0, 1, 2, 3, 4, 5].map((k) => (
                <path key={k} d={`M${cx} ${170 - 10} v-4`} stroke={ORANGE} strokeWidth={4} strokeLinecap="round" transform={`rotate(${k * 60} ${cx} 170)`} />
              ))}
            </g>
          )}
          {icon === 'star' && <Star x={cx} y={171} r={12} />}
          <T x={cx} y={224} size={label === 'Content' ? 14 : 12} anchor="middle">
            {label}
          </T>
          <rect x={(x as number) - 8} y={266} width={132} height={14} rx={4} fill={NAVY} />
        </g>
      );
    })}
  </>
);

/** stop posting, start connecting */
const socialConnecting: Draw = ({ shadow }) => (
  <>
    {/* the old way: posting into the void */}
    <g opacity={0.55}>
      <Panel x={36} y={70} w={170} h={170} s={shadow} />
      <T x={56} y={102} size={13} fill={INK} weight={700}>
        Stop Posting
      </T>
      <path d="M56 106 H180" stroke={ORANGE} strokeWidth={2.4} />
      <rect x={56} y={122} width={130} height={70} rx={8} fill={SKY_SOFT} />
      <path d="M70 182 l24 -24 l18 14 l16 -18 l30 28" fill="none" stroke={SKY} strokeWidth={3} strokeLinejoin="round" />
      <path d="M62 214 c0 -6 8 -8 10 -2 c2 -6 10 -4 10 2 c0 6 -10 12 -10 12 s-10 -6 -10 -12z" fill={LINE} />
      <T x={92} y={224} size={12} fill={INK} weight={600}>
        2
      </T>
    </g>
    <Dots d="M214 156 C240 156 248 150 268 150" />
    {/* the new way: a conversation that connects people */}
    <Panel x={270} y={30} w={334} h={262} s={shadow} />
    <T x={290} y={62} size={15} fill={ORANGE}>
      Start Connecting
    </T>
    {(
      [
        [340, 120, NAVY],
        [530, 110, SKY],
        [330, 240, SKY],
        [540, 236, NAVY],
        [436, 266, ORANGE],
      ] as const
    ).map(([x, y, c], i) => (
      <g key={i}>
        <path d={`M436 168 L${x} ${y}`} stroke={LINE} strokeWidth={2.4} />
        <circle cx={x} cy={y} r={20} fill="#fff" stroke={LINE} />
        <Person x={x} y={y + 2} c={c} r={14} />
      </g>
    ))}
    <circle cx={436} cy={168} r={36} fill={NAVY} filter={`url(#${shadow})`} />
    <path d="M420 156 h32 a6 6 0 0 1 6 6 v14 a6 6 0 0 1 -6 6 h-16 l-10 8 v-8 h-6 a6 6 0 0 1 -6 -6 v-14 a6 6 0 0 1 6 -6z" fill="#fff" />
    <path d="M428 166 h22 M428 173 h14" stroke={NAVY} strokeWidth={2.4} strokeLinecap="round" />
    {/* replies and hearts along the links */}
    <path d="M388 136 c0 -5 7 -7 9 -2 c2 -5 9 -3 9 2 c0 5 -9 10 -9 10 s-9 -5 -9 -10z" fill={ORANGE} />
    <path d="M482 132 c0 -5 7 -7 9 -2 c2 -5 9 -3 9 2 c0 5 -9 10 -9 10 s-9 -5 -9 -10z" fill={ORANGE} />
    <rect x={366} y={196} width={34} height={20} rx={10} fill="#fdeadb" />
    <path d="M374 206 h18" stroke={ORANGE} strokeWidth={2.4} strokeLinecap="round" />
    <rect x={478} y={194} width={34} height={20} rx={10} fill="#fdeadb" />
    <path d="M486 204 h18" stroke={ORANGE} strokeWidth={2.4} strokeLinecap="round" />
  </>
);

/** seven quiet ways a website loses customers */
const sevenSigns: Draw = ({ shadow }) => {
  const mark = (n: number, x: number, y: number) => (
    <g key={n}>
      <circle cx={x} cy={y} r={11} fill={ORANGE} stroke="#fff" strokeWidth={2.5} />
      <T x={x} y={y + 4.5} size={12} fill="#fff" anchor="middle">
        {n}
      </T>
    </g>
  );
  return (
    <>
      <Browser x={40} y={30} w={380} h={262} s={shadow} />
      {/* 1 slow: a loading ring */}
      <circle cx={392} cy={43} r={6} fill="none" stroke={LINE} strokeWidth={2.4} />
      <path d="M392 37 a6 6 0 0 1 6 6" fill="none" stroke={NAVY} strokeWidth={2.4} />
      {/* 2 dated: a faded old banner */}
      <rect x={60} y={68} width={200} height={70} rx={4} fill="#efe9dd" />
      <path d="M72 120 l30 -26 l22 18 l20 -14 l40 22" fill="none" stroke="#cbbf9f" strokeWidth={3} />
      {/* 4 vague message */}
      <T x={60} y={170} size={20} fill={NAVY}>
        We Do Things???
      </T>
      {/* 5 no clear next step: a missing button */}
      <rect x={60} y={188} width={120} height={32} rx={16} fill="none" stroke={ORANGE} strokeWidth={2} strokeDasharray="5 5" />
      {/* 6 little proof */}
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} x={72 + i * 18} y={246} r={7} on={i < 1} />
      ))}
      {/* 7 hidden friction: a broken link */}
      <path d="M220 240 a8 8 0 0 1 0 -16 h10 M246 224 h10 a8 8 0 0 1 0 16 h-10" fill="none" stroke={NAVY} strokeWidth={3} strokeLinecap="round" />
      <path d="M236 220 l4 -8 M240 244 l4 8" stroke={ORANGE} strokeWidth={2.4} strokeLinecap="round" />
      {/* 3 struggles on mobile: a phone with the layout spilling over */}
      <rect x={300} y={96} width={86} height={160} rx={14} fill="#fff" stroke={NAVY} strokeWidth={3} />
      <rect x={312} y={118} width={104} height={30} rx={4} fill={SKY_SOFT} />
      <rect x={312} y={156} width={62} height={10} rx={3} fill={LINE} />
      <rect x={312} y={172} width={90} height={10} rx={3} fill={LINE} />
      {mark(1, 392, 62)}
      {mark(2, 260, 72)}
      {mark(3, 386, 108)}
      {mark(4, 272, 150)}
      {mark(5, 186, 190)}
      {mark(6, 160, 246)}
      {mark(7, 276, 236)}
      {/* customers leaving */}
      {[90, 160, 230].map((y, i) => (
        <g key={y}>
          <path d={`M440 ${y} C480 ${y} 500 ${y - 10} 540 ${y - 14}`} fill="none" stroke={ORANGE} strokeWidth={2.4} strokeDasharray="4 6" />
          <path d={`M536 ${y - 20} l8 6 l-8 6`} fill="none" stroke={ORANGE} strokeWidth={2.4} />
          <Person x={572} y={y - 12} c={i === 1 ? NAVY : SKY} r={14} />
        </g>
      ))}
    </>
  );
};

/** the customer journey starts before the first conversation */
const smallBusinessGuide: Draw = ({ shadow }) => {
  const stops = [
    [96, 120, 'Search'],
    [236, 210, 'Website'],
    [376, 120, 'Reviews'],
    [516, 210, 'Call'],
  ] as const;
  return (
    <>
      <Dots d="M60 180 C90 120 100 110 96 120 S180 250 236 210 S320 90 376 120 S460 250 516 210 S590 150 610 120" />
      {stops.map(([x, y, label]) => (
        <g key={label}>
          <Panel x={x - 52} y={y - 44} w={104} h={88} s={shadow} />
          {label === 'Search' && (
            <g>
              <rect x={x - 38} y={y - 22} width={76} height={22} rx={11} fill="#f7f9fc" stroke={LINE} />
              <circle cx={x - 26} cy={y - 11} r={5} fill="none" stroke={ORANGE} strokeWidth={2.4} />
            </g>
          )}
          {label === 'Website' && (
            <g>
              <rect x={x - 38} y={y - 30} width={76} height={42} rx={6} fill={SKY_SOFT} />
              <rect x={x - 30} y={y - 4} width={34} height={10} rx={5} fill={ORANGE} />
            </g>
          )}
          {label === 'Reviews' && [0, 1, 2, 3, 4].map((i) => <Star key={i} x={x - 30 + i * 15} y={y - 12} r={6.5} />)}
          {label === 'Call' && <path d={`M${x - 10} ${y - 28} c-6 4 -6 14 4 24 s20 10 24 4 l-6 -8 l-6 3 c-4 -2 -8 -6 -10 -10 l3 -6z`} fill={NAVY} />}
          <T x={x} y={y + 32} size={13} anchor="middle">
            {label}
          </T>
        </g>
      ))}
      {/* the small business at the end of the path */}
      <g transform="translate(560 50)" filter={`url(#${shadow})`}>
        <rect x={0} y={20} width={60} height={46} rx={4} fill="#fff" stroke={LINE} />
        <path d="M-4 20 h68 l-6 -16 h-56z" fill={ORANGE} />
        <path d="M2 20 v6 a6 6 0 0 0 12 0 v-6 m0 6 a6 6 0 0 0 12 0 v-6 m0 6 a6 6 0 0 0 12 0 v-6 m0 6 a6 6 0 0 0 12 0 v-6 m0 6 a6 6 0 0 0 12 0 v-6" fill="#ffd2a8" />
        <rect x={22} y={40} width={16} height={26} rx={2} fill={NAVY} />
      </g>
    </>
  );
};

/** for posts without a drawing of their own: a search, a page, and growth */
const general: Draw = ({ shadow, area }) => (
  <>
    <SearchBar x={60} y={40} w={300} query="Grow My Business" s={shadow} />
    <Browser x={60} y={100} w={300} h={180} s={shadow} />
    <rect x={80} y={146} width={160} height={14} rx={4} fill={NAVY} />
    <rect x={80} y={168} width={220} height={8} rx={4} fill={LINE} />
    <rect x={80} y={182} width={190} height={8} rx={4} fill={LINE} />
    <rect x={80} y={210} width={100} height={30} rx={15} fill={ORANGE} />
    <Panel x={390} y={60} w={200} h={220} s={shadow} />
    <path d="M410 250 C460 246 480 220 510 190 S560 120 576 100 L576 260 L410 260z" fill={`url(#${area})`} />
    <path d="M410 250 C460 246 480 220 510 190 S560 120 576 100" fill="none" stroke={ORANGE} strokeWidth={3.4} strokeLinecap="round" />
    <circle cx={576} cy={100} r={6} fill={NAVY} />
  </>
);

const DRAWINGS: Record<string, Draw> = {
  'google-ads-vs-seo': googleAdsVsSeo,
  'seo-vs-local-seo': seoVsLocalSeo,
  'website-not-getting-leads': websiteNotGettingLeads,
  'how-long-does-seo-take': howLongDoesSeoTake,
  'seo-cost': seoCost,
  'the-hunt-location-clues': theHunt,
  'paid-ads-vs-organic-marketing': paidVsOrganic,
  'seo-guide-for-growing-businesses': seoGuide,
  'social-media-business-connection': socialConnecting,
  'website-signs-losing-customers': sevenSigns,
  'digital-marketing-small-business-guide': smallBusinessGuide,
};

/** `fit`: "cover" fills the box and may trim the drawing's edges; "contain" keeps the whole drawing,
 *  centred, with its paper and range filling the rest of the box */
export function PostArt({ slug, className = '', fit = 'cover' }: { slug: string; className?: string; fit?: 'cover' | 'contain' }) {
  const raw = useId().replace(/[^a-zA-Z0-9]/g, '');
  const ids = { shadow: `s${raw}`, glow: `g${raw}`, area: `a${raw}` };
  const draw = DRAWINGS[slug] ?? general;
  return (
    <svg viewBox="0 0 640 360" aria-hidden className={`block h-full w-full ${className}`} preserveAspectRatio={fit === 'contain' ? 'xMidYMid meet' : 'xMidYMid slice'}>
      <Frame ids={ids}>{draw(ids)}</Frame>
    </svg>
  );
}
