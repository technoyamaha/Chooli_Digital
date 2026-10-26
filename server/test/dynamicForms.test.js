jest.mock('../models', () => ({
  DynamicForm: { findAll: jest.fn(), findByPk: jest.fn(), create: jest.fn() },
  Page: { findAll: jest.fn() },
}));
jest.mock('../utils/dynamicFormEmail', () => ({
  sendDynamicFormEmail: jest.fn().mockResolvedValue(),
}));

const request = require('supertest');
const express = require('express');
const jwt = require('jsonwebtoken');
const { DynamicForm, Page } = require('../models');
const { validateConfig, validateSubmission, publicForm, pageUsesForm } = require('../utils/dynamicForms');
const { sendDynamicFormEmail } = require('../utils/dynamicFormEmail');
const { renderTemplate } = jest.requireActual('../utils/dynamicFormEmail');
const migration = require('../migrations/20261026000001-create-dynamic-forms');
const app = express();
app.use(express.json());
app.use('/forms', require('../routes/dynamicFormRoutes'));
app.use((error, req, res, next) => res.status(error.statusCode || 500).json({ message: error.message }));

const originalEnv = { ...process.env };
function config() {
  return {
    fields: [
      { id: 'name', label: 'Full name', type: 'text', required: true, minLength: 2, maxLength: 100 },
      { id: 'email', label: 'Email', type: 'email', required: true },
      { id: 'phone', label: 'Phone', type: 'phone' },
      { id: 'message', label: 'Goals', type: 'textarea' },
      { id: 'budget', label: 'Budget', type: 'dropdown', options: ['Small', 'Large'] },
      { id: 'contact', label: 'Contact method', type: 'radio', options: ['Email', 'Phone'] },
      { id: 'services', label: 'Services', type: 'checkbox', options: ['SEO', 'Ads'], required: true },
      { id: 'brief', label: 'Brief', type: 'file', accept: ['.pdf'], maxFileSizeMB: 1 },
    ],
    submitText: 'Send', successMessage: 'Thanks!',
    email: { to: 'admin@example.com', subject: 'New {{formName}}', fromName: 'Team', emailFieldId: 'email' },
  };
}
let saved;
const page = { id: 8, title: 'Campaign', content: JSON.stringify({ layout: 'flexible', sections: [{ type: 'dynamic_form', formId: 4, formPosition: 'left' }] }) };
beforeEach(() => {
  jest.clearAllMocks();
  process.env.JWT_SECRET = 'test-secret';
  process.env.EMAIL_USER = 'sender@example.com';
  saved = { id: 4, name: 'Campaign enquiry', active: true, config: validateConfig(config()), update: jest.fn(), destroy: jest.fn() };
  DynamicForm.findByPk.mockResolvedValue(saved);
  DynamicForm.findAll.mockResolvedValue([saved]);
  Page.findAll.mockResolvedValue([page]);
  sendDynamicFormEmail.mockResolvedValue();
});
afterAll(() => { process.env = originalEnv; });
const token = (role = 'Admin') => jwt.sign({ id: 1, role }, process.env.JWT_SECRET);
const body = { name: 'Alice', email: 'alice@example.com', services: ['SEO', 'Ads'] };

test('normalizes and retains all eight field types in configured order', () => {
  expect(saved.config.fields.map((field) => field.type)).toEqual(['text', 'email', 'phone', 'textarea', 'dropdown', 'radio', 'checkbox', 'file']);
  expect(saved.config.email.to).toBe('admin@example.com');
});

test.each([
  ['duplicate IDs', (c) => { c.fields[1].id = 'name'; }],
  ['unknown type', (c) => { c.fields[0].type = 'script'; }],
  ['unsafe ID', (c) => { c.fields[0].id = 'constructor'; }],
  ['unknown validation', (c) => { c.fields[0].validation = '(a+)+$'; }],
  ['bad lengths', (c) => { c.fields[0].minLength = 101; }],
  ['arbitrary sender', (c) => { c.email.fromEmail = 'visitor@elsewhere.com'; }],
  ['header injection', (c) => { c.email.subject = 'Test\r\nBCC: bad@example.com'; }],
  ['invalid recipient', (c) => { c.email.to = 'invalid'; }],
  ['duplicate options', (c) => { c.fields[4].options = ['SEO', 'SEO']; }],
  ['unsafe upload type', (c) => { c.fields[7].accept = ['.html']; }],
  ['oversized upload limit', (c) => { c.fields[7].maxFileSizeMB = 100; }],
  ['autoresponder without email field', (c) => { c.email.autoresponder = true; c.email.emailFieldId = ''; }],
])('rejects invalid configuration: %s', (_, change) => {
  const c = config(); change(c);
  expect(() => validateConfig(c)).toThrow();
});

