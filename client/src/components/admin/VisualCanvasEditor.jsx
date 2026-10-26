import React, { useState, useRef, useEffect } from 'react';
import { getImageUrl, stripHtml } from '../../utils/flexiblePage';
import uploadService from '../../services/uploadService';
import styles from './VisualCanvasEditor.module.css';
import GrapesJSEditor from './GrapesJSEditor';
import DynamicFormSectionEditor from './DynamicFormSectionEditor';
import FlexiblePageRenderer from '../../pages/public/FlexiblePageRenderer';

/**
 * Inline Editable Text element using contentEditable
 */
export const InlineEditableText = ({
  value = '',
  onChange,
  tagName: Tag = 'div',
  className = '',
  placeholder = 'Click to edit...',
  isHtml = false,
  style = {},
}) => {
  const [isEditing, setIsEditing] = useState(false);

  const isEmpty = !value || value === '<p></p>' || value === '<p><br></p>';

  const handleBlur = (e) => {
    setIsEditing(false);
    const newContent = isHtml ? e.currentTarget.innerHTML : (e.currentTarget.innerText || e.currentTarget.textContent || '');
    const cleanContent = newContent === placeholder ? '' : newContent;
    if (cleanContent !== value) {
      onChange(cleanContent);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !isHtml && Tag !== 'p' && Tag !== 'div') {
      e.preventDefault();
      e.currentTarget.blur();
    }
  };

  return (
    <Tag
      contentEditable
      suppressContentEditableWarning
      className={`${styles.editableText} ${isEmpty && !isEditing ? styles.editableTextEmpty : ''} ${className}`}
      style={style}
      onFocus={() => setIsEditing(true)}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
      dangerouslySetInnerHTML={isHtml ? { __html: isEmpty && !isEditing ? placeholder : value } : undefined}
      title="Click to edit text directly"
    >
      {!isHtml ? (isEmpty && !isEditing ? placeholder : value) : undefined}
    </Tag>
  );
};

/**
 * Inline Image Replacer with direct file upload
 */
export const InlineImageReplacer = ({
  value,
  altValue = '',
  onChange,
  className = '',
  style = {},
  children,
}) => {
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);
  const imageUrl = getImageUrl(value);

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploading(true);
      const uploadedPath = await uploadService.uploadImage(file);
      onChange(uploadedPath);
    } catch (err) {
      console.error('Failed to upload image:', err);
      alert('Failed to upload image. Please try again.');
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <div className={`${styles.imageWrapper} ${className}`} style={style}>
      {children || (imageUrl ? (
        <img src={imageUrl} alt={altValue} style={{ maxWidth: '100%', display: 'block', borderRadius: '6px' }} />
      ) : (
        <div style={{ padding: '2.5rem 1.5rem', background: '#f1f5f9', textAlign: 'center', color: '#64748b', border: '1.5px dashed #cbd5e1', borderRadius: '8px' }}>
          📷 No image set (Click to upload)
        </div>
      ))}

      <div className={styles.imageOverlay} onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click(); }}>
        <button type="button" className={styles.imageOverlayBtn} disabled={uploading}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <polyline points="21 15 16 10 5 21" />
          </svg>
          {uploading ? 'Uploading...' : 'Change Image'}
        </button>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={handleFileChange}
      />
    </div>
  );
};

/**
 * Interactive Visual Section Renderer
 */
