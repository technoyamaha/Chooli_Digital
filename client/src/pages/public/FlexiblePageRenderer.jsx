import { Fragment, useEffect, useId, useRef, useState } from 'react';

import { Link } from 'react-router-dom';
import {
  getFlexiblePageText,
  getImageUrl,
  getHeroHeadlineHtml,
  hasDisplayContent,
  hasRichText,
  parseFlexiblePageContent,
  sanitizeClassNames,
  stripHtml,
} from '../../utils/flexiblePage';
import styles from './FlexiblePageRenderer.module.css';
import LandingLeadForm from './LandingLeadForm';
import DynamicForm from '../../components/common/DynamicForm';
import dynamicFormStyles from './DynamicFormSection.module.css';
import LandingTestimonials from './LandingTestimonials';
import LandingMobileBar from './LandingMobileBar';
import MobileCarousel from '../../components/common/MobileCarousel';
import { LOCAL_MARKETING_SERVICES } from '../../utils/localMarketingLandingPage';
import './LocalMarketingLanding.css';
import "../../../src/styles/chooli/inner-pages.css";
import LandingLeadFormStyle from './LandingLeadForm.module.css';

const ArrowIcon = () => (
  <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
    <path
      d="M0.74932 11.6218L11.3559 1.01522M11.3559 1.01522L3.13581 0.750059M11.3559 1.01522L11.6211 9.23534"
      stroke="white"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const CheckIcon = () => (
  <span className="tick-icon">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <rect width="24" height="24" rx="12" fill="#31A347" />
      <path
        d="M7.47656 12.0468L10.3325 14.9027C10.3749 14.9451 10.4324 14.9689 10.4923 14.9689C10.5523 14.9689 10.6098 14.9451 10.6522 14.9027L16.5239 9.03101"
        stroke="white"
        strokeWidth="1.2"
      />
    </svg>
  </span>
);

const FaqArrowIcon = () => (
  <span className="faq-arrow-icon">
    <svg width="35" height="35" viewBox="0 0 35 35" fill="none">
      <path
        d="M17.5 2.08685e-07C22.1413 2.64032e-07 26.5925 1.84374 29.8744 5.12563C33.1563 8.40752 35 12.8587 35 17.5C35 22.1413 33.1563 26.5925 29.8744 29.8744C26.5925 33.1563 22.1413 35 17.5 35C12.8587 35 8.40752 33.1563 5.12563 29.8744C1.84375 26.5925 1.53339e-07 22.1413 2.08685e-07 17.5C2.64032e-07 12.8587 1.84375 8.40752 5.12563 5.12563C8.40752 1.84374 12.8587 1.53339e-07 17.5 2.08685e-07ZM9.84375 16.4063C9.55367 16.4063 9.27547 16.5215 9.07035 16.7266C8.86523 16.9317 8.75 17.2099 8.75 17.5C8.75 17.7901 8.86523 18.0683 9.07035 18.2734C9.27547 18.4785 9.55367 18.5938 9.84375 18.5938L22.5159 18.5938L17.8194 23.2881C17.614 23.4935 17.4986 23.7721 17.4986 24.0625C17.4986 24.3529 17.614 24.6315 17.8194 24.8369C18.0248 25.0423 18.3033 25.1576 18.5938 25.1576C18.8842 25.1576 19.1627 25.0423 19.3681 24.8369L25.9306 18.2744C26.0325 18.1728 26.1133 18.0521 26.1684 17.9192C26.2236 17.7863 26.252 17.6439 26.252 17.5C26.252 17.3561 26.2236 17.2137 26.1684 17.0808C26.1133 16.9479 26.0325 16.8272 25.9306 16.7256L19.3681 10.1631C19.1627 9.95775 18.8842 9.84237 18.5938 9.84237C18.3033 9.84237 18.0248 9.95775 17.8194 10.1631C17.614 10.3685 17.4986 10.6471 17.4986 10.9375C17.4986 11.2279 17.614 11.5065 17.8194 11.7119L22.5159 16.4063L9.84375 16.4063Z"
        fill="#F07027"
      />
    </svg>
  </span>
);

const classNames = (...values) => values.filter(Boolean).join(' ');

const getRichTextClassName = (className = '') =>
  classNames(
    ...String(className)
      .split(/\s+/)
      .filter((name) => name && name !== 'disc'),
  );

const removeEmptyEditorMarkup = (html) => {
  let cleanedHtml = String(html || '');
  const emptyElementPattern = /<(p|span)(?:\s[^>]*)?>(?:\s|&nbsp;|<br\s*\/?\s*>)*<\/\1>/gi;

  // A visual editor can create nested empty spans before adding an empty paragraph.
  // Repeat the cleanup until no empty editor markup remains.
  while (emptyElementPattern.test(cleanedHtml)) {
    emptyElementPattern.lastIndex = 0;
    cleanedHtml = cleanedHtml.replace(emptyElementPattern, '');
  }

  return cleanedHtml;
};

const renderRichText = (html, className = 'disc') => {
  const cleanedHtml = removeEmptyEditorMarkup(html);
  if (!hasRichText(cleanedHtml)) return null;

  const resolvedClassName = getRichTextClassName(className);
  return (
    <div
      {...(resolvedClassName ? { className: resolvedClassName } : {})}
      dangerouslySetInnerHTML={{ __html: cleanedHtml }}
    />
  );
};

const renderTitle = (html) =>
  hasRichText(html) ? (
    <div className="sub-h2" dangerouslySetInnerHTML={{ __html: html }} />
  ) : null;

const getCardTitleHtml = (html) =>
  String(html || '').replace(/^\s*<(h[1-6])\b[^>]*>/i, '').replace(/<\/h[1-6]>\s*$/i, '');

const renderCardTitle = (title, className = '') => {
  if (!hasRichText(title)) return null;
  return <h3 className={className || undefined} dangerouslySetInnerHTML={{ __html: getCardTitleHtml(title) }} />;
};

const hasPlainText = hasDisplayContent;

const hasImage = (value) => Boolean(getImageUrl(value));

const hasCardContent = (card) =>
  hasRichText(card?.title) || hasRichText(card?.body) || hasImage(card?.image);

const hasFaqContent = (item) => hasPlainText(item?.question) && hasPlainText(item?.answer);

const resolveIconBgColor = (colorKey) => {
  if (colorKey === 'navy') return '#17376A';
  return '#F07027';
};


const getCardLayout = (section) => {
  const savedLayout = section?.cardLayout;
  const hasServiceScopeFields = (section?.cards || []).some(
    (card) =>
      hasPlainText(card?.subtitle) ||
      hasPlainText(card?.deliverablesTitle) ||
      (Array.isArray(card?.deliverables) && card.deliverables.some(hasPlainText)) ||
      hasPlainText(card?.footerMeta),
  );

  // Pages created before the dedicated layout existed saved these fields under
  // agency_features. Render them correctly without requiring a manual re-save.
  if (savedLayout === 'agency_features' && hasServiceScopeFields) return 'service_scope';

  return [
    'boxed',
    'service_grid',
    'ghost_grid',
    'intent_checklist',
    'process_flow',
    'agency_features',
    'agency_workflow',
    'service_scope',
  ].includes(savedLayout)
    ? savedLayout
    : 'grid';
};


const getCardColumns = (section) =>
  ['auto', 'one', 'two', 'three', 'four'].includes(section?.cardColumns)
    ? section.cardColumns
    : 'auto';

const getServiceScopeCta = (section) => {
  const legacyParts = String(section?.cardBottomContent || '')
    .split(/<br\s*\/?>/i)
    .map(stripHtml)
    .filter(Boolean);

  return {
    title: String(section?.serviceCtaTitle || legacyParts[0] || '').trim(),
    buttonText: String(section?.serviceCtaButtonText || legacyParts[1] || '').trim(),
    text: String(section?.serviceCtaText || legacyParts[2] || '').trim(),
    buttonUrl: String(section?.serviceCtaButtonUrl || '/contact').trim(),
  };
};


const getHeadingPosition = (section) =>
  ['left', 'right', 'split'].includes(section?.headingPosition) ? section.headingPosition : 'top';

const renderSectionHeading = (section, options = {}) => {
  const title = options.title ?? section.title;
  const body = options.body ?? section.body;
  const subtitle = options.subtitle ?? section.subtitle;

  if (!hasRichText(title) && !hasRichText(body) && !hasRichText(subtitle)) return null;

  const headingPosition = getHeadingPosition(section);

  if (headingPosition === 'split') {
    return (
      <div className={classNames('ds-heading ds-heading--split', options.className)}>
        <div className="sub-h2">{renderTitle(title)}</div>
        {hasRichText(body || subtitle) && (
          <div className="disp-blk disc">
            {renderRichText(subtitle)}
            {renderRichText(body)}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={classNames('heading-wrapper text-center', options.className)}>
      {renderTitle(title)}
      {renderRichText(subtitle)}
      {renderRichText(body)}
    </div>
  );
};

const SectionHeadingLayout = ({ section, heading, children }) => {
  const headingPosition = getHeadingPosition(section);

  if (!heading || headingPosition === 'top' || headingPosition === 'split') {
    return (
      <>
        {heading}
        {children}
      </>
    );
  }


  return (
    <div
      className={classNames(
        'flexible-heading-layout',
        `flexible-heading-${headingPosition}`,
      )}
    >
      <div className="flexible-heading-column">{heading}</div>
      <div className="flexible-content-column">{children}</div>
    </div>
  );
};

const SectionShell = ({ section, children, baseClass = '' }) => {
  const backgroundClass = section.background === 'gray' ? 'bg-grey' : '';
  const customClass = sanitizeClassNames(section.customClass);
  const containerClass = sanitizeClassNames(section.containerClass);

  return (
    <section
      id={section.sectionId?.trim() || undefined}
      className={classNames(
        'bussiness-block define_float flexible-section',
        baseClass,
        backgroundClass,
        customClass,
      )}
    >
      <div className={classNames('container', containerClass)}>{children}</div>
    </section>
  );
};

const HeroAction = ({ text, url, secondary = false }) => {
  if (!hasPlainText(text) || !hasPlainText(url)) return null;
  const href = url.trim();
  const className = classNames(styles.heroButton, secondary && styles.heroButtonSecondary);
  const content = <>{text}<span aria-hidden="true">→</span></>;
  return /^(https?:)?\/\//i.test(href) || href.startsWith('#')
    ? <a className={className} href={href}>{content}</a>
    : <Link className={className} to={href}>{content}</Link>;
};

const HeroSection = ({ section, heroDefaults, previewMode, pageSlug }) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth <= 767);
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 650);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Desktop image: Page-level hero image → inner-pages banner from Settings → homepage banner → static fallback
  const desktopImage = getImageUrl(
    section.heroBackgroundImage || heroDefaults?.innerPagesBanner || heroDefaults?.bannerImage || '/images/main-banner.png',
  ) || '';

  // Mobile image: Page-level mobile hero image → mobile inner-pages banner from Settings → desktop image fallback
  const mobileImage = getImageUrl(
    section.heroMobileBackgroundImage || heroDefaults?.mobileInnerBanner || desktopImage,
  ) || '';

  const bannerImage = isMobile && mobileImage ? mobileImage : desktopImage;
  const isLocalLanding = (section.customClass || '').split(/\s+/).includes('local-landing-hero');
  const showLouisvilleMobileTitle = isLocalLanding && pageSlug === 'louisville-local-business-marketing';
  const logo = getImageUrl(section.heroLogo);
  const headline = getHeroHeadlineHtml(section);
  const trustPoints = Array.isArray(section.heroTrustPoints)
    ? section.heroTrustPoints.filter(hasPlainText)
    : [];

  return (
    <section id={section.sectionId?.trim() || undefined} className={classNames(styles.hero, sanitizeClassNames(section.customClass))}>
      {bannerImage && (
        <div className={styles.heroBackground}>
          <img src={bannerImage} alt="" fetchpriority="high" />
        </div>
      )}
      <div className={`${styles.heroOverlay} hero-overlay `} />
      <div className={classNames('container', styles.heroContainer, sanitizeClassNames(section.containerClass), section.heroLayout === 'lead_form' && 'local-landing-hero-grid')}>
        {logo && <div className={styles.heroLogo}><img src={logo} alt={section.heroLogoAlt || ''} /></div>}
        <div className={classNames(styles.heroContent, isLocalLanding && 'local-landing-hero-content')}>
          
          {headline && <div className={classNames(styles.heroTitle, showLouisvilleMobileTitle && 'local-landing-desktop-title')} dangerouslySetInnerHTML={{ __html: headline }} />}
          {renderRichText(section.body, styles.heroDescription)}
          <div className={classNames(styles.heroActions, isLocalLanding && 'local-landing-hero-actions')}>
            <HeroAction text={section.buttonText} url={section.buttonUrl} />
            <HeroAction text={section.heroSecondaryButtonText} url={section.heroSecondaryButtonUrl} secondary />
          </div>
          {trustPoints.length > 0 && (
            <ul className={classNames(styles.heroTrust, isLocalLanding && 'local-landing-hero-trust')}>
              {trustPoints.map((point, index) => (
                <li key={`${point}-${index}`}>
                  <span className={styles.heroTrustIcon} aria-hidden="true">{isLocalLanding || index === 0 ? '✓' : '▥'}</span>
                  {point}
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className={"testing"}>
        {showLouisvilleMobileTitle && (
          <div className="local-landing-mobile-title"><h1>Digital Marketing for <span>Louisville &amp; Southern Indiana</span> Businesses</h1></div>
        )}
        {section.heroLayout === 'lead_form' && <LandingLeadForm section={section} previewMode={previewMode} strategy={isLocalLanding} badge={isLocalLanding} />}</div>
        <div className={classNames(isLocalLanding ? LandingLeadFormStyle.reviewRatingBox : 'd-none', isLocalLanding && 'local-landing-rating')} aria-label="Customer rating: 5 out of 5 based on 17 Google reviews from local businesses">
        <div className={LandingLeadFormStyle.avatarGroup}>
          <img src="/images/avatars/client-1.webp" alt="Local business client" className={LandingLeadFormStyle.avatar} width="36" height="36" />
          <img src="/images/avatars/client-2.webp" alt="Local business client" className={LandingLeadFormStyle.avatar} width="36" height="36" />
          <img src="/images/avatars/client-3.webp" alt="Local business client" className={LandingLeadFormStyle.avatar} width="36" height="36" />
          <img src="/images/avatars/client-4.webp" alt="Local business client" className={LandingLeadFormStyle.avatar} width="36" height="36" />
        </div>
        <div className={LandingLeadFormStyle.starScoreGroup}>
          <div className={LandingLeadFormStyle.stars} aria-hidden="true">★★★★★</div>
          <strong className={LandingLeadFormStyle.score}>5/5</strong>
        </div>
        <span className={LandingLeadFormStyle.ratingDivider} aria-hidden="true" />
        <div className="google-badge-img">
          <img src="/images/google-with-badge.png" alt="Google Reviews" />
        </div>

        <div className={LandingLeadFormStyle.reviewCountText}>
          <span>Based on 17 Google reviews</span>
          <span>from local businesses</span>
        </div>
      </div>
      </div>
      
    </section>
  );
};

const TextMediaSection = ({ section }) => {
  const imageUrl = getImageUrl(section.image);
  const showImage = imageUrl && section.imagePosition !== 'none';
  const listItems = Array.isArray(section.listItems)
    ? section.listItems.filter(hasDisplayContent)
    : [];
  const showChecklistBox = Boolean(section.contentBoxEnabled && listItems.length);
  const moveBodyWithImage = Boolean(showImage && showChecklistBox);
  const reverse = section.imagePosition === 'right';
  const headingPosition = getHeadingPosition(section);
  const heading = renderSectionHeading(section, { body: '', subtitle: section.subtitle });
  const shouldShowTopHeading = headingPosition === 'top';
  const metrics = (section.textMediaMetrics || []).filter(
    (metric) => hasPlainText(metric?.value) || hasPlainText(metric?.label),
  );
  const metricsPosition = section.textMediaMetricsPosition === 'above_content'
    ? 'above_content'
    : 'below_content';
  const bottomPosition = ['left', 'right'].includes(section.textMediaBottomPosition)
    ? section.textMediaBottomPosition
    : 'center';
  const bottomText = renderRichText(section.textMediaBottomContent, classNames(
    'flexible-text-media-bottom',
    styles.textMediaBottomContent,
    bottomPosition === 'center' && styles.textMediaBottomCentered,
  ));

  if (
    !heading &&
    !showImage &&
    !hasRichText(section.body) &&
    !hasRichText(section.contentBoxTitle) &&
    !hasRichText(section.contentBoxBottomContent) &&
    !bottomText &&
    !listItems.length &&
    !metrics.length &&
    !hasPlainText(section.buttonText)
  ) {
    return null;
  }

  const renderImageColumn = (columnHeading = null, columnBottom = null) => (
    <div className="left-img-col-td image-wrapper">
      {columnHeading}
      {moveBodyWithImage && renderRichText(section.body, 'disp-blk disc')}
      <img src={imageUrl} alt={section.imageAlt || ''} />
      {columnBottom}
    </div>
  );

  const renderContentColumn = (columnHeading = null, columnBottom = null) => (
    <div className="ryt-content-td">
      {columnHeading}
      {metricsPosition === 'above_content' && <TextMediaMetrics metrics={metrics} />}
      {!moveBodyWithImage && renderRichText(section.body, 'disp-blk disc')}
      {!showChecklistBox && listItems.length > 0 && (
        <ul
          className={classNames(
            'seo-benefits-list',
            section.listItemsDirection === 'horizontal' && 'seo-benefits-list--horizontal',
          )}
        >
          {listItems.map((item, index) => (
            <li key={`${item}-${index}`}>
              <CheckIcon />
              <div className="list-text" dangerouslySetInnerHTML={{ __html: item }} />
            </li>
          ))}
        </ul>
      )}
      {section.buttonText && (
        <div className="main-btn-all">
          <a className="awesome-btn" href={section.buttonUrl || '/contact'}>
            <span className="btn-text">{section.buttonText}</span>
            <span className="btn-icon">
              <ArrowIcon />
            </span>
          </a>
        </div>
      )}
      {metricsPosition === 'below_content' && <TextMediaMetrics metrics={metrics} />}
      {columnBottom}
    </div>
  );

  const renderChecklistBoxColumn = (columnHeading = null, columnBottom = null) => (
    <div className="flexible-checklist-column">
      {columnHeading}
      <div className="flexible-checklist-box white-box">
        {renderRichText(section.contentBoxTitle, 'flexible-checklist-box-title')}
        <ul
          className={classNames(
            'seo-benefits-list',
            section.listItemsDirection === 'horizontal' && 'seo-benefits-list--horizontal',
          )}
        >
          {listItems.map((item, index) => (
            <li key={`${item}-${index}`}>
              <CheckIcon />
              <div className="list-text" dangerouslySetInnerHTML={{ __html: item }} />
            </li>
          ))}
        </ul>
        {renderRichText(section.contentBoxBottomContent, 'flexible-checklist-box-bottom')}
      </div>
      {columnBottom}
    </div>
  );

  const imageColumn = {
    key: 'image',
    side: reverse ? 'right' : 'left',
    render: renderImageColumn,
  };
  const contentColumn = {
    key: 'content',
    side: reverse ? 'left' : 'right',
    render: showImage && showChecklistBox ? renderChecklistBoxColumn : renderContentColumn,
  };

  const columns = showImage
    ? reverse
      ? [contentColumn, imageColumn]
      : [imageColumn, contentColumn]
    : [
      {
        key: 'content',
        side: 'left',
        render: renderContentColumn,
      },
      ...(showChecklistBox
        ? [
          {
            key: 'checklist',
            side: 'right',
            render: renderChecklistBoxColumn,
          },
        ]
        : []),
    ];

  return (
    <SectionShell section={section} baseClass="flexible-text-media">
      {shouldShowTopHeading && heading}
      <div className="business-inner-grid ppc-inner-grid">
        {columns.map((column) => {
          const columnHeading =
            heading &&
              headingPosition !== 'top' &&
              (columns.length === 1 || column.side === headingPosition)
              ? heading
              : null;

          const columnBottom = bottomPosition !== 'center' &&
            (columns.length === 1 || column.side === bottomPosition) ? bottomText : null;
          return <Fragment key={column.key}>{column.render(columnHeading, columnBottom)}</Fragment>;
        })}
      </div>
      {bottomPosition === 'center' && bottomText}
    </SectionShell>
  );
};

const TextMediaMetrics = ({ metrics }) => {
  if (!metrics.length) return null;

  return (
    <div className={styles.textMediaMetrics}>
      {metrics.map((metric, index) => (
        <div className={styles.textMediaMetricCard} key={metric.id || `${metric.value}-${index}`}>
          {hasPlainText(metric.value) && <strong>{metric.value}</strong>}
          {hasPlainText(metric.label) && <span>{metric.label}</span>}
          {metric.detail && <small>{metric.detail}</small>}
        </div>
      ))}
    </div>
  );
};

const CardsSection = ({ section, landingFormUrl = '/contact' }) => {
  const isLandingServices = (section.customClass || '').split(/\s+/).includes('local-landing-services');
  const cards = (section.cards || []).filter(hasCardContent).map((card) => {
    if (!isLandingServices) return card;
    const defaults = LOCAL_MARKETING_SERVICES.find((service) => service.title.toLowerCase() === stripHtml(card.title).trim().toLowerCase());
    return {
      ...card,
      subtitle: card.subtitle || defaults?.subtitle,
      deliverablesTitle: card.deliverablesTitle || 'Core focus:',
      deliverables: card.deliverables?.length ? card.deliverables : defaults?.deliverables || [],
    };
  });
  const heading = isLandingServices ? (
    <div className="local-landing-services-heading">
      {renderSectionHeading(section, { className: 'heading-container-sm' })}
      <a className="local-landing-services-button" href={section.buttonUrl || landingFormUrl}>
        {section.buttonText || 'Request My Strategy Call'}<span aria-hidden="true">↗</span>
      </a>
    </div>
  ) : renderSectionHeading(section, { className: 'heading-container-sm' });
  const cardLayout = getCardLayout(section);
  const cardColumns = getCardColumns(section);
  const showNumbers = Boolean(section.cardNumbering || cardLayout === 'service_grid');
  const cardCount = Math.min(cards.length, 3);
  const hasBottomContent = hasRichText(section.cardBottomContent);
  const technicalTaskColumns = (section.technicalTaskColumns || []).filter((column) => hasPlainText(column?.heading));
  const technicalTaskRows = (section.technicalTaskRows || []).filter((row) =>
    technicalTaskColumns.length > 0
      ? (Array.isArray(row?.cells) && row.cells.some(hasPlainText))
      : hasPlainText(row?.label) || hasPlainText(row?.value));
  const hasTechnicalTask = technicalTaskRows.length > 0 || hasRichText(section.technicalTaskContent);
  const hasCardCta = hasPlainText(section.cardCtaButtonText);
  const serviceScopeCta = getServiceScopeCta(section);
  const hasServiceScopeCta = cardLayout === 'service_scope' && [
    serviceScopeCta.title,
    serviceScopeCta.text,
    serviceScopeCta.buttonText,
  ].some(hasPlainText);
  const cardTitlePosition = ['left', 'right'].includes(section.cardTitlePosition)
    ? section.cardTitlePosition
    : 'center';

  if (!heading && !cards.length && !hasBottomContent && !hasServiceScopeCta && !hasCardCta && !hasTechnicalTask) return null;

  return (
    <SectionShell
      section={section}
      baseClass={`ppc-strategy-section flexible-cards flexible-cards-layout-${cardLayout} ${styles.localSeoServiceSection || ''}`}
    >
      <SectionHeadingLayout
        section={isLandingServices ? { ...section, headingPosition: 'top' } : section}
        heading={heading}
      >
        {cards.length > 0 && (
          <MobileCarousel
            itemCount={cards.length}
            className={classNames(
              'why-choose-ppc-box-wrapper flexible-card-grid',
              `flexible-card-layout-${cardLayout}`,
              `flexible-card-columns-${cardColumns}`,
              `flexible-card-count-${cardCount}`,
              `flexible-card-title-position-${cardTitlePosition}`,
              showNumbers && 'flexible-card-has-numbers',
            )}
            ariaLabel={section.title ? stripHtml(section.title) : 'Cards'}
          >
            {cards.map((card, index) => (
              <Fragment key={card.id || index}>
                <div
                  className={classNames(
                    'why-choose-ppc-box white-box flexible-card',
                    sanitizeClassNames(card.customClass),
                  )}
                >
                  <div className='flexi-card-top-icon-title'>
                    {hasImage(card.image) && (
                      <div
                        className={classNames(
                          card.imageStyle === 'banner' && 'image-wrapper',
                          'flexible-card-image',
                          card.imageStyle === 'banner'
                            ? styles.flexibleCardImageBanner
                            : styles.flexibleCardImageIcon,
                        )}
                      >
                        <img src={getImageUrl(card.image)} alt={card.imageAlt || ''} />
                      </div>
                    )}

                    {cardLayout === 'agency_features' && hasPlainText(card.badge) && (
                      <span className="flexible-card-badge">{card.badge}</span>
                    )}

                  </div>

                  {cardLayout === 'service_scope' && hasPlainText(card.badge) && (
                    <span className="flexible-service-scope-badge">{card.badge}</span>
                  )}

                  {cardLayout === 'agency_workflow' && (
                    <span className="flexible-card-workflow-number" aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  )}

                  {cardLayout === 'ghost_grid' && (
                    <span className="ds-grow__num">{String(index + 1).padStart(2, '0')}</span>
                  )}

                  {showNumbers && cardLayout !== 'ghost_grid' && (
                    <div className={`circle-number ${styles.circleNumbercount}`}>
                      <h3>{String(index + 1).padStart(2, '0')}</h3>
                    </div>
                  )}

                  {isLandingServices ? (
                    <div className="local-landing-service-title">
                      {renderCardTitle(card.title)}
                      {hasPlainText(card.subtitle) && <small>{card.subtitle}</small>}
                    </div>
                  ) : renderCardTitle(card.title)}
                  {isLandingServices && (
                    <div className="local-landing-service-description">
                      {renderRichText(card.body, 'disc')}
                      {card.deliverables.length > 0 && <div className="local-landing-service-focus">
                        <strong>{card.deliverablesTitle}</strong>
                        <ul>{card.deliverables.filter(hasPlainText).map((item) => <li key={item}>{item}</li>)}</ul>
                      </div>}
                    </div>
                  )}
                  {cardLayout === 'service_scope' && hasPlainText(card.subtitle) && (
                    <span className="flexible-service-scope-subtitle">{card.subtitle}</span>
                  )}
                  {!isLandingServices && renderRichText(
                    card.body,
                    cardLayout === 'agency_workflow'
                      ? 'workflow-card-description'
                      : cardLayout === 'service_scope'
                        ? 'service-scope-description'
                        : 'disc',
                  )}

                  {cardLayout === 'service_scope' &&
                    (hasPlainText(card.deliverablesTitle) || card.deliverables?.length > 0) && (
                      <div className="flexible-service-scope-deliverables">
                        {hasPlainText(card.deliverablesTitle) && <p>{card.deliverablesTitle}</p>}
                        {card.deliverables?.length > 0 && (
                          <ul>
                            {card.deliverables.filter(hasPlainText).map((item, deliverableIndex) => (
                              <li key={`${card.id || index}-deliverable-${deliverableIndex}`}>{item}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}

                  {cardLayout === 'agency_workflow' &&
                    (hasPlainText(card.calloutTitle) || hasPlainText(card.calloutBody)) && (
                      <div className="flexible-card-workflow-callout">
                        {hasPlainText(card.calloutTitle) && <strong>{card.calloutTitle}</strong>}
                        {hasPlainText(card.calloutBody) && <p>{card.calloutBody}</p>}
                      </div>
                    )}

                  {['agency_features', 'agency_workflow'].includes(cardLayout) &&
                    (hasPlainText(card.footerLabel) || hasPlainText(card.linkUrl)) && (
                      card.linkUrl ? (
                        <a
                          className={classNames('flexible-card-footer', cardLayout === 'agency_workflow' && styles.workflowCardLink)}
                          href={card.linkUrl}
                          aria-label={stripHtml(card.footerLabel || card.title || 'View details')}
                        >
                          <span>{card.footerLabel || 'Learn more'}</span>
                          <span className="flexible-card-footer-arrow" aria-hidden="true">↗</span>
                        </a>
                      ) : (
                        <div className="flexible-card-footer">
                          <span>{card.footerLabel}</span>
                        </div>
                      )
                    )}

                  {cardLayout === 'service_scope' &&
                    (hasPlainText(card.footerLabel) || hasPlainText(card.footerMeta)) && (
                      <div className="flexible-service-scope-footer">
                        {/<[a-z][\s\S]*>/i.test(card.footerLabel || '') ? (
                          <span dangerouslySetInnerHTML={{ __html: card.footerLabel }} />
                        ) : card.linkUrl ? (
                          <a href={card.linkUrl}>{card.footerLabel || 'Learn more'}</a>
                        ) : (
                          <span>{card.footerLabel}</span>
                        )}
                        {hasPlainText(card.footerMeta) && <small dangerouslySetInnerHTML={{ __html: card.footerMeta }} />}
                      </div>
                    )}
                </div>

                {cardLayout === 'process_flow' && index < cards.length - 1 && (
                  <div className="ds-approach__arrow" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </div>
                )}
              </Fragment>
            ))}
          </MobileCarousel>
        )}

        {hasServiceScopeCta && (
          <div className="flexible-service-scope-cta">
            <span className="flexible-service-scope-cta-icon" aria-hidden="true">+</span>
            <div className="flexible-service-scope-cta-copy">
              {hasPlainText(serviceScopeCta.title) && <h3>{serviceScopeCta.title}</h3>}
              {hasPlainText(serviceScopeCta.text) && <p>{serviceScopeCta.text}</p>}
            </div>
            {hasPlainText(serviceScopeCta.buttonText) && (
              <a href={serviceScopeCta.buttonUrl || '/contact'}>
                {serviceScopeCta.buttonText}
                <span aria-hidden="true">→</span>
              </a>
            )}
          </div>
        )}
        {cardLayout !== 'service_scope' &&
          renderRichText(section.cardBottomContent, 'flexible-card-bottom-content')}
        {technicalTaskRows.length > 0 && (
          <aside className="flexible-technical-task flexible-cards-technical-task">
            <h3><span className="flexible-technical-task-icon" aria-hidden="true">⚙</span>{section.technicalTaskTitle || 'Illustrative technical task'}</h3>
            <table><thead><tr>{(technicalTaskColumns.length > 0 ? technicalTaskColumns : [{ heading: 'Element' }, { heading: 'Example' }]).map((column, index) => <th key={column.id || index} dangerouslySetInnerHTML={{ __html: column.heading }} />)}</tr></thead><tbody>{technicalTaskRows.map((row, index) => <tr key={row.id || index}>{technicalTaskColumns.length > 0 ? technicalTaskColumns.map((column, columnIndex) => <td key={column.id || columnIndex} dangerouslySetInnerHTML={{ __html: row.cells?.[columnIndex] || '' }} />) : <><th dangerouslySetInnerHTML={{ __html: row.label || '' }} /><td dangerouslySetInnerHTML={{ __html: row.value || '' }} /></>}</tr>)}</tbody></table>
          </aside>
        )}
        {hasRichText(section.technicalTaskContent) && (
          <aside className="flexible-technical-task flexible-technical-task-editor flexible-cards-technical-task-editor">
            <div dangerouslySetInnerHTML={{ __html: section.technicalTaskContent }} />
          </aside>
        )}
        {hasCardCta && (
          <div className={`main-btn-all more-news-btn ${styles.cardSectionCta}`}>
            <a className="awesome-btn" href={section.cardCtaButtonUrl?.trim() || '/contact'}>
              <span className="btn-text">{section.cardCtaButtonText}</span>
              <span className="btn-icon" aria-hidden="true"><ArrowIcon /></span>
            </a>
          </div>
        )}
      </SectionHeadingLayout>
    </SectionShell>
  );
};

// const ComparisonStatusIcon = ({ positive = false, large = false }) => (
//   <span
//     className={classNames(
//       'flexible-comparison-status-icon',
//       positive && 'is-positive',
//       large && 'is-large',
//     )}
//     aria-hidden="true"
//   >
//     {positive ? '✓' : '×'}
//   </span>
// );

const ComparisonStatusIcon = ({ positive = false, large = false, icon = '', alt = '' }) => (
  <span
    className={classNames(
      'flexible-comparison-status-icon',
      positive && 'is-positive',
      large && 'is-large',
    )}
    aria-hidden="true"
  >
    <img src={getImageUrl(icon) || (positive ? '/images/check.png' : '/images/cross.png')} alt={alt} />
  </span>
);

const ComparisonColumn = ({ section, side, positive }) => {
  const prefix = `comparison${side}`;
  const items = (section[`${prefix}Items`] || []).filter(
    (item) => hasRichText(item?.title) || hasRichText(item?.body),
  );
  const title = section[`${prefix}Title`];
  const subtitle = section[`${prefix}Subtitle`];
  const badge = section[`${prefix}Badge`];
  const result = section[`${prefix}Result`];
  const resultDetail = section[`${prefix}ResultDetail`];
  const columnIcon = section[`${prefix}Icon`];
  const columnIconAlt = section[`${prefix}IconAlt`] || `${side} comparison icon`;
  const showButton = positive && hasPlainText(section.comparisonButtonText);

  return (
    <article
      className={classNames(
        'flexible-comparison-column',
        positive ? 'is-positive' : 'is-negative',
      )}
    >
      <header className="flexible-comparison-column-header">
        <ComparisonStatusIcon positive={positive} large icon={columnIcon} alt={columnIconAlt} />
        <div className="flexible-comparison-column-heading">
          {hasRichText(title) && <h3 dangerouslySetInnerHTML={{ __html: title }} />}
          {hasPlainText(subtitle) && <p>{subtitle}</p>}
        </div>
        {hasPlainText(badge) && <span className="flexible-comparison-badge">{badge}</span>}
      </header>

      {items.length > 0 && (
        <div className="flexible-comparison-items">
          {items.map((item, index) => (
            <div className="flexible-comparison-item" key={item.id || `${side}-${index}`}>
              <ComparisonStatusIcon
                positive={positive}
                icon={item.icon}
                alt={item.iconAlt || `${side} row icon`}
              />
              <div>
                {renderCardTitle(item.title)}
                {renderRichText(item.body)}
              </div>
            </div>
          ))}
        </div>
      )}

      {(hasPlainText(result) || hasPlainText(resultDetail) || showButton) && (
        <footer className="flexible-comparison-column-footer">
          <div>
            {hasPlainText(result) && <strong>{result}</strong>}
            {hasPlainText(resultDetail) && <small>{resultDetail}</small>}
          </div>
          {showButton && (
            <a href={section.comparisonButtonUrl || '/contact'}>
              {section.comparisonButtonText}
              <span aria-hidden="true">→</span>
            </a>
          )}
        </footer>
      )}
    </article>
  );
};

const ComparisonSection = ({ section }) => {
  const heading = renderSectionHeading(section, { className: 'heading-container-sm' });
  const leftItems = section.comparisonLeftItems || [];
  const rightItems = section.comparisonRightItems || [];
  const hasColumns = [
    section.comparisonLeftTitle,
    section.comparisonRightTitle,
    ...leftItems.flatMap((item) => [item?.title, item?.body]),
    ...rightItems.flatMap((item) => [item?.title, item?.body]),
  ].some(hasDisplayContent);
  const hasContact = [
    section.comparisonContactTitle,
    section.comparisonPhone,
    section.comparisonEmail,
  ].some(hasPlainText);
  const phoneHref = String(section.comparisonPhone || '').replace(/[^+\d]/g, '');

  if (!heading && !hasColumns && !hasContact) return null;

  return (
    <SectionShell section={section} baseClass="flexible-comparison-section">
      {heading}
      {hasColumns && (
        <div className="flexible-comparison-grid">
          <ComparisonColumn section={section} side="Left" positive={false} />
          <ComparisonColumn section={section} side="Right" positive />
        </div>
      )}
      {hasContact && (
        <div className="flexible-comparison-contact">
          {hasPlainText(section.comparisonContactTitle) && (
            <strong>{section.comparisonContactTitle}</strong>
          )}
          <div className="flexible-comparison-contact-links">
            {hasPlainText(section.comparisonPhone) && (
              <a href={`tel:${phoneHref}`}>
                <span aria-hidden="true">☎</span>
                <span>
                  {hasPlainText(section.comparisonPhoneLabel) && (
                    <small>{section.comparisonPhoneLabel}</small>
                  )}
                  {section.comparisonPhone}
                </span>
              </a>
            )}
            {hasPlainText(section.comparisonEmail) && (
              <a href={`mailto:${section.comparisonEmail}`}>
                <span aria-hidden="true">✉</span>
                <span>
                  {hasPlainText(section.comparisonEmailLabel) && (
                    <small>{section.comparisonEmailLabel}</small>
                  )}
                  {section.comparisonEmail}
                </span>
              </a>
            )}
          </div>
        </div>
      )}
    </SectionShell>
  );
};

const ExpertiseSlaSection = ({ section }) => {
  const benchmarks = (section.slaBenchmarks || []).filter(
    (item) => hasPlainText(item?.label) || hasPlainText(item?.value)
      || (item?.showProgress === false && hasPlainText(item?.replacementText)),
  );
  const expertiseItems = (section.cards || []).filter(hasCardContent);
  const hasIntro = hasRichText(section.title) || hasRichText(section.subtitle) || hasRichText(section.body);
  const hasPanel = benchmarks.length > 0 || [
    section.slaPanelTitle,
    section.slaBadge,
    section.slaButtonText,
  ].some(hasPlainText);
  const taskRows = (section.technicalTaskRows || []).filter((row) => hasPlainText(row?.label) || hasPlainText(row?.value));
  const hasTechnicalTask = (section.technicalTaskMode === 'editor' && hasRichText(section.technicalTaskContent)) || taskRows.length > 0;

  if (!hasIntro && !hasPanel && !expertiseItems.length && !hasTechnicalTask) return null;

  return (
    <SectionShell section={section} baseClass="flexible-expertise-sla-section">
      <div className="flexible-expertise-sla-grid">
        <div className={classNames(
          'flexible-expertise-sla-left',
          benchmarks.some((benchmark) => benchmark.showProgress !== false)
            ? 'with-progressbar'
            : 'without-progressbar',
        )}>
          {renderTitle(section.title)}
          {renderRichText(section.subtitle, 'flexible-expertise-sla-subtitle')}
          {renderRichText(section.body, 'flexible-expertise-sla-intro')}

          {hasPanel && (
            <div className="flexible-sla-panel">
              <div className="flexible-sla-panel-header">
                {hasPlainText(section.slaPanelTitle) && <h3>{section.slaPanelTitle}</h3>}
                {hasPlainText(section.slaBadge) && <span>{section.slaBadge}</span>}
              </div>
              {benchmarks.length > 0 && (
                <div className="flexible-sla-benchmarks">
                  {benchmarks.map((benchmark, index) => {
                    const progress = Math.min(100, Math.max(0, Number(benchmark.progress) || 0));
                    const color = ['orange', 'yellow', 'green', 'navy'].includes(benchmark.color)
                      ? benchmark.color
                      : 'orange';

                    return (
                      <div className="flexible-sla-benchmark" key={benchmark.id || index}>
                        <div>
                          <span>{benchmark.label}</span>
                          <strong>{benchmark.value}</strong>
                        </div>
                        {benchmark.showProgress !== false ? (
                          <span className="flexible-sla-track" aria-hidden="true">
                            <span
                              className={`flexible-sla-progress is-${color}`}
                              style={{ width: `${progress}%` }}
                            />
                          </span>
                        ) : hasPlainText(benchmark.replacementText) ? (
                          <p className={styles.slaReplacementText}>{benchmark.replacementText}</p>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              )}
              {hasPlainText(section.slaButtonText) && (
                <a className="flexible-sla-button" href={section.slaButtonUrl || '/contact'}>
                  <span>{section.slaButtonText}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          )}
        </div>

        <div className="flexible-expertise-sla-right">
        {expertiseItems.length > 0 && (
          <div className="flexible-expertise-list">
            {expertiseItems.map((item, index) => (
              <article className="flexible-expertise-item" key={item.id || index}>
                <div className="flexible-expertise-item-index">
                  {hasImage(item.image) ? (
                    <span className="flexible-expertise-item-icon">
                      <img src={getImageUrl(item.image)} alt={item.imageAlt || ''} />
                    </span>
                  ) : (
                    <span className="flexible-expertise-item-icon" aria-hidden="true">+</span>
                  )}
                  <small>{String(index + 1).padStart(2, '0')}</small>
                </div>
                <div>
                  {hasRichText(item.title) && (
                    <h3 dangerouslySetInnerHTML={{ __html: item.title }} />
                  )}
                  {renderRichText(item.body, 'flexible-expertise-item-body')}
                </div>
              </article>
            ))}
          </div>
        )}
        {taskRows.length > 0 && (
          <aside className="flexible-technical-task">
            <h3><span className="flexible-technical-task-icon" aria-hidden="true">⚙</span>{section.technicalTaskTitle || 'Illustrative technical task'}</h3>
            <table><thead><tr><th>Element</th><th>Example</th></tr></thead><tbody>{taskRows.map((row, index) => <tr key={row.id || index}><th dangerouslySetInnerHTML={{ __html: row.label || '' }} /><td dangerouslySetInnerHTML={{ __html: row.value || '' }} /></tr>)}</tbody></table>
          </aside>
        )}
        {hasRichText(section.technicalTaskContent) && (
          <aside className="flexible-technical-task flexible-technical-task-editor">
            <div dangerouslySetInnerHTML={{ __html: section.technicalTaskContent }} />
          </aside>
        )}
        </div>
      </div>
    </SectionShell>
  );
};

const SubscriptionPlansSection = ({ section }) => {
  const plans = (section.cards || []).filter(
    (plan) =>
      hasRichText(plan?.title) ||
      hasRichText(plan?.body) ||
      hasPlainText(plan?.idealFor) ||
      hasRichText(plan?.planAdditionalContent) ||
      (Array.isArray(plan?.deliverables) && plan.deliverables.some(hasPlainText)),
  );
  const heading = renderSectionHeading(section, { className: 'heading-container-sm' });

  if (!heading && !plans.length && !hasRichText(section.cardBottomContent)) return null;

  return (
    <SectionShell section={section} baseClass="flexible-subscription-plans-section">
      {heading}
      {plans.length > 0 && (
        <div className="flexible-subscription-plan-grid">
          {plans.map((plan, index) => (
            <article
              className={classNames(
                'flexible-subscription-plan',
                plan.featured && 'is-featured',
              )}
              key={plan.id || index}
            >
              {hasPlainText(plan.badge) && (
                <span className="flexible-subscription-plan-badge">
                  {plan.badge}
                </span>
              )}
              {renderCardTitle(plan.title, 'flexible-subscription-plan-title')}
              {hasRichText(plan.body) && (
                <div className="flexible-subscription-plan-description">
                  {hasPlainText(plan.planDescriptionTitle) && <p><b>{plan.planDescriptionTitle}</b></p>}
                  {renderRichText(plan.body)}
                </div>
              )}

              {hasPlainText(plan.idealFor) && (
                <div className="flexible-subscription-plan-ideal">
                  <strong>{plan.idealForLabel || 'Ideal For:'}</strong>
                  {/<[^>]+>/.test(plan.idealFor) ? renderRichText(plan.idealFor) : <p>{plan.idealFor}</p>}
                </div>
              )}

              {plan.deliverables?.some(hasPlainText) && (
                <div className="flexible-subscription-plan-capabilities">
                  <h3>{plan.includedSupportTitle || 'Included Support:'}</h3>
                  <ul>
                    {plan.deliverables.filter(hasPlainText).map((capability, capabilityIndex) => (
                      <li key={`${plan.id || index}-capability-${capabilityIndex}`}>
                        <span aria-hidden="true">✓</span>
                        {capability}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {hasRichText(plan.planAdditionalContent) && (
                <div className="flexible-subscription-plan-additional">
                  {hasPlainText(plan.planBenefitTitle) ? (
                    <div className="flexible-subscription-plan-additional-content">
                      <div className="flexible-subscription-plan-description-bottom">
                        <b><span className="top-text-bold">{plan.planBenefitTitle}</span></b>
                        {renderRichText(plan.planAdditionalContent, classNames('bottom-para-text', styles.planBenefitBody))}
                      </div>
                    </div>
                  ) : renderRichText(plan.planAdditionalContent, 'flexible-subscription-plan-additional-content')}
                </div>
              )}

              <div className="flexible-subscription-plan-footer">
                {hasPlainText(plan.planButtonText) && (
                  <a href={plan.planButtonUrl || '/contact'}>
                    {plan.planButtonText}
                    <span aria-hidden="true">→</span>
                  </a>
                )}
                {hasPlainText(plan.planFooterNote) && <small>{plan.planFooterNote}</small>}
              </div>
            </article>
          ))}
        </div>
      )}
      {renderRichText(section.cardBottomContent, classNames(
        'flexible-subscription-plans-bottom-text',
        styles.subscriptionPlansBottomText,
      ))}
    </SectionShell>
  );
};

const StatisticsSection = ({ section }) => {
  const metrics = (section.statisticsMetrics || []).filter(
    (metric) => hasPlainText(metric?.value) || hasPlainText(metric?.label),
  );
  const heading = renderSectionHeading(section, { className: 'heading-container-sm' });

  if (
    !heading &&
    !metrics.length &&
    !hasPlainText(section.statisticsChartTitle) &&
    !hasImage(section.statisticsChart)
  ) return null;

  return (
    <SectionShell section={section} baseClass={styles.statisticsSection}>
      {heading}
      <div
        className={classNames(
          styles.statisticsLayout,
          (hasPlainText(section.statisticsChartTitle) || hasImage(section.statisticsChart)) &&
          styles.statisticsWithChart,
        )}
      >
        {metrics.length > 0 && (
          <div className={styles.statisticsMetrics}>
            {metrics.map((metric, index) => (
              <div className={styles.statisticsMetricCard} key={metric.id || `${metric.value}-${index}`}>
                {hasPlainText(metric.value) && <strong>{metric.value}</strong>}
                {hasPlainText(metric.label) && <span>{metric.label}</span>}
                {metric.detail && <small>{metric.detail}</small>}
              </div>
            ))}
          </div>
        )}
        {(hasPlainText(section.statisticsChartTitle) || hasImage(section.statisticsChart)) && (
          <div className={styles.statisticsChart}>
            {hasPlainText(section.statisticsChartTitle) && <h3>{section.statisticsChartTitle}</h3>}
            {hasImage(section.statisticsChart) && (
              <img src={getImageUrl(section.statisticsChart)} alt={section.statisticsChartAlt || ''} />
            )}
          </div>
        )}
      </div>
    </SectionShell>
  );
};

const TestimonialSection = ({ section }) => {
  if ((section.customClass || '').split(/\s+/).includes('local-landing-reviews')) {
    return (
      <SectionShell section={section} baseClass="flexible-testimonial-cards-section">
        {renderSectionHeading(section, { className: 'heading-container-sm' })}
        <LandingTestimonials testimonials={section.testimonials || []} />
      </SectionShell>
    );
  }
  if (section.testimonialLayout === 'cards') {
    const testimonials = (section.testimonials || []).filter(
      (item) => hasRichText(item?.quote) || hasPlainText(item?.author),
    );
    const heading = renderSectionHeading(section, { className: 'heading-container-sm' });

    if (!heading && !testimonials.length) return null;

    return (
      <SectionShell section={section} baseClass="flexible-testimonial-cards-section">
        {heading}
        {testimonials.length > 0 && (
          <MobileCarousel
            itemCount={testimonials.length}
            className="flexible-testimonial-card-grid"
            ariaLabel="Customer testimonials"
          >
            {testimonials.map((testimonial, index) => {
              const rating = Math.min(5, Math.max(1, Number(testimonial.rating) || 5));
              const initials = String(testimonial.author || '')
                .split(/\s+/)
                .filter(Boolean)
                .slice(0, 2)
                .map((part) => part.charAt(0).toUpperCase())
                .join('');

              return (
                <figure className="flexible-testimonial-list-card" key={testimonial.id || index}>
                  <div className="flexible-testimonial-card-topline">
                    <span className="flexible-testimonial-stars" aria-label={`${rating} out of 5 stars`}>
                      {'★'.repeat(rating)}
                    </span>
                    {hasPlainText(testimonial.metric) && (
                      <span className="flexible-testimonial-metric">{testimonial.metric}</span>
                    )}
                  </div>
                  <span className="flexible-testimonial-card-quote-mark" aria-hidden="true">“</span>
                  <blockquote>
                    {renderRichText(testimonial.quote, 'flexible-testimonial-card-quote')}
                  </blockquote>
                  <figcaption className="flexible-testimonial-card-author">
                    {hasImage(testimonial.image) ? (
                      <img src={getImageUrl(testimonial.image)} alt={testimonial.imageAlt || ''} />
                    ) : (
                      <span className="flexible-testimonial-initials" aria-hidden="true">
                        {initials || '—'}
                      </span>
                    )}
                    <div>
                      {hasPlainText(testimonial.author) && <strong>{testimonial.author}</strong>}
                      {(hasPlainText(testimonial.role) || hasPlainText(testimonial.company)) && (
                        <span>
                          {testimonial.role}
                          {testimonial.role && testimonial.company ? ', ' : ''}
                          {testimonial.company && <em>{testimonial.company}</em>}
                        </span>
                      )}
                      {hasPlainText(testimonial.industry) && <small>{testimonial.industry}</small>}
                    </div>
                  </figcaption>
                </figure>
              );
            })}
          </MobileCarousel>
        )}
      </SectionShell>
    );
  }

  if (!hasRichText(section.testimonialQuote) && !hasPlainText(section.testimonialAuthor)) {
    return null;
  }

  return (
    <SectionShell section={section} baseClass={styles.testimonialSection}>
      <figure className={styles.testimonialCard}>
        <span className={styles.testimonialQuoteMark} aria-hidden="true">“</span>
        {renderRichText(section.testimonialQuote, styles.testimonialQuote)}
        {(hasImage(section.testimonialImage) ||
          hasPlainText(section.testimonialAuthor) ||
          hasPlainText(section.testimonialRole)) && (
            <figcaption className={styles.testimonialAuthor}>
              {hasImage(section.testimonialImage) && (
                <img src={getImageUrl(section.testimonialImage)} alt={section.testimonialImageAlt || ''} />
              )}
              {(hasPlainText(section.testimonialAuthor) || hasPlainText(section.testimonialRole)) && (
                <div>
                  {hasPlainText(section.testimonialAuthor) && <strong>{section.testimonialAuthor}</strong>}
                  {hasPlainText(section.testimonialRole) && <span>{section.testimonialRole}</span>}
                </div>
              )}
            </figcaption>
          )}
      </figure>
    </SectionShell>
  );
};

const getFirstSectionImage = (pageData) => {
  for (const section of pageData?.sections || []) {
    if (section?.image) return section.image;
    const cardImage = (section?.cards || []).find((card) => card?.image)?.image;
    if (cardImage) return cardImage;
  }
  return '';
};

const getCaseStudyCard = (page) => {
  const pageData = parseFlexiblePageContent(page?.content);
  const cardData = pageData?.listingCard || {};
  const excerpt = String(
    cardData.excerpt || (pageData ? getFlexiblePageText(pageData) : ''),
  ).trim();

  return {
    id: page.id,
    title: page.title || '',
    slug: page.slug || '',
    category: String(cardData.category || 'Case Study').trim(),
    excerpt: stripHtml(excerpt).slice(0, 220),
    image: cardData.image || getFirstSectionImage(pageData),
    imageAlt: cardData.imageAlt || page.title || '',
    metrics: Array.isArray(cardData.metrics)
      ? cardData.metrics.filter((metric) => metric?.value || metric?.label).slice(0, 3)
      : [],
    priority: Number(page.priority) || Number.MAX_SAFE_INTEGER,
  };
};

const CaseStudyGridSection = ({ section, childPages }) => {
  const [activeCategory, setActiveCategory] = useState('all');
  const cards = (Array.isArray(childPages) ? childPages : [])
    .map(getCaseStudyCard)
    .filter((card) => card.slug && card.title)
    .sort((a, b) => a.priority - b.priority || a.title.localeCompare(b.title));
  const categories = [...new Set(cards.map((card) => card.category).filter(Boolean))];
  const visibleCards = activeCategory === 'all'
    ? cards
    : cards.filter((card) => card.category === activeCategory);
  const heading = renderSectionHeading(section, { className: 'heading-container-sm' });
  const buttonText = section.caseStudyButtonText || 'View Case Study';
  const closing = section.type === 'closing';
  return (
    <SectionShell section={section} baseClass={styles.caseStudySection}>
      {heading}

      {section.caseStudyShowFilters !== false && cards.length > 0 && (
        <div className={styles.caseStudyFilters} aria-label="Filter case studies">
          <button
            type="button"
            className={activeCategory === 'all' ? styles.activeFilter : ''}
            onClick={() => setActiveCategory('all')}
          >
            All
          </button>
          {categories.map((category) => (
            <button
              type="button"
              key={category}
              className={activeCategory === category ? styles.activeFilter : ''}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      )}

      {visibleCards.length > 0 ? (
        <div className={styles.caseStudyGrid}>
          {visibleCards.map((card) => (
            <article className={styles.caseStudyCard} key={card.id}>
              <div className={styles.caseStudyCardContent}>
                {card.category && (
                  <span className={styles.caseStudyCategory}>{card.category}</span>
                )}
                <h3>{card.title}</h3>
                {card.excerpt && <p>{card.excerpt}</p>}
                {card.metrics.length > 0 && (
                  <div className={styles.caseStudyMetrics}>
                    {card.metrics.map((metric, index) => (
                      <span key={`${card.id}-metric-${index}`}>
                        <strong>{metric.value}</strong>{' '}
                        {metric.label}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <div className={styles.caseStudyImageBtn}>
                {card.image && (
                  <div className={styles.caseStudyImage}>
                    <img src={getImageUrl(card.image)} alt={card.imageAlt} />
                  </div>
                )}

                <Link className={styles.caseStudyLink} to={`/${card.slug}`}>
                  <span>{buttonText}</span>
                  <span className={styles.caseStudyLinkIcon} aria-hidden="true">
                    <ArrowIcon />
                  </span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className={styles.caseStudyEmpty}>
          {section.caseStudyEmptyText || 'No case studies are available yet.'}
        </p>
      )}
    </SectionShell>
  );
};

const TabsSection = ({ section }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabs = (section.tabs || []).filter(hasCardContent);
  const activeTab = tabs[activeIndex] || tabs[0];
  const heading = renderSectionHeading(section);

  if (!heading && !tabs.length) return null;

  return (
    <SectionShell section={section} baseClass="seo-comprehensive-section flexible-tabs">
      <SectionHeadingLayout section={section} heading={heading}>
        {tabs.length > 0 && (
          <div className="seo-services-tab-wrapper">
            <nav className="seo-services-nav">
              <div className="nav nav-tabs seo-service-nav-tabs" role="tablist">
                {tabs.map((tab, index) => (
                  <button
                    className={classNames('nav-link', activeIndex === index && 'active')}
                    type="button"
                    role="tab"
                    key={tab.id}
                    onClick={() => setActiveIndex(index)}
                  >
                    {String(tab.title || '').replace(/<[^>]*>/g, '') || `Tab ${index + 1}`}
                  </button>
                ))}
              </div>
            </nav>
            <div className="tab-content seo-service-tab-content">
              <div className="tab-pane fade show active">
                <div className="seo-service-tab-inner-box-wrapper">
                  <div
                    className={classNames(
                      'left-content-td seo-inner-tab-content-left',
                      sanitizeClassNames(activeTab.customClass),
                    )}
                  >
                    {renderRichText(activeTab.body, 'disp-blk disc')}
                  </div>
                  {hasImage(activeTab.image) && (
                    <div className="ryt-content-td seo-inner-tab-content-right">
                      <div className="image-wrapper">
                        <img src={getImageUrl(activeTab.image)} alt={activeTab.imageAlt || ''} />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </SectionHeadingLayout>
    </SectionShell>
  );
};

const SpecialistTabsSection = ({ section }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const specialists = (section.tabs || []).filter(hasCardContent);
  const activeSpecialist = specialists[activeIndex] || specialists[0];
  const heading = renderSectionHeading(section, { className: 'heading-container-sm' });

  useEffect(() => {
    if (activeIndex >= specialists.length) setActiveIndex(0);
  }, [activeIndex, specialists.length]);

  if (!heading && !specialists.length) return null;

  return (
    <SectionShell section={section} baseClass="flexible-specialist-tabs-section">
      {heading}
      {specialists.length > 0 && (
        <>
          <div className="flexible-specialist-tab-list" role="tablist">
            {specialists.map((specialist, index) => (
              <button
                className={classNames(
                  'flexible-specialist-tab',
                  activeIndex === index && 'is-active',
                )}
                type="button"
                role="tab"
                aria-selected={activeIndex === index}
                key={specialist.id || index}
                onClick={() => setActiveIndex(index)}
              >
                <span className="flexible-specialist-tab-topline">
                  {hasImage(specialist.image) ? (
                    <span className="flexible-specialist-icon">
                      <img src={getImageUrl(specialist.image)} alt={specialist.imageAlt || ''} />
                    </span>
                  ) : (
                    <span className="flexible-specialist-icon" aria-hidden="true">•</span>
                  )}
                  <span className="flexible-specialist-active-dot" aria-hidden="true" />
                </span>
                <strong>{stripHtml(specialist.title) || `Specialist ${index + 1}`}</strong>
                {hasPlainText(specialist.subtitle) && <small>{specialist.subtitle}</small>}
              </button>
            ))}
          </div>

          {activeSpecialist && (
            <div className="flexible-specialist-scope" role="tabpanel">
              <span className="flexible-specialist-scope-icon" aria-hidden="true">
                ⚙
              </span>
              <div className="flexible-specialist-scope-copy">
                <h3>
                  {stripHtml(section.specialistScopeLabel)} {' '}
                  <span> {stripHtml(activeSpecialist.scopeTitle) || stripHtml(activeSpecialist.title) || `Specialist ${activeIndex + 1}`}</span>
                </h3>
                {renderRichText(activeSpecialist.body, 'flexible-specialist-scope-body')}
              </div>
              {hasPlainText(activeSpecialist.footerMeta) && (
                <span className="flexible-specialist-experience">
                  {activeSpecialist.footerMeta}
                </span>
              )}
            </div>
          )}
        </>
      )}
    </SectionShell>
  );
};

const FaqSection = ({ section }) => {
  const [openFaq, setOpenFaq] = useState(0);
  const faqs = (section.faqs || []).filter(hasFaqContent);
  const heading = renderSectionHeading(section);

  if (!heading && !faqs.length) return null;

  return (
    <SectionShell section={section} baseClass="faq-section-seo flexible-faq">
      <div className="bottom-blog-form faq-section">
        <div className="faq-outer-wrapper">
          <SectionHeadingLayout
            section={section}
            heading={
              heading || (
                <div className="heading-wrapper text-center">
                  <h2>Frequently Asked Questions</h2>
                </div>
              )
            }
          >
            <div className="accordion faq-inner">
              {faqs.map((item, index) => (
                <div
                  key={item.id}
                  className={classNames('card faq-card-box', sanitizeClassNames(item.customClass))}
                >
                  <div className="card-header faq-head">
                    <h3 className="mb-0">
                      <button
                        className="btn btn-link btn-block faq-btn"
                        type="button"
                        onClick={() => setOpenFaq(openFaq === index ? null : index)}
                        aria-expanded={openFaq === index}
                      >
                        {item.question}
                        <FaqArrowIcon />
                      </button>
                    </h3>
                  </div>
                  {openFaq === index && (
                    <div className="collapse show">
                      <div className="card-body">
                        {/<\/?[a-z][^>]*>/i.test(item.answer)
                          ? renderRichText(item.answer)
                          : item.answer}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </SectionHeadingLayout>
        </div>
      </div>
    </SectionShell>
  );
};

const CtaSection = ({ section }) => {
  const hasButton = hasPlainText(section.buttonText);
  const heading = hasRichText(section.title) ? (
    <div className="rank-higher-heading-blk rank-block heading-wrapper text-center">
      {renderTitle(section.title)}
    </div>
  ) : null;

  if (!heading && !hasRichText(section.body) && !hasButton) return null;

  return (
    <SectionShell section={section} baseClass="rank-higher-section flexible-cta">
      <div className="rank-higher-wrapper">
        <SectionHeadingLayout
          section={section}
          heading={heading}
        >
          {hasRichText(section.body) && (
            <div className="rank-higher-inner-content flexible-cta-content">
              <div className="rank-higher-content rank-block">
                {renderRichText(section.body)}
              </div>
            </div>
          )}
        </SectionHeadingLayout>
        {hasButton && (
          <div className="main-btn-all more-news-btn">
            <a className="awesome-btn grey-border" href={section.buttonUrl || '/contact'}>
              <span className="btn-text">{section.buttonText}</span>
              <span className="btn-icon">
                <ArrowIcon />
              </span>
            </a>
          </div>
        )}
      </div>
    </SectionShell>
  );
};

const CtaBannerSection = ({ section, previewMode = false, settings = {} }) => {
  if ((section.customClass || '').split(/\s+/).includes('local-landing-contact-strip')) {
    const phone = section.contactPhone || settings.contactPhone || '812-987-7007';
    const email = section.contactEmail || settings.contactEmail || 'support@choolidigitalmarketing.com';
    return (
      <SectionShell section={section} baseClass="landing-contact-section">
        <div className="landing-contact-band">
          <div className="landing-contact-heading">{renderTitle(section.title || '<h2>We’d Love To Hear From You</h2>')}</div>
          <a href={`tel:${phone.replace(/[^+0-9]/g, '')}`}>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 20 20 0 0 1-17.7-17.7A2 2 0 0 1 4.1 2h3l2 6-3 2a16 16 0 0 0 8 8l2-3 6 1.9ZM15 2a8 8 0 0 1 7 7M15 6a4 4 0 0 1 3 3" /></svg>
            <span><small>Call Us Now!</small><strong>{phone}</strong></span>
          </a>
          <a href={`mailto:${email}`}>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" /><circle cx="8" cy="11" r=".5" /><circle cx="12" cy="11" r=".5" /><circle cx="16" cy="11" r=".5" /></svg>
            <span><small>Talk to us</small><strong>{email}</strong></span>
          </a>
        </div>
      </SectionShell>
    );
  }
  const hasInlineForm = (section.customClass || '').split(/\s+/).includes('local-landing-dark-cta');
  const hasButton = hasPlainText(section.buttonText);
  const hasContent = hasRichText(section.title) || hasRichText(section.body);
  const hasBannerImage = hasImage(section.image);

  if (!hasContent && !hasButton && !hasBannerImage) return null;

  return (
    <SectionShell section={section} baseClass="flexible-cta-banner-section">
      <div className={classNames(
        'flexible-cta-banner',
        styles.ctaBanner,
        hasBannerImage && styles.ctaBannerWithImage,
      )}>
        {hasContent && (
          <div className={styles.ctaBannerCopy}>
            {hasRichText(section.title) && (
              <div className={styles.ctaBannerTitle} dangerouslySetInnerHTML={{ __html: section.title }} />
            )}
            {renderRichText(section.body, styles.ctaBannerBody)}
          </div>
        )}
        {hasBannerImage && (
          <img className={styles.ctaBannerImage} src={getImageUrl(section.image)} alt={section.imageAlt || ''} />
        )}
        {hasInlineForm ? (
          <LandingLeadForm section={{ buttonText: section.buttonText }} compact previewMode={previewMode} />
        ) : hasButton && (
          <a className={styles.ctaBannerButton} href={section.buttonUrl || '/contact'}>
            <span>{section.buttonText}</span>
            <span className={styles.ctaBannerArrow} aria-hidden="true"><ArrowIcon /></span>
          </a>
        )}
      </div>
    </SectionShell>
  );
};

const IconListSection = ({ section }) => {
  const items = Array.isArray(section.iconItems)
    ? section.iconItems.filter(hasDisplayContent)
    : [];
  const isTwoColumn = section.iconListLayout === 'two_column';
  const isListLeft = section.iconListPosition === 'left';
  const headingPosition = getHeadingPosition(section);
  const isSideHeading = isTwoColumn && headingPosition !== 'top';
  const listClassName = classNames(
    'flexible-icon-list-panel',
    section.iconListBoxed !== false && 'white-box',
  );
  const heading = renderSectionHeading(section, {
    body: isTwoColumn && !isSideHeading ? '' : section.body,
  });

  if (
    !items.length &&
    !hasRichText(section.body) &&
    !hasRichText(section.iconListTitle) &&
    !hasRichText(section.iconListBottomContent) &&
    !heading
  ) return null;

  const listPanel = (
    <div className={listClassName}>
      {renderRichText(section.iconListTitle, 'flexible-icon-list-title')}
      {items.length > 0 && (
        <ul className="seo-benefits-list flexible-icon-list">
          {items.map((item, index) => (
            <li key={`${item}-${index}`}>
              <CheckIcon />
              <span className="list-text">{item}</span>
            </li>
          ))}
        </ul>
      )}
      {renderRichText(section.iconListBottomContent, 'flexible-icon-list-bottom')}
    </div>
  );

  const bodyPanel = hasRichText(section.body) && !isSideHeading ? (
    <div className="flexible-icon-list-body">
      {renderRichText(section.body, 'disp-blk disc')}
    </div>
  ) : null;
  const contentPanel = isTwoColumn && !isSideHeading ? (
    <div
      className={classNames(
        'flexible-icon-list-grid',
        isListLeft && 'flexible-icon-list-grid-reverse',
      )}
    >
      {isListLeft && listPanel}
      {bodyPanel}
      {!isListLeft && listPanel}
    </div>
  ) : (
    listPanel
  );

  return (
    <SectionShell section={section} baseClass="flexible-icon-list-section">
      <SectionHeadingLayout section={section} heading={heading}>
        {contentPanel}
      </SectionHeadingLayout>
    </SectionShell>
  );
};

const RawHtmlSection = ({ section }) => {
  if (!hasRichText(section.rawHtml)) return null;

  return (
    <SectionShell section={section} baseClass="flexible-raw-html">
      <div
        className="flexible-raw-html-content"
        dangerouslySetInnerHTML={{ __html: section.rawHtml }}
      />
    </SectionShell>
  );
};

const CarouselSection = ({ section }) => {
  const cards = (section.cards || []).filter(
    (card) =>
      hasRichText(card.title) ||
      hasRichText(card.body) ||
      hasImage(card.image)
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [itemsPerView, setItemsPerView] = useState(3);
  const trackRef = useRef(null);
  const touchStartX = useRef(null);

  const count = cards.length;
  const maxIndex = Math.max(0, count - itemsPerView);

  // Responsive items per view
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setItemsPerView(1);
      } else if (window.innerWidth < 992) {
        setItemsPerView(2);
      } else {
        setItemsPerView(3);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Autoplay timer
  useEffect(() => {
    if (isPaused || count <= itemsPerView) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 4000);
    return () => clearInterval(interval);
  }, [isPaused, count, itemsPerView, maxIndex]);

  const heading = renderSectionHeading(section);
  if (!heading && !cards.length) return null;

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
      } else {
        setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
      }
    }
    touchStartX.current = null;
  };

  const getTransform = () => {
    const gap = 28;
    return `translateX(calc(-${currentIndex} * ((100% + ${gap}px) / ${itemsPerView})))`;
  };

  return (
    <SectionShell
      section={section}
      baseClass="ds-sec ds-challenges flexible-carousel-section"
    >
      <SectionHeadingLayout section={section} heading={heading}>
        <div
          className="ds-challenges__viewport"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="ds-challenges__track"
            ref={trackRef}
            style={{
              transform: getTransform(),
              transition: 'transform 0.5s ease',
            }}
          >
            {cards.map((card, idx) => (
              <div
                className={classNames(
                  'ds-challenge flexible-carousel-card',
                  sanitizeClassNames(card.customClass)
                )}
                key={card.id || idx}
              >
                {hasImage(card.image) && (
                  <div className="ds-challenge__media">
                    <img
                      src={getImageUrl(card.image)}
                      alt={card.imageAlt || card.title || ''}
                    />
                  </div>
                )}
                <div className="ds-challenge__content">
                  {renderCardTitle(card.title)}
                  {hasRichText(card.body) && (
                    <p dangerouslySetInnerHTML={{ __html: card.body }} />
                  )}
                </div>

              </div>
            ))}
          </div>
        </div>

        {count > itemsPerView && (
          <div className="ds-dots" id="challengeDots">
            {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                className={classNames(
                  'ds-dot',
                  currentIndex === idx && 'ds-dot--active'
                )}
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        )}
      </SectionHeadingLayout>
    </SectionShell>
  );
};

const NumberedStepsSection = ({ section }) => {
  const steps = (section.cards || section.steps || []).filter(
    (item) => hasRichText(item.title) || hasRichText(item.body)
  );
  const isImageLeft = section.imagePosition === 'left';
  const heading = renderSectionHeading(section);

  if (!heading && !steps.length && !hasImage(section.image)) return null;

  return (
    <SectionShell
      section={section}
      baseClass="ds-sec ds-actions-sec flexible-numbered-steps-section"
    >
      <SectionHeadingLayout section={section} heading={heading}>
        <div
          className={classNames(
            'ds-actions-sec__grid flexible-numbered-steps-grid',
            isImageLeft && 'flexible-numbered-steps-grid-reverse'
          )}
        >
          {isImageLeft && hasImage(section.image) && (
            <div className="ds-actions-sec__media">
              <img src={getImageUrl(section.image)} alt={section.imageAlt || ''} />
            </div>
          )}

          <div className="list-main-col">
            <ol className="ds-actions-list">
              {steps.map((step, idx) => (
                <li key={step.id || idx} className={sanitizeClassNames(step.customClass)}>
                  <span className="ds-num">{String(idx + 1).padStart(2, '0')}</span>
                  <div>
                    {hasRichText(step.title) && (
                      <h3 dangerouslySetInnerHTML={{ __html: step.title }} />
                    )}
                    {hasRichText(step.body) && (
                      <p dangerouslySetInnerHTML={{ __html: step.body }} />
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {!isImageLeft && hasImage(section.image) && (
            <div className="ds-actions-sec__media">
              <img src={getImageUrl(section.image)} alt={section.imageAlt || ''} />
            </div>
          )}
        </div>
      </SectionHeadingLayout>
    </SectionShell>
  );
};

const ClosingLeadSection = ({ section, settings = {}, previewMode }) => {
  const id = useId();
  const formAnchor = section.formAnchor || `closing-strategy-${section.id || id}`;
  const phone = section.contactPhone || settings.contactPhone || '812-987-7007';
  return (
    <SectionShell section={section} baseClass="local-landing-form-section">
      <div className="local-landing-form-grid">
        <div className="local-landing-closing-copy">
          {renderSectionHeading(section)}
          <div className="local-landing-closing-actions">
            {/* <a href={`#${formAnchor}`}>{section.leadFormButtonText || 'Request My Strategy Call'}<span aria-hidden="true">↗</span></a> */}
            <a href={`tel:${phone.replace(/[^+0-9]/g, '')}`}>Call - {phone}<span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <LandingLeadForm section={{ ...section, formAnchor, leadFormPrivacyUrl: section.leadFormPrivacyUrl || settings.privacyPolicyUrl }} closing previewMode={previewMode} />
      </div>

     

    </SectionShell>
  );
};

const renderSection = (section, childPages, heroDefaults, previewMode, landingFormUrl, pageSlug) => {
  switch (section.type) {
    case 'dynamic_form':
      return (
        <SectionShell section={section} baseClass="flexible-dynamic-form">
          <div className={classNames(dynamicFormStyles.layout, section.formPosition === 'left' && dynamicFormStyles.left)}>
            <div className={dynamicFormStyles.content}>
              {renderTitle(section.title)}
              {renderRichText(section.subtitle)}
              {renderRichText(section.body)}
            </div>
            <div className={dynamicFormStyles.form}>
              <DynamicForm key={section.formId || 'unselected'} formId={section.formId} previewMode={previewMode} />
            </div>
          </div>
        </SectionShell>
      );
    case 'hero':
      return <HeroSection section={section} heroDefaults={heroDefaults} previewMode={previewMode} pageSlug={pageSlug} />;
    case 'lead_form':
      if ((section.customClass || '').split(/\s+/).includes('local-landing-closing')) {
        return <ClosingLeadSection section={section} settings={heroDefaults} previewMode={previewMode} />;
      }
      return (
        <SectionShell section={section} baseClass="local-landing-form-section">
          <div className="local-landing-form-grid">
            <div>{renderSectionHeading(section)}</div>
            <LandingLeadForm section={section} previewMode={previewMode} />
          </div>
        </SectionShell>
      );
    case 'raw_html':
      return <RawHtmlSection section={section} />;
    case 'carousel':
    case 'slider':
      return <CarouselSection section={section} />;
    case 'numbered_steps':
      return <NumberedStepsSection section={section} />;
    case 'icon_list':
      return <IconListSection section={section} />;
    case 'cards':
      return <CardsSection section={section} landingFormUrl={landingFormUrl} />;
    case 'comparison':
      return <ComparisonSection section={section} />;
    case 'expertise_sla':
      return <ExpertiseSlaSection section={section} />;
    case 'subscription_plans':
      return <SubscriptionPlansSection section={section} />;
    case 'statistics':
      return <StatisticsSection section={section} />;
    case 'testimonial':
      return <TestimonialSection section={section} />;
    case 'case_study_grid':
      return <CaseStudyGridSection section={section} childPages={childPages} />;
    case 'tabs':
      return <TabsSection section={section} />;
    case 'specialist_tabs':
      return <SpecialistTabsSection section={section} />;
    case 'faq':
      return <FaqSection section={section} />;
    case 'cta_banner':
      return <CtaBannerSection section={section} previewMode={previewMode} settings={heroDefaults} />;
    case 'cta':
      return <CtaSection section={section} />;
    case 'text_media':
    default:
      return <TextMediaSection section={section} />;
  }
};



const FlexiblePageRenderer = ({ data, childPages = [], heroDefaults = {}, previewMode = false, pageSlug = '' }) => {
  const sections = data?.sections || [];
  const isLandingPage = sections.some((section) =>
    (section.customClass || '').split(/\s+/).includes('local-landing-hero'));
  const formAnchor = sections.find((section) => section.type === 'hero' && section.formAnchor)?.formAnchor;
  const landingFormUrl = formAnchor ? `#${formAnchor}` : '/contact';

  return (
    <div className={classNames('flexible-page', sanitizeClassNames(data?.pageClass), pageSlug === 'louisville-local-business-marketing' && 'local-landing-louisville-page')}>
    {(data?.sections || []).map((section) => {
      const renderedSection = renderSection(section, childPages, heroDefaults, previewMode, landingFormUrl, pageSlug);
      return renderedSection ? (
        <div className="flexible-section-wrap" key={section.id}>
          {renderedSection}
        </div>
      ) : null;
    })}
    {isLandingPage && !previewMode && <LandingMobileBar formUrl={landingFormUrl} settings={heroDefaults} />}
  </div>
  );
};

export default FlexiblePageRenderer;
