import { Fragment, useEffect, useRef, useState } from 'react';

import { Link } from 'react-router-dom';
import {
  getFlexiblePageText,
  getImageUrl,
  hasDisplayContent,
  hasRichText,
  parseFlexiblePageContent,
  sanitizeClassNames,
  stripHtml,
} from '../../utils/flexiblePage';
import styles from './FlexiblePageRenderer.module.css';
import "../../../src/styles/chooli/inner-pages.css";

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

const hasPlainText = hasDisplayContent;

const hasImage = (value) => Boolean(getImageUrl(value));

const hasCardContent = (card) =>
  hasRichText(card?.title) || hasRichText(card?.body) || hasImage(card?.image);

const hasFaqContent = (item) => hasPlainText(item?.question) && hasPlainText(item?.answer);

const resolveIconBgColor = (colorKey) => {
  if (colorKey === 'navy') return '#17376A';
  return '#F07027';
};


const getCardLayout = (section) =>
  ['boxed', 'service_grid', 'ghost_grid', 'intent_checklist', 'process_flow'].includes(
    section?.cardLayout,
  )
    ? section.cardLayout
    : 'grid';


const getCardColumns = (section) =>
  ['auto', 'one', 'two', 'three', 'four'].includes(section?.cardColumns)
    ? section.cardColumns
    : 'auto';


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

  if (
    !heading &&
    !showImage &&
    !hasRichText(section.body) &&
    !hasRichText(section.contentBoxTitle) &&
    !hasRichText(section.contentBoxBottomContent) &&
    !listItems.length &&
    !metrics.length &&
    !hasPlainText(section.buttonText)
  ) {
    return null;
  }

  const renderImageColumn = (columnHeading = null) => (
    <div className="left-img-col-td image-wrapper">
      {columnHeading}
      {moveBodyWithImage && renderRichText(section.body, 'disp-blk disc')}
      <img src={imageUrl} alt={section.imageAlt || ''} />
    </div>
  );

  const renderContentColumn = (columnHeading = null) => (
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
    </div>
  );

  const renderChecklistBoxColumn = (columnHeading = null) => (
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

          return <Fragment key={column.key}>{column.render(columnHeading)}</Fragment>;
        })}
      </div>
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

const CardsSection = ({ section }) => {
  const cards = (section.cards || []).filter(hasCardContent);
  const heading = renderSectionHeading(section, { className: 'heading-container-sm' });
  const cardLayout = getCardLayout(section);
  const cardColumns = getCardColumns(section);
  const showNumbers = Boolean(section.cardNumbering || cardLayout === 'service_grid');
  const cardCount = Math.min(cards.length, 3);
  const hasBottomContent = hasRichText(section.cardBottomContent);

  if (!heading && !cards.length && !hasBottomContent) return null;

  return (
    <SectionShell
      section={section}
      baseClass={`ppc-strategy-section flexible-cards ${styles.localSeoServiceSection || ''}`}
    >
    <SectionHeadingLayout
      section={section}
      heading={heading}
    >
      {cards.length > 0 && (
        <div
          className={classNames(
            'why-choose-ppc-box-wrapper flexible-card-grid',
            `flexible-card-layout-${cardLayout}`,
            `flexible-card-columns-${cardColumns}`,
            `flexible-card-count-${cardCount}`,
            showNumbers && 'flexible-card-has-numbers',
          )}
        >
          {cards.map((card, index) => (
            <Fragment key={card.id || index}>
              <div
                className={classNames(
                  'why-choose-ppc-box white-box flexible-card',
                  sanitizeClassNames(card.customClass),
                )}
              >
                {hasImage(card.image) && (
                  <div
                    className={classNames(
                      card.imageStyle === 'banner' && 'image-wrapper',
                      'flexible-card-image',
                      card.imageStyle === 'banner'
                        ? styles.flexibleCardImageBanner
                        : styles.flexibleCardImageIcon,
                    )}
                    style={
                      card.imageStyle !== 'banner'
                        ? { backgroundColor: resolveIconBgColor(card.iconBg || section.cardIconBg) }
                        : undefined
                    }
                  >
                    <img src={getImageUrl(card.image)} alt={card.imageAlt || ''} />
                  </div>
                )}

                {cardLayout === 'ghost_grid' && (
                  <span className="ds-grow__num">{String(index + 1).padStart(2, '0')}</span>
                )}

                {showNumbers && cardLayout !== 'ghost_grid' && (
                  <div className={`circle-number ${styles.circleNumbercount}`}>
                    <h3>{String(index + 1).padStart(2, '0')}</h3>
                  </div>
                )}

                {hasRichText(card.title) && (
                  <h4 dangerouslySetInnerHTML={{ __html: card.title }} />
                )}
                {renderRichText(card.body)}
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
        </div>

      )}
      {renderRichText(section.cardBottomContent, 'flexible-card-bottom-content')}
    </SectionHeadingLayout>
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
                  <h3>Frequently Asked Questions</h3>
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
                    <h2 className="mb-0">
                      <button
                        className="btn btn-link btn-block faq-btn"
                        type="button"
                        onClick={() => setOpenFaq(openFaq === index ? null : index)}
                        aria-expanded={openFaq === index}
                      >
                        {item.question}
                        <FaqArrowIcon />
                      </button>
                    </h2>
                  </div>
                  {openFaq === index && (
                    <div className="collapse show">
                      <div className="card-body">{item.answer}</div>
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
                {hasRichText(card.title) && (
                  <h3 dangerouslySetInnerHTML={{ __html: card.title }} />
                )}
                {hasRichText(card.body) && (
                  <p dangerouslySetInnerHTML={{ __html: card.body }} />
                )}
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

const renderSection = (section, childPages) => {
  switch (section.type) {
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
      return <CardsSection section={section} />;
    case 'statistics':
      return <StatisticsSection section={section} />;
    case 'testimonial':
      return <TestimonialSection section={section} />;
    case 'case_study_grid':
      return <CaseStudyGridSection section={section} childPages={childPages} />;
    case 'tabs':
      return <TabsSection section={section} />;
    case 'faq':
      return <FaqSection section={section} />;
    case 'cta':
      return <CtaSection section={section} />;
    case 'text_media':
    default:
      return <TextMediaSection section={section} />;
  }
};



const FlexiblePageRenderer = ({ data, childPages = [] }) => (
  <div className={classNames('flexible-page', sanitizeClassNames(data?.pageClass))}>
    {(data?.sections || []).map((section) => {
      const renderedSection = renderSection(section, childPages);
      return renderedSection ? (
        <div className="flexible-section-wrap" key={section.id}>
          {renderedSection}
        </div>
      ) : null;
    })}
  </div>
);

export default FlexiblePageRenderer;
