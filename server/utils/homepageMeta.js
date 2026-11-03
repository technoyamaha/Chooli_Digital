const { Page } = require('../models');

// The editor uses `homepage`, while older databases store Home at the root.
// Prefer the editor's record when both exist, and only use published pages.
const loadHomepageMeta = async () => {
  let page = null;
  for (const slug of ['homepage', '', '/', 'home']) {
    page = await Page.findOne({
      where: { slug, status: 'published' },
      attributes: ['metaTitle', 'metaDescription'],
    });
    if (page) break;
  }
  return {
    metaTitle: page?.metaTitle || '',
    metaDescription: page?.metaDescription || '',
  };
};

module.exports = { loadHomepageMeta };
