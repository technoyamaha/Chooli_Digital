jest.mock('../../models', () => ({
  Page: { findOne: jest.fn(), findByPk: jest.fn(), max: jest.fn(), create: jest.fn() },
  Post: { findOne: jest.fn() },
}));
const { Page, Post } = require('../../models');
const { createPage, updatePage, getPageBySlug } = require('../../controllers/pageController');
const response = () => { const res = { json: jest.fn(), status: jest.fn() }; res.status.mockReturnValue(res); return res; };

beforeEach(() => {
  jest.resetAllMocks();
  Page.findOne.mockResolvedValue(null);
  Post.findOne.mockResolvedValue(null);
  Page.max.mockResolvedValue(1);
});

test('creating a page saves the complete manual prefix independently of the selected parent', async () => {
  Page.findByPk.mockResolvedValue({ id: 55, parentId: null, slug: 'seo-new' });
  Page.create.mockResolvedValue({ id: 99 });
  const next = jest.fn();
  await createPage({ body: { title: 'Web Development', slug: 'my-prefix/web-dev', parentId: 55 } }, response(), next);
  expect(next).not.toHaveBeenCalled();
  expect(Page.create).toHaveBeenCalledWith(expect.objectContaining({ slug: 'my-prefix/web-dev', parentId: 55 }));
});

test('changing the menu parent does not rewrite the saved slug', async () => {
  const page = { id: 11, slug: 'my-prefix/web-dev', parentId: 55, pageType: 'none', update: jest.fn() };
  Page.findByPk.mockImplementation(async (id) => Number(id) === 11 ? page : { id: Number(id), parentId: null });
  const next = jest.fn();
  await updatePage({ params: { id: 11 }, body: { parentId: 19 } }, response(), next);
  expect(next).not.toHaveBeenCalled();
  expect(page.update).toHaveBeenCalledWith({ parentId: 19 }, expect.anything());
});

test('updating the slug keeps every manually entered segment', async () => {
  const page = { id: 11, slug: 'web-dev', parentId: null, pageType: 'none', update: jest.fn() };
  Page.findByPk.mockResolvedValue(page);
  const next = jest.fn();
  await updatePage({ params: { id: 11 }, body: { slug: 'my-prefix/web-dev' } }, response(), next);
  expect(next).not.toHaveBeenCalled();
  expect(page.update).toHaveBeenCalledWith({ slug: 'my-prefix/web-dev' }, expect.anything());
});

test('public lookup resolves the exact saved slug rather than constructing a parent path', async () => {
  const page = { id: 11, slug: 'my-prefix/web-dev', parentId: 55 };
  Page.findOne.mockResolvedValue(page);
  const res = response();
  await getPageBySlug({ params: { slug: 'my-prefix/web-dev' } }, res, jest.fn());
  expect(Page.findOne).toHaveBeenCalledWith(expect.objectContaining({ where: { slug: 'my-prefix/web-dev', status: 'published' } }));
  expect(res.json).toHaveBeenCalledWith({ success: true, page });
});