test('validates required groups, email, phone, lengths, options and repeated scalar values', () => {
  const { errors } = validateSubmission(saved.config, {
    name: ['Alice', 'Bob'], email: 'bad', phone: 'alphabet', budget: 'Unknown', contact: 'SMS',
  });
  expect(Object.keys(errors).sort()).toEqual(['budget', 'contact', 'email', 'name', 'phone', 'services']);
  expect(validateSubmission(saved.config, body).errors).toEqual({});
});

test('rejects attacker-supplied recipient and unknown file fields', () => {
  expect(() => validateSubmission(saved.config, { ...body, to: 'attacker@example.com' })).toThrow('Unexpected');
  expect(() => validateSubmission(saved.config, body, [{ fieldname: 'unknown' }])).toThrow('Unexpected');
});

test('checks upload content, MIME type and configured size', () => {
  const file = { fieldname: 'brief', originalname: 'plan.pdf', mimetype: 'application/pdf', buffer: Buffer.from('%PDF-1.4\n'), size: 9 };
  expect(validateSubmission(saved.config, body, [file]).attachments).toHaveLength(1);
  expect(validateSubmission(saved.config, body, [{ ...file, buffer: Buffer.from('malicious') }]).errors.brief).toBeTruthy();
  expect(validateSubmission(saved.config, body, [{ ...file, mimetype: 'text/html' }]).errors.brief).toBeTruthy();
  expect(validateSubmission(saved.config, body, [{ ...file, size: 1024 * 1024 + 1 }]).errors.brief).toBeTruthy();
});

test('public definition excludes email configuration and confirmation template', () => {
  expect(publicForm(saved)).toEqual({ id: 4, name: 'Campaign enquiry', fields: saved.config.fields, submitText: 'Send' });
});

test('templates include all labels and values even without a fields placeholder', () => {
  const values = [{ label: 'Budget', value: '$500' }, { label: 'Goals', value: 'Grow leads' }];
  expect(renderTemplate('Enquiry {{formName}}', 'Campaign', values)).toContain('Budget: $500\nGoals: Grow leads');
  expect(renderTemplate('Thanks {{formName}}', 'Campaign', values, false)).toBe('Thanks Campaign');
  expect(renderTemplate('{{fields}}', 'Campaign', values)).toBe('Budget: $500\nGoals: Grow leads');
});

test('page assignment survives serialization and rejects unrelated content', () => {
  expect(pageUsesForm(page.content, '4')).toBe(true);
  expect(pageUsesForm(page.content, 5)).toBe(false);
  expect(pageUsesForm('<p>Legacy page</p>', 4)).toBe(false);
});

test('migration creates and drops the form table', async () => {
  const query = { createTable: jest.fn(), dropTable: jest.fn() };
  await migration.up(query, require('sequelize'));
  expect(query.createTable).toHaveBeenCalledWith('dynamic_forms', expect.objectContaining({ config: expect.any(Object), active: expect.any(Object) }));
  await migration.down(query);
  expect(query.dropTable).toHaveBeenCalledWith('dynamic_forms');
});

test('admin endpoints reject visitors and non-admins', async () => {
  expect((await request(app).get('/forms')).status).toBe(401);
  expect((await request(app).get('/forms').auth(token('Editor'), { type: 'bearer' })).status).toBe(403);
  expect((await request(app).get('/forms').auth(token(), { type: 'bearer' })).body.forms[0].id).toBe(4);
});

