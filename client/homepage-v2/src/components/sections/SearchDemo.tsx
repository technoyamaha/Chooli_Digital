'use client';

import { useEffect, useRef, useState } from 'react';
import { LINKS } from '@/lib/animation/config';
import styles from './SearchDemo.module.css';

type Place = 'charlestown' | 'louisville' | 'all';

/**
 * What a customer of each industry from the joke might type, the listing they should find, the
 * chip that plays it, and which map pin lights up (`all` = "near me" / the whole region).
 */
const SEARCHES: { q: string; line: string; chip: string; icon: string; place: Place }[] = [
  { q: 'dentist near me', line: 'Family dentistry \u00b7 Near you', chip: 'Dentist', icon: 'dental', place: 'all' },
  { q: 'pool service louisville', line: 'Pool cleaning & repair \u00b7 Louisville, KY', chip: 'Pool guy', icon: 'pool', place: 'louisville' },
  { q: 'lawyer charlestown in', line: 'Law office \u00b7 Charlestown, IN', chip: 'Lawyer', icon: 'law', place: 'charlestown' },
  { q: 'lego builds near me', line: 'LEGO builds & sets \u00b7 Near you', chip: 'LEGO builder', icon: 'brick', place: 'all' },
  { q: 'metal fabrication indiana', line: 'Custom metal work \u00b7 Southern Indiana', chip: 'Metal worker', icon: 'metal', place: 'all' },
];

/** 24 x 24 line icons, drawn in currentColor */
const ICONS: Record<string, React.ReactNode> = {
  law: (
    <>
      <path d="M12 3v18M7 21h10M5 7h14M12 5l-7 2M12 5l7 2" />
      <path d="M5 7l-3 6a3 3 0 0 0 6 0L5 7ZM19 7l-3 6a3 3 0 0 0 6 0l-3-6Z" />
    </>
  ),
  pool: (
    <>
      <path d="M2 12c2 0 2-1.5 4-1.5S8 12 10 12s2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5" />
      <path d="M2 17c2 0 2-1.5 4-1.5S8 17 10 17s2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5" />
      <path d="M8 9V4a2 2 0 0 1 4 0M16 9V4a2 2 0 0 0-4 0" />
    </>
  ),
  dental: (
    <path d="M7.5 3C5 3 3.5 5 3.5 7.5c0 3 1.6 4.4 2.2 7.5.5 2.8 1.1 6 2.6 6 1.6 0 1.4-5 3.7-5s2.1 5 3.7 5c1.5 0 2.1-3.2 2.6-6 .6-3.1 2.2-4.5 2.2-7.5C20.5 5 19 3 16.5 3c-1.9 0-2.7 1.2-4.5 1.2S9.4 3 7.5 3Z" />
  ),
  brick: (
    <>
      <rect x="3" y="9" width="18" height="11" rx="1.5" />
      <path d="M6 9V6.5h4V9M14 9V6.5h4V9" />
    </>
  ),
  metal: (
    <>
      <path d="M4 20l7-7M9.5 11.5l3 3" />
      <path d="M15 3v3M19.5 5.5l-2 2M21 10h-3M14 9.5l-1.5-1.5M18 14l-1.5-1" />
    </>
  ),
};

function Icon({ name }: { name: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      {ICONS[name]}
    </svg>
  );
}

/** the map's pins (viewBox 0 0 260 120): the Ohio River runs between Southern Indiana and Louisville */
const PINS: { id: string; label: string; x: number; y: number; place: Place | 'none'; hq?: boolean; below?: boolean }[] = [
  { id: 'charlestown', label: 'Charlestown, IN', x: 176, y: 30, place: 'charlestown', hq: true },
  { id: 'jeff', label: 'Jeffersonville', x: 132, y: 58, place: 'none' },
  { id: 'na', label: 'New Albany', x: 72, y: 50, place: 'none' },
  { id: 'louisville', label: 'Louisville, KY', x: 120, y: 94, place: 'louisville', below: true },
];

