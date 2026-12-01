import type { ReactNode } from 'react';

type Icon = 'right' | 'up-right' | 'down' | 'phone';

const PATHS: Record<Icon, string> = {
  right: 'M5 12h14M13 6l6 6-6 6',
  'up-right': 'M7 17 17 7M8 7h9v9',
  down: 'M12 5v14M6 13l6 6 6-6',
  phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2',
};

function Arrow({ icon }: { icon: Icon }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d={PATHS[icon]} />
    </svg>
  );
}

interface Common {
  children: ReactNode;
  icon?: Icon;
  size?: 'md' | 'sm';
  /** orange (default) or light (paper pill with an orange dot) */
  tone?: 'orange' | 'light';
  className?: string;
  tabIndex?: number;
  /** accessible name when the visible label is not enough (e.g. a phone number) */
  ariaLabel?: string;
}
type AsLink = Common & { href: string; onClick?: () => void; type?: never };
type AsButton = Common & { href?: undefined; onClick?: () => void; type?: 'button' | 'submit'; disabled?: boolean };

/**
 * The one call-to-action button used across the homepage (flat brand colours): a pill with a
 * round dot holding the arrow and a navy label. On hover / keyboard focus the dot grows to fill
 * the pill (a thin ring stays), the label slides right and the arrow moves to the left.
 * tone="orange" (default): orange pill, white dot. tone="light": paper pill, orange dot.
 * Styles: `.cb-btn` in globals.css.
 */
export function BrandButton(props: AsLink | AsButton) {
  const { children, icon = 'right', size = 'md', tone = 'orange', className = '', tabIndex, ariaLabel } = props;
  const inner = (
    <>
      <span aria-hidden className="cb-btn__fill" />
      <span aria-hidden className="cb-btn__arrow cb-btn__arrow--in">
        <Arrow icon={icon} />
      </span>
      <span className="cb-btn__label">{children}</span>
      <span aria-hidden className="cb-btn__arrow cb-btn__arrow--out">
        <Arrow icon={icon} />
      </span>
    </>
  );
  const cls = `cb-btn ${size === 'sm' ? 'cb-btn--sm' : ''} ${tone === 'light' ? 'cb-btn--light' : ''} ${className}`;
  if (props.href !== undefined) {
    return (
      <a href={props.href} onClick={props.onClick} className={cls} tabIndex={tabIndex} aria-label={ariaLabel}>
        {inner}
      </a>
    );
  }
  return (
    <button type={props.type ?? 'button'} disabled={props.disabled} onClick={props.onClick} className={cls} tabIndex={tabIndex} aria-label={ariaLabel}>
      {inner}
    </button>
  );
}
