import React, { useState, useMemo } from 'react';
import styles from './SectionPickerModal.module.css';
import { LOCAL_MARKETING_LANDING_TEMPLATE } from '../../utils/localMarketingLandingPage';

const SECTION_CATEGORIES = [
  { id: 'all', label: 'All Sections' },
  { id: 'pages', label: 'Full Landing Pages' },
  { id: 'content', label: 'Content & Media' },
  { id: 'cards', label: 'Cards & Grids' },
  { id: 'interactive', label: 'Interactive & Tabs' },
  { id: 'process', label: 'Process & Features' },
  { id: 'conversion', label: 'Conversion & Social' },
];

const SECTION_TEMPLATES = [
  {
    type: 'dynamic_form', label: 'Dynamic Form', icon: '📋', category: 'conversion',
    badge: 'Reusable form', badgeColor: 'blue',
    description: 'Add a saved form alongside editable headings and content.',
    bestFor: 'Enquiries, applications, quote requests and lead generation',
    features: ['Select a reusable form from Forms', 'Form on the left or right', 'Responsive layout', 'Configurable fields and email delivery'],
    diagram: <div className={styles.diagramCta}><div className={styles.diagCtaTitle}>Let’s talk</div><div className={styles.diagCtaSub} /><div className={styles.diagCtaBtn}>Send enquiry →</div></div>,
  },
  {
    type: LOCAL_MARKETING_LANDING_TEMPLATE,
    label: 'Full Landing Page — Local Marketing',
    icon: '📄', category: 'pages', badge: '14 Sections', badgeColor: 'amber',
    description: 'Insert a complete Louisville marketing landing page with editable sections, two enquiry forms, benefits, services, locations, reviews and FAQs.',
    bestFor: 'Local business campaigns and lead generation landing pages',
    features: [
      'Complete page layout added in one click',
      'Every section remains individually editable',
      'Existing page content and settings are preserved',
      'Review placeholders must be replaced before publishing',
    ],
    diagram: (
      <div className={styles.diagramSteps}>
        <div className={styles.diagStepsList}>
          <div className={styles.diagLineTitle}>Hero + Form</div>
          <div className={styles.diagLine}>Benefits · Services · Locations</div>
          <div className={styles.diagLine}>Strategy · Reviews · FAQ</div>
          <div className={styles.diagCtaBtn}>Strategy Call →</div>
        </div>
      </div>
    ),
  },
  {
    type: 'hero',
    label: 'Hero + CTAs',
    icon: '🏔️',
    category: 'conversion',
    badge: 'Page Header',
    badgeColor: 'blue',
    description: 'Full-width page hero with background, highlighted headline, two buttons and trust points.',
    bestFor: 'Flexible page header and primary calls to action',
    features: [
      'Desktop and mobile background images',
      'Optional logo and highlighted headline',
      'Two editable CTA buttons',
      'Trust points below the buttons',
    ],
    diagram: (
      <div className={styles.diagramCta}>
        <div className={styles.diagCtaTitle}>Ready to Scale?</div>
        <div className={styles.diagCtaSub} />
        <div className={styles.diagCtaBtn}>Book a Call →</div>
      </div>
    ),
  },
  {
    type: 'text_media',
    label: 'Text & Media',
    icon: '🖼️',
    category: 'content',
    badge: 'Popular',
    badgeColor: 'blue',
    description: 'Split 2-column layout pairing rich copy with photos, illustrations, or videos.',
    bestFor: 'About Us, product storytelling, feature introductions',
    features: [
      'Two-column side-by-side split layout',
      'Heading, rich paragraph & bullet points',
      'Image or video box with flexible alignment',
      'Built-in call-to-action (CTA) button',
    ],
    diagram: (
      <div className={styles.diagramTextMedia}>
        <div className={styles.diagColText}>
          <div className={styles.diagLineTitle} />
          <div className={styles.diagLine} />
          <div className={styles.diagLine} style={{ width: '75%' }} />
          <div className={styles.diagBtn} />
        </div>
        <div className={styles.diagColImage}>
          <div className={styles.diagImageBox}>
            <span className={styles.diagImagePlaceholder}>Media</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    type: 'cards',
    label: 'Flexible Cards Grid',
    icon: '🗂️',
    category: 'cards',
    badge: 'Multi-Purpose',
    badgeColor: 'amber',
    description: 'Responsive multi-column cards with icons, headings, descriptions, and action links.',
    bestFor: 'Services list, core features, team benefits, process steps',
    features: [
      '2, 3, or 4 column responsive grid',
      'Icon headers with custom color accents',
      'Card hover lift & shadow effects',
      'Individual card CTA links & buttons',
    ],
    diagram: (
      <div className={styles.diagramCards}>
        <div className={styles.diagCard}>
          <div className={styles.diagCardIcon} style={{ background: '#f97316' }} />
          <div className={styles.diagCardTitle} />
          <div className={styles.diagCardLine} />
        </div>
        <div className={styles.diagCard}>
          <div className={styles.diagCardIcon} style={{ background: '#2563eb' }} />
          <div className={styles.diagCardTitle} />
          <div className={styles.diagCardLine} />
        </div>
        <div className={styles.diagCard}>
          <div className={styles.diagCardIcon} style={{ background: '#10b981' }} />
          <div className={styles.diagCardTitle} />
          <div className={styles.diagCardLine} />
        </div>
      </div>
    ),
  },
  {
    type: 'numbered_steps',
    label: 'Numbered Steps + Media',
    icon: '🔢',
    category: 'process',
    badge: 'Workflow',
    badgeColor: 'purple',
    description: 'Step-by-step roadmap with numbered milestones paired with a preview image.',
    bestFor: 'How it works, onboarding flows, setup tutorials, methodologies',
    features: [
      'Sequential ordered circles (1, 2, 3...)',
      'Step title, subtext & progress lines',
      'Side media box for software mockup or graphic',
      'Clear guided user walkthrough',
    ],
    diagram: (
      <div className={styles.diagramSteps}>
        <div className={styles.diagStepsList}>
          <div className={styles.diagStepItem}>
            <span className={styles.diagStepNum}>1</span>
            <div className={styles.diagCardLine} style={{ width: '70%' }} />
          </div>
          <div className={styles.diagStepItem}>
            <span className={styles.diagStepNum}>2</span>
            <div className={styles.diagCardLine} style={{ width: '85%' }} />
          </div>
          <div className={styles.diagStepItem}>
            <span className={styles.diagStepNum}>3</span>
            <div className={styles.diagCardLine} style={{ width: '60%' }} />
          </div>
        </div>
        <div className={styles.diagColImage}>
          <div className={styles.diagImageBox}>
            <span className={styles.diagImagePlaceholder}>Graphic</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    type: 'comparison',
    label: 'Comparison Table',
    icon: '⚖️',
    category: 'content',
    badge: 'Compare',
    badgeColor: 'emerald',
    description: 'Side-by-side contrast boxes to showcase advantages against alternatives.',
    bestFor: 'Before vs After, Traditional vs Our Solution, Competitor matrix',
    features: [
      'Side-by-side contrast cards (Red vs Green / Bad vs Good)',
      'Feature checklists with green checks & red crosses',
      'Highlight ribbons for recommended option',
      'Conversion-focused value proposition',
    ],
    diagram: (
      <div className={styles.diagramComparison}>
        <div className={styles.diagCompBox}>
          <div className={styles.diagHeaderBad}>Traditional</div>
          <div className={styles.diagLine} />
          <div className={styles.diagLine} style={{ width: '70%' }} />
        </div>
        <div className={`${styles.diagCompBox} ${styles.diagCompBoxActive}`}>
          <div className={styles.diagHeaderGood}>Our Solution</div>
          <div className={styles.diagLine} />
          <div className={styles.diagLine} style={{ width: '90%' }} />
        </div>
      </div>
    ),
  },
  {
    type: 'tabs',
    label: 'Interactive Tabs',
    icon: '📑',
    category: 'interactive',
    badge: 'Interactive',
    badgeColor: 'indigo',
    description: 'Tabbed navigation to organize heavy content into clean switchable panels.',
    bestFor: 'Multiple service pillars, product specs, category breakdowns',
    features: [
      'Clean horizontal clickable tab buttons',
      'Instant panel switching without page reloads',
      'Supports rich text, icons & media inside tabs',
      'Keeps long pages compact and organized',
    ],
    diagram: (
      <div className={styles.diagramTabs}>
        <div className={styles.diagTabHeaders}>
          <div className={`${styles.diagTabItem} ${styles.diagTabActive}`}>Overview</div>
          <div className={styles.diagTabItem}>Features</div>
          <div className={styles.diagTabItem}>Tech</div>
        </div>
        <div className={styles.diagTabBody}>
          <div className={styles.diagLineTitle} style={{ width: '50%' }} />
          <div className={styles.diagLine} />
          <div className={styles.diagLine} style={{ width: '75%' }} />
        </div>
      </div>
    ),
  },
  {
    type: 'specialist_tabs',
    label: 'Specialist Tabs',
    icon: '👥',
    category: 'interactive',
    badge: 'Team & Skills',
    badgeColor: 'cyan',
    description: 'Department & specialist selector displaying role capabilities and credentials.',
    bestFor: 'Team expertise, developer/engineer roles, specialized services',
    features: [
      'Pill-style category selector',
      'Role cards with competency badges',
      'Skill list and experience bullet points',
      'Direct contact or booking trigger',
    ],
    diagram: (
      <div className={styles.diagramSpecialist}>
        <div className={styles.diagSpecRow}>
          <span className={`${styles.diagSpecPill} ${styles.diagSpecPillActive}`}>Frontend</span>
          <span className={styles.diagSpecPill}>Backend</span>
          <span className={styles.diagSpecPill}>DevOps</span>
        </div>
        <div className={styles.diagSpecContent}>
          <div className={styles.diagSpecCard}>
            <div className={styles.diagCardLine} style={{ width: '60%' }} />
            <div className={styles.diagLine} style={{ width: '90%' }} />
          </div>
          <div className={styles.diagSpecCard}>
            <div className={styles.diagCardLine} style={{ width: '50%' }} />
            <div className={styles.diagLine} style={{ width: '85%' }} />
          </div>
        </div>
      </div>
    ),
  },
  {
    type: 'expertise_sla',
    label: 'Expertise & SLA',
    icon: '🛡️',
    category: 'process',
    badge: 'Enterprise',
    badgeColor: 'blue',
    description: 'Structured grid highlighting service uptime, response times, and guarantees.',
    bestFor: 'B2B enterprise pitches, SLA commitments, warranty & trust building',
    features: [
      'Service level benchmark badges (e.g. 99.99% Uptime)',
      'Guaranteed response time callouts (e.g. < 15 Min)',
      'Security & compliance trust highlights',
      'Structured technical capability columns',
    ],
    diagram: (
      <div className={styles.diagramSla}>
        <div className={styles.diagSlaHeader}>
          <span className={styles.diagSlaBadge}>99.9% Uptime</span>
          <span className={styles.diagSlaBadge}>24/7 SLA</span>
        </div>
        <div className={styles.diagSlaGrid}>
          <div className={styles.diagSlaMini}><span className={styles.diagMiniTxt}>Fast</span></div>
          <div className={styles.diagSlaMini}><span className={styles.diagMiniTxt}>Secure</span></div>
          <div className={styles.diagSlaMini}><span className={styles.diagMiniTxt}>Scalable</span></div>
        </div>
      </div>
    ),
  },
  {
    type: 'carousel',
    label: 'Carousel / Slider',
    icon: '🎠',
    category: 'cards',
    badge: 'Slider',
    badgeColor: 'rose',
    description: 'Swipeable horizontal slider showcasing portfolio projects or brand highlights.',
    bestFor: 'Portfolio galleries, featured case studies, visual project showcases',
    features: [
      'Smooth swipe & auto-scroll cards',
      'Hero image banners with titles & tags',
      'Navigation arrows & dot indicators',
      'Space-saving horizontal showcase',
    ],
    diagram: (
      <div className={styles.diagramCarousel}>
        <div className={styles.diagSlide} />
        <div className={`${styles.diagSlide} ${styles.diagSlideCenter}`}>
          <div className={styles.diagCardLine} style={{ width: '60%', margin: '0 auto 4px' }} />
          <div className={styles.diagBtn} style={{ margin: '0 auto', transform: 'scale(0.8)' }} />
        </div>
        <div className={styles.diagSlide} />
      </div>
    ),
  },
  {
    type: 'case_study_grid',
    label: 'Case Study Grid',
    icon: '📈',
    category: 'content',
    badge: 'Dynamic',
    badgeColor: 'emerald',
    description: 'Curated showcase of client success stories with key growth metrics and stats.',
    bestFor: 'Client results, case studies, portfolio grids, proven ROI',
    features: [
      'Visual thumbnail cards with overlay links',
      'Highlighted KPI metric badges (+120% Traffic)',
      'Client industry & category tags',
      'Direct link to full in-depth case study',
    ],
    diagram: (
      <div className={styles.diagramCaseGrid}>
        <div className={styles.diagCaseCard}>
          <div className={styles.diagCaseImg} />
          <div className={styles.diagCaseStat}>+120% ROI</div>
        </div>
        <div className={styles.diagCaseCard}>
          <div className={styles.diagCaseImg} />
          <div className={styles.diagCaseStat}>+85% Leads</div>
        </div>
      </div>
    ),
  },
  {
    type: 'subscription_plans',
    label: 'Subscription Plans / Pricing',
    icon: '💳',
    category: 'conversion',
    badge: 'High Conversion',
    badgeColor: 'amber',
    description: 'Tiered pricing cards with price tags, billing options, feature lists, and CTAs.',
    bestFor: 'SaaS plans, service packages, monthly/yearly subscription tiers',
    features: [
      'Tiered pricing columns (Starter, Pro, Enterprise)',
      'Highlighted "Most Popular" or "Best Value" card',
      'Feature checklists with included/excluded items',
      'Clear "Get Started" purchase buttons',
    ],
    diagram: (
      <div className={styles.diagramPricing}>
        <div className={styles.diagPriceCard}>
          <div className={styles.diagPriceVal}>$29</div>
          <div className={styles.diagLine} />
          <div className={styles.diagBtn} />
        </div>
        <div className={`${styles.diagPriceCard} ${styles.diagPriceFeatured}`}>
          <div className={styles.diagPriceTag}>Popular</div>
          <div className={styles.diagPriceVal} style={{ color: '#2563eb' }}>$79</div>
          <div className={styles.diagLine} />
          <div className={styles.diagBtn} style={{ background: '#2563eb' }} />
        </div>
        <div className={styles.diagPriceCard}>
          <div className={styles.diagPriceVal}>$199</div>
          <div className={styles.diagLine} />
          <div className={styles.diagBtn} />
        </div>
      </div>
    ),
  },
  {
    type: 'statistics',
    label: 'Statistics & Metrics',
    icon: '📊',
    category: 'conversion',
    badge: 'Social Proof',
    badgeColor: 'blue',
    description: 'Large bold numeric counters designed to build instant credibility and trust.',
    bestFor: 'Company milestones, user stats, uptime records, satisfaction scores',
    features: [
      'Big, bold numbers (e.g. 99.9%, 10M+, 500+)',
      'Descriptive labels below each counter',
      '3 or 4 column high-impact counter row',
      'Great for placing directly below hero sections',
    ],
    diagram: (
      <div className={styles.diagramStats}>
        <div className={styles.diagStatItem}>
          <span className={styles.diagStatNum}>99%</span>
          <span className={styles.diagStatLabel}>Satisfaction</span>
        </div>
        <div className={styles.diagStatItem}>
          <span className={styles.diagStatNum}>10M+</span>
          <span className={styles.diagStatLabel}>Users</span>
        </div>
        <div className={styles.diagStatItem}>
          <span className={styles.diagStatNum}>24/7</span>
          <span className={styles.diagStatLabel}>Support</span>
        </div>
      </div>
    ),
  },
  {
    type: 'testimonial',
    label: 'Client Testimonials',
    icon: '💬',
    category: 'conversion',
    badge: 'Reviews',
    badgeColor: 'purple',
    description: 'Customer review quotes with client avatars, names, titles, and star ratings.',
    bestFor: 'Client recommendations, social proof, quotes, case reviews',
    features: [
      'Quote cards with client profile photo / avatar',
      '5-star rating icon display',
      'Client name, position, and company logo',
      'Clean grid or slider presentation',
    ],
    diagram: (
      <div className={styles.diagramTestimonials}>
        <div className={styles.diagTestCard}>
          <div className={styles.diagTestHeader}>
            <div className={styles.diagAvatar} />
            <span className={styles.diagStars}>★★★★★</span>
          </div>
          <div className={styles.diagQuoteLine} />
          <div className={styles.diagQuoteLine} style={{ width: '60%' }} />
        </div>
        <div className={styles.diagTestCard}>
          <div className={styles.diagTestHeader}>
            <div className={styles.diagAvatar} style={{ background: '#10b981' }} />
            <span className={styles.diagStars}>★★★★★</span>
          </div>
          <div className={styles.diagQuoteLine} />
          <div className={styles.diagQuoteLine} style={{ width: '70%' }} />
        </div>
      </div>
    ),
  },
  {
    type: 'faq',
    label: 'FAQ Accordion',
    icon: '❓',
    category: 'conversion',
    badge: 'Q&A',
    badgeColor: 'teal',
    description: 'Collapsible questions and answers to address objections and solve user doubts.',
    bestFor: 'Frequently asked questions, return policies, billing inquiries',
    features: [
      'Expandable question accordions with +/- triggers',
      'Smooth open/close animation',
      'Supports rich text answers, links & formatting',
      'Eliminates page clutter by hiding long answers',
    ],
    diagram: (
      <div className={styles.diagramFaq}>
        <div className={styles.diagFaqItem}>
          <div className={styles.diagFaqQ} />
          <span className={styles.diagFaqIcon}>+</span>
        </div>
        <div className={`${styles.diagFaqItem} ${styles.diagFaqOpen}`}>
          <div className={styles.diagFaqQ} />
          <span className={styles.diagFaqIcon}>−</span>
          <div className={styles.diagFaqA} />
        </div>
        <div className={styles.diagFaqItem}>
          <div className={styles.diagFaqQ} />
          <span className={styles.diagFaqIcon}>+</span>
        </div>
      </div>
    ),
  },
  {
    type: 'cta_banner',
    label: 'Orange CTA Banner',
    icon: '📣',
    category: 'conversion',
    badge: 'Editable',
    badgeColor: 'rose',
    description: 'Orange rounded banner with editable text, a mascot image, and a call-to-action button.',
    bestFor: 'Contact prompts and promotional banners anywhere on a flexible page',
    features: [
      'Editable heading and supporting text',
      'Upload or remove the mascot image',
      'Editable button label and destination',
      'Responsive layout for desktop and mobile',
    ],
    diagram: (
      <div className={styles.diagramCta}>
        <div className={styles.diagCtaTitle}>Grow Your Business</div>
        <div className={styles.diagCtaSub} />
        <div className={styles.diagCtaBtn}>Let’s Get Started!</div>
      </div>
    ),
  },
  {
    type: 'cta',
    label: 'Call to Action (CTA)',
    icon: '🚀',
    category: 'conversion',
    badge: 'High Impact',
    badgeColor: 'rose',
    description: 'High-contrast conversion banner designed to guide visitors to take action.',
    bestFor: 'Final bottom CTA, free trial signups, contact prompts, demo requests',
    features: [
      'Eye-catching high contrast or gradient background',
      'High-impact headline and subheadline',
      'Prominent primary & secondary action buttons',
      'Guaranteed attention at section junctions',
    ],
    diagram: (
      <div className={styles.diagramCta}>
        <div className={styles.diagCtaTitle}>Ready to Get Started?</div>
        <div className={styles.diagCtaSub} />
        <div className={styles.diagCtaBtn}>Start Free Trial</div>
      </div>
    ),
  },
  {
    type: 'icon_list',
    label: 'Icon Feature List',
    icon: '⚡',
    category: 'content',
    badge: 'Features',
    badgeColor: 'emerald',
    description: 'Scannable checklist of bulleted features with vibrant icons and key points.',
    bestFor: 'Quick highlights, included perks, capability checklists',
    features: [
      'Icon bullet rows with custom colored checkmarks',
      'Short punchy titles with supporting description',
      'Clean boxed or minimal borderless styling',
      'Easy for skimming visitors to absorb quickly',
    ],
    diagram: (
      <div className={styles.diagramIconList}>
        <div className={styles.diagIconRow}>
          <div className={styles.diagIconDot}>✓</div>
          <div className={styles.diagLine} style={{ width: '85%' }} />
        </div>
        <div className={styles.diagIconRow}>
          <div className={styles.diagIconDot}>✓</div>
          <div className={styles.diagLine} style={{ width: '70%' }} />
        </div>
        <div className={styles.diagIconRow}>
          <div className={styles.diagIconDot}>✓</div>
          <div className={styles.diagLine} style={{ width: '80%' }} />
        </div>
      </div>
    ),
  },
];

const SectionPickerModal = ({ isOpen, onClose, onSelectSection }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('cards'); // 'cards' (rich bullet cards) or 'compact'

  const filteredTemplates = useMemo(() => {
    return SECTION_TEMPLATES.filter((template) => {
      const matchesCategory =
        selectedCategory === 'all' || template.category === selectedCategory;
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        template.label.toLowerCase().includes(query) ||
        template.description.toLowerCase().includes(query) ||
        template.bestFor.toLowerCase().includes(query) ||
        template.features.some((f) => f.toLowerCase().includes(query)) ||
        template.type.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContainer} onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <header className={styles.modalHeader}>
          <div className={styles.headerLeft}>
            <div className={styles.headerIcon}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <rect x="3" y="3" width="18" height="18" rx="3" ry="3" />
                <line x1="12" y1="8" x2="12" y2="16" />
                <line x1="8" y1="12" x2="16" y2="12" />
              </svg>
            </div>
            <div>
              <div className={styles.titleRow}>
                <h2 className={styles.modalTitle}>Add Section</h2>
                <span className={styles.countBadge}>{SECTION_TEMPLATES.length} templates</span>
              </div>
              <p className={styles.modalSubtitle}>
                Choose a pre-built section layout with structured content and styling.
              </p>
            </div>
          </div>
          <button
            type="button"
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Close modal"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </header>

        {/* Filter & Search Bar */}
        <div className={styles.filterBar}>
          <div className={styles.searchRow}>
            <div className={styles.searchBox}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                type="text"
                placeholder="Search section templates by name, purpose, or keyword (e.g. Cards, Tabs, FAQ, Pricing, Reviews)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
              />
              {searchQuery && (
                <button
                  type="button"
                  className={styles.clearSearch}
                  onClick={() => setSearchQuery('')}
                  title="Clear search"
                >
                  ✕
                </button>
              )}
            </div>

            <div className={styles.viewModeToggle}>
              <button
                type="button"
                className={`${styles.viewBtn} ${viewMode === 'cards' ? styles.viewBtnActive : ''}`}
                onClick={() => setViewMode('cards')}
                title="Detailed cards view with bullet points"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="14" width="7" height="7" rx="1" />
                  <rect x="3" y="14" width="7" height="7" rx="1" />
                </svg>
                Detailed
              </button>
              <button
                type="button"
                className={`${styles.viewBtn} ${viewMode === 'compact' ? styles.viewBtnActive : ''}`}
                onClick={() => setViewMode('compact')}
                title="Compact wireframe preview"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
                Compact
              </button>
            </div>
          </div>

          <div className={styles.categoryPills}>
            {SECTION_CATEGORIES.map((cat) => {
              const count =
                cat.id === 'all'
                  ? SECTION_TEMPLATES.length
                  : SECTION_TEMPLATES.filter((t) => t.category === cat.id).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  className={`${styles.categoryPill} ${
                    selectedCategory === cat.id ? styles.categoryPillActive : ''
                  }`}
                  onClick={() => setSelectedCategory(cat.id)}
                >
                  <span>{cat.label}</span>
                  <span className={styles.pillCount}>{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Section Cards Grid */}
        <div className={`${styles.templateGrid} ${viewMode === 'compact' ? styles.compactGrid : ''}`}>
          {filteredTemplates.length === 0 ? (
            <div className={styles.noResults}>
              <div className={styles.noResultsIcon}>🔍</div>
              <p className={styles.noResultsTitle}>No section layouts match "{searchQuery}"</p>
              <p className={styles.noResultsSub}>Try searching for different keywords like 'pricing', 'reviews', or 'features'</p>
              <button
                type="button"
                className={styles.resetSearchBtn}
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
              >
                Show All Templates
              </button>
            </div>
          ) : (
            filteredTemplates.map((template) => (
              <div
                key={template.type}
                className={styles.templateCard}
                onClick={() => {
                  onSelectSection(template.type);
                  onClose();
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    onSelectSection(template.type);
                    onClose();
                  }
                }}
              >
                {/* Visual Diagram Banner */}
                <div className={styles.diagramWrapper}>
                  {template.diagram}
                  <div className={styles.diagramHoverOverlay}>
                    <span className={styles.insertBtn}>+ Insert {template.label}</span>
                  </div>
                </div>

                {/* Card Content & Bullet Points */}
                <div className={styles.templateInfo}>
                  <div className={styles.templateHeader}>
                    <div className={styles.titleWithIcon}>
                      <span className={styles.sectionIcon}>{template.icon}</span>
                      <h3 className={styles.templateName}>{template.label}</h3>
                    </div>
                    {template.badge && (
                      <span className={`${styles.templateBadge} ${styles[`badge_${template.badgeColor}`]}`}>
                        {template.badge}
                      </span>
                    )}
                  </div>

                  <p className={styles.templateDesc}>{template.description}</p>

                  {/* "Best For" Tag */}
                  <div className={styles.bestForBox}>
                    <span className={styles.bestForLabel}>🎯 Best for:</span>
                    <span className={styles.bestForText}>{template.bestFor}</span>
                  </div>

                  {/* Bullet Points List */}
                  {viewMode === 'cards' && template.features && (
                    <div className={styles.featuresSection}>
                      <div className={styles.featuresTitle}>What's included:</div>
                      <ul className={styles.featureList}>
                        {template.features.map((feat, idx) => (
                          <li key={idx} className={styles.featureItem}>
                            <span className={styles.featureBullet}>✓</span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Action CTA Button */}
                  <div className={styles.cardFooter}>
                    <button
                      type="button"
                      className={styles.chooseSectionBtn}
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectSection(template.type);
                        onClose();
                      }}
                    >
                      <span>+ Add to Page</span>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default SectionPickerModal;
