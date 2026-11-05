import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import GrapesJSEditor from '../../components/admin/GrapesJSEditor';
import Alert from '../../components/common/Alert';
import Button from '../../components/common/Button';
import Loading from '../../components/common/Loading';
import pageService from '../../services/pageService';
import settingService from '../../services/settingService';
import uploadService from '../../services/uploadService';
import FlexiblePageRenderer from '../public/FlexiblePageRenderer';
import SectionPickerModal from '../../components/admin/SectionPickerModal';
import PageLivePreviewModal from '../../components/admin/PageLivePreviewModal';
import VisualCanvasEditor from '../../components/admin/VisualCanvasEditor';
import DynamicFormSectionEditor from '../../components/admin/DynamicFormSectionEditor';
import {
  createFlexibleCard,
  createFlexibleSubscriptionPlan,
  createFlexibleBenchmark,
  createFlexibleComparisonItem,
  createFlexibleFaq,
  createFlexibleMetric,
  createFlexibleTestimonial,
  createFlexiblePageData,
  createFlexibleSection,
  createSectionId,
  FLEXIBLE_PAGE_VERSION,
  getImageUrl,
  getHeroHeadlineHtml,
  parseFlexiblePageContent,
  serializeFlexiblePageContent,
  stripHtml,
} from '../../utils/flexiblePage';
import styles from './FlexiblePageBuilder.module.css';
import { LOCAL_MARKETING_LANDING_TEMPLATE, insertLocalMarketingLandingSections } from '../../utils/localMarketingLandingPage';

const classNames = (...classes) => classes.filter(Boolean).join(' ');

const getSectionTypeLabel = (type) =>
  SECTION_TYPES.find((t) => t.value === type)?.label || type;

const getSectionPreview = (section) => {
  if (section.title) return stripHtml(section.title);
  if (section.subtitle) return stripHtml(section.subtitle);
  if (section.body) return stripHtml(section.body);
  if (section.cards?.[0]?.title) return `Card: ${stripHtml(section.cards[0].title)}`;
  if (section.steps?.[0]?.title) return `Step: ${stripHtml(section.steps[0].title)}`;
  if (section.sliderCards?.[0]?.title) return `Slide: ${stripHtml(section.sliderCards[0].title)}`;
  if (section.rawHtml) return 'Custom HTML Content';
  return '';
};

const SECTION_TYPES = [
  { value: 'hero', label: 'Hero + CTAs' },
  { value: 'lead_form', label: 'Landing Page Enquiry Form' },
  { value: 'dynamic_form', label: 'Dynamic Form' },
  { value: 'text_media', label: 'Text / Image' },
  { value: 'cards', label: 'Cards' },
  { value: 'comparison', label: 'Comparison' },
  { value: 'numbered_steps', label: 'Numbered Steps + Image' },
  { value: 'carousel', label: 'Carousel / Slider' },
  { value: 'case_study_grid', label: 'Dynamic Case Study Grid' },
  { value: 'tabs', label: 'Tabs' },
  { value: 'specialist_tabs', label: 'Specialist Tabs' },
  { value: 'expertise_sla', label: 'Expertise & SLA' },
  { value: 'subscription_plans', label: 'Subscription Plans' },
  { value: 'faq', label: 'FAQ' },
  { value: 'cta', label: 'CTA' },
  { value: 'cta_banner', label: 'Orange CTA Banner' },
  { value: 'icon_list', label: 'Icon List' },
  { value: 'statistics', label: 'Statistics' },
  { value: 'testimonial', label: 'Testimonial' },
  // { value: 'raw_html', label: 'Raw HTML' },
];

const BACKGROUNDS = [
  { value: 'white', label: 'White' },
  { value: 'gray', label: 'Gray' },
];

const HEADING_POSITIONS = [
  { value: 'top', label: 'Top (Centered)' },
  { value: 'split', label: 'Split Header (Title Left, Text Right on Top)' },
  { value: 'left', label: 'Sidebar Left (2-Column Side-by-Side)' },
  { value: 'right', label: 'Sidebar Right (2-Column Side-by-Side)' },
];

const CARD_LAYOUTS = [
  { value: 'grid', label: 'Simple Grid' },
  { value: 'boxed', label: 'Bordered Boxes' },
  { value: 'service_grid', label: 'Service Cards' },
  { value: 'ghost_grid', label: 'Ghost Number Grid (Outline Numbers)' },
  { value: 'intent_checklist', label: 'Intent / Checklist Gradient Cards' },
  { value: 'process_flow', label: 'Process Flow (Cards with Arrows)' },
  { value: 'agency_features', label: 'Agency Feature Cards' },
  { value: 'agency_workflow', label: 'Agency Workflow Cards' },
  { value: 'service_scope', label: 'Service Scope Cards' },
];

const CARD_COLUMNS = [
  { value: 'auto', label: 'Auto (Max 3 / 4)' },
  { value: 'four', label: 'Four Columns' },
  { value: 'three', label: 'Three Columns' },
  { value: 'two', label: 'Two Columns' },
  { value: 'one', label: 'One Column' },
];

const CARD_ICON_BG_OPTIONS = [
  { value: 'orange', label: 'Orange (Theme Accent)' },
  { value: 'navy', label: 'Dark Blue (Theme Accent)' },
];

const createDefaultSection = (type) => {
  const section = createFlexibleSection(type);

  if (type === 'dynamic_form') {
    section.title = '<h2>Tell us how we can help</h2>';
    section.body = '<p>Share a few details and our team will be in touch.</p>';
  }

  if (type === 'hero') {
    section.title = '<h1>Ready to Scale Your Agency <span style="color: #ff671b; display: block;">Without Expanding Your Team?</span></h1>';
    section.body = '<p>Get reliable white label support across SEO, paid media, content and web development — delivered behind your brand.</p>';
    section.buttonText = 'Book a Partnership Call';
    section.buttonUrl = '/contact';
    section.heroSecondaryButtonText = 'Explore White Label Services';
    section.heroSecondaryButtonUrl = '/services';
    section.heroTrustPoints = ['Confidential White Label Support', 'Flexible Project & Ongoing Fulfillment'];
  }

  if (type === 'cards') {
    section.title = '<h2>Featured Capabilities & Solutions</h2>';
    section.subtitle = '';
    section.cardLayout = 'grid';
    section.cardColumns = 'auto';
    section.cardNumbering = false;
    section.cards = [
      { ...createFlexibleCard(), title: '<h3>Strategic Planning</h3>', body: '<p>Comprehensive discovery, market research, and goal alignment.</p>' },
      { ...createFlexibleCard(), title: '<h3>Execution & Launch</h3>', body: '<p>Flawless campaign setup and precision engineering.</p>' },
      { ...createFlexibleCard(), title: '<h3>Continuous Growth</h3>', body: '<p>Data-driven optimization to accelerate ROI and customer value.</p>' },
    ];
  }

  if (type === 'comparison') {
    section.title = '<h2>Why Choose Our Approach</h2>';
    section.subtitle = '';
    section.comparisonLeftTitle = 'Standard Agency Model';
    section.comparisonLeftBadge = 'The Old Way';
    section.comparisonRightTitle = 'Our Growth Partnership';
    section.comparisonRightBadge = 'Chooli Advantage';
    section.comparisonLeftItems = [
      { ...createFlexibleComparisonItem(), title: 'Slow turnaround times', description: 'Weeks of delays and back-and-forth emails' },
      { ...createFlexibleComparisonItem(), title: 'Limited transparency', description: 'Hidden fees and obscure metric reports' },
      { ...createFlexibleComparisonItem(), title: 'Cookie-cutter strategies', description: 'Generic templates with minimal customization' },
    ];
    section.comparisonRightItems = [
      { ...createFlexibleComparisonItem(), title: 'Rapid Agile Delivery', description: 'Direct slack collaboration and rapid sprints' },
      { ...createFlexibleComparisonItem(), title: '100% Real-Time Transparency', description: 'Live reporting dashboards and open access' },
      { ...createFlexibleComparisonItem(), title: 'Engineered Tailored Growth', description: 'Custom-built strategy mapped to your exact metrics' },
    ];
  }

  if (type === 'numbered_steps') {
    section.title = '<h2>Our Proven 4-Step Process</h2>';
    section.subtitle = '';
    section.headingPosition = 'split';
    section.imagePosition = 'right';
    section.cards = [
      { ...createFlexibleCard(), title: '<h3>1. Discovery & Audit</h3>', body: '<p>In-depth analysis of your current market share, competitors, and growth bottlenecks.</p>' },
      { ...createFlexibleCard(), title: '<h3>2. Strategic Roadmap</h3>', body: '<p>Tailored blueprint with transparent milestones and key performance targets.</p>' },
      { ...createFlexibleCard(), title: '<h3>3. Rapid Execution</h3>', body: '<p>High-converting assets, campaign setups, and automated funnel builds.</p>' },
      { ...createFlexibleCard(), title: '<h3>4. Scale & Optimize</h3>', body: '<p>Continuous iterative testing and budget scaling to maximize profitability.</p>' },
    ];
  }

  if (type === 'carousel') {
    section.title = '<h2>Featured Client Success Showcases</h2>';
    section.subtitle = '';
    section.cards = [
      { ...createFlexibleCard(), title: '<h3>E-Commerce Growth Surge</h3>', body: '<p>Scaled direct-to-consumer revenue by 320% with paid social funnels.</p>', imageStyle: 'banner' },
      { ...createFlexibleCard(), title: '<h3>B2B Lead Acceleration</h3>', body: '<p>Generated 450+ qualified sales leads with hyper-targeted search ads.</p>', imageStyle: 'banner' },
      { ...createFlexibleCard(), title: '<h3>Brand Overhaul & UX</h3>', body: '<p>Complete digital redesign boosting conversion rates by 84%.</p>', imageStyle: 'banner' },
    ];
  }

  if (type === 'tabs') {
    section.title = '<h2>Explore Our Core Capabilities</h2>';
    section.subtitle = '';
    section.tabs = [
      { ...createFlexibleCard(), title: 'SEO & Organic Growth', body: '<p>Dominate high-intent search terms and attract sustainable qualified traffic.</p>' },
      { ...createFlexibleCard(), title: 'Paid Advertising', body: '<p>High-converting PPC and social ad campaigns engineered for positive ROI.</p>' },
      { ...createFlexibleCard(), title: 'Web & Funnel Design', body: '<p>Modern, responsive digital experiences built to turn visitors into buyers.</p>' },
    ];
  }

  if (type === 'specialist_tabs') {
    section.title = '<h2>Specialized Digital Team</h2>';
    section.tabs = Array.from({ length: 6 }, () => createFlexibleCard());
  }

  if (type === 'expertise_sla') {
    section.title = '<h2>Enterprise SLA & Quality Standards</h2>';
    section.background = 'gray';
    section.slaBenchmarks = Array.from({ length: 3 }, () => createFlexibleBenchmark());
    section.cards = Array.from({ length: 6 }, () => createFlexibleCard());
  }

  if (type === 'subscription_plans') {
    section.title = '<h2>Transparent Pricing & Growth Plans</h2>';
    section.subtitle = '';
    section.cards = [
      { ...createFlexibleSubscriptionPlan(), title: 'Starter', subtitle: '$999 / mo', body: '<p>Essential features for growing startups seeking steady market validation.</p>' },
      { ...createFlexibleSubscriptionPlan(), title: 'Professional', subtitle: '$2,499 / mo', badge: 'Most Popular', body: '<p>Comprehensive acceleration package for scaling established businesses.</p>' },
      { ...createFlexibleSubscriptionPlan(), title: 'Enterprise', subtitle: 'Custom Quote', body: '<p>Dedicated bespoke infrastructure, custom SLA, and priority team access.</p>' },
    ];
  }

  if (type === 'testimonial') {
    section.title = '<h2>What Our Clients Say</h2>';
    section.subtitle = '';
    section.testimonials = [
      { ...createFlexibleTestimonial(), author: 'Sarah Jenkins', role: 'Chief Marketing Officer', quote: '<p>Partnering with the team completely transformed our acquisition funnel. Our lead volume tripled in 90 days.</p>' },
      { ...createFlexibleTestimonial(), author: 'David Chen', role: 'Founder & CEO', quote: '<p>The transparency, agile communication, and measurable returns exceeded every benchmark we had set.</p>' },
    ];
  }

  if (type === 'faq') {
    section.title = '<h2>Frequently Asked Questions</h2>';
    section.subtitle = '';
    section.faqs = [
      { ...createFlexibleFaq(), question: 'How quickly do campaigns and pages go live?', answer: '<p>Once strategy alignment is complete, initial campaign builds and pages are deployed within 7 to 10 business days.</p>' },
      { ...createFlexibleFaq(), question: 'Can we customize every section and design element?', answer: '<p>Yes! Every block is 100% modular, customizable, and styled to maintain brand consistency across all viewports.</p>' },
      { ...createFlexibleFaq(), question: 'What analytics and reporting do you provide?', answer: '<p>We provide 24/7 real-time live performance dashboards, monthly deep-dive executive summaries, and transparent ROI metrics.</p>' },
    ];
  }

  if (type === 'text_media') {
    section.title = '<h2>Elevate Your Digital Presence</h2>';
    section.subtitle = '';
    section.body = '<p>We combine deep technical expertise with creative storytelling to build high-performance digital experiences. Our holistic approach ensures sustained visibility, engagement, and revenue growth.</p>';
    section.buttonText = 'Learn More';
    section.buttonUrl = '/services';
    section.listItems = ['Full-funnel conversion tracking', 'Dedicated growth strategist', 'Rapid sprint execution'];
    section.textMediaMetrics = [];
  }

  if (type === 'statistics') {
    section.title = '<h2>Proven Results at Scale</h2>';
    section.subtitle = '';
    section.statisticsMetrics = [
      { ...createFlexibleMetric(), value: '98.5%', label: 'Client Satisfaction' },
      { ...createFlexibleMetric(), value: '3.8x', label: 'Average ROI Increase' },
      { ...createFlexibleMetric(), value: '500+', label: 'Projects Delivered' },
      { ...createFlexibleMetric(), value: '24/7', label: 'Proactive Monitoring' },
    ];
  }

  if (type === 'icon_list') {
    section.title = '<h2>Key Features & Core Advantages</h2>';
    section.iconItems = ['Hyper-targeted audience reach', 'Advanced conversion analytics', 'Dedicated account management', 'Agile bi-weekly sprints'];
    section.iconListBoxed = true;
  }

  if (type === 'cta_banner') {
    section.title = '<h2>Let’s start driving more leads and growing your business—together!</h2>';
    section.image = '/images/foot.svg';
    section.imageAlt = 'Chooli mascot';
    section.buttonText = "Let's Get Started!";
    section.buttonUrl = '/contact';
  }

  if (type === 'cta') {
    section.title = '<h2>Ready to accelerate your digital growth?</h2>';
    section.body = '<p>Schedule a complimentary growth strategy session with our team of specialists today.</p>';
    section.buttonText = 'Schedule Consultation';
    section.buttonUrl = '/contact';
  }

  return section;
};

