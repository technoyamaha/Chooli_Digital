jest.mock('../../models', () => {
  const empty = () => ({ findAll: jest.fn(async () => []), findOne: jest.fn(async () => null) });
  return Object.fromEntries([
    'AboutPageSection', 'AboutPageSectionField', 'Category', 'ContactPageSection',
    'ContactPageSectionField', 'GivingBackPageSection', 'GivingBackPageSectionField',
    'HomepageSection', 'HomepageSectionField', 'MainServicePageSection',
    'MainServicePageSectionField', 'Page', 'Post', 'SubServicePageSection',
    'SubServicePageSectionField', 'Setting', 'SocialLink', 'Tag', 'User', 'Comment',
  ].map((name) => [name, empty()]));
});

const { Post, Page } = require('../../models');
const { loadSsrData } = require('../ssrData');
const { findPublicPageMeta, getSitemapEntries } = require('../seo');
const post = { title: 'Marketing Tips', slug: 'marketing-tips', content: '<p>Article content</p>', createdAt: '2026-01-01' };
const request = (path) => ({ path, protocol: 'https', get: () => 'example.com' });

beforeEach(() => {
  jest.clearAllMocks();
  Post.findOne.mockResolvedValue(post);
  Post.findAll.mockResolvedValue([post]);
});

test.each(['/blog/marketing-tips', '/blog/marketing-tips/', '/post/marketing-tips', '/marketing-tips'])('loads published post data for %s', async (path) => {
  expect((await loadSsrData(path)).route).toMatchObject({ type: 'post', slug: post.slug, post });
  expect(Post.findOne).toHaveBeenCalledWith(expect.objectContaining({ where: { slug: post.slug, status: 'published' } }));
});

test('missing blog posts do not fall through to CMS pages', async () => {
  Post.findOne.mockResolvedValue(null);
  expect((await loadSsrData('/blog/missing')).route).toBeNull();
  // The shared layout loads homepage SEO, but the missing post must not
  // trigger a CMS page lookup for the requested slug.
  expect(Page.findOne.mock.calls.every(([query]) => ['homepage', '', '/', 'home'].includes(query.where.slug))).toBe(true);
});

test.each(['/blog/marketing-tips', '/post/marketing-tips', '/marketing-tips'])('uses the blog canonical URL in metadata for %s', async (path) => {
  const meta = await findPublicPageMeta(request(path));
  expect(meta.title).toBe(post.title);
  expect(meta.canonicalUrl).toMatch(/\/blog\/marketing-tips$/);
  expect(meta.schema.mainEntityOfPage).toBe(meta.canonicalUrl);
});

test('blog snapshot links and sitemap entries use blog URLs', async () => {
  const meta = await findPublicPageMeta(request('/blog'));
  expect(meta.snapshotHtml).toContain('href="/blog/marketing-tips"');
  const entries = await getSitemapEntries(request('/sitemap.xml'));
  expect(entries.some(({ loc }) => loc.endsWith('/blog/marketing-tips'))).toBe(true);
  expect(entries.some(({ loc }) => /(?<!\/blog)\/marketing-tips$/.test(loc))).toBe(false);
});
