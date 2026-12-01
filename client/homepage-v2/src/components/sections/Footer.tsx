import type { ReactNode } from 'react';
import { HOURS, LINKS, SOCIAL } from '@/lib/animation/config';
import styles from './Footer.module.css';
import { FooterFinale } from './FooterFinale';

const S = LINKS.site;

/* brand-mark style social icons (24 x 24, filled) */
const SOCIAL_ICONS: Record<string, ReactNode> = {
  facebook: <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H7.9v3h2.6V21h3Z" />,
  instagram: (
    <path d="M12 4.6c2.4 0 2.7 0 3.6.1 2.4.1 3.6 1.3 3.7 3.7.1.9.1 1.2.1 3.6s0 2.7-.1 3.6c-.1 2.4-1.3 3.6-3.7 3.7-.9.1-1.2.1-3.6.1s-2.7 0-3.6-.1c-2.4-.1-3.6-1.3-3.7-3.7-.1-.9-.1-1.2-.1-3.6s0-2.7.1-3.6c.1-2.4 1.3-3.6 3.7-3.7.9-.1 1.2-.1 3.6-.1ZM12 3c-2.4 0-2.8 0-3.7.1C5.1 3.2 3.2 5 3.1 8.3 3 9.2 3 9.6 3 12s0 2.8.1 3.7c.1 3.3 2 5.1 5.2 5.2.9.1 1.3.1 3.7.1s2.8 0 3.7-.1c3.3-.1 5.1-2 5.2-5.2.1-.9.1-1.3.1-3.7s0-2.8-.1-3.7c-.1-3.3-2-5.1-5.2-5.2C14.8 3 14.4 3 12 3Zm0 4.4a4.6 4.6 0 1 0 0 9.2 4.6 4.6 0 0 0 0-9.2ZM12 15a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm4.8-8.9a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2Z" />
  ),
  linkedin: (
    <path d="M6.9 8.8H3.6V20h3.3V8.8ZM5.3 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM20.4 13.6c0-3-.6-5.1-4.1-5.1-1.7 0-2.8.9-3.2 1.8h-.1V8.8H9.8V20h3.3v-5.5c0-1.5.3-2.9 2.1-2.9 1.8 0 1.8 1.7 1.8 3V20h3.4v-6.4Z" />
  ),
  youtube: (
    <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8ZM10 15V9l5.2 3L10 15Z" />
  ),
};

const GROUPS = [
  {
    title: 'Area We Serve',
    links: [
      { label: 'New Albany, IN', href: `${LINKS.site}/locations/new-albany-in-digital-marketing` },
      { label: 'Clarksville, IN', href: `${LINKS.site}/locations/clarksville-in-digital-marketing` },
      { label: 'Jeffersonville, IN', href: `${LINKS.site}/locations/jeffersonville-in-digital-marketing` },
      { label: 'Sellersburg, IN', href: `${LINKS.site}/locations/sellersburg-in-digital-marketing` },
      { label: 'Louisville, KY', href: `${LINKS.site}/locations/louisville-ky-digital-marketing` },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'SEO', href: `${S}/seo` },
      { label: 'Local SEO', href: `${S}/seo/local-seo` },
      { label: 'PPC Management', href: `${S}/ppc-management` },
      { label: 'E-Commerce Ads', href: `${S}/ppc-management/ecommerce-ads` },
      { label: 'Web Development', href: `${S}/web-development` },
      { label: 'E-Commerce Management', href: `${S}/ecommerce` },
    ],
  },
  {
    title: 'Industries',
    links: [
      { label: 'E-Commerce & Retail', href: `${S}/industries/ecommerce-retail` },
      { label: 'Manufacturing & Industrial', href: `${S}/industries/manufacturing-industrial` },
      { label: 'Home Services & Contractors', href: `${S}/industries/home-services-contractors` },
      { label: 'Professional Services', href: `${S}/industries/professional-services` },
      { label: 'Healthcare & Dental', href: `${S}/industries/healthcare-dental` },
      { label: 'View All Industries', href: LINKS.industries },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: LINKS.about },
      { label: 'Contact Us', href: LINKS.contact },
      { label: 'Blog', href: LINKS.blog },
      { label: 'Giving Back', href: LINKS.givingBack },
    ],
  },
];