const ImageField = ({ label, value, altValue, onChange, onAltChange, showAlt = true, hint = 'Upload an image for this section.' }) => {
  const [uploading, setUploading] = useState(false);
  const imageUrl = getImageUrl(value);

  const handleUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      setUploading(true);
      const uploadedPath = await uploadService.uploadImage(file);
      onChange(uploadedPath);
    } catch (error) {
      console.error('Image upload failed:', error);
    } finally {
      setUploading(false);
    }
  };

  return (
    <>
      <div className={styles.field}>
        <label>{label}</label>
        <input type="file" accept="image/*" onChange={handleUpload} />
        <input
          type="text"
          value={value || ''}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Image URL or /images/filename.png"
        />
        <small className={styles.hint}>
          {uploading ? 'Uploading...' : hint}
        </small>
        {imageUrl && (
          <div className={styles.preview}>
            <img src={imageUrl} alt={altValue || ''} />
          </div>
        )}
      </div>
      {showAlt && <div className={styles.field}>
        <label>Image Alt Text</label>
        <input
          type="text"
          value={altValue || ''}
          onChange={(event) => onAltChange(event.target.value)}
          placeholder="Describe the image"
        />
      </div>}
    </>
  );
};

const FlexiblePageBuilder = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [page, setPage] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    status: 'draft',
    noindex: false,
    menuLocation: 'none',
    metaTitle: '',
    metaDescription: '',
    ogTitle: '',
    ogDescription: '',
    ogImage: '',
    primaryKeyword: '',
    secondaryKeywords: '',
  });
  const [layoutData, setLayoutData] = useState(createFlexiblePageData());
  const [heroDefaults, setHeroDefaults] = useState({});
  const [parentPages, setParentPages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [alert, setAlert] = useState(null);
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [pickerInsertIndex, setPickerInsertIndex] = useState(null);
  const [isPreviewModalOpen, setIsPreviewModalOpen] = useState(false);
  const [sectionViewModes, setSectionViewModes] = useState({});
  const [builderMode, setBuilderMode] = useState('form');
  const [activeVisualSectionIndex, setActiveVisualSectionIndex] = useState(0);
  const saveButtonText = saving ? 'Saving...' : 'Save Changes';

  useEffect(() => {
    fetchPage();
  }, [id]);

  useEffect(() => {
    settingService.getSettings()
      .then((data) => setHeroDefaults(data.settings || {}))
      .catch((error) => console.warn('Failed to load default hero image:', error));
  }, []);

  const sortedSections = useMemo(
    () => (Array.isArray(layoutData.sections) ? layoutData.sections : []),
    [layoutData.sections],
  );
  const listingCard = {
    category: '',
    excerpt: '',
    image: '',
    imageAlt: '',
    metrics: [],
    ...(layoutData.listingCard || {}),
  };

  const updateListingCard = (updates) => {
    setLayoutData((prev) => ({
      ...prev,
      listingCard: {
        category: '',
        excerpt: '',
        image: '',
        imageAlt: '',
        metrics: [],
        ...(prev.listingCard || {}),
        ...updates,
      },
    }));
  };

  const fetchPage = async () => {
    try {
      setLoading(true);
      const data = await pageService.getPageById(id);
      const pageData = data.page;
      const parsedContent =
        parseFlexiblePageContent(pageData?.content) || createFlexiblePageData();

      setPage(pageData);
      setFormData({
        title: pageData?.title || '',
        slug: pageData?.slug || '',
        status: pageData?.status || 'draft',
        noindex: Boolean(pageData?.noindex),
        menuLocation: pageData?.menuLocation || 'none',
        metaTitle: pageData?.metaTitle || '',
        metaDescription: pageData?.metaDescription || '',
        ogTitle: pageData?.ogTitle || '',
        ogDescription: pageData?.ogDescription || '',
        ogImage: pageData?.ogImage || '',
        primaryKeyword: pageData?.primaryKeyword || '',
        secondaryKeywords: pageData?.secondaryKeywords || '',
        parentId: pageData?.parentId || '',
      });
      setLayoutData(parsedContent);
      try {
        const parentOptions = await pageService.getParentPageOptions(id);
        setParentPages(parentOptions?.pages || []);
      } catch (parentError) {
        console.warn('Failed to load parent page options:', parentError);
        setParentPages([]);
      }
    } catch (error) {
      console.error('Failed to load flexible page:', error);
      setAlert({ type: 'error', message: 'Failed to load page' });
    } finally {
      setLoading(false);
    }
  };

  const [collapsedSectionIds, setCollapsedSectionIds] = useState(new Set());

  const updateLayout = (updates) => {
    setLayoutData((prev) => ({ ...prev, ...updates }));
  };

  const toggleSectionCollapse = (sectionId) => {
    setCollapsedSectionIds((prev) => {
      const next = new Set(prev);
      if (next.has(sectionId)) {
        next.delete(sectionId);
      } else {
        next.add(sectionId);
      }
      return next;
    });
  };

  const expandAllSections = () => {
    setCollapsedSectionIds(new Set());
  };

  const collapseAllSections = () => {
    setCollapsedSectionIds(new Set((layoutData.sections || []).map((s) => s.id)));
  };

  const setSectionViewMode = (sectionId, mode) => {
    setSectionViewModes((prev) => ({ ...prev, [sectionId]: mode }));
  };

  const setAllSectionViewModes = (mode) => {
    const updated = {};
    (layoutData.sections || []).forEach((sec) => {
      updated[sec.id] = mode;
    });
    setSectionViewModes(updated);
    if (mode === 'preview' || mode === 'split') {
      expandAllSections();
    }
  };

  const updateSection = (sectionIndex, updates) => {
    setLayoutData((prev) => ({
      ...prev,
      sections: prev.sections.map((section, index) =>
        index === sectionIndex ? { ...section, ...updates } : section,
      ),
    }));
  };

  const updateSectionItem = (sectionIndex, collectionKey, itemIndex, updates) => {
    setLayoutData((prev) => ({
      ...prev,
      sections: prev.sections.map((section, index) => {
        if (index !== sectionIndex) return section;

        return {
          ...section,
          [collectionKey]: (section[collectionKey] || []).map((item, childIndex) =>
            childIndex === itemIndex ? { ...item, ...updates } : item,
          ),
        };
      }),
    }));
  };

  const openSectionPicker = (index = null) => {
    setPickerInsertIndex(index);
    setIsPickerOpen(true);
  };

  const handleSelectSection = (type) => {
    if (type === LOCAL_MARKETING_LANDING_TEMPLATE) {
      setLayoutData((prev) => insertLocalMarketingLandingSections(prev, pickerInsertIndex));
      setPickerInsertIndex(null);
      return;
    }
    const newSection = createDefaultSection(type);
    const insertIndex = type === 'hero' ? 0 : pickerInsertIndex;
    if (insertIndex !== null && insertIndex >= 0) {
      const nextSections = [...(layoutData.sections || [])];
      nextSections.splice(insertIndex, 0, newSection);
      setLayoutData((prev) => ({ ...prev, sections: nextSections }));
    } else {
      setLayoutData((prev) => ({
        ...prev,
        sections: [...(prev.sections || []), newSection],
      }));
    }
    setCollapsedSectionIds((prev) => {
      const next = new Set(prev);
      next.delete(newSection.id);
      return next;
    });
    setSectionViewModes((prev) => ({
      ...prev,
      [newSection.id]: 'split',
    }));
    setPickerInsertIndex(null);
  };

  const addSection = (type) => {
    const newSection = createDefaultSection(type);
    setLayoutData((prev) => ({
      ...prev,
      sections: type === 'hero'
        ? [newSection, ...(prev.sections || [])]
        : [...(prev.sections || []), newSection],
    }));
    setCollapsedSectionIds((prev) => {
      const next = new Set(prev);
      next.delete(newSection.id);
      return next;
    });
    setSectionViewModes((prev) => ({
      ...prev,
      [newSection.id]: 'split',
    }));
  };

  const duplicateSection = (sectionIndex) => {
    const source = layoutData.sections[sectionIndex];
    if (!source) return;
    const cloned = JSON.parse(JSON.stringify(source));
    cloned.id = createSectionId();
    cloned.sectionId = '';
    if (Array.isArray(cloned.cards)) {
      cloned.cards = cloned.cards.map((c) => ({ ...c, id: createSectionId() }));
    }
    if (Array.isArray(cloned.tabs)) {
      cloned.tabs = cloned.tabs.map((t) => ({ ...t, id: createSectionId() }));
    }
    if (Array.isArray(cloned.faqs)) {
      cloned.faqs = cloned.faqs.map((f) => ({ ...f, id: createSectionId() }));
    }
    if (Array.isArray(cloned.testimonials)) {
      cloned.testimonials = cloned.testimonials.map((t) => ({ ...t, id: createSectionId() }));
    }
    const nextSections = [...layoutData.sections];
    nextSections.splice(sectionIndex + 1, 0, cloned);
    setLayoutData((prev) => ({ ...prev, sections: nextSections }));
    setCollapsedSectionIds((prev) => {
      const next = new Set(prev);
      next.delete(cloned.id);
      return next;
    });
    setSectionViewModes((prev) => ({
      ...prev,
      [cloned.id]: sectionViewModes[source.id] || 'edit',
    }));
  };

  const deleteSection = (sectionIndex) => {
    setLayoutData((prev) => ({
      ...prev,
      sections: prev.sections.filter((_, index) => index !== sectionIndex),
    }));
  };

  const moveSection = (sectionIndex, direction) => {
    setLayoutData((prev) => {
      const sections = [...prev.sections];
      const targetIndex = sectionIndex + direction;
      if (targetIndex < 0 || targetIndex >= sections.length) return prev;

      [sections[sectionIndex], sections[targetIndex]] = [
        sections[targetIndex],
        sections[sectionIndex],
      ];

      return { ...prev, sections };
    });
  };

  const scrollToSection = (sectionId) => {
    setCollapsedSectionIds((prev) => {
      const next = new Set(prev);
      next.delete(sectionId);
      return next;
    });
    setTimeout(() => {
      const el = document.getElementById(`section-card-${sectionId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 50);
  };

  const addItem = (sectionIndex, collectionKey) => {
    const item = collectionKey === 'faqs'
      ? createFlexibleFaq()
      : collectionKey === 'testimonials'
        ? createFlexibleTestimonial()
      : ['comparisonLeftItems', 'comparisonRightItems'].includes(collectionKey)
        ? createFlexibleComparisonItem()
      : collectionKey === 'slaBenchmarks'
        ? createFlexibleBenchmark()
      : collectionKey === 'technicalTaskRows'
        ? { id: `technical-task-row-${Date.now()}`, label: '', value: '' }
      : collectionKey === 'technicalTaskColumns'
        ? { id: `technical-task-column-${Date.now()}`, heading: '' }
      : ['textMediaMetrics', 'statisticsMetrics'].includes(collectionKey)
        ? createFlexibleMetric()
        : createFlexibleCard();
    setLayoutData((prev) => ({
      ...prev,
      sections: prev.sections.map((section, index) =>
        index === sectionIndex
          ? { ...section, [collectionKey]: [...(section[collectionKey] || []),
              section.type === 'subscription_plans' && collectionKey === 'cards'
                ? createFlexibleSubscriptionPlan() : item] }
          : section,
      ),
    }));
  };

  const deleteItem = (sectionIndex, collectionKey, itemIndex) => {
    setLayoutData((prev) => ({
      ...prev,
      sections: prev.sections.map((section, index) =>
        index === sectionIndex
          ? {
            ...section,
            [collectionKey]: (section[collectionKey] || []).filter(
              (_, childIndex) => childIndex !== itemIndex,
            ),
          }
          : section,
      ),
    }));
  };

  const handleSave = async () => {
    const title = (formData.title || '').trim();
    const slug = (formData.slug || '').trim();

    if (!title || !slug) {
      setAlert({ type: 'error', message: 'Title and slug are required' });
      return;
    }

    if (!/^[a-z0-9-]+(?:\/[a-z0-9-]+)*$/.test(slug)) {
      setAlert({ type: 'error', message: 'Use lowercase letters, numbers, and hyphens, with / between path segments' });
      return;
    }

    const sectionIds = new Set();
    for (const section of layoutData.sections) {
      const sectionId = (section.sectionId || '').trim();
      if (!sectionId) continue;
      if (/[\s#]/.test(sectionId)) {
        setAlert({ type: 'error', message: 'Section IDs must not contain spaces or #. Example: pricing' });
        return;
      }
      if (sectionIds.has(sectionId)) {
        setAlert({ type: 'error', message: `Section ID "${sectionId}" is used more than once. Give each section a unique ID.` });
        return;
      }
      sectionIds.add(sectionId);
    }

    try {
      setSaving(true);
      await pageService.updatePage(id, {
        title,
        slug,
        status: formData.status || 'draft',
        noindex: Boolean(formData.noindex),
        menuLocation: formData.menuLocation || 'none',
        metaTitle: (formData.metaTitle || '').trim() || null,
        metaDescription: (formData.metaDescription || '').trim() || null,
        ogTitle: (formData.ogTitle || '').trim() || null,
        ogDescription: (formData.ogDescription || '').trim() || null,
        ogImage: (formData.ogImage || '').trim() || null,
        primaryKeyword: (formData.primaryKeyword || '').trim() || null,
        secondaryKeywords: (formData.secondaryKeywords || '').trim() || null,
        parentId: formData.parentId ? Number(formData.parentId) : null,
        template: page?.template || 'normal',
        content: serializeFlexiblePageContent(layoutData),
      });
      setAlert({ type: 'success', message: 'Flexible page saved successfully' });
    } catch (error) {
      console.error('Failed to save flexible page:', error);
      setAlert({
        type: 'error',
        message: error.response?.data?.message || error.message || 'Failed to save page',
      });
    } finally {
      setSaving(false);
    }
  };


  if (loading) {
    return (
      <div className={styles.pageBuilder}>
        <Loading text="Loading flexible page..." />
      </div>
    );
  }

  return (
    <div className={styles.pageBuilder}>
      <div className={styles.header}>
        <div>
          <h1>Flexible Page Builder</h1>
          <p style={{ margin: '0.25rem 0 0', color: '#64748b', fontSize: '0.92rem' }}>
            Build responsive, modular pages with real-time live section previews.
          </p>
        </div>
        <div className={styles.actions}>
          <div className={styles.builderModeSwitch}>
            <button
              type="button"
              className={`${styles.builderModeBtn} ${builderMode === 'form' ? styles.builderModeBtnActive : ''}`}
              onClick={() => setBuilderMode('form')}
              title="Standard Structured Form Editor"
            >
              📝 Structured Form
            </button>
            <button
              type="button"
              className={`${styles.builderModeBtn} ${builderMode === 'visual' ? styles.builderModeBtnActive : ''}`}
              onClick={() => setBuilderMode('visual')}
              title="Direct On-Canvas Visual WYSIWYG Editor"
            >
              🎨 Visual Canvas
            </button>
          </div>
          <button
            type="button"
            className={styles.addSectionPrimaryBtn}
            onClick={() => openSectionPicker()}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="16" />
              <line x1="8" y1="12" x2="16" y2="12" />
            </svg>
            Add Section
          </button>
          <button
            type="button"
            className={styles.livePreviewBtn}
            onClick={() => setIsPreviewModalOpen(true)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            Live Page Preview
          </button>
          
          <Button  className={styles.backPageBtn} variant="secondary" onClick={() => navigate('/admin/pages')}>
            Back to Pages
          </Button>
          <Button className={styles.savePageBtn} onClick={handleSave} disabled={saving}>
            {saveButtonText}
          </Button>
        </div>
      </div>

      {alert && (
        <Alert
          type={alert.type}
          message={alert.message}
          onClose={() => setAlert(null)}
          autoClose={alert.type === 'success'}
          duration={3000}
        />
      )}

      <div className={styles.layout}>
        <div className={styles.mainColumn}>
          <div className={styles.sectionToolbar}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
              <h3>Page Sections ({sortedSections.length})</h3>
              {sortedSections.length > 0 && (
                <>
                  <div className={styles.accordionGlobalControls}>
                    <button
                      type="button"
                      className={styles.collapseToggleBtn}
                      onClick={expandAllSections}
                      title="Expand all sections"
                    >
                      ▼ Expand All
                    </button>
                    <button
                      type="button"
                      className={styles.collapseToggleBtn}
                      onClick={collapseAllSections}
                      title="Collapse all sections"
                    >
                      ▲ Collapse All
                    </button>
                  </div>
                  <div className={styles.viewModeGroup}>
                    <button
                      type="button"
                      className={styles.viewModeBtn}
                      onClick={() => setAllSectionViewModes('edit')}
                      title="Form view for all sections"
                    >
                      ✏️ Edit All
                    </button>
                    <button
                      type="button"
                      className={styles.viewModeBtn}
                      onClick={() => setAllSectionViewModes('preview')}
                      title="Live preview for all sections"
                    >
                      👁️ Preview All
                    </button>
                    <button
                      type="button"
                      className={styles.viewModeBtn}
                      onClick={() => setAllSectionViewModes('split')}
                      title="Split view for all sections"
                    >
                      ◫ Split All
                    </button>
                  </div>
                </>
              )}
            </div>
            <div className={styles.toolbarButtons}>
              <button
                className={styles.addButton}
                type="button"
                onClick={() => openSectionPicker()}
              >
                + Add Section
              </button>
            </div>
          </div>

          {builderMode === 'visual' ? (
            <VisualCanvasEditor
              sections={sortedSections}
              pageClass={layoutData.pageClass}
              childPages={parentPages}
              onUpdateSection={updateSection}
              onUpdateItem={updateSectionItem}
              onAddItem={addItem}
              onDeleteItem={deleteItem}
              onDuplicateSection={duplicateSection}
              onDeleteSection={deleteSection}
              onMoveSection={moveSection}
              onOpenAddModal={openSectionPicker}
              activeSectionIndex={activeVisualSectionIndex}
              setActiveSectionIndex={setActiveVisualSectionIndex}
            />
          ) : sortedSections.length === 0 ? (
            <div className={styles.emptyState}>
              <div className={styles.emptyStateIcon}>📐</div>
              <h3>Start Building Your Page</h3>
              <p>
                Add your first section to begin. You can choose from cards, text & media, tabs, sliders, pricing tables, and more with instant visual previews.
              </p>
              <button
                type="button"
                className={styles.addSectionPrimaryBtn}
                onClick={() => openSectionPicker()}
                style={{ padding: '0.75rem 1.5rem', fontSize: '1rem' }}
              >
                + Browse Section Library
              </button>
            </div>
          ) : (
            <div className={styles.sections}>
              {sortedSections.map((section, sectionIndex) => (
                <div key={section.id}>
                  <SectionEditor
                    section={section}
                    sectionIndex={sectionIndex}
                    isFirst={sectionIndex === 0}
                    isLast={sectionIndex === sortedSections.length - 1}
                    isCollapsed={collapsedSectionIds.has(section.id)}
                    viewMode={sectionViewModes[section.id] || 'edit'}
                    onSetViewMode={(mode) => setSectionViewMode(section.id, mode)}
                    onToggleCollapse={() => toggleSectionCollapse(section.id)}
                    onCloseSection={() => {
                      setCollapsedSectionIds((prev) => new Set([...prev, section.id]));
                    }}
                    onUpdate={(updates) => updateSection(sectionIndex, updates)}
                    onDelete={() => deleteSection(sectionIndex)}
                    onDuplicate={() => duplicateSection(sectionIndex)}
                    onMove={moveSection}
                    onAddItem={addItem}
                    onDeleteItem={deleteItem}
                    onUpdateItem={updateSectionItem}
                    parentPages={parentPages}
                    pageClass={layoutData.pageClass}
                    heroDefaults={heroDefaults}
                  />
                  <div className={styles.insertDivider}>
                    <div className={styles.insertDividerLine} />
                    <button
                      type="button"
                      className={styles.insertDividerBtn}
                      onClick={() => openSectionPicker(sectionIndex + 1)}
                      title="Insert new section here"
                    >
                      + Insert Section
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <aside className={styles.sidebar}>
          {sortedSections.length > 0 && (
            <div className={`${styles.sidebarCard} ${styles.outlineCard}`}>
              <div className={styles.outlineCardHeader}>
                <h3>Section Navigator</h3>
                <span className={styles.outlineBadge}>{sortedSections.length} sections</span>
              </div>
              <div className={styles.outlineList}>
                {sortedSections.map((sec, idx) => {
                  const typeLbl = getSectionTypeLabel(sec.type);
                  const preview = getSectionPreview(sec);
                  return (
                    <div
                      key={sec.id}
                      className={styles.outlineItem}
                      onClick={() => scrollToSection(sec.id)}
                      title={`Jump to Section ${idx + 1}`}
                    >
                      <div className={styles.outlineItemLeft}>
                        <span className={styles.outlineNum}>{idx + 1}</span>
                        <div style={{ minWidth: 0 }}>
                          <span className={styles.outlineBadge}>{typeLbl}</span>
                          <div className={styles.outlineTitle}>
                            {preview || `Section ${idx + 1}`}
                          </div>
                        </div>
                      </div>
                      <div className={styles.outlineActions} onClick={(e) => e.stopPropagation()}>
                        <button
                          type="button"
                          className={styles.outlineMiniBtn}
                          disabled={idx === 0}
                          onClick={() => moveSection(idx, -1)}
                          title="Move Up"
                        >
                          ▲
                        </button>
                        <button
                          type="button"
                          className={styles.outlineMiniBtn}
                          disabled={idx === sortedSections.length - 1}
                          onClick={() => moveSection(idx, 1)}
                          title="Move Down"
                        >
                          ▼
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className={`${styles.sidebarCard} ${styles.saveCard}`}>
            <h3>Save Page</h3>
            <p>Save all section configurations, page settings, and SEO fields.</p>
            <div className={styles.versionInfo}>
              <span>Editor code version</span>
              <strong>v{FLEXIBLE_PAGE_VERSION}</strong>
            </div>
            <div className={styles.versionInfo}>
              <span>Saved content version</span>
              <strong>v{layoutData.version || FLEXIBLE_PAGE_VERSION}</strong>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginTop: '1rem' }}>
              <Button onClick={handleSave} disabled={saving} className={styles.savePageBtn}>
                {saveButtonText}
              </Button>
              <button
                type="button"
                className={styles.livePreviewBtn}
                onClick={() => setIsPreviewModalOpen(true)}
                style={{ width: '100%', justifyContent: 'center' }}
              >
                👁️ Full Page Live Preview
              </button>
            </div>
          </div>

          <div className={styles.sidebarCard}>
            <h3>Page Settings</h3>
            <div className={styles.field}>
              <label htmlFor="flexible-show-header">Site Header</label>
              <select
                id="flexible-show-header"
                value={layoutData.showHeader !== false ? 'show' : 'hide'}
                onChange={(event) => updateLayout({ showHeader: event.target.value === 'show' })}
              >
                <option value="show">Show header</option>
                <option value="hide">Hide header</option>
              </select>
            </div>
            <div className={styles.field}>
              <label htmlFor="flexible-show-footer">Site Footer</label>
              <select
                id="flexible-show-footer"
                value={layoutData.showFooter !== false ? 'show' : 'hide'}
                onChange={(event) => updateLayout({ showFooter: event.target.value === 'show' })}
              >
                <option value="show">Show footer</option>
                <option value="hide">Hide footer</option>
              </select>
              <small className={styles.hint}>
                Applies to this page only. Hiding the footer also hides its shared call to action.
              </small>
            </div>
            <div className={styles.field}>
              <label>Title</label>
              <input
                value={formData.title}
                onChange={(event) =>
                  setFormData((prev) => ({ ...prev, title: event.target.value }))
                }
              />
            </div>
            <div className={styles.field}>
              <label>Slug</label>
              <input
                value={formData.slug}
                onChange={(event) =>
                  setFormData((prev) => ({ ...prev, slug: event.target.value }))
                }
              />
              <small className={styles.hint}>Enter your full path, for example services/web-dev. Selecting a parent does not change this URL. URL: /{formData.slug}</small>
            </div>
            <div className={styles.field}>
              <label>Page CSS Class</label>
              <input
                value={layoutData.pageClass || ''}
                onChange={(event) => updateLayout({ pageClass: event.target.value })}
                placeholder="e.g. local-seo-page landing-alt"
              />
              <small className={styles.hint}>
                Added to the public page wrapper. Use spaces for multiple classes.
              </small>
            </div>
            <div className={styles.field}>
              <label>Parent Page</label>
              <select
                value={formData.parentId || ''}
                onChange={(event) =>
                  setFormData((prev) => ({ ...prev, parentId: event.target.value }))
                }
              >
                <option value="">No Parent (Top-level Page)</option>
                {parentPages.map((parent) => (
                  <option key={parent.id} value={parent.id}>
                    {parent.title} ({parent.slug})
                  </option>
                ))}
              </select>
              <small className={styles.hint}>
                Choose its parent page. For header dropdowns, publish this page and its ancestors and set their Menu Location to Header Menu.
              </small>
            </div>
            <div className={styles.field}>
              <label>Status</label>
              <select
                value={formData.status}
                onChange={(event) =>
                  setFormData((prev) => ({ ...prev, status: event.target.value }))
                }
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </div>
            <label htmlFor="noindex"> <strong> Disable page for Google Indexing</strong></label>
            <label className={styles.checkboxField} htmlFor="noindex">
              <input
                id="noindex"
                type="checkbox"
                checked={formData.noindex}
                onChange={(event) =>
                  setFormData((prev) => ({ ...prev, noindex: event.target.checked }))
                }
              />
              No index, no follow
            </label>
            <small className={styles.hint}>
              Keep this page out of search results and prevent crawlers from following its links.
            </small>
            <div className={styles.field}>
              <label>Menu Location</label>
              <select
                value={formData.menuLocation}
                onChange={(event) =>
                  setFormData((prev) => ({
                    ...prev,
                    menuLocation: event.target.value,
                  }))
                }
              >
                <option value="none">None</option>
                <option value="header">Header Menu</option>
                <option value="footer">Footer Menu</option>
              </select>
            </div>
          </div>

          <div className={styles.sidebarCard}>
            <h3>SEO</h3>
            <div className={styles.field}>
              <label>Schema JSON-LD (optional)</label>
              <textarea
                value={layoutData.schemaMarkup || ''}
                onChange={(event) =>
                  setLayoutData((prev) => ({ ...prev, schemaMarkup: event.target.value }))
                }
                placeholder={'Paste a JSON-LD object or array, without <script> tags'}
                rows={12}
              />
              <small className={styles.hint}>
                Add Breadcrumb, Service, FAQPage, or other schema for this flexible page. Use valid JSON only.
              </small>
            </div>
            <div className={styles.field}>
              <label>Meta Title</label>
              <input
                value={formData.metaTitle}
                onChange={(event) =>
                  setFormData((prev) => ({ ...prev, metaTitle: event.target.value }))
                }
              />
            </div>
            <div className={styles.field}>
              <label>Meta Description</label>
              <textarea
                value={formData.metaDescription}
                onChange={(event) =>
                  setFormData((prev) => ({
                    ...prev,
                    metaDescription: event.target.value,
                  }))
                }
              />
            </div>
            <div className={styles.field}>
              <label>Primary Keyword</label>
              <input
                value={formData.primaryKeyword}
                onChange={(event) =>
                  setFormData((prev) => ({
                    ...prev,
                    primaryKeyword: event.target.value,
                  }))
                }
                placeholder="e.g. SEO for dentists"
              />
              <small className={styles.hint}>
                Editorial guidance only; not rendered as a meta keywords tag.
              </small>
            </div>
            <div className={styles.field}>
              <label>Secondary Keywords</label>
              <textarea
                value={formData.secondaryKeywords}
                onChange={(event) =>
                  setFormData((prev) => ({
                    ...prev,
                    secondaryKeywords: event.target.value,
                  }))
                }
                placeholder="Comma-separated related keywords"
              />
            </div>
            <div className={styles.field}>
              <label>OG Title</label>
              <input
                value={formData.ogTitle}
                onChange={(event) =>
                  setFormData((prev) => ({ ...prev, ogTitle: event.target.value }))
                }
                placeholder="Defaults to Meta Title"
              />
            </div>
            <div className={styles.field}>
              <label>OG Description</label>
              <textarea
                value={formData.ogDescription}
                onChange={(event) =>
                  setFormData((prev) => ({
                    ...prev,
                    ogDescription: event.target.value,
                  }))
                }
                placeholder="Defaults to Meta Description"
              />
            </div>
            <div className={styles.field}>
              <label>OG Image URL</label>
              <input
                value={formData.ogImage}
                onChange={(event) =>
                  setFormData((prev) => ({ ...prev, ogImage: event.target.value }))
                }
                placeholder="https://example.com/image.jpg or /uploads/image.jpg"
              />
            </div>
          </div>

          <div className={styles.sidebarCard}>
            <h3>Dynamic Card Details</h3>
            <p className={styles.sidebarHelp}>
              Used when this page appears as a child inside a Dynamic Case Study Grid.
            </p>
            <div className={styles.field}>
              <label>Category</label>
              <input
                value={listingCard.category}
                onChange={(event) => updateListingCard({ category: event.target.value })}
                placeholder="e.g. SEO"
              />
            </div>
            <div className={styles.field}>
              <label>Card Excerpt</label>
              <textarea
                value={listingCard.excerpt}
                onChange={(event) => updateListingCard({ excerpt: event.target.value })}
                placeholder="Short summary shown on the case-study card"
              />
            </div>
            <ImageField
              label="Card Image"
              value={listingCard.image}
              altValue={listingCard.imageAlt}
              onChange={(value) => updateListingCard({ image: value })}
              onAltChange={(value) => updateListingCard({ imageAlt: value })}
            />
            <div className={styles.field}>
              <label>Card Metrics</label>
              <textarea
                value={(listingCard.metrics || [])
                  .map((metric) => `${metric.value || ''} | ${metric.label || ''}`)
                  .join('\n')}
                onChange={(event) =>
                  updateListingCard({
                    metrics: event.target.value
                      .split('\n')
                      .map((line) => {
                        const [value, ...labelParts] = line.split('|');
                        return {
                          value: value.trim(),
                          label: labelParts.join('|').trim(),
                        };
                      })
                      .filter((metric) => metric.value || metric.label),
                  })
                }
                placeholder={'+126% | Organic Traffic\n+81% | Appointment Requests'}
              />
              <small className={styles.hint}>One metric per line: value | label</small>
            </div>
          </div>
        </aside>
      </div>

      <div className={styles.saveBar}>
        <div className={styles.saveBarInner}>
          <span>Changes are not saved automatically.</span>
          <div className={styles.saveBarActions}>
            <button
              type="button"
              className={styles.livePreviewBtn}
              onClick={() => setIsPreviewModalOpen(true)}
            >
              👁️ Full Live Preview
            </button>
            <button
              type="button"
              className={styles.addSectionPrimaryBtn}
              onClick={() => openSectionPicker()}
            >
              + Add Section
            </button>
            <Button className={styles.savePageBtn} onClick={handleSave} disabled={saving}>
              {saveButtonText}
            </Button>
          </div>
        </div>
      </div>

      <SectionPickerModal
        isOpen={isPickerOpen}
        onClose={() => {
          setIsPickerOpen(false);
          setPickerInsertIndex(null);
        }}
        onSelectSection={handleSelectSection}
      />

      <PageLivePreviewModal
        isOpen={isPreviewModalOpen}
        onClose={() => setIsPreviewModalOpen(false)}
        layoutData={layoutData}
        heroDefaults={heroDefaults}
        parentPages={parentPages}
        pageTitle={formData.title}
      />
    </div>
  );
};

const SectionEditor = ({
  section,
  sectionIndex,
  isFirst,
  isLast,
  isCollapsed,
  viewMode = 'edit',
  onSetViewMode,
  onToggleCollapse,
  onCloseSection,
  onUpdate,
  onDelete,
  onDuplicate,
  onMove,
  onAddItem,
  onDeleteItem,
  onUpdateItem,
  parentPages = [],
  pageClass = '',
  heroDefaults = {},
}) => {
  const iconItemsText = (section.iconItems || []).join('\n');
  const sectionPreview = getSectionPreview(section);
  const typeLabel = getSectionTypeLabel(section.type);

  const formFields = (
    <>
      <div className={styles.grid}>
        <div className={styles.field}>
          <label>Section Type</label>
          <select
            value={section.type}
            onChange={(event) => onUpdate(createDefaultSection(event.target.value))}
          >
            {SECTION_TYPES.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.field}>
          <label>Background</label>
          <select
            value={section.background || 'white'}
            onChange={(event) => onUpdate({ background: event.target.value })}
          >
            {BACKGROUNDS.map((background) => (
              <option key={background.value} value={background.value}>
                {background.label}
              </option>
            ))}
          </select>
        </div>
        <div className={styles.field}>
          <label>Main Heading Position</label>
          <select
            value={section.headingPosition || 'top'}
            onChange={(event) => onUpdate({ headingPosition: event.target.value })}
          >
            {HEADING_POSITIONS.map((position) => (
              <option key={position.value} value={position.value}>
                {position.label}
              </option>
            ))}
          </select>
          <small className={styles.hint}>
            For Text / Image sections, Left and Right place the title on that visual side.
          </small>
        </div>
        <div className={styles.field}>
          <label htmlFor={`section-anchor-${section.id}`}>Section ID (optional)</label>
          <input
            id={`section-anchor-${section.id}`}
            value={section.sectionId || ''}
            onChange={(event) => onUpdate({ sectionId: event.target.value })}
            placeholder="e.g. pricing"
          />
          <small className={styles.hint}>
            Use a unique ID without spaces or #. Link to this section with #pricing.
          </small>
        </div>
        <div className={styles.field}>
          <label>Section CSS Class</label>
          <input
            value={section.customClass || ''}
            onChange={(event) => onUpdate({ customClass: event.target.value })}
            placeholder="e.g. local-service-section"
          />
        </div>
        <div className={styles.field}>
          <label>Container CSS Class</label>
          <input
            value={section.containerClass || ''}
            onChange={(event) => onUpdate({ containerClass: event.target.value })}
            placeholder="e.g. narrow-container"
          />
        </div>
      </div>

      {section.type === 'hero' && (
        <>
          <p className={styles.hint}>Place this section first to replace the standard page banner.</p>
          <div className={styles.field}>
            <label>Hero Layout</label>
            <select value={section.heroLayout || 'centered'} onChange={(event) => onUpdate({ heroLayout: event.target.value })}>
              <option value="centered">Centered headline and CTAs</option>
              <option value="lead_form">Headline with enquiry form</option>
            </select>
          </div>
          <div className={styles.field}>
            <label>Headline</label>
            <FlexibleHtmlEditor
              value={getHeroHeadlineHtml(section)}
              onChange={(value) => onUpdate({ title: value, heroAccentTitle: '' })}
              minHeight={220}
            />
            <small className={styles.hint}>Use the editor’s text color tool to highlight any part of the headline.</small>
          </div>
          <div className={styles.field}>
            <label>Supporting Text</label>
            <FlexibleHtmlEditor
              value={section.body || ''}
              onChange={(value) => onUpdate({ body: value })}
              minHeight={220}
            />
          </div>
          <div className={styles.grid}>
            <div className={styles.field}>
              <label>Primary Button Text</label>
              <input value={section.buttonText || ''} onChange={(event) => onUpdate({ buttonText: event.target.value })} />
            </div>
            <div className={styles.field}>
              <label>Primary Button URL</label>
              <input value={section.buttonUrl || ''} onChange={(event) => onUpdate({ buttonUrl: event.target.value })} placeholder="/contact" />
            </div>
            <div className={styles.field}>
              <label>Secondary Button Text</label>
              <input value={section.heroSecondaryButtonText || ''} onChange={(event) => onUpdate({ heroSecondaryButtonText: event.target.value })} />
            </div>
            <div className={styles.field}>
              <label>Secondary Button URL</label>
              <input value={section.heroSecondaryButtonUrl || ''} onChange={(event) => onUpdate({ heroSecondaryButtonUrl: event.target.value })} placeholder="/services" />
            </div>
          </div>
          <div className={styles.field}>
            <label>Trust Points</label>
            <textarea
              value={(section.heroTrustPoints || []).join('\n')}
              onChange={(event) => onUpdate({ heroTrustPoints: event.target.value.split('\n') })}
              rows={3}
              placeholder="One trust point per line"
            />
          </div>
          <ImageField label="Hero Background Image" value={section.heroBackgroundImage} onChange={(value) => onUpdate({ heroBackgroundImage: value })} showAlt={false} hint="Leave blank to use the default image uploaded in Site Settings." />
          <ImageField label="Mobile Background Image (optional)" value={section.heroMobileBackgroundImage} onChange={(value) => onUpdate({ heroMobileBackgroundImage: value })} showAlt={false} hint="Leave blank to use the default mobile image, or the desktop image if you uploaded one here." />
          <ImageField label="Hero Logo (optional)" value={section.heroLogo} altValue={section.heroLogoAlt} onChange={(value) => onUpdate({ heroLogo: value })} onAltChange={(value) => onUpdate({ heroLogoAlt: value })} />
        </>
      )}

      {section.type !== 'hero' && <CommonContentFields section={section} onUpdate={onUpdate} />}
      {section.type === 'dynamic_form' && <DynamicFormSectionEditor section={section} onUpdate={onUpdate} />}

      {(section.type === 'lead_form' || (section.type === 'hero' && section.heroLayout === 'lead_form')) && (
        <>
          <p className={styles.hint}>Enquiries use the existing contact service. Submissions are disabled in editor previews.</p>
          {[
            ['leadFormTitle', 'Form Heading'],
            ['leadFormDescription', 'Form Description'],
            ['leadFormButtonText', 'Form Button Text'],
            ['leadFormNote', 'Form Note'],
            ['formAnchor', 'Form Anchor ID (for button links)'],
          ].map(([field, label]) => (
            <div className={styles.field} key={field}>
              <label>{label}</label>
              <input value={section[field] || ''} onChange={(event) => onUpdate({ [field]: event.target.value })} />
            </div>
          ))}
        </>
      )}

      {section.type === 'text_media' && (
        <>
          <div className={styles.grid}>
            <div className={styles.field}>
              <label>Image Position</label>
              <select
                value={section.imagePosition || 'left'}
                onChange={(event) => onUpdate({ imagePosition: event.target.value })}
              >
                <option value="left">Image Left</option>
                <option value="right">Image Right</option>
                <option value="none">No Image</option>
              </select>
              <small className={styles.hint}>
                Image Right shows the text column first and the image column second.
              </small>
            </div>
            <div className={styles.field}>
              <label>Button Text</label>
              <input
                value={section.buttonText || ''}
                onChange={(event) => onUpdate({ buttonText: event.target.value })}
              />
            </div>
            <div className={styles.field}>
              <label>Button URL</label>
              <input
                value={section.buttonUrl || ''}
                onChange={(event) => onUpdate({ buttonUrl: event.target.value })}
                placeholder="/contact"
              />
            </div>
            <label className={styles.checkboxField}>
              <input
                type="checkbox"
                checked={Boolean(section.contentBoxEnabled)}
                onChange={(event) => onUpdate({ contentBoxEnabled: event.target.checked })}
              />
              Show checklist in white box
            </label>
          </div>
          <ChecklistItemsEditor
            items={section.listItems || []}
            onChange={(listItems) => onUpdate({ listItems })}
          />
          {(section.listItems || []).length > 0 && (
            <div className={styles.grid}>
              <div className={styles.field}>
                <label>Checklist Direction</label>
                <select
                  value={section.listItemsDirection || 'vertical'}
                  onChange={(event) => onUpdate({ listItemsDirection: event.target.value })}
                >
                  <option value="vertical">Vertical (stacked)</option>
                  <option value="horizontal">Horizontal (side-by-side on desktop)</option>
                </select>
                <small className={styles.hint}>
                  Horizontal collapses to vertical on mobile automatically.
                </small>
              </div>
            </div>
          )}
          <div className={styles.grid}>
            <div className={styles.field}>
              <label>Metric Cards Position</label>
              <select
                value={section.textMediaMetricsPosition || 'below_content'}
                onChange={(event) =>
                  onUpdate({ textMediaMetricsPosition: event.target.value })
                }
              >
                <option value="below_content">Below text content</option>
                <option value="above_content">Above text content</option>
              </select>
              <small className={styles.hint}>
                Cards stay in the text column beside the image.
              </small>
            </div>
          </div>
          <TextMediaMetricsEditor
            items={section.textMediaMetrics || []}
            sectionIndex={sectionIndex}
            onAddItem={onAddItem}
            onDeleteItem={onDeleteItem}
            onUpdateItem={onUpdateItem}
          />
          <div className={styles.field}>
            <label>Bottom Text Position</label>
            <select
              value={section.textMediaBottomPosition || 'center'}
              onChange={(event) => onUpdate({ textMediaBottomPosition: event.target.value })}
            >
              <option value="center">Center — below all section content</option>
              <option value="left">Left — after the left column content</option>
              <option value="right">Right — after the right column content</option>
            </select>
          </div>
          <div className={styles.field}>
            <label>Bottom Text</label>
            <FlexibleHtmlEditor
              value={section.textMediaBottomContent || ''}
              onChange={(value) => onUpdate({ textMediaBottomContent: value })}
              minHeight={220}
            />
          </div>
          {section.contentBoxEnabled && (
            <>
              <div className={styles.field}>
                <label>White Box Title</label>
                <FlexibleHtmlEditor
                  value={section.contentBoxTitle || ''}
                  onChange={(value) => onUpdate({ contentBoxTitle: value })}
                  minHeight={280}
                />
              </div>
              <div className={styles.field}>
                <label>White Box Bottom Content</label>
                <FlexibleHtmlEditor
                  value={section.contentBoxBottomContent || ''}
                  onChange={(value) => onUpdate({ contentBoxBottomContent: value })}
                  minHeight={220}
                />
              </div>
            </>
          )}
          <ImageField
            label="Image"
            value={section.image}
            altValue={section.imageAlt}
            onChange={(value) => onUpdate({ image: value })}
            onAltChange={(value) => onUpdate({ imageAlt: value })}
          />
        </>
      )}

      {section.type === 'cards' && (
        <>
          <div className={styles.grid}>
            <div className={styles.field}>
              <label>Card Layout</label>
              <select
                value={section.cardLayout || 'grid'}
                onChange={(event) => onUpdate({ cardLayout: event.target.value })}
              >
                {CARD_LAYOUTS.map((layout) => (
                  <option key={layout.value} value={layout.value}>
                    {layout.label}
                  </option>
                ))}
              </select>
            </div>
            <div className={styles.field}>
              <label>Card Columns</label>
              <select
                value={section.cardColumns || 'auto'}
                onChange={(event) => onUpdate({ cardColumns: event.target.value })}
              >
                {CARD_COLUMNS.map((column) => (
                  <option key={column.value} value={column.value}>
                    {column.label}
                  </option>
                ))}
              </select>
            </div>
            {section.cardLayout === 'ghost_grid' && (
              <div className={styles.field}>
                <label>Ghost Card Title Position</label>
                <select
                  value={section.cardTitlePosition || 'center'}
                  onChange={(event) => onUpdate({ cardTitlePosition: event.target.value })}
                >
                  <option value="left">Left</option>
                  <option value="center">Center</option>
                  <option value="right">Right</option>
                </select>
                <small className={styles.hint}>
                  Controls the title and description alignment inside every ghost card.
                </small>
              </div>
            )}
            <div className={styles.field}>
              <label>Icon Background Color</label>
              <select
                value={section.cardIconBg === 'navy' ? 'navy' : 'orange'}
                onChange={(event) => onUpdate({ cardIconBg: event.target.value })}
              >
                {CARD_ICON_BG_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <label className={styles.checkboxField}>
              <input
                type="checkbox"
                checked={Boolean(section.cardNumbering)}
                onChange={(event) => onUpdate({ cardNumbering: event.target.checked })}
              />
              Show number badges
            </label>
          </div>
          <RepeaterEditor
            label="Card"
            collectionKey="cards"
            items={section.cards || []}
            sectionIndex={sectionIndex}
            onAddItem={onAddItem}
            onDeleteItem={onDeleteItem}
            onUpdateItem={onUpdateItem}
          />
          <div className={styles.itemCard}>
            <h4>Below Cards CTA Button</h4>
            <small className={styles.hint}>
              Optional button at the end of this section, below the cards and bottom content. Leave the text blank to hide it.
            </small>
            <div className={styles.grid}>
              <div className={styles.field}>
                <label>Button Text</label>
                <input
                  value={section.cardCtaButtonText || ''}
                  onChange={(event) => onUpdate({ cardCtaButtonText: event.target.value })}
                  placeholder="Get Started"
                />
              </div>
              <div className={styles.field}>
                <label>Button Link</label>
                <input
                  value={section.cardCtaButtonUrl || ''}
                  onChange={(event) => onUpdate({ cardCtaButtonUrl: event.target.value })}
                  placeholder="/contact"
                />
                <small className={styles.hint}>Defaults to /contact if left blank.</small>
              </div>
            </div>
          </div>
          <div className={styles.field}>
            <label>Bottom Content</label>
            <FlexibleHtmlEditor
              value={section.cardBottomContent || ''}
              onChange={(value) => onUpdate({ cardBottomContent: value })}
              minHeight={220}
            />
          </div>
          <div className={styles.itemCard}>
            <h4>Illustrative Technical Task (Optional)</h4>
            <div className={styles.field}><label>Title</label><input value={section.technicalTaskTitle || ''} onChange={(event) => onUpdate({ technicalTaskTitle: event.target.value })} placeholder="Illustrative technical task" /></div>
            <div className={styles.repeaterSection}>
              <div className={styles.itemToolbar}><h4>Columns</h4><button className={styles.addButton} type="button" onClick={() => onAddItem(sectionIndex, 'technicalTaskColumns')}>+ Add Column</button></div>
              {(section.technicalTaskColumns || []).map((column, columnIndex) => <div className={styles.itemCard} key={column.id || `technical-task-column-${columnIndex}`}><div className={styles.itemToolbar}><h4>Column {columnIndex + 1}</h4><button className={styles.dangerButton} type="button" onClick={() => onDeleteItem(sectionIndex, 'technicalTaskColumns', columnIndex)}>Delete</button></div><div className={styles.field}><label>Column Heading</label><input value={column.heading || ''} onChange={(event) => onUpdateItem(sectionIndex, 'technicalTaskColumns', columnIndex, { heading: event.target.value })} /></div></div>)}
            </div>
            <div className={styles.repeaterSection}>
              <div className={styles.itemToolbar}><h4>Rows</h4><button className={styles.addButton} type="button" onClick={() => onAddItem(sectionIndex, 'technicalTaskRows')}>+ Add Row</button></div>
              {(section.technicalTaskRows || []).map((row, rowIndex) => <div className={styles.itemCard} key={row.id || `technical-task-row-${rowIndex}`}><div className={styles.itemToolbar}><h4>Row {rowIndex + 1}</h4><button className={styles.dangerButton} type="button" onClick={() => onDeleteItem(sectionIndex, 'technicalTaskRows', rowIndex)}>Delete</button></div>{(section.technicalTaskColumns || []).length > 0 ? <div className={styles.grid}>{section.technicalTaskColumns.map((column, columnIndex) => <div className={styles.field} key={column.id || columnIndex}><label>{column.heading || `Column ${columnIndex + 1}`}</label><input value={row.cells?.[columnIndex] || ''} onChange={(event) => { const cells = [...(row.cells || [])]; cells[columnIndex] = event.target.value; onUpdateItem(sectionIndex, 'technicalTaskRows', rowIndex, { cells }); }} /></div>)}</div> : <div className={styles.grid}><div className={styles.field}><label>Element</label><input value={row.label || ''} onChange={(event) => onUpdateItem(sectionIndex, 'technicalTaskRows', rowIndex, { label: event.target.value })} /></div><div className={styles.field}><label>Example</label><input value={row.value || ''} onChange={(event) => onUpdateItem(sectionIndex, 'technicalTaskRows', rowIndex, { value: event.target.value })} /></div></div>}</div>)}
            </div>
            <div className={styles.field}><label>Editor Content (Optional)</label><FlexibleHtmlEditor value={section.technicalTaskContent || ''} onChange={(value) => onUpdate({ technicalTaskContent: value })} minHeight={180} /></div>
          </div>
          <div className={styles.itemCard}>
            <h4>Service Scope Bottom CTA</h4>
            <small className={styles.hint}>
              Used by the Service Scope Cards layout below the card grid.
            </small>
            <div className={styles.grid}>
              <div className={styles.field}>
                <label>CTA Title</label>
                <input
                  value={section.serviceCtaTitle || ''}
                  onChange={(event) => onUpdate({ serviceCtaTitle: event.target.value })}
                  placeholder="Need a Custom Deliverable Matrix or Hybrid Scope?"
                />
              </div>
              <div className={styles.field}>
                <label>CTA Supporting Text</label>
                <input
                  value={section.serviceCtaText || ''}
                  onChange={(event) => onUpdate({ serviceCtaText: event.target.value })}
                />
              </div>
              <div className={styles.field}>
                <label>CTA Button Text</label>
                <input
                  value={section.serviceCtaButtonText || ''}
                  onChange={(event) => onUpdate({ serviceCtaButtonText: event.target.value })}
                  placeholder="Request Custom Scope"
                />
              </div>
              <div className={styles.field}>
                <label>CTA Button URL</label>
                <input
                  value={section.serviceCtaButtonUrl || ''}
                  onChange={(event) => onUpdate({ serviceCtaButtonUrl: event.target.value })}
                  placeholder="/contact"
                />
              </div>
            </div>
          </div>
        </>
      )}

      {section.type === 'numbered_steps' && (
        <>
          <div className={styles.grid}>
            <div className={styles.field}>
              <label>Image Position</label>
              <select
                value={section.imagePosition || 'right'}
                onChange={(event) => onUpdate({ imagePosition: event.target.value })}
              >
                <option value="right">Right (Steps on Left, Image on Right)</option>
                <option value="left">Left (Image on Left, Steps on Right)</option>
              </select>
            </div>
          </div>
          <ImageField
            label="Side Image"
            value={section.image}
            altValue={section.imageAlt}
            onChange={(value) => onUpdate({ image: value })}
            onAltChange={(value) => onUpdate({ imageAlt: value })}
          />
          <RepeaterEditor
            label="Step"
            collectionKey="cards"
            items={section.cards || []}
            sectionIndex={sectionIndex}
            onAddItem={onAddItem}
            onDeleteItem={onDeleteItem}
            onUpdateItem={onUpdateItem}
          />
        </>
      )}

      {section.type === 'carousel' && (
        <>
          <RepeaterEditor
            label="Slide"
            collectionKey="cards"
            items={section.cards || []}
            sectionIndex={sectionIndex}
            onAddItem={onAddItem}
            onDeleteItem={onDeleteItem}
            onUpdateItem={onUpdateItem}
          />
        </>
      )}

      {section.type === 'statistics' && (
        <>
          <TextMediaMetricsEditor
            label="Statistic"
            collectionKey="statisticsMetrics"
            items={section.statisticsMetrics || []}
            sectionIndex={sectionIndex}
            onAddItem={onAddItem}
            onDeleteItem={onDeleteItem}
            onUpdateItem={onUpdateItem}
          />
          <div className={styles.field}>
            <label>Chart Title</label>
            <input
              value={section.statisticsChartTitle || ''}
              onChange={(event) => onUpdate({ statisticsChartTitle: event.target.value })}
              placeholder="Monthly Inbound Growth Vector (6 Months)"
            />
            <small className={styles.hint}>
              This text appears above the uploaded graph.
            </small>
          </div>
          <ImageField
            label="Graph Image (optional)"
            value={section.statisticsChart}
            altValue={section.statisticsChartAlt}
            onChange={(value) => onUpdate({ statisticsChart: value })}
            onAltChange={(value) => onUpdate({ statisticsChartAlt: value })}
          />
        </>
      )}

      {section.type === 'testimonial' && (
        <>
          <div className={styles.field}>
            <label>Testimonial Layout</label>
            <select
              value={section.testimonialLayout || 'single'}
              onChange={(event) => onUpdate({ testimonialLayout: event.target.value })}
            >
              <option value="single">Single Testimonial</option>
              <option value="cards">Testimonial Cards</option>
            </select>
          </div>
          {section.testimonialLayout === 'cards' && (
            <>
              <div className={styles.field}>
                <label>Cards Main Heading</label>
                <FlexibleHtmlEditor
                  value={section.title || ''}
                  onChange={(value) => onUpdate({ title: value })}
                  minHeight={220}
                />
                <small className={styles.hint}>
                  Use the rich-text color tool to highlight part of the heading in orange.
                </small>
              </div>
              <div className={styles.field}>
                <label>Cards Supporting Text</label>
                <FlexibleHtmlEditor
                  value={section.body || ''}
                  onChange={(value) => onUpdate({ body: value })}
                  minHeight={180}
                />
                <small className={styles.hint}>
                  With Split Header, this appears on the right side of the heading.
                </small>
              </div>
            </>
          )}
          {section.testimonialLayout === 'cards' ? (
            <TestimonialCardsEditor
              items={section.testimonials || []}
              sectionIndex={sectionIndex}
              onAddItem={onAddItem}
              onDeleteItem={onDeleteItem}
              onUpdateItem={onUpdateItem}
            />
          ) : (
            <div className={styles.itemCard}>
              <div className={styles.field}>
                <label>Quote</label>
                <FlexibleHtmlEditor
                  value={section.testimonialQuote || ''}
                  onChange={(value) => onUpdate({ testimonialQuote: value })}
                  minHeight={280}
                />
              </div>
              <div className={styles.grid}>
                <div className={styles.field}>
                  <label>Author</label>
                  <input
                    value={section.testimonialAuthor || ''}
                    onChange={(event) => onUpdate({ testimonialAuthor: event.target.value })}
                  />
                </div>
                <div className={styles.field}>
                  <label>Role</label>
                  <input
                    value={section.testimonialRole || ''}
                    onChange={(event) => onUpdate({ testimonialRole: event.target.value })}
                  />
                </div>
              </div>
              <ImageField
                label="Author Image"
                value={section.testimonialImage}
                altValue={section.testimonialImageAlt}
                onChange={(value) => onUpdate({ testimonialImage: value })}
                onAltChange={(value) => onUpdate({ testimonialImageAlt: value })}
              />
            </div>
          )}
        </>
      )}

      {section.type === 'comparison' && (
        <ComparisonEditor
          section={section}
          sectionIndex={sectionIndex}
          onUpdate={onUpdate}
          onAddItem={onAddItem}
          onDeleteItem={onDeleteItem}
          onUpdateItem={onUpdateItem}
        />
      )}

      {section.type === 'case_study_grid' && (
        <div className={styles.grid}>
          <label className={styles.checkboxField}>
            <input
              type="checkbox"
              checked={section.caseStudyShowFilters !== false}
              onChange={(event) => onUpdate({ caseStudyShowFilters: event.target.checked })}
            />
            Show category filters
          </label>
          <div className={styles.field}>
            <label>Card Button Text</label>
            <input
              value={section.caseStudyButtonText || ''}
              onChange={(event) => onUpdate({ caseStudyButtonText: event.target.value })}
              placeholder="Read Case Study"
            />
          </div>
          <div className={styles.field}>
            <label>Empty State Text</label>
            <input
              value={section.caseStudyEmptyText || ''}
              onChange={(event) => onUpdate({ caseStudyEmptyText: event.target.value })}
              placeholder="No case studies available yet."
            />
          </div>
        </div>
      )}

      {section.type === 'tabs' && (
        <RepeaterEditor
          label="Tab"
          collectionKey="tabs"
          items={section.tabs || []}
          sectionIndex={sectionIndex}
          onAddItem={onAddItem}
          onDeleteItem={onDeleteItem}
          onUpdateItem={onUpdateItem}
        />
      )}

      {section.type === 'specialist_tabs' && (
        <SpecialistTabsEditor
          section={section}
          onUpdate={onUpdate}
          items={section.tabs || []}
          sectionIndex={sectionIndex}
          onAddItem={onAddItem}
          onDeleteItem={onDeleteItem}
          onUpdateItem={onUpdateItem}
        />
      )}

      {section.type === 'expertise_sla' && (
        <ExpertiseSlaEditor
          section={section}
          sectionIndex={sectionIndex}
          onUpdate={onUpdate}
          onAddItem={onAddItem}
          onDeleteItem={onDeleteItem}
          onUpdateItem={onUpdateItem}
        />
      )}

      {section.type === 'subscription_plans' && (
        <>
          <SubscriptionPlansEditor
            items={section.cards || []}
            sectionIndex={sectionIndex}
            onAddItem={onAddItem}
            onDeleteItem={onDeleteItem}
            onUpdateItem={onUpdateItem}
          />
          <div className={styles.field}>
            <label>Bottom Text</label>
            <FlexibleHtmlEditor
              value={section.cardBottomContent || ''}
              onChange={(value) => onUpdate({ cardBottomContent: value })}
              minHeight={220}
            />
            <small className={styles.hint}>
              Optional content displayed below the full row of plans.
            </small>
          </div>
        </>
      )}

      {section.type === 'faq' && (
        <FaqEditor
          items={section.faqs || []}
          sectionIndex={sectionIndex}
          onAddItem={onAddItem}
          onDeleteItem={onDeleteItem}
          onUpdateItem={onUpdateItem}
        />
      )}

      {['cta', 'cta_banner'].includes(section.type) && (
        <div className={styles.grid}>
          <div className={styles.field}>
            <label>Button Text</label>
            <input
              value={section.buttonText || ''}
              onChange={(event) => onUpdate({ buttonText: event.target.value })}
            />
          </div>
          <div className={styles.field}>
            <label>Button URL</label>
            <input
              value={section.buttonUrl || ''}
              onChange={(event) => onUpdate({ buttonUrl: event.target.value })}
              placeholder="/contact"
            />
          </div>
        </div>
      )}

      {section.type === 'cta_banner' && (
        <ImageField
          label="Banner Image / Mascot"
          value={section.image}
          altValue={section.imageAlt}
          onChange={(value) => onUpdate({ image: value })}
          onAltChange={(value) => onUpdate({ imageAlt: value })}
          hint="Upload the banner mascot or another image. Clear it for a banner without an image."
        />
      )}

      {section.type === 'icon_list' && (
        <>
          <div className={styles.grid}>
            <div className={styles.field}>
              <label>List Layout</label>
              <select
                value={section.iconListLayout || 'full'}
                onChange={(event) => onUpdate({ iconListLayout: event.target.value })}
              >
                <option value="full">Full Width</option>
                <option value="two_column">Two Column</option>
              </select>
            </div>
            <div className={styles.field}>
              <label>List Position</label>
              <select
                value={section.iconListPosition || 'right'}
                onChange={(event) => onUpdate({ iconListPosition: event.target.value })}
              >
                <option value="right">Right</option>
                <option value="left">Left</option>
              </select>
            </div>
            <label className={styles.checkboxField}>
              <input
                type="checkbox"
                checked={section.iconListBoxed !== false}
                onChange={(event) => onUpdate({ iconListBoxed: event.target.checked })}
              />
              Show list in white box
            </label>
          </div>
          <div className={styles.field}>
            <label>List Title</label>
            <FlexibleHtmlEditor
              value={section.iconListTitle || ''}
              onChange={(value) => onUpdate({ iconListTitle: value })}
              minHeight={280}
            />
          </div>
          <div className={styles.field}>
            <label>List Items</label>
            <textarea
              value={iconItemsText}
              onChange={(event) =>
                onUpdate({
                  iconItems: event.target.value
                    .split('\n')
                    .map((item) => item.trim())
                    .filter(Boolean),
                })
              }
              placeholder={'One item per line'}
            />
          </div>
          <div className={styles.field}>
            <label>List Bottom Content</label>
            <FlexibleHtmlEditor
              value={section.iconListBottomContent || ''}
              onChange={(value) => onUpdate({ iconListBottomContent: value })}
              minHeight={220}
            />
            <small className={styles.hint}>
              Used below the icon list inside the list panel.
            </small>
          </div>
        </>
      )}

      {section.type === 'raw_html' && (
        <RawHtmlEditor
          value={section.rawHtml || ''}
          onChange={(value) => onUpdate({ rawHtml: value })}
        />
      )}

      <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid #edf0f2', display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
        <button
          type="button"
          className={styles.smallButton}
          onClick={() => onSetViewMode(viewMode === 'preview' ? 'edit' : 'preview')}
        >
          {viewMode === 'preview' ? '✏️ Back to Form' : '👁️ Preview This Section'}
        </button>
        <button
          type="button"
          className={styles.collapseToggleBtn}
          onClick={onCloseSection}
          title="Collapse this section"
        >
          ▲ Done Editing Section (Collapse)
        </button>
      </div>
    </>
  );

  const previewPane = (
    <div className={styles.livePreviewPane}>
      <div className={styles.livePreviewHeader}>
        <div className={styles.livePreviewHeaderLeft}>
          <span className={styles.livePreviewDot} />
          <span>SECTION LIVE PREVIEW ({typeLabel.toUpperCase()})</span>
        </div>
        {viewMode === 'preview' && (
          <button
            type="button"
            className={styles.collapseToggleBtn}
            style={{ padding: '0.2rem 0.6rem', fontSize: '0.75rem', background: '#334155', color: '#fff', borderColor: '#475569' }}
            onClick={() => onSetViewMode('edit')}
          >
            ✏️ Switch to Form
          </button>
        )}
      </div>
      <div
        className={styles.sectionPreviewCanvas}
        onClick={(e) => {
          if (e.target.closest('a')) e.preventDefault();
        }}
      >
        <FlexiblePageRenderer
          previewMode
          data={{ pageClass: pageClass || '', sections: [section] }}
          heroDefaults={heroDefaults}
          childPages={parentPages}
        />
      </div>
    </div>
  );

  return (
    <div className={styles.sectionCard} id={`section-card-${section.id}`}>
      <div
        className={classNames(
          styles.sectionHeader,
          !isCollapsed && styles.sectionHeaderOpen,
        )}
        onClick={onToggleCollapse}
      >
        <div className={styles.sectionHeaderLeft}>
          <span className={styles.outlineNum}>{sectionIndex + 1}</span>
          <h3>Section {sectionIndex + 1}</h3>
          <span className={styles.sectionTypeBadge}>{typeLabel}</span>
          {sectionPreview && (
            <span className={styles.sectionPreviewText} title={sectionPreview}>
              — {sectionPreview}
            </span>
          )}
        </div>

        <div className={styles.toolbarButtons} onClick={(e) => e.stopPropagation()}>
          {!isCollapsed && (
            <div className={styles.viewModeGroup}>
              <button
                type="button"
                className={`${styles.viewModeBtn} ${viewMode === 'edit' ? styles.viewModeActive : ''}`}
                onClick={() => onSetViewMode('edit')}
                title="Form Editor View"
              >
                ✏️ Form
              </button>
              <button
                type="button"
                className={`${styles.viewModeBtn} ${viewMode === 'preview' ? styles.viewModeActive : ''}`}
                onClick={() => onSetViewMode('preview')}
                title="Section Live Preview"
              >
                👁️ Preview
              </button>
              <button
                type="button"
                className={`${styles.viewModeBtn} ${viewMode === 'split' ? styles.viewModeActive : ''}`}
                onClick={() => onSetViewMode('split')}
                title="Split Form & Preview View"
              >
                ◫ Split
              </button>
            </div>
          )}

          <button
            className={styles.smallButton}
            type="button"
            onClick={onDuplicate}
            title="Duplicate this Section"
          >
            📋 Duplicate
          </button>
          <button
            className={styles.smallButton}
            type="button"
            disabled={isFirst}
            onClick={() => onMove(sectionIndex, -1)}
            title="Move Section Up"
          >
            ▲
          </button>
          <button
            className={styles.smallButton}
            type="button"
            disabled={isLast}
            onClick={() => onMove(sectionIndex, 1)}
            title="Move Section Down"
          >
            ▼
          </button>
          <button
            className={styles.dangerButton}
            type="button"
            onClick={onDelete}
            title="Delete Section"
          >
            Delete
          </button>
          <button
            className={styles.collapseToggleBtn}
            type="button"
            onClick={onToggleCollapse}
          >
            {isCollapsed ? '▼ Expand' : '▲ Collapse'}
          </button>
        </div>
      </div>

      {!isCollapsed && (
        <div className={styles.sectionBody}>
          {viewMode === 'preview' ? (
            previewPane
          ) : viewMode === 'split' ? (
            <div className={styles.splitLayout}>
              <div className={styles.splitFormColumn}>{formFields}</div>
              <div className={styles.splitPreviewColumn}>{previewPane}</div>
            </div>
          ) : (
            formFields
          )}
        </div>
      )}
    </div>
  );
};


const CommonContentFields = ({ section, onUpdate }) => (
  <>
    {!['raw_html', 'testimonial'].includes(section.type) && (
      <div className={styles.field}>
        <label>Title</label>
        <FlexibleHtmlEditor
          value={section.title || ''}
          onChange={(value) => onUpdate({ title: value })}
          minHeight={280}
        />
      </div>
    )}
    {['text_media', 'dynamic_form'].includes(section.type) && (
      <div className={styles.field}>
        <label>Subtitle</label>
        <FlexibleHtmlEditor
          value={section.subtitle || ''}
          onChange={(value) => onUpdate({ subtitle: value })}
          minHeight={280}
        />
      </div>
    )}
    {!['faq', 'raw_html', 'testimonial'].includes(section.type) && (
      <div className={styles.field}>
        <label>Body</label>
        <FlexibleHtmlEditor
          value={section.body || ''}
          onChange={(value) => onUpdate({ body: value })}
          minHeight={360}
        />
      </div>
    )}
  </>
);

const FlexibleHtmlEditor = ({ value, onChange, minHeight = 360 }) => (
  <GrapesJSEditor
    value={value}
    onChange={onChange}
    minHeight={minHeight}
  />
);

const ChecklistItemsEditor = ({ items, onChange }) => {
  const updateItem = (index, value) => {
    const nextItems = [...items];
    nextItems[index] = value;
    onChange(nextItems);
  };

  const removeItem = (index) => onChange(items.filter((_, itemIndex) => itemIndex !== index));

  return (
    <div className={styles.repeaterSection}>
      <div className={styles.itemToolbar}>
        <h4>Checklist Items</h4>
        <button
          className={styles.addButton}
          type="button"
          onClick={() => onChange([...items, ''])}
        >
          Add Checklist Item
        </button>
      </div>
      {items.length === 0 && (
        <small className={styles.hint}>
          Add an item to create a checklist entry. Each item supports formatted text, links, and emphasis.
        </small>
      )}
      {items.map((item, index) => (
        <div className={styles.repeaterItem} key={`checklist-item-${index}`}>
          <div className={styles.itemToolbar}>
            <h5>Checklist Item {index + 1}</h5>
            <button
              className={styles.dangerButton}
              type="button"
              onClick={() => removeItem(index)}
            >
              Remove
            </button>
          </div>
          <FlexibleHtmlEditor
            value={item || ''}
            onChange={(value) => updateItem(index, value)}
            minHeight={180}
          />
        </div>
      ))}
    </div>
  );
};

const TextMediaMetricsEditor = ({
  label = 'Small Metric Card',
  collectionKey = 'textMediaMetrics',
  items,
  sectionIndex,
  onAddItem,
  onDeleteItem,
  onUpdateItem,
}) => (
  <div className={styles.repeaterSection}>
    <div className={styles.itemToolbar}>
      <h4>{label}s</h4>
      <button
        className={styles.addButton}
        type="button"
        onClick={() => onAddItem(sectionIndex, collectionKey)}
      >
        Add {label}
      </button>
    </div>
    {items.map((item, itemIndex) => (
      <div className={styles.itemCard} key={item.id}>
        <div className={styles.itemToolbar}>
          <h4>{label} {itemIndex + 1}</h4>
          <button
            className={styles.dangerButton}
            type="button"
            onClick={() => onDeleteItem(sectionIndex, collectionKey, itemIndex)}
          >
            Delete
          </button>
        </div>
        <div className={styles.grid}>
          <div className={styles.field}>
            <label>Value</label>
            <input value={item.value || ''} onChange={(event) => onUpdateItem(sectionIndex, collectionKey, itemIndex, { value: event.target.value })} placeholder="+220%" />
          </div>
          <div className={styles.field}>
            <label>Label</label>
            <input value={item.label || ''} onChange={(event) => onUpdateItem(sectionIndex, collectionKey, itemIndex, { label: event.target.value })} placeholder="Organic Traffic Growth" />
          </div>
          <div className={styles.field}>
            <label>Detail (optional)</label>
            <input value={item.detail || ''} onChange={(event) => onUpdateItem(sectionIndex, collectionKey, itemIndex, { detail: event.target.value })} />
          </div>
        </div>
      </div>
    ))}
  </div>
);

const ComparisonItemsEditor = ({
  label,
  collectionKey,
  items,
  sectionIndex,
  onAddItem,
  onDeleteItem,
  onUpdateItem,
}) => (
  <div className={styles.repeaterSection}>
    <div className={styles.itemToolbar}>
      <h4>{label} Rows</h4>
      <button
        className={styles.addButton}
        type="button"
        onClick={() => onAddItem(sectionIndex, collectionKey)}
      >
        + Add Row
      </button>
    </div>
    {items.map((item, itemIndex) => (
      <div className={styles.itemCard} key={item.id || `${collectionKey}-${itemIndex}`}>
        <div className={styles.itemToolbar}>
          <h4>{label} Row {itemIndex + 1}</h4>
          <button
            className={styles.dangerButton}
            type="button"
            onClick={() => onDeleteItem(sectionIndex, collectionKey, itemIndex)}
          >
            Delete
          </button>
        </div>
        <div className={styles.field}>
          <label>Row Title</label>
          <input
            value={item.title || ''}
            onChange={(event) =>
              onUpdateItem(sectionIndex, collectionKey, itemIndex, { title: event.target.value })
            }
          />
        </div>
        <div className={styles.field}>
          <label>Row Description</label>
          <FlexibleHtmlEditor
            value={item.body || ''}
            onChange={(value) =>
              onUpdateItem(sectionIndex, collectionKey, itemIndex, { body: value })
            }
            minHeight={140}
          />
        </div>
        <ImageField
          label="Row Icon (optional)"
          value={item.icon}
          altValue={item.iconAlt}
          onChange={(value) =>
            onUpdateItem(sectionIndex, collectionKey, itemIndex, { icon: value })
          }
          onAltChange={(value) =>
            onUpdateItem(sectionIndex, collectionKey, itemIndex, { iconAlt: value })
          }
        />
      </div>
    ))}
  </div>
);

const SpecialistTabsEditor = ({
  section,
  onUpdate,
  items,
  sectionIndex,
  onAddItem,
  onDeleteItem,
  onUpdateItem,
}) => (
  <div className={styles.repeaterSection}>
    <div className={styles.field}>
      <label>Active Scope Heading</label>
      <input
        value={section.specialistScopeLabel ?? ''}
        onChange={(event) => onUpdate({ specialistScopeLabel: event.target.value })}
        placeholder="Active Specialist Scope"
      />
      <small>Leave blank to use “Active Specialist Scope”.</small>
    </div>
    <div className={styles.itemToolbar}>
      <h4>Specialists</h4>
      <button
        className={styles.addButton}
        type="button"
        onClick={() => onAddItem(sectionIndex, 'tabs')}
      >
        + Add Specialist
      </button>
    </div>
    {items.map((item, itemIndex) => (
      <div className={styles.itemCard} key={item.id || `specialist-${itemIndex}`}>
        <div className={styles.itemToolbar}>
          <h4>Specialist {itemIndex + 1}</h4>
          <button
            className={styles.dangerButton}
            type="button"
            onClick={() => onDeleteItem(sectionIndex, 'tabs', itemIndex)}
          >
            Delete
          </button>
        </div>
        <div className={styles.grid}>
          <div className={styles.field}>
            <label>Specialist Role</label>
            <input
              value={item.title || ''}
              onChange={(event) =>
                onUpdateItem(sectionIndex, 'tabs', itemIndex, { title: event.target.value })
              }
              placeholder="SEO Specialist"
            />
          </div>
          <div className={styles.field}>
            <label>Active Scope Specialist Name (Optional)</label>
            <input
              value={item.scopeTitle || ''}
              onChange={(event) =>
                onUpdateItem(sectionIndex, 'tabs', itemIndex, { scopeTitle: event.target.value })
              }
              placeholder={item.title || 'Uses the tab title'}
            />
            <small>Leave blank to use this specialist’s tab title.</small>
          </div>
          <div className={styles.field}>
            <label>Pod Label</label>
            <input
              value={item.subtitle || ''}
              onChange={(event) =>
                onUpdateItem(sectionIndex, 'tabs', itemIndex, { subtitle: event.target.value })
              }
              placeholder="Dedicated Pod"
            />
          </div>
          <div className={styles.field}>
            <label>Experience Badge</label>
            <input
              value={item.footerMeta || ''}
              onChange={(event) =>
                onUpdateItem(sectionIndex, 'tabs', itemIndex, { footerMeta: event.target.value })
              }
              placeholder="6+ Years Senior Search Experience"
            />
          </div>
        </div>
        <div className={styles.field}>
          <label>Active Scope Details</label>
          <FlexibleHtmlEditor
            value={item.body || ''}
            onChange={(value) => onUpdateItem(sectionIndex, 'tabs', itemIndex, { body: value })}
            minHeight={150}
          />
        </div>
        <ImageField
          label="Specialist Icon"
          value={item.image}
          altValue={item.imageAlt}
          onChange={(value) => onUpdateItem(sectionIndex, 'tabs', itemIndex, { image: value })}
          onAltChange={(value) =>
            onUpdateItem(sectionIndex, 'tabs', itemIndex, { imageAlt: value })
          }
        />
      </div>
    ))}
  </div>
);

const ExpertiseSlaEditor = ({
  section,
  sectionIndex,
  onUpdate,
  onAddItem,
  onDeleteItem,
  onUpdateItem,
}) => (
  <>
    <div className={styles.itemCard}>
      <h4>SLA Panel</h4>
      <div className={styles.grid}>
        <div className={styles.field}>
          <label>Panel Title</label>
          <input
            value={section.slaPanelTitle || ''}
            onChange={(event) => onUpdate({ slaPanelTitle: event.target.value })}
            placeholder="Partner SLA Benchmarks"
          />
        </div>
        <div className={styles.field}>
          <label>Panel Badge</label>
          <input
            value={section.slaBadge || ''}
            onChange={(event) => onUpdate({ slaBadge: event.target.value })}
            placeholder="99.4% On-Time SLA"
          />
        </div>
        <div className={styles.field}>
          <label>Button Text</label>
          <input
            value={section.slaButtonText || ''}
            onChange={(event) => onUpdate({ slaButtonText: event.target.value })}
          />
        </div>
        <div className={styles.field}>
          <label>Button URL</label>
          <input
            value={section.slaButtonUrl || ''}
            onChange={(event) => onUpdate({ slaButtonUrl: event.target.value })}
            placeholder="/contact"
          />
        </div>
      </div>
    </div>

    <div className={styles.repeaterSection}>
      <div className={styles.itemToolbar}>
        <h4>SLA Benchmarks</h4>
        <button
          className={styles.addButton}
          type="button"
          onClick={() => onAddItem(sectionIndex, 'slaBenchmarks')}
        >
          + Add Benchmark
        </button>
      </div>
      {(section.slaBenchmarks || []).map((item, itemIndex) => (
        <div className={styles.itemCard} key={item.id || `benchmark-${itemIndex}`}>
          <div className={styles.itemToolbar}>
            <h4>Benchmark {itemIndex + 1}</h4>
            <button
              className={styles.dangerButton}
              type="button"
              onClick={() => onDeleteItem(sectionIndex, 'slaBenchmarks', itemIndex)}
            >
              Delete
            </button>
          </div>
          <div className={styles.grid}>
            <div className={styles.field}>
              <label>Label</label>
              <input
                value={item.label || ''}
                onChange={(event) =>
                  onUpdateItem(sectionIndex, 'slaBenchmarks', itemIndex, {
                    label: event.target.value,
                  })
                }
              />
            </div>
            <div className={styles.field}>
              <label>Displayed Value</label>
              <input
                value={item.value || ''}
                onChange={(event) =>
                  onUpdateItem(sectionIndex, 'slaBenchmarks', itemIndex, {
                    value: event.target.value,
                  })
                }
                placeholder="< 15 Minutes"
              />
            </div>
            <div className={styles.field}>
              <label>Show Progress Bar?</label>
              <select
                value={item.showProgress === false ? 'text' : 'bar'}
                onChange={(event) =>
                  onUpdateItem(sectionIndex, 'slaBenchmarks', itemIndex, {
                    showProgress: event.target.value === 'bar',
                  })
                }
              >
                <option value="bar">Yes — show a progress bar</option>
                <option value="text">No — show text instead</option>
              </select>
            </div>
            {item.showProgress !== false ? (
              <>
                <div className={styles.field}>
                  <label>Progress Percentage</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={item.progress ?? 100}
                    onChange={(event) =>
                      onUpdateItem(sectionIndex, 'slaBenchmarks', itemIndex, {
                        progress: event.target.value,
                      })
                    }
                  />
                </div>
                <div className={styles.field}>
                  <label>Bar Color</label>
                  <select
                    value={item.color || 'orange'}
                    onChange={(event) =>
                      onUpdateItem(sectionIndex, 'slaBenchmarks', itemIndex, {
                        color: event.target.value,
                      })
                    }
                  >
                    <option value="orange">Orange</option>
                    <option value="yellow">Yellow</option>
                    <option value="green">Green</option>
                    <option value="navy">Navy</option>
                  </select>
                </div>
              </>
            ) : (
              <div className={styles.field}>
                <label>Text Instead of Progress Bar</label>
                <textarea
                  value={item.replacementText || ''}
                  onChange={(event) =>
                    onUpdateItem(sectionIndex, 'slaBenchmarks', itemIndex, {
                      replacementText: event.target.value,
                    })
                  }
                  placeholder="Describe this benchmark"
                  rows={3}
                />
              </div>
            )}
          </div>
        </div>
      ))}
    </div>

    <div className={styles.repeaterSection}>
      <div className={styles.itemToolbar}>
        <h4>Expertise Items</h4>
        <button
          className={styles.addButton}
          type="button"
          onClick={() => onAddItem(sectionIndex, 'cards')}
        >
          + Add Expertise Item
        </button>
      </div>
      {(section.cards || []).map((item, itemIndex) => (
        <div className={styles.itemCard} key={item.id || `expertise-${itemIndex}`}>
          <div className={styles.itemToolbar}>
            <h4>Expertise Item {itemIndex + 1}</h4>
            <button
              className={styles.dangerButton}
              type="button"
              onClick={() => onDeleteItem(sectionIndex, 'cards', itemIndex)}
            >
              Delete
            </button>
          </div>
          <div className={styles.field}>
            <label>Title</label>
            <input
              value={item.title || ''}
              onChange={(event) =>
                onUpdateItem(sectionIndex, 'cards', itemIndex, { title: event.target.value })
              }
            />
          </div>
          <div className={styles.field}>
            <label>Description</label>
            <FlexibleHtmlEditor
              value={item.body || ''}
              onChange={(value) =>
                onUpdateItem(sectionIndex, 'cards', itemIndex, { body: value })
              }
              minHeight={140}
            />
          </div>
          <ImageField
            label="Item Icon"
            value={item.image}
            altValue={item.imageAlt}
            onChange={(value) =>
              onUpdateItem(sectionIndex, 'cards', itemIndex, { image: value })
            }
            onAltChange={(value) =>
              onUpdateItem(sectionIndex, 'cards', itemIndex, { imageAlt: value })
            }
          />
        </div>
      ))}
    </div>
    <div className={styles.itemCard}>
      <h4>Illustrative Technical Task (Optional)</h4>
      <div className={styles.field}>
        <label>Title</label>
        <input value={section.technicalTaskTitle || ''} onChange={(event) => onUpdate({ technicalTaskTitle: event.target.value })} placeholder="Illustrative technical task" />
      </div>
      <div className={styles.repeaterSection}>
        <div className={styles.itemToolbar}>
          <h4>Table Rows (Optional)</h4>
          <button className={styles.addButton} type="button" onClick={() => onAddItem(sectionIndex, 'technicalTaskRows')}>+ Add Row</button>
        </div>
        {(section.technicalTaskRows || []).map((row, rowIndex) => (
          <div className={styles.itemCard} key={row.id || `technical-task-row-${rowIndex}`}>
            <div className={styles.itemToolbar}><h4>Row {rowIndex + 1}</h4><button className={styles.dangerButton} type="button" onClick={() => onDeleteItem(sectionIndex, 'technicalTaskRows', rowIndex)}>Delete</button></div>
            <div className={styles.grid}>{['label', 'value'].map((key) => <div className={styles.field} key={key}><label>{key === 'label' ? 'Element' : 'Example'}</label><input value={row[key] || ''} onChange={(event) => onUpdateItem(sectionIndex, 'technicalTaskRows', rowIndex, { [key]: event.target.value })} /></div>)}</div>
          </div>
        ))}
      </div>
      <div className={styles.field}>
        <label>Editor Content (Optional)</label>
        <FlexibleHtmlEditor value={section.technicalTaskContent || ''} onChange={(value) => onUpdate({ technicalTaskContent: value })} minHeight={180} />
      </div>
    </div>
  </>
);

const SubscriptionPlansEditor = ({
  items,
  sectionIndex,
  onAddItem,
  onDeleteItem,
  onUpdateItem,
}) => (
  <div className={styles.repeaterSection}>
    <div className={styles.itemToolbar}>
      <h4>Subscription Plans</h4>
      <button
        className={styles.addButton}
        type="button"
        onClick={() => onAddItem(sectionIndex, 'cards')}
      >
        + Add Plan
      </button>
    </div>
    {items.map((item, itemIndex) => (
      <div className={styles.itemCard} key={item.id || `plan-${itemIndex}`}>
        <div className={styles.itemToolbar}>
          <h4>Plan {itemIndex + 1}</h4>
          <button
            className={styles.dangerButton}
            type="button"
            onClick={() => onDeleteItem(sectionIndex, 'cards', itemIndex)}
          >
            Delete
          </button>
        </div>
        <div className={styles.grid}>
          <div className={styles.field}>
            <label>Plan Name</label>
            <input
              value={item.title || ''}
              onChange={(event) =>
                onUpdateItem(sectionIndex, 'cards', itemIndex, { title: event.target.value })
              }
              placeholder="Ongoing Support"
            />
          </div>
          <div className={styles.field}>
            <label>Featured Badge</label>
            <input
              value={item.badge || ''}
              onChange={(event) =>
                onUpdateItem(sectionIndex, 'cards', itemIndex, { badge: event.target.value })
              }
              placeholder="Most Popular"
            />
          </div>
          <label className={styles.checkboxField}>
            <input
              type="checkbox"
              checked={Boolean(item.featured)}
              onChange={(event) =>
                onUpdateItem(sectionIndex, 'cards', itemIndex, { featured: event.target.checked })
              }
            />
            Highlight this plan
          </label>
        </div>
        <div className={styles.field}>
          <label>Best For Heading</label>
          <input
            value={item.planDescriptionTitle || ''}
            onChange={(event) => onUpdateItem(sectionIndex, 'cards', itemIndex, { planDescriptionTitle: event.target.value })}
            placeholder="Best For"
          />
        </div>
        <div className={styles.field}>
          <label>Best For / Description</label>
          <FlexibleHtmlEditor
            value={item.body || ''}
            onChange={(value) => onUpdateItem(sectionIndex, 'cards', itemIndex, { body: value })}
            minHeight={140}
          />
        </div>
        <div className={styles.field}>
          <label>Project Scope Heading</label>
          <input
            value={item.idealForLabel || ''}
            onChange={(event) =>
              onUpdateItem(sectionIndex, 'cards', itemIndex, {
                idealForLabel: event.target.value,
              })
            }
            placeholder="Project Scope"
          />
        </div>
        <div className={styles.field}>
          <label>Project Scope Text</label>
          <FlexibleHtmlEditor
            value={item.idealFor || ''}
            onChange={(value) => onUpdateItem(sectionIndex, 'cards', itemIndex, { idealFor: value })}
            minHeight={140}
          />
        </div>
        <div className={styles.field}>
          <label>Included Support Heading</label>
          <input
            value={item.includedSupportTitle || ''}
            onChange={(event) =>
              onUpdateItem(sectionIndex, 'cards', itemIndex, {
                includedSupportTitle: event.target.value,
              })
            }
            placeholder="Included Support:"
          />
        </div>
        <div className={styles.field}>
          <label>Included Support Items (one per line)</label>
          <textarea
            value={(item.deliverables || []).join('\n')}
            onChange={(event) =>
              onUpdateItem(sectionIndex, 'cards', itemIndex, {
                deliverables: event.target.value
                  .split('\n')
                  .map((value) => value.trim())
                  .filter(Boolean),
              })
            }
          />
        </div>
        <div className={styles.field}>
          <label>Primary Benefit Heading</label>
          <input
            value={item.planBenefitTitle || ''}
            onChange={(event) => onUpdateItem(sectionIndex, 'cards', itemIndex, { planBenefitTitle: event.target.value })}
            placeholder="Primary Benefit"
          />
        </div>
        <div className={styles.field}>
          <label>Primary Benefit / Additional Highlight Text</label>
          <FlexibleHtmlEditor
            value={item.planAdditionalContent || ''}
            onChange={(value) =>
              onUpdateItem(sectionIndex, 'cards', itemIndex, {
                planAdditionalContent: value,
              })
            }
            minHeight={140}
          />
          <small className={styles.hint}>
            The heading and highlighted box are added automatically below Included Support. Enter only the text here.
          </small>
        </div>
        <div className={styles.grid}>
          <div className={styles.field}>
            <label>Button Text</label>
            <input
              value={item.planButtonText || ''}
              onChange={(event) =>
                onUpdateItem(sectionIndex, 'cards', itemIndex, {
                  planButtonText: event.target.value,
                })
              }
              placeholder="Discuss Your Requirements"
            />
          </div>
          <div className={styles.field}>
            <label>Button URL</label>
            <input
              value={item.planButtonUrl || ''}
              onChange={(event) =>
                onUpdateItem(sectionIndex, 'cards', itemIndex, {
                  planButtonUrl: event.target.value,
                })
              }
              placeholder="/contact"
            />
          </div>
          <div className={styles.field}>
            <label>Footer Note</label>
            <input
              value={item.planFooterNote || ''}
              onChange={(event) =>
                onUpdateItem(sectionIndex, 'cards', itemIndex, {
                  planFooterNote: event.target.value,
                })
              }
              placeholder="Custom quote during intro call"
            />
          </div>
        </div>
      </div>
    ))}
  </div>
);

const TestimonialCardsEditor = ({
  items,
  sectionIndex,
  onAddItem,
  onDeleteItem,
  onUpdateItem,
}) => (
  <div className={styles.repeaterSection}>
    <div className={styles.itemToolbar}>
      <h4>Testimonial Cards</h4>
      <button
        className={styles.addButton}
        type="button"
        onClick={() => onAddItem(sectionIndex, 'testimonials')}
      >
        + Add Testimonial
      </button>
    </div>
    {items.map((item, itemIndex) => (
      <div className={styles.itemCard} key={item.id || `testimonial-${itemIndex}`}>
        <div className={styles.itemToolbar}>
          <h4>Testimonial {itemIndex + 1}</h4>
          <button
            className={styles.dangerButton}
            type="button"
            onClick={() => onDeleteItem(sectionIndex, 'testimonials', itemIndex)}
          >
            Delete
          </button>
        </div>
        <div className={styles.grid}>
          <div className={styles.field}>
            <label>Author Name</label>
            <input
              value={item.author || ''}
              onChange={(event) =>
                onUpdateItem(sectionIndex, 'testimonials', itemIndex, {
                  author: event.target.value,
                })
              }
            />
          </div>
          <div className={styles.field}>
            <label>Role</label>
            <input
              value={item.role || ''}
              onChange={(event) =>
                onUpdateItem(sectionIndex, 'testimonials', itemIndex, {
                  role: event.target.value,
                })
              }
            />
          </div>
          <div className={styles.field}>
            <label>Company</label>
            <input
              value={item.company || ''}
              onChange={(event) =>
                onUpdateItem(sectionIndex, 'testimonials', itemIndex, {
                  company: event.target.value,
                })
              }
            />
          </div>
          <div className={styles.field}>
            <label>Industry</label>
            <input
              value={item.industry || ''}
              onChange={(event) =>
                onUpdateItem(sectionIndex, 'testimonials', itemIndex, {
                  industry: event.target.value,
                })
              }
            />
          </div>
          <div className={styles.field}>
            <label>Result Metric</label>
            <input
              value={item.metric || ''}
              onChange={(event) =>
                onUpdateItem(sectionIndex, 'testimonials', itemIndex, {
                  metric: event.target.value,
                })
              }
              placeholder="+8 New Retainers in 4 Months"
            />
          </div>
          <div className={styles.field}>
            <label>Star Rating</label>
            <input
              type="number"
              min="1"
              max="5"
              value={item.rating ?? 5}
              onChange={(event) =>
                onUpdateItem(sectionIndex, 'testimonials', itemIndex, {
                  rating: event.target.value,
                })
              }
            />
          </div>
        </div>
        <div className={styles.field}>
          <label>Quote</label>
          <FlexibleHtmlEditor
            value={item.quote || ''}
            onChange={(value) =>
              onUpdateItem(sectionIndex, 'testimonials', itemIndex, { quote: value })
            }
            minHeight={170}
          />
        </div>
        <ImageField
          label="Author Avatar (optional)"
          value={item.image}
          altValue={item.imageAlt}
          onChange={(value) =>
            onUpdateItem(sectionIndex, 'testimonials', itemIndex, { image: value })
          }
          onAltChange={(value) =>
            onUpdateItem(sectionIndex, 'testimonials', itemIndex, { imageAlt: value })
          }
        />
      </div>
    ))}
  </div>
);

const ComparisonEditor = ({
  section,
  sectionIndex,
  onUpdate,
  onAddItem,
  onDeleteItem,
  onUpdateItem,
}) => {
  const renderColumnFields = (side, label) => (
    <div className={styles.itemCard}>
      <h4>{label} Column</h4>
      <div className={styles.grid}>
        <div className={styles.field}>
          <label>Column Title</label>
          <input
            value={section[`comparison${side}Title`] || ''}
            onChange={(event) => onUpdate({ [`comparison${side}Title`]: event.target.value })}
          />
        </div>
        <div className={styles.field}>
          <label>Column Badge</label>
          <input
            value={section[`comparison${side}Badge`] || ''}
            onChange={(event) => onUpdate({ [`comparison${side}Badge`]: event.target.value })}
          />
        </div>
        <div className={styles.field}>
          <label>Column Subtitle</label>
          <input
            value={section[`comparison${side}Subtitle`] || ''}
            onChange={(event) => onUpdate({ [`comparison${side}Subtitle`]: event.target.value })}
          />
        </div>
        <ImageField
          label="Column Icon (optional)"
          value={section[`comparison${side}Icon`]}
          altValue={section[`comparison${side}IconAlt`]}
          onChange={(value) => onUpdate({ [`comparison${side}Icon`]: value })}
          onAltChange={(value) => onUpdate({ [`comparison${side}IconAlt`]: value })}
        />
        <div className={styles.field}>
          <label>{side === 'Left' ? 'Result' : 'Outcome'} Text</label>
          <input
            value={section[`comparison${side}Result`] || ''}
            onChange={(event) => onUpdate({ [`comparison${side}Result`]: event.target.value })}
          />
        </div>
        <div className={styles.field}>
          <label>Footer Detail</label>
          <input
            value={section[`comparison${side}ResultDetail`] || ''}
            onChange={(event) =>
              onUpdate({ [`comparison${side}ResultDetail`]: event.target.value })
            }
          />
        </div>
      </div>
      <ComparisonItemsEditor
        label={label}
        collectionKey={`comparison${side}Items`}
        items={section[`comparison${side}Items`] || []}
        sectionIndex={sectionIndex}
        onAddItem={onAddItem}
        onDeleteItem={onDeleteItem}
        onUpdateItem={onUpdateItem}
      />
    </div>
  );

  return (
    <>
      {renderColumnFields('Left', 'Left / Challenge')}
      {renderColumnFields('Right', 'Right / Solution')}
      <div className={styles.itemCard}>
        <h4>Solution Button</h4>
        <div className={styles.grid}>
          <div className={styles.field}>
            <label>Button Text</label>
            <input
              value={section.comparisonButtonText || ''}
              onChange={(event) => onUpdate({ comparisonButtonText: event.target.value })}
            />
          </div>
          <div className={styles.field}>
            <label>Button URL</label>
            <input
              value={section.comparisonButtonUrl || ''}
              onChange={(event) => onUpdate({ comparisonButtonUrl: event.target.value })}
              placeholder="/contact"
            />
          </div>
        </div>
      </div>
      <div className={styles.itemCard}>
        <h4>Optional Contact Strip</h4>
        <div className={styles.grid}>
          {[
            ['comparisonContactTitle', 'Contact Strip Title'],
            ['comparisonPhoneLabel', 'Phone Label'],
            ['comparisonPhone', 'Phone Number'],
            ['comparisonEmailLabel', 'Email Label'],
            ['comparisonEmail', 'Email Address'],
          ].map(([key, label]) => (
            <div className={styles.field} key={key}>
              <label>{label}</label>
              <input
                value={section[key] || ''}
                onChange={(event) => onUpdate({ [key]: event.target.value })}
              />
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

const RawHtmlEditor = ({ value, onChange }) => (
  <div className={styles.field}>
    <label>Visual HTML Builder</label>
    <GrapesJSEditor
      value={value}
      onChange={onChange}
    />
    <small className={styles.hint}>
      This GrapesJS editor is scoped to flexible pages and preserves custom classes/layout better than CKEditor.
    </small>
  </div>
);

const RepeaterEditor = ({
  label,
  collectionKey,
  items,
  sectionIndex,
  onAddItem,
  onDeleteItem,
  onUpdateItem,
}) => (
  <div>
    <div className={styles.itemToolbar}>
      <h4>{label}s</h4>
      <button
        className={styles.addButton}
        type="button"
        onClick={() => onAddItem(sectionIndex, collectionKey)}
      >
        + Add {label}
      </button>
    </div>
    {items.map((item, itemIndex) => (
      <div className={styles.itemCard} key={item.id}>
        <div className={styles.itemToolbar}>
          <h4>
            {label} {itemIndex + 1}
          </h4>
          <button
            className={styles.dangerButton}
            type="button"
            onClick={() => onDeleteItem(sectionIndex, collectionKey, itemIndex)}
          >
            Delete
          </button>
        </div>
        <div className={styles.grid}>
          <div className={styles.field}>
            <label>{label} Title</label>
            <input
              value={item.title || ''}
              onChange={(event) =>
                onUpdateItem(sectionIndex, collectionKey, itemIndex, {
                  title: event.target.value,
                })
              }
            />
          </div>
          <div className={styles.field}>
            <label>{label} CSS Class</label>
            <input
              value={item.customClass || ''}
              onChange={(event) =>
                onUpdateItem(sectionIndex, collectionKey, itemIndex, {
                  customClass: event.target.value,
                })
              }
              placeholder="e.g. featured-card"
            />
          </div>
        </div>
        <div className={styles.field}>
          <label>{label} Body</label>
          <FlexibleHtmlEditor
            value={item.body || ''}
            onChange={(value) =>
              onUpdateItem(sectionIndex, collectionKey, itemIndex, { body: value })
            }
            minHeight={160}
          />
        </div>
        <ImageField
          label={`${label} Image`}
          value={item.image}
          altValue={item.imageAlt}
          onChange={(value) =>
            onUpdateItem(sectionIndex, collectionKey, itemIndex, { image: value })
          }
          onAltChange={(value) =>
            onUpdateItem(sectionIndex, collectionKey, itemIndex, {
              imageAlt: value,
            })
          }
        />
        {collectionKey === 'cards' && (
          <>
            <div className={styles.grid}>
              <div className={styles.field}>
                <label>Card Image Display</label>
                <select
                  value={item.imageStyle || 'icon'}
                  onChange={(event) =>
                    onUpdateItem(sectionIndex, collectionKey, itemIndex, {
                      imageStyle: event.target.value,
                    })
                  }
                >
                  <option value="icon">Icon Box (with background)</option>
                  <option value="banner">Banner (full card width)</option>
                </select>
              </div>
              {item.imageStyle !== 'banner' && (
                <div className={styles.field}>
                  <label>Card Icon Background (Optional Override)</label>
                  <select
                    value={item.iconBg || ''}
                    onChange={(event) =>
                      onUpdateItem(sectionIndex, collectionKey, itemIndex, {
                        iconBg: event.target.value,
                      })
                    }
                  >
                    <option value="">Default (from section settings)</option>
                    {CARD_ICON_BG_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
            <div className={styles.grid}>
              <div className={styles.field}>
                <label>Service Subtitle</label>
                <input
                  value={item.subtitle || ''}
                  onChange={(event) =>
                    onUpdateItem(sectionIndex, collectionKey, itemIndex, {
                      subtitle: event.target.value,
                    })
                  }
                  placeholder="e.g. Comprehensive Organic Search Fulfillment"
                />
              </div>
              <div className={styles.field}>
                <label>Deliverables Heading</label>
                <input
                  value={item.deliverablesTitle || ''}
                  onChange={(event) =>
                    onUpdateItem(sectionIndex, collectionKey, itemIndex, {
                      deliverablesTitle: event.target.value,
                    })
                  }
                  placeholder="Core Deliverables Support:"
                />
              </div>
              <div className={styles.field}>
                <label>Deliverables (one per line)</label>
                <textarea
                  value={(item.deliverables || []).join('\n')}
                  onChange={(event) =>
                    onUpdateItem(sectionIndex, collectionKey, itemIndex, {
                      deliverables: event.target.value
                        .split('\n')
                        .map((value) => value.trim())
                        .filter(Boolean),
                    })
                  }
                />
              </div>
              <div className={styles.field}>
                <label>Footer Meta (inline HTML supported)</label>
                <textarea
                  value={item.footerMeta || ''}
                  onChange={(event) =>
                    onUpdateItem(sectionIndex, collectionKey, itemIndex, {
                      footerMeta: event.target.value,
                    })
                  }
                  placeholder="e.g. 5-Day Sprints or Turnkey"
                />
              </div>
            </div>
            <div className={styles.grid}>
              <div className={styles.field}>
                <label>Top Badge</label>
                <input
                  value={item.badge || ''}
                  onChange={(event) =>
                    onUpdateItem(sectionIndex, collectionKey, itemIndex, {
                      badge: event.target.value,
                    })
                  }
                  placeholder="e.g. Confidentiality First"
                />
              </div>
              <div className={styles.field}>
                <label>Footer Label / Button Text</label>
                <textarea
                  value={item.footerLabel || ''}
                  onChange={(event) =>
                    onUpdateItem(sectionIndex, collectionKey, itemIndex, {
                      footerLabel: event.target.value,
                    })
                  }
                  placeholder="e.g. Agency Pillar 01"
                />
                <small className={styles.hint}>
                  Service Scope cards support inline HTML, for example:{' '}
                  <code>{'Build custom landing pages that support <a href="/ppc-management">PPC management services</a>.'}</code>
                  {' '}When using HTML here, add links directly in the text; Card Link URL is used for plain text labels.
                </small>
              </div>
              <div className={styles.field}>
                <label>Card Link URL</label>
                <input
                  value={item.linkUrl || ''}
                  onChange={(event) =>
                    onUpdateItem(sectionIndex, collectionKey, itemIndex, {
                      linkUrl: event.target.value,
                    })
                  }
                  placeholder="e.g. /services/white-label"
                />
              </div>
            </div>
            <div className={styles.grid}>
              <div className={styles.field}>
                <label>Callout Title</label>
                <input
                  value={item.calloutTitle || ''}
                  onChange={(event) =>
                    onUpdateItem(sectionIndex, collectionKey, itemIndex, {
                      calloutTitle: event.target.value,
                    })
                  }
                  placeholder="e.g. Deliverable Action"
                />
              </div>
              <div className={styles.field}>
                <label>Callout Description</label>
                <textarea
                  value={item.calloutBody || ''}
                  onChange={(event) =>
                    onUpdateItem(sectionIndex, collectionKey, itemIndex, {
                      calloutBody: event.target.value,
                    })
                  }
                  placeholder="Describe the output from this step"
                />
              </div>
            </div>
          </>
        )}

      </div>
    ))}
  </div>
);

const FaqEditor = ({
  items,
  sectionIndex,
  onAddItem,
  onDeleteItem,
  onUpdateItem,
}) => (
  <div>
    <div className={styles.itemToolbar}>
      <h4>FAQs</h4>
      <button
        className={styles.addButton}
        type="button"
        onClick={() => onAddItem(sectionIndex, 'faqs')}
      >
        + Add FAQ
      </button>
    </div>
    {items.map((item, itemIndex) => (
      <div className={styles.itemCard} key={item.id}>
        <div className={styles.itemToolbar}>
          <h4>FAQ {itemIndex + 1}</h4>
          <button
            className={styles.dangerButton}
            type="button"
            onClick={() => onDeleteItem(sectionIndex, 'faqs', itemIndex)}
          >
            Delete
          </button>
        </div>
        <div className={styles.grid}>
          <div className={styles.field}>
            <label>Question</label>
            <input
              value={item.question || ''}
              onChange={(event) =>
                onUpdateItem(sectionIndex, 'faqs', itemIndex, {
                  question: event.target.value,
                })
              }
            />
          </div>
          <div className={styles.field}>
            <label>FAQ CSS Class</label>
            <input
              value={item.customClass || ''}
              onChange={(event) =>
                onUpdateItem(sectionIndex, 'faqs', itemIndex, {
                  customClass: event.target.value,
                })
              }
            />
          </div>
        </div>
        <div className={styles.field}>
          <label>Answer</label>
          <FlexibleHtmlEditor
            value={item.answer || ''}
            onChange={(value) =>
              onUpdateItem(sectionIndex, 'faqs', itemIndex, {
                answer: value,
              })
            }
            minHeight={240}
          />
        </div>
      </div>
    ))}
  </div>
);

export default FlexiblePageBuilder;
