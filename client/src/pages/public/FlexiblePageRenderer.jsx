import { useState } from 'react';
import {
  getImageUrl,
  hasRichText,
  sanitizeClassNames,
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

const renderRichText = (html, className = 'disc') =>
  hasRichText(html) ? (
    <div className={className} dangerouslySetInnerHTML={{ __html: html }} />
  ) : null;

const renderTitle = (html) =>
  hasRichText(html) ? (
    <div className="sub-h2" dangerouslySetInnerHTML={{ __html: html }} />
  ) : null;

const getHeadingPosition = (section) =>
  ['left', 'right'].includes(section?.headingPosition) ? section.headingPosition : 'top';

const renderSectionHeading = (section, options = {}) => {
  const title = options.title ?? section.title;
  const body = options.body ?? section.body;
  const subtitle = options.subtitle ?? section.subtitle;

  if (!hasRichText(title) && !hasRichText(body) && !hasRichText(subtitle)) return null;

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

  if (!heading || headingPosition === 'top') {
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
  const listItems = Array.isArray(section.listItems) ? section.listItems.filter(Boolean) : [];
  const showChecklistBox = Boolean(section.contentBoxEnabled && !showImage && listItems.length);
  const reverse = section.imagePosition === 'right';
  const headingPosition = getHeadingPosition(section);
  const heading = renderSectionHeading(section, { body: '', subtitle: section.subtitle });
  const shouldShowTopHeading = headingPosition === 'top';
  const shouldShowImageHeading =
    heading &&
    showImage &&
    ((headingPosition === 'left' && !reverse) || (headingPosition === 'right' && reverse));
  const shouldShowContentHeading =
    heading &&
    headingPosition !== 'top' &&
    ((showChecklistBox && headingPosition === 'left') ||
      (!showChecklistBox &&
        (!showImage ||
      (headingPosition === 'left' && reverse) ||
          (headingPosition === 'right' && !reverse))));
  const shouldShowBoxHeading = heading && showChecklistBox && headingPosition === 'right';

  const imageColumn = showImage ? (
    <div className="left-img-col-td image-wrapper">
      {shouldShowImageHeading && heading}
      <img src={imageUrl} alt={section.imageAlt || ''} />
    </div>
  ) : null;

  const contentColumn = (
    <div className="ryt-content-td">
      {shouldShowContentHeading && heading}
      {renderRichText(section.body, 'disp-blk disc')}
      {!showChecklistBox && listItems.length > 0 && (
        <ul className="seo-benefits-list">
          {listItems.map((item, index) => (
            <li key={`${item}-${index}`}>
              <CheckIcon />
              <span className="list-text">{item}</span>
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
    </div>
  );

  const checklistBoxColumn = showChecklistBox ? (
    <div className="flexible-checklist-box white-box">
      {shouldShowBoxHeading && heading}
      {renderRichText(section.contentBoxTitle, 'flexible-checklist-box-title')}
      <ul className="seo-benefits-list">
        {listItems.map((item, index) => (
          <li key={`${item}-${index}`}>
            <CheckIcon />
            <span className="list-text">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  ) : null;

  return (
    <SectionShell section={section} baseClass="flexible-text-media">
      {shouldShowTopHeading && heading}
      <div className={classNames('business-inner-grid ppc-inner-grid', reverse && 'reverse-grid')}>
        {imageColumn}
        {contentColumn}
        {checklistBoxColumn}
      </div>
    </SectionShell>
  );
};

const CardsSection = ({ section }) => (
  <SectionShell
  section={section}
  baseClass={`ppc-strategy-section flexible-cards ${styles.localSeoServiceSection || ''}`}
>
    <SectionHeadingLayout
      section={section}
      heading={renderSectionHeading(section, { className: 'heading-container-sm' })}
    >
      <div className="why-choose-ppc-box-wrapper flexible-card-grid">
        {(section.cards || []).map((card) => (
          <div
            className={classNames(
              'why-choose-ppc-box white-box flexible-card',
              sanitizeClassNames(card.customClass),
            )}
            key={card.id}
          >
            {card.image && (
              <div className="image-wrapper flexible-card-image">
                <img src={getImageUrl(card.image)} alt={card.imageAlt || ''} />
              </div>
            )}
            <div className={`circle-number ${styles.circleNumbercount}`}>
              <h3>01</h3>
            </div>
            {hasRichText(card.title) && (
              <h4 dangerouslySetInnerHTML={{ __html: card.title }} />
            )}
            {renderRichText(card.body)}
          </div>
        ))}
      </div>
    </SectionHeadingLayout>
  </SectionShell>
);

const TabsSection = ({ section }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabs = section.tabs || [];
  const activeTab = tabs[activeIndex] || tabs[0];

  if (!tabs.length) return null;

  return (
    <SectionShell section={section} baseClass="seo-comprehensive-section flexible-tabs">
      <SectionHeadingLayout section={section} heading={renderSectionHeading(section)}>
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
                  {String(tab.title || '').replace(/<[^>]*>/g, '')}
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
                {activeTab.image && (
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
      </SectionHeadingLayout>
    </SectionShell>
  );
};

const FaqSection = ({ section }) => {
  const [openFaq, setOpenFaq] = useState(0);
  const faqs = section.faqs || [];

  if (!faqs.length) return null;

  return (
    <SectionShell section={section} baseClass="faq-section-seo flexible-faq">
      <div className="bottom-blog-form faq-section">
        <div className="faq-outer-wrapper">
          <SectionHeadingLayout
            section={section}
            heading={
              renderSectionHeading(section) || (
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

const CtaSection = ({ section }) => (
  <SectionShell section={section} baseClass="rank-higher-section flexible-cta">
    <div className="rank-higher-wrapper">
      <SectionHeadingLayout
        section={section}
        heading={
          hasRichText(section.title) ? (
            <div className="rank-higher-heading-blk rank-block heading-wrapper text-center">
              {renderTitle(section.title)}
            </div>
          ) : null
        }
      >
        <div className="rank-higher-inner-content flexible-cta-content">
          <div className="rank-higher-content rank-block">
            {renderRichText(section.body)}
          </div>
        </div>
      </SectionHeadingLayout>
      {section.buttonText && (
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

const IconListSection = ({ section }) => {
  const items = Array.isArray(section.iconItems) ? section.iconItems.filter(Boolean) : [];
  const isTwoColumn = section.iconListLayout === 'two_column';
  const isListLeft = section.iconListPosition === 'left';
  const listClassName = classNames(
    'flexible-icon-list-panel',
    section.iconListBoxed !== false && 'white-box',
  );
  const heading = renderSectionHeading(section, {
    body: isTwoColumn ? '' : section.body,
  });

  if (!items.length && !hasRichText(section.body) && !heading) return null;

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
    </div>
  );

  const bodyPanel = hasRichText(section.body) ? (
    <div className="flexible-icon-list-body">
      {renderRichText(section.body, 'disp-blk disc')}
    </div>
  ) : null;

  return (
    <SectionShell section={section} baseClass="flexible-icon-list-section">
      {heading}
      {isTwoColumn ? (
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
      )}
    </SectionShell>
  );
};

const RawHtmlSection = ({ section }) => (
  <SectionShell section={section} baseClass="flexible-raw-html">
    {hasRichText(section.rawHtml) && (
      <div
        className="flexible-raw-html-content"
        dangerouslySetInnerHTML={{ __html: section.rawHtml }}
      />
    )}
  </SectionShell>
);

const renderSection = (section) => {
  switch (section.type) {
    case 'raw_html':
      return <RawHtmlSection section={section} />;
    case 'icon_list':
      return <IconListSection section={section} />;
    case 'cards':
      return <CardsSection section={section} />;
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

const FlexiblePageRenderer = ({ data }) => (
  <div className={classNames('flexible-page', sanitizeClassNames(data?.pageClass))}>
    {(data?.sections || []).map((section) => (
      <div className="flexible-section-wrap" key={section.id}>
        {renderSection(section)}
      </div>
    ))}
  </div>
);

export default FlexiblePageRenderer;
