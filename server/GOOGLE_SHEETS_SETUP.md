# Save landing-page leads to Google Sheets

Landing-page submissions append a row after the notification and confirmation
emails succeed, through either Resend or SMTP. Requires Node.js 18 or newer.

1. In Google Cloud, enable the Google Sheets API, create a service account, and
   generate a JSON key for it. See [Google's service-account setup guide](https://developers.google.com/identity/protocols/oauth2/service-account).
2. Create a Google spreadsheet with a tab named `Leads`. Add these headers in row 1,
   columns A–G, in this order:

   | Submitted At (UTC) | Name | Email | Phone | Business Name | Business Goals | Page URL |
   | --- | --- | --- | --- | --- | --- | --- |

3. Share the spreadsheet with the JSON key's `client_email` as an **Editor**.
4. Add these settings to the existing `server/.env` on the deployed server (do not
   replace the file or put these credentials in the React client):

   ```dotenv
   GOOGLE_SHEETS_SPREADSHEET_ID=the_id_between_d_and_edit_in_the_sheet_url
   GOOGLE_SHEETS_TAB_NAME=Leads
   GOOGLE_SHEETS_CLIENT_EMAIL=your-service-account@your-project.iam.gserviceaccount.com
   GOOGLE_SHEETS_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYOUR_KEY_CONTENT\n-----END PRIVATE KEY-----\n"
   ```

   Copy `client_email` and `private_key` from the downloaded JSON key. Literal
   `\n` in the private key is supported. Keep the key private and out of Git.
5. Restart the backend, submit a landing-page form, and verify the email and new row.

The [Sheets append API](https://developers.google.com/workspace/sheets/api/reference/rest/v4/spreadsheets.values/append)
uses `RAW` values so phone numbers retain their formatting and submitted text is
not evaluated as a spreadsheet formula. No browser access to Google is needed.

An empty spreadsheet ID disables the integration. The contact page is unaffected.
The response field `googleSheetsSaved` is `true` on save, `false` on failure, or
`null` when disabled or for a contact-page submission. A Sheets failure is logged
and the email still succeeds; there is no automatic retry or backfill. Check
server logs and recover missed entries from notification emails if necessary.
The integration has not been connected until real credentials are configured.

## Calendly bookings in the same tab

The backend accepts signed Calendly notifications at
`POST https://YOUR_BACKEND_DOMAIN/api/calendly/webhook`. It appends bookings and
cancellations to the same spreadsheet ID and `Leads` tab. The original enquiry and booking are separate rows; match
them by email. No historical bookings are imported automatically.

1. Keep columns A–G as above. Add these headers in columns H–L:

   | Column | Header |
   | --- | --- |
   | H | Booking Status |
   | I | Meeting Start (UTC) |
   | J | Meeting End (UTC) |
   | K | Invitee Timezone |
   | L | Meeting Name |

   All timestamps use UTC text in `YYYY-MM-DD HH:mm:ss` format, for example
   `2026-10-27 05:54:45`. Source, technical IDs, custom answers and cancellation
   details are no longer written.

   For an existing sheet with the original 21 columns, stop submissions during
   migration and back up the tab. Delete columns N–U first, then column G (Source).
   This preserves records and moves the remaining fields to their new positions.
   Changing only the headers would misalign existing records. Existing timestamp
   text must also be converted if you want the new format on historical records.

2. Generate a private random signing key (for example `openssl rand -hex 32`),
   set `CALENDLY_WEBHOOK_SIGNING_KEY` in the deployed server's environment, and
   restart the backend. Keep this secret out of the browser and Git.
3. Create a Calendly personal access token with `webhooks:write` and
   `scheduled_events:read` scopes. Use `GET https://api.calendly.com/users/me`
   to obtain your user URI and current organization URI (the token also needs
   `users:read` for that lookup). Using the token as a Bearer authorization
   header, send this JSON to `POST https://api.calendly.com/webhook_subscriptions`:

   ```json
   {
     "url": "https://YOUR_BACKEND_DOMAIN/api/calendly/webhook",
     "events": ["invitee.created", "invitee.canceled"],
     "organization": "https://api.calendly.com/organizations/YOUR_ORGANIZATION_ID",
     "user": "https://api.calendly.com/users/YOUR_USER_ID",
     "scope": "user",
     "signing_key": "THE_SAME_SECRET_AS_CALENDLY_WEBHOOK_SIGNING_KEY"
   }
   ```

   See Calendly's [subscription setup](https://developer.calendly.com/api-docs/calendly-api/webhooks/create-webhook-subscription)
   and [signature verification](https://developer.calendly.com/api-docs/overview/webhooks/webhook-signatures).
   The account must support webhook subscriptions. The access token is used
   for setup; it is not needed by this webhook receiver.
4. By default this records all bookings for the subscribed user, including direct
   Calendly bookings. To restrict it to your discovery call, set
   `CALENDLY_EVENT_TYPE_URI` to that event type's API URI
   (`https://api.calendly.com/event_types/...`, not its public booking URL).
5. Deploy, make a test booking, cancel it, and check for `booked` and `canceled`
   rows. Rescheduling produces a cancellation row and a new booking row.

Calendly rows contain the invitee's name, email, reminder phone (if provided),
meeting times, timezone, and meeting name. Business Name, Business Goals, and
Page URL stay empty on booking rows because Calendly does not supply those
landing-form fields; the original enquiry row retains them.

Invalid signatures and timestamps older than three minutes are rejected. Failed
Sheets writes return HTTP 503 so Calendly can retry. Identical booking rows are skipped on repeated
deliveries by comparing the saved fields in columns A–L. No record key is stored.
Distinct notifications whose saved fields are identical to the second are also
treated as duplicates.
The duplicate check is serialized within one server process, not across multiple
backend replicas. Google Sheets does not provide an atomic unique constraint,
so simultaneous deliveries to different replicas may still duplicate a row.
Monitor webhook delivery failures; this receiver has no separate durable queue.
