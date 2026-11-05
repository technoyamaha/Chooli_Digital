export const FLEXIBLE_PAGE_LAYOUT = 'flexible';
export const FLEXIBLE_PAGE_VERSION = 1;

export const createSectionId = () =>
  typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random()}`;

export const createFlexiblePageData = (overrides = {}) => ({
  layout: FLEXIBLE_PAGE_LAYOUT,
  version: FLEXIBLE_PAGE_VERSION,
  pageClass: '',
  showHeader: true,
  showFooter: true,
  schemaMarkup: '',
  listingCard: {
    category: '',
    excerpt: '',
    image: '',
    imageAlt: '',
    metrics: [],
  },
  sections: [],
  ...overrides,
});

export const createFlexibleSection = (type = 'text_media') => ({
  id: createSectionId(),
  type,
  sectionId: '',
  customClass: '',
  containerClass: '',
  background: 'white',
  headingPosition: 'top',
  formId: '',
  formPosition: 'right',
  title: '',
  subtitle: '',
  body: '',
  image: '',
  imageAlt: '',
  imagePosition: 'left',
  buttonText: '',
  buttonUrl: '',
  heroAccentTitle: '',
  heroSecondaryButtonText: '',
  heroSecondaryButtonUrl: '',
  heroBackgroundImage: '',
  heroMobileBackgroundImage: '',
  heroLogo: '',
  heroLogoAlt: '',
  heroTrustPoints: [],
  listItems: [],
  listItemsDirection: 'vertical',
  contentBoxEnabled: false,
  contentBoxTitle: '',
  contentBoxBottomContent: '',
  textMediaMetrics: [],
  textMediaMetricsPosition: 'below_content',
  textMediaBottomContent: '',
  textMediaBottomPosition: 'center',
  statisticsMetrics: [],
  statisticsChartTitle: '',
  statisticsChart: '',
  statisticsChartAlt: '',
  testimonialQuote: '',
  testimonialAuthor: '',
  testimonialRole: '',
  testimonialImage: '',
  testimonialImageAlt: '',
  testimonialLayout: 'single',
  testimonials: [],
  rawHtml: '',
  cardLayout: 'grid',
  cardTitlePosition: 'center',
  cardColumns: 'auto',
  cardIconBg: 'orange',
  cardNumbering: false,
  cardBottomContent: '',
  cardCtaButtonText: '',
  cardCtaButtonUrl: '',
  serviceCtaTitle: '',
  serviceCtaText: '',
  serviceCtaButtonText: '',
  serviceCtaButtonUrl: '',
  slaPanelTitle: '',
  slaBadge: '',
  slaButtonText: '',
  slaButtonUrl: '',
  slaBenchmarks: [],
  technicalTaskMode: 'table',
  technicalTaskTitle: '',
  technicalTaskContent: '',
  technicalTaskRows: [],
  technicalTaskColumns: [],
  specialistScopeLabel: 'Active Specialist Scope',
  comparisonLeftTitle: '',
  comparisonLeftSubtitle: '',
  comparisonLeftBadge: '',
  comparisonLeftResult: '',
  comparisonLeftResultDetail: '',
  comparisonRightTitle: '',
  comparisonRightSubtitle: '',
  comparisonRightBadge: '',
  comparisonRightResult: '',
  comparisonRightResultDetail: '',
  comparisonButtonText: '',
  comparisonButtonUrl: '',
  comparisonContactTitle: '',
  comparisonPhoneLabel: '',
  comparisonPhone: '',
  comparisonEmailLabel: '',
  comparisonEmail: '',
  comparisonLeftItems: [],
  comparisonRightItems: [],
  caseStudyShowFilters: true,
  caseStudyButtonText: 'View Case Study',
  caseStudyEmptyText: 'No case studies are available yet.',
  iconListTitle: '',
  iconItems: [],
  iconListBottomContent: '',
  iconListLayout: 'full',
  iconListPosition: 'right',
  iconListBoxed: true,
  cards: [],
  tabs: [],
  faqs: [],
});

export const createFlexibleCard = () => ({
  id: createSectionId(),
  title: '',
  body: '',
  badge: '',
  footerLabel: '',
  linkUrl: '',
  calloutTitle: '',
  calloutBody: '',
  subtitle: '',
  scopeTitle: '',
  deliverablesTitle: '',
  deliverables: [],
  footerMeta: '',
  idealFor: '',
  idealForLabel: 'Ideal For:',
  includedSupportTitle: 'Included Support:',
  planDescriptionTitle: '',
  planBenefitTitle: '',
  planAdditionalContent: '',
  planButtonText: '',
  planButtonUrl: '',
  planFooterNote: '',
  featured: false,
  image: '',
  imageAlt: '',
  imageStyle: 'icon',
  iconBg: '',
  customClass: '',
});

export const createFlexibleSubscriptionPlan = () => ({
  ...createFlexibleCard(),
  planDescriptionTitle: 'Best For',
  idealForLabel: 'Project Scope',
  planBenefitTitle: 'Primary Benefit',
});

export const createFlexibleComparisonItem = () => ({
  id: createSectionId(),
  title: '',
  body: '',
  icon: '',
  iconAlt: '',
});

export const createFlexibleBenchmark = () => ({
  id: createSectionId(),
  label: '',
  value: '',
  progress: 100,
  color: 'orange',
  showProgress: true,
  replacementText: '',
});

export const createFlexibleTestimonial = () => ({
  id: createSectionId(),
  quote: '',
  author: '',
  role: '',
  company: '',
  industry: '',
  metric: '',
  rating: 5,
  image: '',
  imageAlt: '',
});

export const createFlexibleFaq = () => ({
  id: createSectionId(),
  question: '',
  answer: '',
  customClass: '',
});

export const createFlexibleMetric = () => ({
  id: createSectionId(),
  value: '',
  label: '',
  detail: '',
});

export const parseFlexiblePageContent = (content) => {
  if (!content || typeof content !== 'string') return null;

  try {
    const parsed = JSON.parse(content);
    if (parsed?.layout !== FLEXIBLE_PAGE_LAYOUT) return null;
    return {
      ...parsed,
      sections: Array.isArray(parsed.sections)
        ? parsed.sections.map((section) =>
            section.type === 'hero' && section.heroBackgroundImage === '/images/main-banner.png'
              ? { ...section, heroBackgroundImage: '' }
              : section,
          )
        : parsed.sections,
    };
  } catch {
    return null;
  }
};

export const isFlexiblePageContent = (content) =>
  Boolean(parseFlexiblePageContent(content));

export const hasLeadingHero = (data) => data?.sections?.[0]?.type === 'hero';

export const serializeFlexiblePageContent = (data) =>
  JSON.stringify(
    {
      ...createFlexiblePageData(),
      ...data,
      layout: FLEXIBLE_PAGE_LAYOUT,
      version: FLEXIBLE_PAGE_VERSION,
      sections: Array.isArray(data?.sections) ? data.sections : [],
    },
    null,
    2,
  );

export const sanitizeClassNames = (value) =>
  String(value || '')
    .split(/\s+/)
    .map((name) => name.replace(/[^a-zA-Z0-9_-]/g, '').trim())
    .filter(Boolean)
    .join(' ');

export const stripHtml = (value = '') =>
  String(value)
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

export const hasRichText = (value) =>
  stripHtml(String(value || '').replace(/&nbsp;/g, ' ')).length > 0;

// Use this for API-provided text, whether it is plain text or editor HTML.
// Rich-text editors commonly send values such as `<p><br></p>` for an empty field.
export const hasDisplayContent = hasRichText;

// Older heroes stored the orange line separately. Combine it for the editor
// and renderer until the page is saved with a single rich-text headline.
export const getHeroHeadlineHtml = (section) => {
  const escapeText = (value) => stripHtml(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
  if (hasDisplayContent(section.heroAccentTitle)) {
    const title = hasDisplayContent(section.title) ? escapeText(section.title) : '';
    return `<h1>${title}${title ? ' ' : ''}<span style="color: #ff671b; display: block;">${escapeText(section.heroAccentTitle)}</span></h1>`;
  }
  if (!hasDisplayContent(section.title)) return '';
  return /<[^>]+>/.test(section.title)
    ? section.title
    : `<h1>${escapeText(section.title)}</h1>`;
};

export const hasOrangeCtaBanner = (data) => Boolean(data?.sections?.some((section) =>
  section.type === 'cta_banner' && (
    hasDisplayContent(section.title) ||
    hasDisplayContent(section.body) ||
    hasDisplayContent(section.buttonText) ||
    Boolean(getImageUrl(section.image))
  ),
));

export const getFlexiblePageText = (data) => {
  const pieces = [data?.listingCard?.excerpt];

  (data?.sections || []).forEach((section) => {
    pieces.push(section.title, section.heroAccentTitle, section.subtitle, section.body);
    (section.heroTrustPoints || []).forEach((point) => pieces.push(point));
    pieces.push(
      section.cardBottomContent,
      section.serviceCtaTitle,
      section.serviceCtaText,
      section.serviceCtaButtonText,
      section.slaPanelTitle,
      section.slaBadge,
      section.slaButtonText,
      section.specialistScopeLabel,
    );
    pieces.push(section.contentBoxTitle);
    pieces.push(section.textMediaBottomContent);
    pieces.push(section.rawHtml);
    pieces.push(section.iconListTitle);
    (section.listItems || []).forEach((item) => pieces.push(item));
    (section.iconItems || []).forEach((item) => pieces.push(item));
    (section.textMediaMetrics || []).forEach((item) =>
      pieces.push(item.value, item.label, item.detail),
    );
    pieces.push(section.statisticsChartTitle);
    (section.statisticsMetrics || []).forEach((item) =>
      pieces.push(item.value, item.label, item.detail),
    );
    (section.slaBenchmarks || []).forEach((item) => pieces.push(item.label, item.value, item.showProgress === false ? item.replacementText : null));
    pieces.push(section.testimonialQuote, section.testimonialAuthor, section.testimonialRole);
    (section.testimonials || []).forEach((item) =>
      pieces.push(
        item.quote,
        item.author,
        item.role,
        item.company,
        item.industry,
        item.metric,
      ),
    );
    (section.cards || []).forEach((item) =>
      pieces.push(
        item.title,
        item.body,
        item.badge,
        item.footerLabel,
        item.calloutTitle,
        item.calloutBody,
        item.subtitle,
        item.deliverablesTitle,
        item.footerMeta,
        item.idealFor,
        item.idealForLabel,
        item.includedSupportTitle,
        item.planDescriptionTitle,
        item.planBenefitTitle,
        item.planAdditionalContent,
        item.planButtonText,
        item.planFooterNote,
      ),
    );
    (section.cards || []).forEach((item) =>
      (item.deliverables || []).forEach((deliverable) => pieces.push(deliverable)),
    );
    pieces.push(
      section.comparisonLeftTitle,
      section.comparisonLeftSubtitle,
      section.comparisonLeftBadge,
      section.comparisonLeftResult,
      section.comparisonLeftResultDetail,
      section.comparisonRightTitle,
      section.comparisonRightSubtitle,
      section.comparisonRightBadge,
      section.comparisonRightResult,
      section.comparisonRightResultDetail,
      section.comparisonContactTitle,
      section.comparisonPhoneLabel,
      section.comparisonPhone,
      section.comparisonEmailLabel,
      section.comparisonEmail,
    );
    (section.comparisonLeftItems || []).forEach((item) => pieces.push(item.title, item.body));
    (section.comparisonRightItems || []).forEach((item) => pieces.push(item.title, item.body));
    (section.tabs || []).forEach((item) =>
      pieces.push(item.title, item.subtitle, item.scopeTitle, item.body, item.footerMeta),
    );
    (section.faqs || []).forEach((item) => pieces.push(item.question, item.answer));
  });

  return stripHtml(pieces.filter(Boolean).join(' '));
};

export const getImageUrl = (imageValue) => {
  const value = String(imageValue || '').trim();
  if (!value || value.startsWith('blob:')) return value;

  if (value.startsWith('/uploads/')) {
    const baseUrl =
      import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5001';
    return `${baseUrl}${value}`;
  }

  return value;
};
