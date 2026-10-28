// The slug is the complete URL path entered by the editor, independent of parentId.
function validatePageSlug(slug) {
  if (typeof slug !== 'string' || slug.length > 255 || !/^[a-z0-9-]+(?:\/[a-z0-9-]+)*$/.test(slug)) {
    throw Object.assign(new Error('Use lowercase letters, numbers, and hyphens, with / between path segments. Example: services/web-dev'), { statusCode: 400 });
  }
  return slug;
}

module.exports = { validatePageSlug };