export function Footer() {
  return (
    <footer className={styles.footer} aria-label="Site footer">
      <div className={styles.container}>
        <div className={styles.contactRow}>
          <div className={styles.brand}>
            <a href={LINKS.site} className={styles.logoLink}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/homepage-v2/brand/chooli-logo.svg"
                alt="Chooli Digital Marketing"
                width="168"
                height="166"
                className={styles.logo}
              />
            </a>
          </div>

          <div className={styles.contact}>
            <span className={styles.contactBadge} aria-hidden="true">
            <svg
              className={styles.contactIcon}
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.69 2.79a2 2 0 0 1-.45 2.11L8.08 9.89a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.89.33 1.83.56 2.79.69A2 2 0 0 1 22 16.92Z" />
              <path d="M14.05 2a9 9 0 0 1 7.95 7.95M14.05 6a5 5 0 0 1 3.95 3.95" />
            </svg>
            </span>

            <div>
              <p className={styles.contactLabel}>Phone</p>
              <a href={LINKS.phone} className={styles.contactValue}>
                812-987-7007
              </a>
            </div>
          </div>

          <div className={styles.contact}>
            <span className={styles.contactBadge} aria-hidden="true">
            <svg
              className={styles.contactIcon}
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 10V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v6M9 6h6M9 10h6" />
              <path d="m5 7-3 3v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V10l-3-3M2 10l10 6 10-6" />
            </svg>
            </span>

            <div>
              <p className={styles.contactLabel}>E-mail address</p>
              <a
                href="mailto:support@choolidigitalmarketing.com"
                className={styles.contactValue}
              >
                support@choolidigitalmarketing.com
              </a>
            </div>
          </div>
        </div>

        <div className={styles.columns}>
          {GROUPS.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2 className={styles.heading}>{group.title}</h2>
              <ul className={styles.links}>
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href}>
                      <span aria-hidden="true" className={styles.linkArrow}>→</span>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* business hours + Google Business Profile */}
          <div>
            <h2 className={styles.heading}>Business Hours</h2>
            <dl className={styles.hours}>
              {HOURS.map((h) => (
                <div key={h.days} className={styles.hoursRow}>
                  <dt>{h.days}</dt>
                  <dd className={h.time === 'Closed' ? styles.closed : undefined}>{h.time}</dd>
                </div>
              ))}
            </dl>

            <a href={LINKS.googleBusiness} className={styles.gbp} target="_blank" rel="noopener noreferrer">
              <span className={styles.gbpIcon} aria-hidden="true">
                <svg viewBox="0 0 48 48">
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                  <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                </svg>
              </span>
              <span>
                <span className={styles.gbpTitle}>Google Business Profile</span>
                <span className={styles.gbpSub}>
                  <span className={styles.gbpStars} aria-hidden="true">★★★★★</span>
                  Read our reviews
                </span>
              </span>
              <span className={styles.gbpArrow} aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <div className={styles.copyright}>
          <p>© 2026 Chooli Digital Marketing. All Rights Reserved.</p>

          {/* social profiles */}
          <div className={styles.follow}>
            <p className={styles.contactLabel}>Follow us</p>
            <ul className={styles.social}>
              {SOCIAL.map((s) => (
                <li key={s.icon}>
                  <a href={s.href} aria-label={`Chooli on ${s.label}`} className={styles.socialLink} target="_blank" rel="noopener noreferrer">
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      {SOCIAL_ICONS[s.icon]}
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <FooterFinale />
    </footer>
  );
}