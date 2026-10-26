# Save landing-page leads to Google Sheets

Landing-page submissions append a row after the notification and confirmation
emails succeed, through either Resend or SMTP. Requires Node.js 18 or newer.

1. In Google Cloud, enable the Google Sheets API, create a service account, and
   generate a JSON key for it. See [Google's service-account setup guide](https://developers.google.com/identity/protocols/oauth2/service-account).
2. Create a Google spreadsheet with a tab named `Leads`. Add these headers in row 1,
   columns A–H, in this order:

   | Submitted At (UTC) | Name | Email | Phone | Business Name | Business Goals | Source | Page URL |
   | --- | --- | --- | --- | --- | --- | --- | --- |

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
