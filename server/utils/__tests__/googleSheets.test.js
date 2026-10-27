jest.mock('jsonwebtoken', () => ({ sign: jest.fn(() => 'signed-assertion') }));
const originalEnv = { ...process.env };
const originalFetch = global.fetch;
let sheets;
let storedKeys;
let appends;
beforeEach(() => {
  jest.resetModules();
  process.env.GOOGLE_SHEETS_SPREADSHEET_ID = 'same-sheet';
  process.env.GOOGLE_SHEETS_TAB_NAME = 'Leads';
  process.env.GOOGLE_SHEETS_CLIENT_EMAIL = 'test@example.com';
  process.env.GOOGLE_SHEETS_PRIVATE_KEY = 'test-key';
  storedKeys = [];
  appends = [];
  global.fetch = jest.fn(async (url, options = {}) => {
    let data;
    if (String(url).includes('oauth2.googleapis.com')) data = { access_token: 'token', expires_in: 3600 };
    else if (options.method === 'POST') {
      const body = JSON.parse(options.body);
      appends.push({ url: String(url), body });
      if (body.values[0][20]) storedKeys.push([body.values[0][20]]);
      data = {};
    } else data = { values: storedKeys };
    return { ok: true, json: async () => data };
  });
  sheets = require('../googleSheets');
});
afterAll(() => { process.env = originalEnv; global.fetch = originalFetch; });
const notification = {
  event: 'invitee.created', created_at: '2026-10-27T10:00:00Z',
  payload: {
    uri: 'invitee-1', event: 'event-1', name: 'A Person', email: 'a@example.com',
    timezone: 'Asia/Kolkata', text_reminder_number: '+911234567890',
    scheduled_event: { name: 'Discovery', start_time: '2026-10-28T10:00:00Z', end_time: '2026-10-28T10:30:00Z' },
    questions_and_answers: [{ question: 'Business?', answer: '=untrusted' }],
  },
};
test('preserves existing landing columns and RAW input', async () => {
  expect(await sheets.saveLandingLead({ name: '=literal', email: 'a@example.com', pageUrl: 'https://example.com' })).toBe(true);
  expect(appends[0].body.values[0].slice(1)).toEqual(['=literal', 'a@example.com', '', '', '', 'landing', 'https://example.com']);
  expect(new URL(appends[0].url).searchParams.get('valueInputOption')).toBe('RAW');
});
test('saves meeting details in the same tab and deduplicates concurrent deliveries', async () => {
  expect(await Promise.all([sheets.saveCalendlyRecord(notification), sheets.saveCalendlyRecord(notification)])).toEqual([true, true]);
  expect(appends).toHaveLength(1);
  expect(decodeURIComponent(appends[0].url)).toContain("same-sheet/values/'Leads'!A:U:append");
  const row = appends[0].body.values[0];
  expect(row.slice(6, 15)).toEqual(['calendly', '', 'booked', '2026-10-28T10:00:00Z', '2026-10-28T10:30:00Z', 'Asia/Kolkata', 'Discovery', 'event-1', 'invitee-1']);
  expect(JSON.parse(row[15])).toEqual(notification.payload.questions_and_answers);
  expect(row[20]).toBe('invitee.created:invitee-1');
});
test('keeps cancellations separate and records reschedule links', async () => {
  await sheets.saveCalendlyRecord(notification);
  await sheets.saveCalendlyRecord({ ...notification, event: 'invitee.canceled', payload: { ...notification.payload, rescheduled: true, new_invitee: 'invitee-2', cancellation: { reason: 'New time' } } });
  expect(appends).toHaveLength(2);
  expect(appends[1].body.values[0][8]).toBe('canceled');
  expect(appends[1].body.values[0].slice(16)).toEqual(['New time', 'true', '', 'invitee-2', 'invitee.canceled:invitee-1']);
});
test('returns null without a spreadsheet ID', async () => {
  delete process.env.GOOGLE_SHEETS_SPREADSHEET_ID;
  expect(await sheets.saveCalendlyRecord(notification)).toBeNull();
  expect(global.fetch).not.toHaveBeenCalled();
});
test('returns failure on Google errors and permits a later retry', async () => {
  const warning = jest.spyOn(console, 'warn').mockImplementation(() => {});
  global.fetch.mockResolvedValueOnce({ ok: false, status: 503 });
  expect(await sheets.saveCalendlyRecord(notification)).toBe(false);
  expect(await sheets.saveCalendlyRecord(notification)).toBe(true);
  expect(appends).toHaveLength(1);
  warning.mockRestore();
});
