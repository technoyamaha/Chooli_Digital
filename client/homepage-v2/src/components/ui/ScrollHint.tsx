/** `tone="dark"`: navy, for a hint that sits on a light scene (Giving Back's snow) */
export function ScrollHint({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const dark = tone === 'dark';
  return (
    <div className={`flex flex-col items-center gap-3 ${dark ? 'text-brand-navy' : 'text-paper'}`}>
      <span className={`font-sans text-[0.66rem] font-extrabold uppercase tracking-[0.34em] ${dark ? '' : 'text-legible'}`}>Scroll to Explore</span>
      <span aria-hidden className={`relative block h-10 w-[2px] overflow-hidden rounded-full ${dark ? 'bg-brand-navy/25' : 'bg-paper/35'}`}>
        <span className="scroll-hint-line absolute inset-0 bg-brand-orange" />
      </span>
    </div>
  );
}
