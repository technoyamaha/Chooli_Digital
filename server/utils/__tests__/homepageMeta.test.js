jest.mock('../../models', () => ({
  Page: { findOne: jest.fn(), findAll: jest.fn(async () => []) },
  Post: { findAll: jest.fn(async () => []) },
  Category: {},
  Setting: { findOne: jest.fn() },
  HomepageSection: { findAll: jest.fn(async () => []) },
}));

const { Page, Setting } = require('../../models');
const { findPublicPageMeta, injectSeoIntoHtml } = require('../seo');
const { getHomepage } = require('../../controllers/homepageController');
const { loadHomepageMeta } = require('../homepageMeta');
const req = { path: '/', protocol: 'https', get: () => 'example.com' };

beforeEach(() => {
  jest.clearAllMocks();
  Page.findOne.mockResolvedValue({ metaTitle: 'Custom home title', metaDescription: 'Custom home description' });
  Setting.findOne.mockResolvedValue({ siteTitle: 'Site title', siteDescription: 'Site description' });
});

test('serves saved homepage metadata in the homepage API', async () => {
  const res = { json: jest.fn() };
  const next = jest.fn();
  await getHomepage({}, res, next);
  expect(next).not.toHaveBeenCalled();
  expect(res.json).toHaveBeenCalledWith({
    success: true, data: [],
    meta: { metaTitle: 'Custom home title', metaDescription: 'Custom home description' },
  });
  expect(Page.findOne).toHaveBeenCalledWith(expect.objectContaining({
    where: { slug: 'homepage', status: 'published' },
  }));
});

test('renders saved homepage metadata in the initial HTML', async () => {
  const meta = await findPublicPageMeta(req);
  expect(meta).toMatchObject({ title: 'Custom home title', description: 'Custom home description' });
  const html = injectSeoIntoHtml('<html><head><title>Old</title></head><body></body></html>', meta);
  expect(html).toContain('<title>Custom home title</title>');
  expect(html).toContain('content="Custom home description"');
});

test.each(['', '/', 'home'])('reads legacy Home metadata with slug %p in the API and page source', async (slug) => {
  const saved = { metaTitle: 'Database home title', metaDescription: 'Database home description' };
  Page.findOne.mockImplementation(async ({ where }) => (
    where.slug === slug && where.status === 'published' ? saved : null
  ));

  const res = { json: jest.fn() };
  const next = jest.fn();
  await getHomepage({}, res, next);
  expect(next).not.toHaveBeenCalled();
  expect(res.json).toHaveBeenCalledWith({ success: true, data: [], meta: saved });

  const meta = await findPublicPageMeta(req);
  const html = injectSeoIntoHtml('<html><head></head><body></body></html>', meta);
  expect(html).toContain('<title>Database home title</title>');
  expect(html).toContain('name="description" content="Database home description"');
});

test('prefers the homepage editor record when a legacy Home record also exists', async () => {
  expect(await loadHomepageMeta()).toEqual({
    metaTitle: 'Custom home title', metaDescription: 'Custom home description',
  });
  expect(Page.findOne).toHaveBeenCalledTimes(1);
  expect(Page.findOne).toHaveBeenCalledWith(expect.objectContaining({
    where: { slug: 'homepage', status: 'published' },
  }));
});

test('does not expose metadata from draft Home pages', async () => {
  const draft = { slug: '', status: 'draft', metaTitle: 'Unpublished title' };
  Page.findOne.mockImplementation(async ({ where }) => (
    where.slug === draft.slug && where.status === draft.status ? draft : null
  ));
  expect(await findPublicPageMeta(req)).toMatchObject({ title: 'Site title', description: 'Site description' });
});

test.each(['/', '/index.php', '/index.php?ref=home', '/index.html'])('uses homepage SEO and root canonical for %s', async (path) => {
  const meta = await findPublicPageMeta({ ...req, path });
  expect(meta.title).toBe('Custom home title');
  expect(meta.canonicalUrl).toBe('https://example.com/');
  expect(meta.schema.url).toBe('https://example.com/');
  const html = injectSeoIntoHtml('<html><head></head><body></body></html>', meta);
  expect(html).toContain('rel="canonical" href="https://example.com/"');
  expect(html).toContain('property="og:url" content="https://example.com/"');
});

test.each([null, { metaTitle: '', metaDescription: '' }])('falls back to site settings without homepage SEO fields: %p', async (page) => {
  Page.findOne.mockResolvedValue(page);
  expect(await findPublicPageMeta(req)).toMatchObject({ title: 'Site title', description: 'Site description' });
});