test('CRUD endpoints save definitions and protect assigned forms from deletion', async () => {
  DynamicForm.create.mockResolvedValue(saved);
  const auth = token();
  const result = await request(app).post('/forms').auth(auth, { type: 'bearer' }).send({ name: 'New', active: true, config: config() });
  expect(result.status).toBe(201);
  expect(DynamicForm.create).toHaveBeenCalledWith(expect.objectContaining({ name: 'New', active: true }));
  const update = await request(app).put('/forms/4').auth(auth, { type: 'bearer' }).send({ name: 'Updated', active: false, config: config() });
  expect(update.status).toBe(200);
  expect(saved.update).toHaveBeenCalledWith(expect.objectContaining({ name: 'Updated', active: false }));
  expect((await request(app).delete('/forms/4').auth(auth, { type: 'bearer' })).status).toBe(409);
  expect(saved.destroy).not.toHaveBeenCalled();
  Page.findAll.mockResolvedValue([]);
  expect((await request(app).delete('/forms/4').auth(auth, { type: 'bearer' })).status).toBe(200);
  expect(saved.destroy).toHaveBeenCalled();
});

test('inactive and unassigned forms are unavailable publicly', async () => {
  saved.active = false;
  expect((await request(app).get('/forms/public/4')).status).toBe(404);
  saved.active = true;
  Page.findAll.mockResolvedValue([]);
  expect((await request(app).post('/forms/public/4/submit').send(body)).status).toBe(404);
  expect(sendDynamicFormEmail).not.toHaveBeenCalled();
});

test('public endpoint returns only a safe field definition', async () => {
  const result = await request(app).get('/forms/public/4');
  expect(result.status).toBe(200);
  expect(result.body.form.email).toBeUndefined();
  expect(result.body.form.fields).toHaveLength(8);
  expect(Page.findAll).toHaveBeenCalledWith(expect.objectContaining({ where: { status: 'published' } }));
});

test('submits multipart groups and attachments with saved email settings', async () => {
  const result = await request(app).post('/forms/public/4/submit')
    .field('name', 'Alice').field('email', 'alice@example.com').field('services', 'SEO').field('services', 'Ads')
    .attach('brief', Buffer.from('%PDF-1.4\n'), { filename: 'brief.pdf', contentType: 'application/pdf' });
  expect(result.status).toBe(200);
  expect(result.body).toEqual({ success: true, message: 'Thanks!' });
  expect(sendDynamicFormEmail).toHaveBeenCalledWith(saved, expect.arrayContaining([
    { id: 'services', label: 'Services', value: 'SEO, Ads' },
  ]), [expect.objectContaining({ filename: 'brief.pdf' })]);
});

test('returns field errors and never sends invalid or honeypot submissions', async () => {
  const invalid = await request(app).post('/forms/public/4/submit').send({ ...body, email: 'bad' });
  expect(invalid.status).toBe(400);
  expect(invalid.body.errors.email).toBeTruthy();
  expect((await request(app).post('/forms/public/4/submit').send({ ...body, website: 'spam' })).status).toBe(400);
  expect(sendDynamicFormEmail).not.toHaveBeenCalled();
});

test('rejects unexpected and oversized multipart uploads', async () => {
  expect((await request(app).post('/forms/public/4/submit').attach('evil', Buffer.from('test'), 'evil.txt')).status).toBe(400);
  expect((await request(app).post('/forms/public/4/submit').attach('brief', Buffer.alloc(2 * 1024 * 1024 + 1), 'brief.pdf')).status).toBe(400);
  expect(sendDynamicFormEmail).not.toHaveBeenCalled();
});

test('email delivery errors return a retryable error without exposing internals', async () => {
  jest.spyOn(console, 'warn').mockImplementation(() => {});
  sendDynamicFormEmail.mockRejectedValue(new Error('Secret provider failure'));
  const result = await request(app).post('/forms/public/4/submit').send(body);
  expect(result.status).toBe(502);
  expect(result.body.message).not.toContain('Secret');
  console.warn.mockRestore();
});

test('rate-limits repeated submission attempts before processing uploads', async () => {
  let result;
  for (let i = 0; i < 11; i++) result = await request(app).post('/forms/public/4/submit').send(body);
  expect(result.status).toBe(429);
  expect(result.headers['retry-after']).toBe('900');
});
