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
  customClass: '',
  containerClass: '',
  background: 'white',
  headingPosition: 'top',
  title: '',
  subtitle: '',
  body: '',
  image: '',
  imageAlt: '',
  imagePosition: 'left',
  buttonText: '',
  buttonUrl: '',
  listItems: [],
  listItemsDirection: 'vertical',
  contentBoxEnabled: false,
  contentBoxTitle: '',
  contentBoxBottomContent: '',
  textMediaMetrics: [],
  textMediaMetricsPosition: 'below_content',
  statisticsMetrics: [],
  statisticsChartTitle: '',
  statisticsChart: '',
  statisticsChartAlt: '',
  testimonialQuote: '',
  testimonialAuthor: '',
  testimonialRole: '',
  testimonialImage: '',
  testimonialImageAlt: '',
  rawHtml: '',
  cardLayout: 'grid',
  cardColumns: 'auto',
  cardIconBg: 'orange',
  cardNumbering: false,
  cardBottomContent: '',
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
  image: '',
  imageAlt: '',
  imageStyle: 'icon',
  iconBg: '',
  customClass: '',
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
    return parsed?.layout === FLEXIBLE_PAGE_LAYOUT ? parsed : null;
  } catch {
    return null;
  }
};

export const isFlexiblePageContent = (content) =>
  Boolean(parseFlexiblePageContent(content));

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

export const getFlexiblePageText = (data) => {
  const pieces = [data?.listingCard?.excerpt];

  (data?.sections || []).forEach((section) => {
    pieces.push(section.title, section.subtitle, section.body);
    pieces.push(section.contentBoxTitle);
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
    pieces.push(section.testimonialQuote, section.testimonialAuthor, section.testimonialRole);
    (section.cards || []).forEach((item) => pieces.push(item.title, item.body));
    (section.tabs || []).forEach((item) => pieces.push(item.title, item.body));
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
