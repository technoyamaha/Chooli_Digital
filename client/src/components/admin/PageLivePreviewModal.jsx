import React, { useState } from 'react';
import FlexiblePageRenderer from '../../pages/public/FlexiblePageRenderer';
import styles from './PageLivePreviewModal.module.css';

const VIEWPORTS = [
  { id: 'desktop', label: 'Desktop', width: '100%', icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="17" x2="12" y2="21" />
    </svg>
  )},
  { id: 'tablet', label: 'Tablet (768px)', width: '768px', icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
      <line x1="12" y1="18" x2="12.01" y2="18" />
    </svg>
  )},
  { id: 'mobile', label: 'Mobile (375px)', width: '375px', icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
      <line x1="12" y1="18" x2="12.01" y2="18" />
    </svg>
  )},
];

const PageLivePreviewModal = ({
  isOpen,
  onClose,
  layoutData,
  heroDefaults = {},
  parentPages = [],
  pageTitle = 'Page Preview',
}) => {
  const [viewport, setViewport] = useState('desktop');

  if (!isOpen) return null;

  const currentViewport = VIEWPORTS.find((v) => v.id === viewport) || VIEWPORTS[0];
  const sectionCount = Array.isArray(layoutData?.sections) ? layoutData.sections.length : 0;

  return (
    <div className={styles.previewOverlay} onClick={onClose}>
      <div className={styles.previewContainer} onClick={(e) => e.stopPropagation()}>
        <header className={styles.previewHeader}>
          <div className={styles.headerTitleArea}>
            <div className={styles.liveIndicator}>
              <span className={styles.pulseDot} />
              LIVE PREVIEW
            </div>
            <h2 className={styles.pageTitle}>{pageTitle || 'Untitled Page'}</h2>
            <span className={styles.sectionBadge}>{sectionCount} {sectionCount === 1 ? 'Section' : 'Sections'}</span>
          </div>

          <div className={styles.viewportControls}>
            {VIEWPORTS.map((v) => (
              <button
                key={v.id}
                type="button"
                className={`${styles.viewportBtn} ${
                  viewport === v.id ? styles.viewportBtnActive : ''
                }`}
                onClick={() => setViewport(v.id)}
                title={v.label}
              >
                {v.icon}
                <span className={styles.viewportLabel}>{v.label}</span>
              </button>
            ))}
          </div>

          <div className={styles.headerRight}>
            <button
              type="button"
              className={styles.closeBtn}
              onClick={onClose}
              aria-label="Close Preview"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
              <span>Close Preview</span>
            </button>
          </div>
        </header>

        <div className={styles.previewBody}>
          <div
            className={`${styles.viewportFrame} ${styles[`frame_${viewport}`]}`}
            style={{ maxWidth: currentViewport.width }}
          >
            <div className={styles.browserBar}>
              <div className={styles.browserDots}>
                <span className={styles.dotRed} />
                <span className={styles.dotYellow} />
                <span className={styles.dotGreen} />
              </div>
              <div className={styles.browserUrl}>
                <span>https://yourwebsite.com/preview</span>
              </div>
              <div className={styles.viewportBadge}>{currentViewport.label}</div>
            </div>

            <div className={styles.pageCanvas}>
              {sectionCount === 0 ? (
                <div className={styles.emptyPreview}>
                  <div className={styles.emptyIcon}>📄</div>
                  <h3>No sections added yet</h3>
                  <p>Add sections in the builder to see the live page preview here.</p>
                </div>
              ) : (
                <FlexiblePageRenderer data={layoutData} childPages={parentPages} heroDefaults={heroDefaults} heroViewport={viewport} />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PageLivePreviewModal;
