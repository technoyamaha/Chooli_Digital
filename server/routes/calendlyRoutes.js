const express = require('express');
const { createHmac, timingSafeEqual } = require('node:crypto');
const { saveCalendlyRecord } = require('../utils/googleSheets');

const router = express.Router();

function validSignature(body, header, key) {
  if (!Buffer.isBuffer(body) || typeof header !== 'string') return false;
  const parts = header.split(',').map((part) => part.trim().split('='));
  const timestamp = parts.find(([name]) => name === 't')?.[1];
  if (!/^\d+$/.test(timestamp || '')
      || Math.abs(Date.now() / 1000 - Number(timestamp)) > 180) return false;
  const expected = createHmac('sha256', key).update(`${timestamp}.`).update(body).digest();
  return parts.some(([name, value]) => name === 'v1' && /^[a-f\d]{64}$/i.test(value || '')
    && timingSafeEqual(expected, Buffer.from(value, 'hex')));
}

// Mount before the application's JSON parser: signatures cover the original bytes.
router.post('/webhook', express.raw({ type: 'application/json', limit: '1mb' }), async (req, res) => {
  const key = process.env.CALENDLY_WEBHOOK_SIGNING_KEY?.trim();
  if (!key || !process.env.GOOGLE_SHEETS_SPREADSHEET_ID?.trim()) {
    return res.status(503).json({ success: false, message: 'Calendly saving is not configured.' });
  }
  if (!validSignature(req.body, req.get('Calendly-Webhook-Signature'), key)) {
    return res.status(401).json({ success: false, message: 'Invalid webhook signature.' });
  }
  let notification;
  try {
    notification = JSON.parse(req.body.toString('utf8'));
  } catch {
    return res.status(400).json({ success: false, message: 'Invalid JSON.' });
  }
  if (!['invitee.created', 'invitee.canceled'].includes(notification?.event)) {
    return res.status(200).json({ success: true, ignored: true });
  }
  const invitee = notification.payload;
  if (!invitee || typeof invitee.uri !== 'string' || !invitee.uri.trim()
      || typeof invitee.email !== 'string' || !invitee.email.trim()
      || typeof invitee.event !== 'string' || !invitee.event.trim()) {
    return res.status(400).json({ success: false, message: 'Missing booking details.' });
  }
  const eventType = process.env.CALENDLY_EVENT_TYPE_URI?.trim();
  if (eventType && invitee.scheduled_event?.event_type !== eventType) {
    return res.status(200).json({ success: true, ignored: true });
  }
  try {
    const saved = await saveCalendlyRecord(notification);
    // Non-2xx lets Calendly retry; never acknowledge an unsaved booking.
    return res.status(saved === true ? 200 : 503).json({ success: saved === true });
  } catch {
    return res.status(503).json({ success: false });
  }
});

module.exports = router;
