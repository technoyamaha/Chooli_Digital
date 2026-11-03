jest.mock('../../models', () => {
  const empty = () => ({ findAll: jest.fn(async () => []), findOne: jest.fn(async () => null) });
  const models = Object.fromEntries([
    'AboutPageSection', 'AboutPageSectionField', 'Category', 'ContactPageSection',
    'ContactPageSectionField', 'GivingBackPageSection', 'GivingBackPageSectionField',
    'HomepageSection', 'HomepageSectionField', 'MainServicePageSection',
    'MainServicePageSectionField', 'Page', 'Post', 'SubServicePageSection',
    'SubServicePageSectionField', 'Setting', 'SocialLink', 'Tag', 'User', 'Comment',
  ].map((name) => [name, empty()]));
  return models;
});

const { Page, SubServicePageSection } = require('../../models');
const { loadSsrData } = require('../ssrData');
const pages = [
  { id: 55, title: 'SEO New', slug: 'seo-new', parentId: null },
  { id: 11, title: 'Web Development', slug: 'seo-new/web-dev', parentId: 55, content: '' },
];

beforeEach(() => {
  jest.clearAllMocks();
  Page.findAll.mockResolvedValue(pages);
  Page.findOne.mockImplementation(async ({ where }) => pages.find((page) => page.slug === where.slug) || null);
  SubServicePageSection.findAll.mockResolvedValue([{ section_key: 'hero_section', fields: [] }]);
});

test('loads service sections for a nested web development URL on direct requests', async () => {
  const { route } = await loadSsrData('/seo-new/web-dev');
  expect(route).toMatchObject({
    type: 'web-dev', pathname: '/seo-new/web-dev',
    page: { id: 11, slug: 'seo-new/web-dev' },
    apiData: [{ section_key: 'hero_section' }],
  });
  expect(SubServicePageSection.findAll).toHaveBeenCalledWith(expect.objectContaining({
    where: { page_slug: 'web-development', is_active: true },
  }));
});

test('does not load service sections at a URL that was not saved', async () => {
  expect((await loadSsrData('/incorrect/web-dev')).route).toBeNull();
  expect(SubServicePageSection.findAll).not.toHaveBeenCalled();
});

test.each(['/', '/index.php', '/index.html'])('loads homepage data for default document %s', async (path) => {
  expect((await loadSsrData(path)).route).toMatchObject({ type: 'home' });
});
