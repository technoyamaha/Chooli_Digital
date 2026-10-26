jest.mock('../models', () => ({ Page: { findByPk: jest.fn(), findAll: jest.fn() }, Post: {} }));
const { Page } = require('../models');
const { assertPageParent, descendantPageIds } = require('../utils/pageHierarchy');
const { getAvailableParentPages } = require('../controllers/pageController');
const pages = [
  { id: 1, title: 'Services', parentId: null, pageType: 'parent' },
  { id: 2, title: 'PPC Management', parentId: 1, pageType: 'child' },
  { id: 3, title: 'Google Ads', parentId: 2, pageType: 'child' },
  { id: 4, title: 'SEO', parentId: 1, pageType: 'child' },
];
beforeEach(() => {
  jest.clearAllMocks();
  Page.findByPk.mockImplementation(async (id) => pages.find((page) => String(page.id) === String(id)) || null);
  Page.findAll.mockResolvedValue(pages);
});
const response = () => ({ status: jest.fn().mockReturnThis(), json: jest.fn() });
test('uses page IDs to identify a complete branch', () => {
  expect(descendantPageIds(pages, '2')).toEqual(new Set(['2', '3']));
});
test('allows child pages to be selected as parents', async () => {
  await expect(assertPageParent(Page, 2, 4)).resolves.toBeUndefined();
});
test('rejects self-parenting and indirect cycles', async () => {
  await expect(assertPageParent(Page, 1, 1)).rejects.toMatchObject({ statusCode: 400 });
  await expect(assertPageParent(Page, 3, 1)).rejects.toMatchObject({ statusCode: 400 });
});
test('rejects missing pages and corrupted cyclic ancestry', async () => {
  await expect(assertPageParent(Page, 99, 4)).rejects.toThrow('does not exist');
  Page.findByPk.mockImplementation(async (id) => ({ id, parentId: id === 1 ? 2 : 1 }));
  await expect(assertPageParent(Page, 1, 4)).rejects.toMatchObject({ statusCode: 400 });
});
test('parent options retain the current parent and exclude all descendants', async () => {
  const res = response();
  const next = jest.fn();
  await getAvailableParentPages({ params: { id: 2 } }, res, next);
  expect(next).not.toHaveBeenCalled();
  expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ currentParentId: 1, pages: [pages[0], pages[3]] }));
});
test('new-page options include existing child pages', async () => {
  const res = response();
  await getAvailableParentPages({ params: {} }, res, jest.fn());
  expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ pages, currentParentId: null }));
});