/** ms */
const T = { type: 65, search: 650, shown: 550, hold: 2600, clear: 450, start: 500 };

type Phase = 'typing' | 'searching' | 'shown' | 'ranked' | 'clearing';

/**
 * Desktop right side of "You Know Your Business. We Know the Internet.":
 *   - chips for the joke's five industries (the playing one lit; click to play it, "+ many
 *     more" links to Industries)
 *   - a glass search card that types what their customers search for; the results load and
 *     "Your Business" rises from third to the top
 *   - a "Where we work" map card (Charlestown HQ, the Louisville area, the Ohio River) whose pin
 *     for the current search glows; links to Locations
 * Loops while on screen; a still frame with reduced motion. No real client names, ratings or
 * numbers.
 */
export function SearchDemo() {
  const root = useRef<HTMLDivElement>(null);
  const [onScreen, setOnScreen] = useState(false);
  const [i, setI] = useState(0);
  const [typed, setTyped] = useState(0);
  const [phase, setPhase] = useState<Phase>('typing');
  const [still, setStill] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    setStill(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // the loop: type -> search -> results (Your Business third) -> it rises to first -> clear
  useEffect(() => {
    if (still) {
      setTyped(SEARCHES[0].q.length);
      setPhase('ranked');
      return;
    }
    if (!onScreen) return;
    const q = SEARCHES[i].q;
    let timer: ReturnType<typeof setTimeout>;
    if (phase === 'typing') {
      timer = setTimeout(
        () => (typed < q.length ? setTyped(typed + 1) : setPhase('searching')),
        typed === 0 ? T.start : T.type + (Math.random() * 40 - 15),
      );
    } else if (phase === 'searching') timer = setTimeout(() => setPhase('shown'), T.search);
    else if (phase === 'shown') timer = setTimeout(() => setPhase('ranked'), T.shown);
    else if (phase === 'ranked') timer = setTimeout(() => setPhase('clearing'), T.hold);
    else
      timer = setTimeout(() => {
        setI((i + 1) % SEARCHES.length);
        setTyped(0);
        setPhase('typing');
      }, T.clear);
    return () => clearTimeout(timer);
  }, [onScreen, still, i, typed, phase]);

  const pick = (n: number) => {
    setI(n);
    setTyped(0);
    setPhase('typing');
  };

  const s = SEARCHES[i];
  const results = phase === 'shown' || phase === 'ranked';
  const ranked = phase === 'ranked';
  const lit = (p: Place | 'none') => p !== 'none' && results && (s.place === 'all' || s.place === p);
  // slots top to bottom: before ranking Your Business is third, after it is first
  const slot = (n: number) => ({ '--slot': n } as React.CSSProperties);

  return (
    <div ref={root} className={styles.wrap}>
      <div className={styles.stage}>
      <div className={styles.head}>
        <p className={styles.eyebrow}>How your customers search</p>
        <span className={styles.live}>
          <span aria-hidden className={styles.liveDot} />
          Live example
        </span>
      </div>

      {/* the joke's five industries: the playing one lights up; click to play it */}
      <div className={styles.chips}>
        <span className={styles.try}>Try one:</span>
        {SEARCHES.map((x, n) => (
          <button
            key={x.chip}
            type="button"
            onClick={() => pick(n)}
            aria-pressed={n === i}
            className={`${styles.chip} ${n === i ? styles.chipOn : ''}`}
            style={{ '--n': n } as React.CSSProperties}
          >
            <span className={styles.chipIcon}>
              <Icon name={x.icon} />
            </span>
            {x.chip}
          </button>
        ))}
        <a href={LINKS.industries} className={`${styles.chip} ${styles.chipMore}`} style={{ '--n': 5 } as React.CSSProperties}>
          + many more <span aria-hidden>&rarr;</span>
        </a>
      </div>

      <div className={styles.card}>
        {/* window bar */}
        <div aria-hidden className={styles.bar}>
          <span />
          <span />
          <span />
        </div>

        {/* the search box */}
        <div className={styles.search}>
          <svg aria-hidden viewBox="0 0 24 24" className={styles.glass} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
            <circle cx="11" cy="11" r="6.5" />
            <path d="m16 16 4.5 4.5" />
          </svg>
          <span className={styles.query}>
            {s.q.slice(0, typed)}
            <span aria-hidden className={`${styles.caret} ${phase === 'typing' ? '' : styles.caretIdle}`} />
          </span>
          <span aria-hidden className={`${styles.spinner} ${phase === 'searching' ? styles.spinning : ''}`} />
        </div>

        {/* results */}
        <div aria-hidden className={`${styles.results} ${results ? styles.resultsIn : ''} ${phase === 'clearing' ? styles.resultsOut : ''}`}>
          <div className={styles.row} style={slot(ranked ? 1 : 0)}>
            <span className={styles.ghostTitle} />
            <span className={styles.ghostLine} />
          </div>
          <div className={styles.row} style={slot(ranked ? 2 : 1)}>
            <span className={styles.ghostTitle} style={{ width: '46%' }} />
            <span className={styles.ghostLine} style={{ width: '70%' }} />
          </div>
          <div className={`${styles.row} ${styles.you} ${ranked ? styles.youTop : ''}`} style={slot(ranked ? 0 : 2)}>
            <span className={styles.pin}>
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.5c-3.9 0-7 3-7 6.9 0 5 7 12.1 7 12.1s7-7.1 7-12.1c0-3.9-3.1-6.9-7-6.9Zm0 9.6a2.7 2.7 0 1 1 0-5.4 2.7 2.7 0 0 1 0 5.4Z" />
              </svg>
            </span>
            <span className={styles.youText}>
              <span className="font-display text-[1rem] font-extrabold text-brand-navy">Your Business</span>
              <span className="text-[0.86rem] text-brand-ink/75">{s.line}</span>
            </span>
            <span className={styles.badge}>Found first</span>
          </div>
        </div>
      </div>
      {/* where we work: Charlestown HQ, the Louisville area, and across the country */}
      <div className={styles.map}>
        <svg aria-hidden viewBox="0 0 260 120" className={styles.mapArt}>
          {/* the Ohio River */}
          <path className={styles.river} d="M-5 66 C 30 58, 55 74, 90 72 S 140 84, 165 70 S 215 40, 265 46" />
          <text x="258" y="62" className={styles.riverLabel}>Ohio River</text>
          <text x="2" y="14" className={styles.region}>INDIANA</text>
          <text x="2" y="116" className={styles.region}>KENTUCKY</text>
          {PINS.map((p) => (
            <g key={p.id} className={`${p.hq ? styles.hq : ''} ${lit(p.place) ? styles.lit : ''}`} transform={`translate(${p.x} ${p.y})`}>
              <circle className={styles.pulse} r="9" />
              <circle className={styles.dot} r={p.hq ? 5 : 3.6} />
              <text x={p.hq ? 9 : 7} y={p.below ? 12 : -6} className={styles.pinLabel}>
                {p.label}
              </text>
            </g>
          ))}
        </svg>
        <div className={styles.mapText}>
          <p className={styles.mapEyebrow}>Where we work</p>
          <p className="font-display text-[0.98rem] font-extrabold leading-snug text-paper">
            Charlestown, IN. Louisville. Southern Indiana. <span className="text-brand-orange">And across the country.</span>
          </p>
          <a href={LINKS.locations} className={styles.mapLink}>
            See where we work <span aria-hidden>&rarr;</span>
          </a>
        </div>
      </div>

      </div>

      <p className="sr-only">
        An example search, such as &ldquo;dentist near me&rdquo;, where your business shows up as the first result.
      </p>
    </div>
  );
}
