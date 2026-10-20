jest.mock('../models', () => ({
  Page: { findByPk: jest.fn(), findOne: jest.fn(), max: jest.fn(), build: jest.fn(), findAndCountAll: jest.fn() },
  Post: { findOne: jest.fn() },
}));

const { Sequelize } = require('sequelize');
const { Page, Post } = require('../models');
const { duplicatePage, getAllPagesAdmin } = require('../controllers/pageController');
const sequelize = new Sequelize('test', 'test', 'test', { dialect: 'mysql', logging: false });
const PageModel = require('../models/Page')(sequelize);

describe('duplicate flexible page', () => {
  let res;
  let next;
  let source;

  beforeEach(() => {
    jest.resetAllMocks();
    res = { status: jest.fn().mockReturnThis(), json: jest.fn() };
    next = jest.fn();
    source = PageModel.build({
      id: 7, title: 'Landing page', slug: 'landing',
      content: JSON.stringify({ layout: 'flexible', version: 1, pageClass: 'custom',
        sections: [{ id: 'hero-1', type: 'hero', image: '/uploads/hero.jpg' }],
        schemaMarkup: '{"@type":"WebPage"}' }),
      status: 'published', menuLocation: 'header', noindex: true,
      template: 'normal', pageType: 'child', parentId: 3, priority: 2,
      metaTitle: 'SEO title', metaDescription: 'SEO description',
      ogTitle: 'Social title', ogDescription: 'Social description', ogImage: '/social.jpg',
      primaryKeyword: 'keyword', secondaryKeywords: 'other keywords',
      faq: JSON.stringify('[{"question":"Q?","answer":"A"}]'),
      createdAt: new Date('2025-01-01'), updatedAt: new Date('2025-01-02'),
    }, { raw: true });
    Page.findByPk.mockResolvedValue(source);
    Page.findOne.mockResolvedValue(null);
    Post.findOne.mockResolvedValue(null);
    Page.max.mockResolvedValue(12);
    Page.build.mockImplementation((data, options) => {
      const page = PageModel.build(data, options);
      page.save = jest.fn().mockResolvedValue(page);
      return page;
    });
  });

  it('preserves every stored field except identity, slug, timestamps and list priority', async () => {
    await duplicatePage({ params: { id: 7 } }, res, next);
    expect(next).not.toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(201);
    const copy = res.json.mock.calls[0][0].page;
    const original = source.get({ plain: true, raw: true });
    for (const [key, value] of Object.entries(original)) {
      if (!['id', 'slug', 'priority', 'createdAt', 'updatedAt'].includes(key)) {
        expect(copy.getDataValue(key)).toEqual(value);
      }
    }
    expect(copy.slug).toBe('landing-copy');
    expect(copy.priority).toBe(13);
    expect(copy.id).not.toBe(source.id);
    expect(copy.save).toHaveBeenCalledTimes(1);
  });

  it('skips slugs used by either pages or posts', async () => {
    Page.findOne.mockResolvedValueOnce({ id: 8 }).mockResolvedValue(null);
    Post.findOne.mockResolvedValueOnce(null).mockResolvedValueOnce({ id: 9 }).mockResolvedValue(null);
    await duplicatePage({ params: { id: 7 } }, res, next);
    expect(res.json.mock.calls[0][0].page.slug).toBe('landing-copy-3');
  });

  it('retries a slug claimed by a concurrent duplicate', async () => {
    Page.build.mockImplementationOnce(() => ({ save: jest.fn().mockRejectedValue(
      Object.assign(new Error('slug exists'), { name: 'SequelizeUniqueConstraintError' }),
    ) }));
    await duplicatePage({ params: { id: 7 } }, res, next);
    expect(res.json.mock.calls[0][0].page.slug).toBe('landing-copy-2');
  });

  it('fits the copy suffix within the slug column', async () => {
    source.slug = 'a'.repeat(255);
    await duplicatePage({ params: { id: 7 } }, res, next);
    const slug = res.json.mock.calls[0][0].page.slug;
    expect(slug).toHaveLength(255);
    expect(slug.endsWith('-copy')).toBe(true);
  });

  it('returns 404 for a missing source', async () => {
    Page.findByPk.mockResolvedValue(null);
    await duplicatePage({ params: { id: 99 } }, res, next);
    expect(res.status).toHaveBeenCalledWith(404);
    expect(Page.build).not.toHaveBeenCalled();
  });

  it('rejects pages that use a different builder', async () => {
    source.content = '<p>Normal page</p>';
    await duplicatePage({ params: { id: 7 } }, res, next);
    expect(res.status).toHaveBeenCalledWith(400);
    expect(Page.build).not.toHaveBeenCalled();
  });

  it('passes database failures to the error handler', async () => {
    const error = new Error('Database unavailable');
    Page.findByPk.mockRejectedValue(error);
    await duplicatePage({ params: { id: 7 } }, res, next);
    expect(next).toHaveBeenCalledWith(error);
  });

  it('marks flexible pages in the admin list without returning their full content', async () => {
    const normalPage = PageModel.build({ id: 8, title: 'Normal', slug: 'normal', content: '<p>Text</p>' });
    Page.findAndCountAll.mockResolvedValue({ count: 2, rows: [source, normalPage] });
    await getAllPagesAdmin({ query: {} }, res, next);
    expect(next).not.toHaveBeenCalled();
    const { pages } = res.json.mock.calls[0][0];
    expect(pages[0]).toMatchObject({ id: 7, isFlexible: true });
    expect(pages[1]).toMatchObject({ id: 8, isFlexible: false });
    expect(pages[0]).not.toHaveProperty('content');
    expect(pages[1]).not.toHaveProperty('content');
  });
});
