const jwt = require('jsonwebtoken');

const TOKEN_URL = 'https://oauth2.googleapis.com/token';
let cachedToken;

async function googleRequest(url, options) {
  const response = await fetch(url, {
    ...options,
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) {
    // Do not log response bodies: they may contain submitted lead details.
    throw new Error(`Google Sheets request failed (HTTP ${response.status})`);
  }
  return response.json();
}

async function getAccessToken(clientEmail, privateKey) {
  if (cachedToken && cachedToken.clientEmail === clientEmail
      && cachedToken.privateKey === privateKey && cachedToken.expiresAt > Date.now()) {
    return cachedToken.value;
  }

  const assertion = jwt.sign({
    scope: 'https://www.googleapis.com/auth/spreadsheets',
  }, privateKey, {
    algorithm: 'RS256',
    issuer: clientEmail,
    audience: TOKEN_URL,
    expiresIn: 3600,
  });
  const result = await googleRequest(TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion,
    }).toString(),
  });
  if (!result.access_token || !Number.isFinite(result.expires_in)) {
    throw new Error('Google returned an invalid access token');
  }
  cachedToken = {
    value: result.access_token,
    clientEmail,
    privateKey,
    expiresAt: Date.now() + Math.max(0, result.expires_in - 60) * 1000,
  };
  return cachedToken.value;
}

const cell = (value) => typeof value === 'string' ? value.trim() : '';
let bookingQueue = Promise.resolve();

async function appendRow(values, recordKey) {
  const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID?.trim();
  if (!spreadsheetId) return null;

  try {
    const clientEmail = process.env.GOOGLE_SHEETS_CLIENT_EMAIL?.trim();
    const privateKey = process.env.GOOGLE_SHEETS_PRIVATE_KEY?.replace(/\\n/g, '\n');
    if (!clientEmail || !privateKey) {
      throw new Error('Google Sheets service-account credentials are missing');
    }
    const token = await getAccessToken(clientEmail, privateKey);
    const sheetName = process.env.GOOGLE_SHEETS_TAB_NAME?.trim() || 'Leads';
    const tab = `'${sheetName.replace(/'/g, "''")}'`;
    const baseUrl = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}/values/`;
    if (recordKey) {
      // Persisted keys also prevent duplicates after a restart or a lost response.
      const existing = await googleRequest(`${baseUrl}${encodeURIComponent(`${tab}!U2:U`)}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (existing.values?.some((row) => row[0] === recordKey)) return true;
    }
    const range = `${tab}!A:${recordKey ? 'U' : 'H'}`;
    const url = new URL(`${baseUrl}${encodeURIComponent(range)}:append`);
    // RAW keeps phone numbers and untrusted input as literal text, not formulas.
    url.searchParams.set('valueInputOption', 'RAW');
    url.searchParams.set('insertDataOption', 'INSERT_ROWS');
    await googleRequest(url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        majorDimension: 'ROWS',
        values: [values],
      }),
    });
    return true;
  } catch (error) {
    console.warn('Google Sheets saving failed:', error.message);
    return false;
  }
}

// Returns null when disabled, true when saved, and false on a failed save.
// A Sheets outage must not turn a delivered email into a failed submission.
async function saveLandingLead(lead) {
  return appendRow([
    new Date().toISOString(), cell(lead.name), cell(lead.email),
    cell(lead.phone), cell(lead.businessName), cell(lead.message),
    'landing', cell(lead.pageUrl),
  ]);
}

function saveCalendlyRecord(notification) {
  const invitee = notification.payload;
  const event = invitee.scheduled_event || {};
  const recordKey = `${notification.event}:${invitee.uri}`;
  const values = [
    cell(notification.created_at) || new Date().toISOString(),
    cell(invitee.name), cell(invitee.email), cell(invitee.text_reminder_number),
    '', '', 'calendly', '',
    notification.event === 'invitee.canceled' ? 'canceled' : 'booked',
    cell(event.start_time), cell(event.end_time), cell(invitee.timezone),
    cell(event.name), cell(invitee.event), cell(invitee.uri),
    JSON.stringify(invitee.questions_and_answers || []),
    cell(invitee.cancellation?.reason), invitee.rescheduled === true ? 'true' : 'false',
    cell(invitee.old_invitee), cell(invitee.new_invitee), recordKey,
  ];
  // Serialize duplicate checks and appends within this server process.
  const result = bookingQueue.then(() => appendRow(values, recordKey));
  bookingQueue = result.catch(() => {});
  return result;
}

module.exports = { saveLandingLead, saveCalendlyRecord };
