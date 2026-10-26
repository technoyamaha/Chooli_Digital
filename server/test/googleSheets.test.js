jest.mock('jsonwebtoken', () => ({ sign: jest.fn(() => 'signed-assertion') }));
jest.mock('nodemailer', () => ({ createTransport: jest.fn() }));
jest.mock('resend', () => ({ Resend: jest.fn() }));
jest.mock('../utils/googleSheets', () => ({ saveLandingLead: jest.fn() }));

const nodemailer = require('nodemailer');
const { Resend } = require('resend');
const { saveLandingLead } = require('../utils/googleSheets');
const { sendContactEmail } = require('../controllers/contactController');
const realSheets = jest.requireActual('../utils/googleSheets');
const originalEnv = { ...process.env };
const originalFetch = global.fetch;

beforeEach(() => {
  jest.clearAllMocks();
  process.env = { ...originalEnv };
  delete process.env.RESEND_API_KEY;
  delete process.env.GOOGLE_SHEETS_SPREADSHEET_ID;
  process.env.EMAIL_USER = 'sender@example.com';
  process.env.ADMIN_EMAIL = 'admin@example.com';
  global.fetch = jest.fn();
  jest.spyOn(console, 'warn').mockImplementation(() => {});
  jest.spyOn(console, 'log').mockImplementation(() => {});
  jest.spyOn(console, 'info').mockImplementation(() => {});
});

afterEach(() => {
  process.env = { ...originalEnv };
  global.fetch = originalFetch;
  jest.restoreAllMocks();
});

test('disabled Sheets saving makes no network request', async () => {
  expect(await realSheets.saveLandingLead({ name: 'Alice' })).toBeNull();
  expect(fetch).not.toHaveBeenCalled();
});

test('appends lead fields as RAW values and reuses the access token', async () => {
  process.env.GOOGLE_SHEETS_SPREADSHEET_ID = 'sheet-id';
  process.env.GOOGLE_SHEETS_CLIENT_EMAIL = 'service@example.com';
  process.env.GOOGLE_SHEETS_PRIVATE_KEY = 'private-key';
  process.env.GOOGLE_SHEETS_TAB_NAME = "Team's Leads";
  fetch.mockResolvedValueOnce({
    ok: true, json: async () => ({ access_token: 'access-token', expires_in: 3600 }),
  }).mockResolvedValue({ ok: true, json: async () => ({ updates: { updatedRows: 1 } }) });
  const lead = {
    name: ' Alice ', email: 'alice@example.com', phone: '+0123456',
    businessName: '=SUM(A1)', message: 'More enquiries', pageUrl: 'https://example.com/landing',
  };
  expect(await realSheets.saveLandingLead(lead)).toBe(true);
  expect(await realSheets.saveLandingLead(lead)).toBe(true);
  expect(fetch).toHaveBeenCalledTimes(3);
  const [url, options] = fetch.mock.calls[1];
  expect(url.searchParams.get('valueInputOption')).toBe('RAW');
  expect(url.searchParams.get('insertDataOption')).toBe('INSERT_ROWS');
  expect(decodeURIComponent(url.pathname)).toContain("'Team''s Leads'!A:H:append");
  expect(options.headers.Authorization).toBe('Bearer access-token');
  expect(JSON.parse(options.body).values[0]).toEqual([
    expect.any(String), 'Alice', 'alice@example.com', '+0123456',
    '=SUM(A1)', 'More enquiries', 'landing', 'https://example.com/landing',
  ]);
});

test('missing credentials are logged and do not throw', async () => {
  process.env.GOOGLE_SHEETS_SPREADSHEET_ID = 'sheet-id';
  delete process.env.GOOGLE_SHEETS_CLIENT_EMAIL;
  expect(await realSheets.saveLandingLead({})).toBe(false);
  expect(fetch).not.toHaveBeenCalled();
  expect(console.warn).toHaveBeenCalled();
});

test('Google errors do not expose the response body in logs', async () => {
  process.env.GOOGLE_SHEETS_SPREADSHEET_ID = 'sheet-id';
  process.env.GOOGLE_SHEETS_CLIENT_EMAIL = 'other@example.com';
  process.env.GOOGLE_SHEETS_PRIVATE_KEY = 'private-key';
  fetch.mockResolvedValue({ ok: false, status: 403 });
  expect(await realSheets.saveLandingLead({})).toBe(false);
  expect(console.warn).toHaveBeenCalledWith(expect.any(String), expect.stringContaining('403'));
});

function response() {
  return { status: jest.fn().mockReturnThis(), json: jest.fn() };
}

function smtp() {
  const sendMail = jest.fn().mockResolvedValue({ accepted: ['alice@example.com'] });
  nodemailer.createTransport.mockReturnValue({ verify: jest.fn().mockResolvedValue(), sendMail });
  return sendMail;
}

const lead = { source: 'landing', name: 'Alice', email: 'alice@example.com', message: 'Grow sales' };

test('SMTP landing success saves the lead once even when Sheets fails', async () => {
  const sendMail = smtp();
  saveLandingLead.mockResolvedValue(false);
  const res = response();
  await sendContactEmail({ body: lead }, res, jest.fn());
  expect(sendMail).toHaveBeenCalledTimes(2);
  expect(sendMail.mock.calls[0][0].text).toContain('Grow sales');
  expect(saveLandingLead).toHaveBeenCalledTimes(1);
  expect(saveLandingLead).toHaveBeenCalledWith(lead);
  expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ success: true, googleSheetsSaved: false }));
});

test('Resend landing success saves the lead once', async () => {
  process.env.RESEND_API_KEY = 'test-key';
  Resend.mockImplementation(() => ({ emails: { send: jest.fn().mockResolvedValue({ data: { id: 'mail-id' } }) } }));
  saveLandingLead.mockResolvedValue(true);
  const res = response();
  await sendContactEmail({ body: lead }, res, jest.fn());
  expect(saveLandingLead).toHaveBeenCalledTimes(1);
  expect(nodemailer.createTransport).not.toHaveBeenCalled();
  expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ success: true, googleSheetsSaved: true }));
});

test('failed emails do not append a row', async () => {
  smtp().mockRejectedValue(new Error('SMTP unavailable'));
  const res = response();
  await sendContactEmail({ body: lead }, res, jest.fn());
  expect(saveLandingLead).not.toHaveBeenCalled();
  expect(res.status).toHaveBeenCalledWith(502);
});

test('contact-page submissions and invalid leads do not append rows', async () => {
  smtp();
  await sendContactEmail({ body: { ...lead, source: 'contact' } }, response(), jest.fn());
  const res = response();
  await sendContactEmail({ body: { ...lead, email: 'invalid' } }, res, jest.fn());
  expect(saveLandingLead).not.toHaveBeenCalled();
  expect(res.status).toHaveBeenCalledWith(400);
});
