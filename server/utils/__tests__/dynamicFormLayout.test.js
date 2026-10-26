const { validateConfig, publicForm } = require('../dynamicForms');

function config(fields) {
  return { fields, submitText: 'Send', successMessage: 'Thank you', email: { to: 'team@example.com', subject: 'Enquiry' } };
}
const field = (id, layout = {}) => ({ id, type: 'text', label: id, ...layout });
test('retains mixed widths and row breaks in saved and public configuration', () => {
  const saved = validateConfig(config([field('name', { width: 'half' }), field('email', { width: 'half' }), field('goals', { width: 'full', startNewRow: true })]));
  expect(saved.fields.map(({ width, startNewRow }) => ({ width, startNewRow }))).toEqual([
    { width: 'half', startNewRow: false }, { width: 'half', startNewRow: false }, { width: 'full', startNewRow: true },
  ]);
  expect(publicForm({ id: 1, name: 'Enquiry', config: saved }).fields).toEqual(saved.fields);
});
test('defaults older form definitions to one field per row', () => {
  expect(validateConfig(config([field('name')])).fields[0]).toMatchObject({ width: 'full', startNewRow: false });
});
test.each(['full', 'half', 'third', 'quarter'])('accepts width %s', (width) => {
  expect(validateConfig(config([field('name', { width })])).fields[0].width).toBe(width);
});
test.each(['invalid', 6, {}, '__proto__'])('rejects invalid widths: %s', (width) => {
  expect(() => validateConfig(config([field('name', { width })]))).toThrow('Invalid field width');
});
test('rejects non-boolean row settings', () => {
  expect(() => validateConfig(config([field('name', { startNewRow: 'yes' })]))).toThrow('Invalid field row setting');
});
test('preserves form title and description when saving and publishing the form', () => {
  const saved = validateConfig({ ...config([field('name')]), title: 'Tell Us About Your Business', description: 'Share your goals with us.' });
  expect(publicForm({ id: 1, name: 'Admin label', config: saved })).toMatchObject({
    name: 'Admin label', title: 'Tell Us About Your Business', description: 'Share your goals with us.',
  });
});
test('older configurations keep empty optional headings', () => {
  const saved = validateConfig(config([field('name')]));
  expect(saved).toMatchObject({ title: '', description: '' });
});
test.each([{ title: 'x'.repeat(201) }, { description: 'x'.repeat(2001) }])('validates heading lengths', (heading) => {
  expect(() => validateConfig({ ...config([field('name')]), ...heading })).toThrow();
});
