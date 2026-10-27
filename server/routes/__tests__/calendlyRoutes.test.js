const express = require('express');
const request = require('supertest');
const { createHmac } = require('node:crypto');

jest.mock('../../utils/googleSheets', () => ({ saveCalendlyRecord: jest.fn() }));
const { saveCalendlyRecord } = require('../../utils/googleSheets');
const app = express();
app.use('/api/calendly', require('../calendlyRoutes'));
app.use(express.json());
const originalEnv = { ...process.env };
const booking = {
  event: 'invitee.created',
  payload: { uri: 'https://api.calendly.com/scheduled_events/1/invitees/2', email: 'a@example.com', event: 'https://api.calendly.com/scheduled_events/1' },
};
function send(body = booking, { timestamp = Math.floor(Date.now() / 1000), key = 'test-secret' } = {}) {
  const raw = JSON.stringify(body);
  const signature = createHmac('sha256', key).update(`${timestamp}.${raw}`).digest('hex');
  return request(app).post('/api/calendly/webhook').set('Content-Type', 'application/json')
    .set('Calendly-Webhook-Signature', `t=${timestamp},v1=${signature}`).send(raw);
}
beforeEach(() => {
  process.env.CALENDLY_WEBHOOK_SIGNING_KEY = 'test-secret';
  process.env.GOOGLE_SHEETS_SPREADSHEET_ID = 'test-sheet';
  delete process.env.CALENDLY_EVENT_TYPE_URI;
  saveCalendlyRecord.mockReset().mockResolvedValue(true);
});
afterAll(() => { process.env = originalEnv; });
test.each(['invitee.created', 'invitee.canceled'])('saves signed %s notifications', async (event) => {
  const body = { ...booking, event };
  expect((await send(body)).status).toBe(200);
  expect(saveCalendlyRecord).toHaveBeenCalledWith(body);
});
test.each([{ key: 'wrong-secret' }, { timestamp: 1 }, { timestamp: Math.floor(Date.now() / 1000) + 600 }])('rejects forged or stale signatures', async (options) => {
  expect((await send(booking, options)).status).toBe(401);
  expect(saveCalendlyRecord).not.toHaveBeenCalled();
});
test('rejects missing signatures', async () => {
  expect((await request(app).post('/api/calendly/webhook').send(booking)).status).toBe(401);
});
test('rejects malformed booking data', async () => {
  expect((await send({ event: 'invitee.created', payload: {} })).status).toBe(400);
  expect(saveCalendlyRecord).not.toHaveBeenCalled();
});
test('ignores unrelated notifications and filtered event types', async () => {
  expect((await send({ event: 'something.else' })).body.ignored).toBe(true);
  process.env.CALENDLY_EVENT_TYPE_URI = 'https://api.calendly.com/event_types/discovery';
  expect((await send()).body.ignored).toBe(true);
  expect(saveCalendlyRecord).not.toHaveBeenCalled();
});
test.each([false, null])('requests retry when Sheets does not save (%s)', async (saved) => {
  saveCalendlyRecord.mockResolvedValue(saved);
  expect((await send()).status).toBe(503);
});
test('fails closed until configured', async () => {
  delete process.env.CALENDLY_WEBHOOK_SIGNING_KEY;
  expect((await send()).status).toBe(503);
  expect(saveCalendlyRecord).not.toHaveBeenCalled();
});