const InteractiveSection = ({
  section,
  sectionIndex,
  onUpdate,
  onUpdateItem,
  onAddItem,
  onDeleteItem,
}) => {
  const isGray = section.background === 'gray';

  if (section.type === 'dynamic_form') {
    return <div>
      <div style={{ padding: 24 }}><DynamicFormSectionEditor section={section} onUpdate={onUpdate} editContent /></div>
      <FlexiblePageRenderer data={{ sections: [section] }} previewMode />
    </div>;
  }

  return (
    <div
      style={{
        padding: '3.5rem 2rem',
        background: isGray ? '#f8fafc' : '#ffffff',
        borderBottom: '1px solid #edf2f7',
      }}
    >
      <div style={{ maxWidth: '1140px', margin: '0 auto' }}>
        {/* Section Heading & Subtitle */}
        <div style={{ textAlign: section.headingPosition === 'left' ? 'left' : 'center', marginBottom: '2.5rem' }}>
          <InlineEditableText
            value={section.title || ''}
            onChange={(val) => onUpdate({ title: val })}
            tagName="h2"
            isHtml={true}
            placeholder="Section Heading (Click to edit...)"
            style={{
              fontSize: '2rem',
              fontWeight: 700,
              color: '#0f172a',
              marginBottom: '0.75rem',
              lineHeight: 1.25,
            }}
          />

          <InlineEditableText
            value={section.subtitle || ''}
            onChange={(val) => onUpdate({ subtitle: val })}
            tagName="div"
            isHtml={true}
            placeholder="Optional section subtitle or category tag..."
            style={{
              fontSize: '1.05rem',
              color: '#64748b',
              maxWidth: '720px',
              margin: section.headingPosition === 'left' ? '0' : '0 auto 1rem auto',
            }}
          />

          {section.body && (
            <InlineEditableText
              value={section.body || ''}
              onChange={(val) => onUpdate({ body: val })}
              tagName="div"
              isHtml={true}
              placeholder="Section body text..."
              style={{
                fontSize: '1rem',
                color: '#475569',
                maxWidth: '760px',
                margin: section.headingPosition === 'left' ? '0' : '0 auto',
                lineHeight: 1.6,
              }}
            />
          )}
        </div>

        {/* CARDS SECTION */}
        {section.type === 'cards' && (
          <div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns:
                  section.cardColumns === 'two'
                    ? 'repeat(auto-fit, minmax(380px, 1fr))'
                    : section.cardColumns === 'four'
                    ? 'repeat(auto-fit, minmax(240px, 1fr))'
                    : 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '1.5rem',
              }}
            >
              {(section.cards || []).map((card, cIndex) => (
                <div
                  key={card.id || cIndex}
                  className={styles.itemCardWrapper}
                  style={{
                    background: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '12px',
                    padding: '1.75rem',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1rem',
                    position: 'relative',
                  }}
                >
                  <div className={styles.itemActionsBar}>
                    <button
                      type="button"
                      className={styles.itemActionBtn}
                      onClick={() => onDeleteItem(sectionIndex, 'cards', cIndex)}
                      title="Delete card"
                    >
                      🗑️
                    </button>
                  </div>

                  <InlineImageReplacer
                    value={card.image}
                    altValue={card.imageAlt}
                    onChange={(newImg) => onUpdateItem(sectionIndex, 'cards', cIndex, { image: newImg })}
                    style={{ width: '48px', height: '48px', borderRadius: '8px' }}
                  />

                  <InlineEditableText
                    value={card.title || ''}
                    onChange={(newTitle) => onUpdateItem(sectionIndex, 'cards', cIndex, { title: newTitle })}
                    tagName="h3"
                    isHtml={true}
                    placeholder="Card Title"
                    style={{ fontSize: '1.25rem', fontWeight: 600, color: '#0f172a', margin: 0 }}
                  />

                  <InlineEditableText
                    value={card.body || ''}
                    onChange={(newBody) => onUpdateItem(sectionIndex, 'cards', cIndex, { body: newBody })}
                    tagName="div"
                    isHtml={true}
                    placeholder="Card description text..."
                    style={{ fontSize: '0.925rem', color: '#64748b', lineHeight: 1.5 }}
                  />
                </div>
              ))}
            </div>

            <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
              <button
                type="button"
                className={styles.inlineAddBtn}
                onClick={() => onAddItem(sectionIndex, 'cards')}
              >
                + Add Card
              </button>
            </div>
          </div>
        )}

        {/* NUMBERED STEPS */}
        {section.type === 'numbered_steps' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem', alignItems: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {(section.cards || []).map((step, stepIndex) => (
                <div
                  key={step.id || stepIndex}
                  className={styles.itemCardWrapper}
                  style={{
                    display: 'flex',
                    gap: '1rem',
                    background: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '10px',
                    padding: '1.25rem',
                    position: 'relative',
                  }}
                >
                  <div className={styles.itemActionsBar}>
                    <button
                      type="button"
                      className={styles.itemActionBtn}
                      onClick={() => onDeleteItem(sectionIndex, 'cards', stepIndex)}
                      title="Delete step"
                    >
                      🗑️
                    </button>
                  </div>

                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      background: '#2563eb',
                      color: '#fff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 700,
                      flexShrink: 0,
                    }}
                  >
                    {stepIndex + 1}
                  </div>

                  <div style={{ flex: 1 }}>
                    <InlineEditableText
                      value={step.title || ''}
                      onChange={(newTitle) => onUpdateItem(sectionIndex, 'cards', stepIndex, { title: newTitle })}
                      tagName="h4"
                      isHtml={true}
                      placeholder="Step Title"
                      style={{ fontSize: '1.1rem', fontWeight: 600, color: '#0f172a', margin: '0 0 0.4rem 0' }}
                    />
                    <InlineEditableText
                      value={step.body || ''}
                      onChange={(newBody) => onUpdateItem(sectionIndex, 'cards', stepIndex, { body: newBody })}
                      tagName="div"
                      isHtml={true}
                      placeholder="Step description..."
                      style={{ fontSize: '0.9rem', color: '#64748b' }}
                    />
                  </div>
                </div>
              ))}

              <button
                type="button"
                className={styles.inlineAddBtn}
                onClick={() => onAddItem(sectionIndex, 'cards')}
              >
                + Add Step
              </button>
            </div>

            <InlineImageReplacer
              value={section.image}
              altValue={section.imageAlt}
              onChange={(newImg) => onUpdate({ image: newImg })}
              style={{ minHeight: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            />
          </div>
        )}

        {/* FAQ SECTION */}
        {section.type === 'faq' && (
          <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {(section.faqs || []).map((faq, fIndex) => (
              <div
                key={faq.id || fIndex}
                className={styles.itemCardWrapper}
                style={{
                  background: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '10px',
                  padding: '1.25rem 1.5rem',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.03)',
                  position: 'relative',
                }}
              >
                <div className={styles.itemActionsBar}>
                  <button
                    type="button"
                    className={styles.itemActionBtn}
                    onClick={() => onDeleteItem(sectionIndex, 'faqs', fIndex)}
                    title="Delete FAQ"
                  >
                    🗑️
                  </button>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', marginBottom: '0.5rem' }}>
                  <span style={{ color: '#2563eb', fontWeight: 700, fontSize: '1.1rem' }}>Q:</span>
                  <InlineEditableText
                    value={faq.question || ''}
                    onChange={(newQ) => onUpdateItem(sectionIndex, 'faqs', fIndex, { question: newQ })}
                    tagName="div"
                    isHtml={false}
                    placeholder="Enter question here..."
                    style={{ fontWeight: 600, fontSize: '1.05rem', color: '#0f172a', flex: 1 }}
                  />
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', paddingLeft: '1.5rem', color: '#64748b' }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <GrapesJSEditor
                      value={faq.answer || ''}
                      onChange={(answer) => onUpdateItem(sectionIndex, 'faqs', fIndex, { answer })}
                      minHeight={240}
                    />
                  </div>
                </div>
              </div>
            ))}

            <div style={{ textAlign: 'center', marginTop: '1rem' }}>
              <button
                type="button"
                className={styles.inlineAddBtn}
                onClick={() => onAddItem(sectionIndex, 'faqs')}
              >
                + Add FAQ Item
              </button>
            </div>
          </div>
        )}

        {/* CTA SECTION */}
        {section.type === 'cta' && (
          <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
            <div style={{ display: 'inline-flex', gap: '1rem', alignItems: 'center' }}>
              <span style={{ background: '#2563eb', color: '#fff', padding: '0.8rem 2rem', borderRadius: '8px', fontWeight: 600 }}>
                <InlineEditableText
                  value={section.buttonText || 'Contact Us'}
                  onChange={(val) => onUpdate({ buttonText: val })}
                  tagName="span"
                  isHtml={false}
                  placeholder="Button Label"
                />
              </span>
            </div>
          </div>
        )}

        {/* TEXT & MEDIA SECTION */}
        {section.type === 'text_media' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem', alignItems: 'center' }}>
            <div>
              <InlineEditableText
                value={section.body || ''}
                onChange={(val) => onUpdate({ body: val })}
                tagName="div"
                isHtml={true}
                placeholder="Main paragraph content and description..."
                style={{ fontSize: '1.05rem', color: '#475569', lineHeight: 1.6 }}
              />

              {section.buttonText && (
                <div style={{ marginTop: '1.5rem' }}>
                  <span style={{ display: 'inline-block', background: '#2563eb', color: '#fff', padding: '0.65rem 1.5rem', borderRadius: '6px', fontWeight: 600 }}>
                    <InlineEditableText
                      value={section.buttonText || ''}
                      onChange={(val) => onUpdate({ buttonText: val })}
                      tagName="span"
                      isHtml={false}
                    />
                  </span>
                </div>
              )}
            </div>

            <InlineImageReplacer
              value={section.image}
              altValue={section.imageAlt}
              onChange={(newImg) => onUpdate({ image: newImg })}
            />
          </div>
        )}

        {/* TESTIMONIAL SECTION */}
        {section.type === 'testimonial' && (
          <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center', background: '#ffffff', padding: '2.5rem', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.04)' }}>
            <div style={{ fontSize: '2rem', color: '#f59e0b', marginBottom: '0.75rem' }}>★★★★★</div>
            <InlineEditableText
              value={section.testimonialQuote || ''}
              onChange={(val) => onUpdate({ testimonialQuote: val })}
              tagName="div"
              isHtml={true}
              placeholder="&ldquo;Enter client quote or testimonial here...&rdquo;"
              style={{ fontSize: '1.25rem', fontStyle: 'italic', color: '#1e293b', marginBottom: '1.5rem', lineHeight: 1.5 }}
            />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
              <InlineImageReplacer
                value={section.testimonialImage}
                altValue={section.testimonialImageAlt}
                onChange={(newImg) => onUpdate({ testimonialImage: newImg })}
                style={{ width: '56px', height: '56px', borderRadius: '50%' }}
              />
              <div style={{ textAlign: 'left' }}>
                <InlineEditableText
                  value={section.testimonialAuthor || ''}
                  onChange={(val) => onUpdate({ testimonialAuthor: val })}
                  tagName="div"
                  isHtml={false}
                  placeholder="Author Name"
                  style={{ fontWeight: 700, color: '#0f172a', fontSize: '1rem' }}
                />
                <InlineEditableText
                  value={section.testimonialRole || ''}
                  onChange={(val) => onUpdate({ testimonialRole: val })}
                  tagName="div"
                  isHtml={false}
                  placeholder="Role / Company"
                  style={{ color: '#64748b', fontSize: '0.875rem' }}
                />
              </div>
            </div>
          </div>
        )}

        {/* STATISTICS SECTION */}
        {section.type === 'statistics' && (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', textAlign: 'center' }}>
              {(section.statisticsMetrics || []).map((metric, mIndex) => (
                <div
                  key={metric.id || mIndex}
                  className={styles.itemCardWrapper}
                  style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.5rem', position: 'relative' }}
                >
                  <div className={styles.itemActionsBar}>
                    <button
                      type="button"
                      className={styles.itemActionBtn}
                      onClick={() => onDeleteItem(sectionIndex, 'statisticsMetrics', mIndex)}
                      title="Delete metric"
                    >
                      🗑️
                    </button>
                  </div>
                  <InlineEditableText
                    value={metric.value || ''}
                    onChange={(newVal) => onUpdateItem(sectionIndex, 'statisticsMetrics', mIndex, { value: newVal })}
                    tagName="div"
                    isHtml={false}
                    placeholder="99%"
                    style={{ fontSize: '2.25rem', fontWeight: 800, color: '#2563eb', marginBottom: '0.35rem' }}
                  />
                  <InlineEditableText
                    value={metric.label || ''}
                    onChange={(newVal) => onUpdateItem(sectionIndex, 'statisticsMetrics', mIndex, { label: newVal })}
                    tagName="div"
                    isHtml={false}
                    placeholder="Metric Label"
                    style={{ fontSize: '0.95rem', color: '#64748b', fontWeight: 500 }}
                  />
                </div>
              ))}
            </div>

            <div style={{ textAlign: 'center', marginTop: '1.25rem' }}>
              <button
                type="button"
                className={styles.inlineAddBtn}
                onClick={() => onAddItem(sectionIndex, 'statisticsMetrics')}
              >
                + Add Statistic Metric
              </button>
            </div>
          </div>
        )}
        {/* TABS & SPECIALIST TABS */}
        {['tabs', 'specialist_tabs'].includes(section.type) && (
          <div>
            <div style={{ display: 'flex', gap: '0.5rem', borderBottom: '2px solid #e2e8f0', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
              {(section.tabs || []).map((tab, tIndex) => (
                <div key={tab.id || tIndex} style={{ padding: '0.5rem 1rem', background: '#eff6ff', borderRadius: '6px 6px 0 0', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <InlineEditableText
                    value={tab.title || tab.name || ''}
                    onChange={(newT) => onUpdateItem(sectionIndex, 'tabs', tIndex, { title: newT, name: newT })}
                    tagName="span"
                    isHtml={false}
                    placeholder={`Tab ${tIndex + 1}`}
                    style={{ fontWeight: 600, color: '#1d4ed8' }}
                  />
                  <button
                    type="button"
                    style={{ background: 'transparent', border: 'none', color: '#ef4444', cursor: 'pointer', fontSize: '0.8rem' }}
                    onClick={() => onDeleteItem(sectionIndex, 'tabs', tIndex)}
                    title="Delete Tab"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>

            <div style={{ textAlign: 'center' }}>
              <button
                type="button"
                className={styles.inlineAddBtn}
                onClick={() => onAddItem(sectionIndex, 'tabs')}
              >
                + Add Tab
              </button>
            </div>
          </div>
        )}

        {/* SUBSCRIPTION PLANS */}
        {section.type === 'subscription_plans' && (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
              {(section.cards || []).map((plan, pIndex) => (
                <div
                  key={plan.id || pIndex}
                  className={styles.itemCardWrapper}
                  style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.75rem', position: 'relative' }}
                >
                  <div className={styles.itemActionsBar}>
                    <button
                      type="button"
                      className={styles.itemActionBtn}
                      onClick={() => onDeleteItem(sectionIndex, 'cards', pIndex)}
                      title="Delete Plan"
                    >
                      🗑️
                    </button>
                  </div>
                  <InlineEditableText
                    value={plan.title || ''}
                    onChange={(newVal) => onUpdateItem(sectionIndex, 'cards', pIndex, { title: newVal })}
                    tagName="h3"
                    isHtml={true}
                    placeholder="Plan Name"
                    style={{ fontSize: '1.35rem', fontWeight: 700, color: '#0f172a', margin: '0 0 0.5rem 0' }}
                  />
                  <InlineEditableText
                    value={plan.subtitle || plan.planPrice || ''}
                    onChange={(newVal) => onUpdateItem(sectionIndex, 'cards', pIndex, { subtitle: newVal, planPrice: newVal })}
                    tagName="div"
                    isHtml={false}
                    placeholder="$99 / mo"
                    style={{ fontSize: '1.5rem', fontWeight: 800, color: '#2563eb', margin: '0 0 1rem 0' }}
                  />
                  <InlineEditableText
                    value={plan.body || ''}
                    onChange={(newVal) => onUpdateItem(sectionIndex, 'cards', pIndex, { body: newVal })}
                    tagName="div"
                    isHtml={true}
                    placeholder="Plan features list..."
                    style={{ fontSize: '0.925rem', color: '#64748b', lineHeight: 1.6 }}
                  />
                </div>
              ))}
            </div>

            <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
              <button
                type="button"
                className={styles.inlineAddBtn}
                onClick={() => onAddItem(sectionIndex, 'cards')}
              >
                + Add Pricing Plan
              </button>
            </div>
          </div>
        )}

        {/* ICON LIST */}
        {section.type === 'icon_list' && (
          <div style={{ maxWidth: '700px', margin: '0 auto', background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.75rem' }}>
            <InlineEditableText
              value={section.iconListTitle || ''}
              onChange={(val) => onUpdate({ iconListTitle: val })}
              tagName="h3"
              isHtml={true}
              placeholder="List Title"
              style={{ fontSize: '1.25rem', fontWeight: 600, color: '#0f172a', marginBottom: '1rem' }}
            />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {(section.iconItems || []).map((item, iIndex) => (
                <div key={iIndex} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <span style={{ color: '#10b981', fontWeight: 700 }}>✓</span>
                  <InlineEditableText
                    value={item || ''}
                    onChange={(newVal) => {
                      const nextItems = [...(section.iconItems || [])];
                      nextItems[iIndex] = newVal;
                      onUpdate({ iconItems: nextItems });
                    }}
                    tagName="span"
                    isHtml={false}
                    placeholder="Feature item..."
                    style={{ flex: 1, fontSize: '0.95rem', color: '#334155' }}
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * Quick Section Settings Drawer
 */
const SectionSettingsDrawer = ({
  section,
  sectionIndex,
  onUpdate,
  onClose,
}) => {
  if (!section) return null;

  return (
    <div className={styles.settingsDrawerBackdrop} onClick={onClose}>
      <div className={styles.settingsDrawer} onClick={(e) => e.stopPropagation()}>
        <div className={styles.drawerHeader}>
          <h3>⚙️ Section {sectionIndex + 1} Settings ({section.type.replace('_', ' ')})</h3>
          <button type="button" className={styles.drawerCloseBtn} onClick={onClose}>×</button>
        </div>
        <div className={styles.drawerBody}>
          <div style={{ marginBottom: '1.25rem' }}>
            <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', marginBottom: '0.4rem' }}>
              Background Style
            </label>
            <select
              value={section.background || 'default'}
              onChange={(e) => onUpdate({ background: e.target.value })}
              style={{ width: '100%', padding: '0.5rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
            >
              <option value="default">Default (White)</option>
              <option value="gray">Gray Background</option>
            </select>
          </div>

          <div style={{ marginBottom: '1.25rem' }}>
            <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', marginBottom: '0.4rem' }}>
              Heading Alignment / Position
            </label>
            <select
              value={section.headingPosition || 'top'}
              onChange={(e) => onUpdate({ headingPosition: e.target.value })}
              style={{ width: '100%', padding: '0.5rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
            >
              <option value="top">Top (Centered)</option>
              <option value="left">Left Column</option>
              <option value="right">Right Column</option>
              <option value="split">Split Header (Title Left, Body Right)</option>
            </select>
          </div>

          {section.type === 'cards' && (
            <>
              <div style={{ marginBottom: '1.25rem' }}>
                <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', marginBottom: '0.4rem' }}>
                  Card Columns
                </label>
                <select
                  value={section.cardColumns || 'auto'}
                  onChange={(e) => onUpdate({ cardColumns: e.target.value })}
                  style={{ width: '100%', padding: '0.5rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                >
                  <option value="auto">Auto / Flexible</option>
                  <option value="two">2 Columns</option>
                  <option value="three">3 Columns</option>
                  <option value="four">4 Columns</option>
                </select>
              </div>

              <div style={{ marginBottom: '1.25rem' }}>
                <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', marginBottom: '0.4rem' }}>
                  Card Layout
                </label>
                <select
                  value={section.cardLayout || 'grid'}
                  onChange={(e) => onUpdate({ cardLayout: e.target.value })}
                  style={{ width: '100%', padding: '0.5rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                >
                  <option value="grid">Standard Grid</option>
                  <option value="boxed">Boxed Cards</option>
                  <option value="service_grid">Service Grid</option>
                  <option value="process_flow">Process Flow</option>
                  <option value="agency_features">Agency Features</option>
                  <option value="service_scope">Service Scope</option>
                </select>
              </div>
            </>
          )}

          <div style={{ marginBottom: '1.25rem' }}>
            <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', marginBottom: '0.4rem' }}>
              Custom Section CSS Class
            </label>
            <input
              type="text"
              value={section.customClass || ''}
              onChange={(e) => onUpdate({ customClass: e.target.value })}
              placeholder="e.g. custom-promo-section"
              style={{ width: '100%', padding: '0.5rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
            />
          </div>

          <div style={{ marginBottom: '1.25rem' }}>
            <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', marginBottom: '0.4rem' }}>
              Container CSS Class
            </label>
            <input
              type="text"
              value={section.containerClass || ''}
              onChange={(e) => onUpdate({ containerClass: e.target.value })}
              placeholder="e.g. container-fluid"
              style={{ width: '100%', padding: '0.5rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
            />
          </div>
        </div>
        <div className={styles.drawerFooter}>
          <button
            type="button"
            className={styles.floatingActionBtn}
            style={{ background: '#2563eb', color: '#fff', padding: '0.5rem 1.25rem' }}
            onClick={onClose}
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

/**
 * Main Visual Canvas Editor
 */
const VisualCanvasEditor = ({
  sections = [],
  pageClass = '',
  childPages = [],
  onUpdateSection,
  onUpdateItem,
  onAddItem,
  onDeleteItem,
  onDuplicateSection,
  onDeleteSection,
  onMoveSection,
  onOpenAddModal,
  activeSectionIndex = null,
  setActiveSectionIndex,
}) => {
  const [viewportMode, setViewportMode] = useState('desktop');
  const [drawerSectionIndex, setDrawerSectionIndex] = useState(null);

  return (
    <div className={styles.visualCanvasContainer}>
      {/* Top Bar for Visual Canvas */}
      <div className={styles.canvasTopBar}>
        <div className={styles.canvasModeIndicator}>
          <span className={styles.canvasLivePulse} />
          <span>🎨 VISUAL ON-CANVAS EDITOR</span>
        </div>

        <div className={styles.canvasHelpTip}>
          <span>💡 Click any heading, text, or card directly to type edits • Hover images to change</span>
        </div>

        <div style={{ display: 'flex', gap: '6px' }}>
          <button
            type="button"
            className={styles.floatingActionBtn}
            style={{
              background: viewportMode === 'desktop' ? '#0f172a' : '#f1f5f9',
              color: viewportMode === 'desktop' ? '#fff' : '#475569',
              border: '1px solid #cbd5e1',
            }}
            onClick={() => setViewportMode('desktop')}
          >
            🖥️ Desktop
          </button>
          <button
            type="button"
            className={styles.floatingActionBtn}
            style={{
              background: viewportMode === 'tablet' ? '#0f172a' : '#f1f5f9',
              color: viewportMode === 'tablet' ? '#fff' : '#475569',
              border: '1px solid #cbd5e1',
            }}
            onClick={() => setViewportMode('tablet')}
          >
            💻 Tablet
          </button>
          <button
            type="button"
            className={styles.floatingActionBtn}
            style={{
              background: viewportMode === 'mobile' ? '#0f172a' : '#f1f5f9',
              color: viewportMode === 'mobile' ? '#fff' : '#475569',
              border: '1px solid #cbd5e1',
            }}
            onClick={() => setViewportMode('mobile')}
          >
            📱 Mobile
          </button>
        </div>
      </div>

      {/* Main Visual Canvas Frame */}
      <div
        className={`${styles.canvasWrapper} ${
          viewportMode === 'tablet' ? styles.viewportTablet : viewportMode === 'mobile' ? styles.viewportMobile : ''
        }`}
      >
        {sections.map((section, sIndex) => {
          const isSelected = activeSectionIndex === sIndex;

          return (
            <React.Fragment key={section.id || sIndex}>
              {/* Insert Divider Above */}
              <div className={styles.canvasInsertDivider}>
                <button
                  type="button"
                  className={styles.canvasInsertBtn}
                  onClick={() => onOpenAddModal(sIndex)}
                  title="Insert a new section here"
                >
                  + Insert Section Here
                </button>
              </div>

              {/* Section Block with Interactive Outline */}
              <div
                className={`${styles.canvasSectionBlock} ${isSelected ? styles.isSelected : ''}`}
                onClick={() => setActiveSectionIndex(sIndex)}
              >
                {/* Floating Quick Action Bar on Hover/Selection */}
                <div className={styles.sectionFloatingBar}>
                  <span className={styles.sectionBadge}>
                    #{sIndex + 1} {section.type.replace('_', ' ')}
                  </span>
                  <button
                    type="button"
                    className={styles.floatingActionBtn}
                    onClick={(e) => { e.stopPropagation(); onMoveSection(sIndex, -1); }}
                    disabled={sIndex === 0}
                    title="Move section up"
                  >
                    ▲
                  </button>
                  <button
                    type="button"
                    className={styles.floatingActionBtn}
                    onClick={(e) => { e.stopPropagation(); onMoveSection(sIndex, 1); }}
                    disabled={sIndex === sections.length - 1}
                    title="Move section down"
                  >
                    ▼
                  </button>
                  <button
                    type="button"
                    className={styles.floatingActionBtn}
                    onClick={(e) => { e.stopPropagation(); onDuplicateSection(sIndex); }}
                    title="Duplicate this section"
                  >
                    📋
                  </button>
                  <button
                    type="button"
                    className={`${styles.floatingActionBtn} ${styles.btnPrimary}`}
                    onClick={(e) => { e.stopPropagation(); setDrawerSectionIndex(sIndex); }}
                    title="Open Section Settings"
                  >
                    ⚙️ Settings
                  </button>
                  <button
                    type="button"
                    className={`${styles.floatingActionBtn} ${styles.btnDanger}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (window.confirm(`Delete Section ${sIndex + 1}?`)) onDeleteSection(sIndex);
                    }}
                    title="Delete section"
                  >
                    🗑️
                  </button>
                </div>

                {/* Render the Interactive Live Section */}
                <InteractiveSection
                  section={section}
                  sectionIndex={sIndex}
                  onUpdate={(updates) => onUpdateSection(sIndex, updates)}
                  onUpdateItem={onUpdateItem}
                  onAddItem={onAddItem}
                  onDeleteItem={onDeleteItem}
                />
              </div>
            </React.Fragment>
          );
        })}

        {/* Bottom Insert Section Button */}
        <div style={{ padding: '2rem', textAlign: 'center', background: '#f8fafc', borderTop: '1px dashed #cbd5e1' }}>
          <button
            type="button"
            className={styles.inlineAddBtn}
            onClick={() => onOpenAddModal(sections.length)}
            style={{ padding: '10px 24px', fontSize: '0.9rem' }}
          >
            + Add New Section to Page
          </button>
        </div>
      </div>

      {/* Settings Drawer */}
      {drawerSectionIndex !== null && sections[drawerSectionIndex] && (
        <SectionSettingsDrawer
          section={sections[drawerSectionIndex]}
          sectionIndex={drawerSectionIndex}
          onUpdate={(updates) => onUpdateSection(drawerSectionIndex, updates)}
          onClose={() => setDrawerSectionIndex(null)}
        />
      )}
    </div>
  );
};

export default VisualCanvasEditor;
