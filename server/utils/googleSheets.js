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

// Returns null when disabled, true when saved, and false on a failed save.
// A Sheets outage must not turn a delivered email into a failed submission.
async function saveLandingLead(lead) {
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
    const range = `'${sheetName.replace(/'/g, "''")}'!A:H`;
    const url = new URL(`https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}/values/${encodeURIComponent(range)}:append`);
    // RAW keeps phone numbers and untrusted input as literal text, not formulas.
    url.searchParams.set('valueInputOption', 'RAW');
    url.searchParams.set('insertDataOption', 'INSERT_ROWS');
    const cell = (value) => typeof value === 'string' ? value.trim() : '';
    await googleRequest(url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        majorDimension: 'ROWS',
        values: [[
          new Date().toISOString(), cell(lead.name), cell(lead.email),
          cell(lead.phone), cell(lead.businessName), cell(lead.message),
          'landing', cell(lead.pageUrl),
        ]],
      }),
    });
    return true;
  } catch (error) {
    console.warn('Landing lead was emailed but Google Sheets saving failed:', error.message);
    return false;
  }
}

module.exports = { saveLandingLead };
