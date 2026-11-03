const { Page } = require('../models');

// The homepage editor stores SEO settings on the page with this slug.
const loadHomepageMeta = async () => {
  const page = await Page.findOne({
    where: { slug: 'homepage', status: 'published' },
    attributes: ['metaTitle', 'metaDescription'],
  });
  return {
    metaTitle: page?.metaTitle || '',
    metaDescription: page?.metaDescription || '',
  };
};

module.exports = { loadHomepageMeta };
