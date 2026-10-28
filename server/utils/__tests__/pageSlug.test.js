const { validatePageSlug } = require('../pageSlug');

test.each(['web-dev', 'services/web-dev', 'my-prefix/design/web-dev'])('preserves the full manually entered slug: %s', (slug) => {
  expect(validatePageSlug(slug)).toBe(slug);
});

test.each(['', '/services/web-dev', 'services/web-dev/', 'services//web-dev', '../web-dev', 'https://example.com/page', 'My Page', 'page?draft=1'])('rejects malformed paths: %s', (slug) => {
  expect(() => validatePageSlug(slug)).toThrow();
});
