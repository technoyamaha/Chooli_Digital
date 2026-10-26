# Dynamic forms

## Deployment

Requires the existing MySQL database, Node.js 18+ and configured Resend or SMTP
credentials. Install the updated server dependencies (`npm ci` in `server/`);
public multipart submissions use Multer 2.5.0 or newer within version 2.

Apply the migration with the application's normal release process:

```sh
cd server
npm run migrate -- --name 20261026000001-create-dynamic-forms.js
```

Review migration status (`npx sequelize-cli db:migrate:status`) first if deploying
to an existing database with older migrations that were applied manually. The
new migration is `20261026000001-create-dynamic-forms.js`; it creates only
`dynamic_forms`. No existing landing-page form or page content is migrated.

Build the client with `npm run build:ssr` in `client/` and restart the backend.
The database migration and live email delivery are deployment checks, separate
from automated tests. Tests use model and mail doubles and never send mail.

## Admin workflow

1. Open **Forms → Create form**.
2. Add fields, configure labels, placeholders, validation, choices and required
   flags. Use the up/down arrows to reorder. Supported types: text, email, phone,
   textarea, dropdown, radio, checkbox groups and file uploads.
3. Configure the recipient, subject, sender name, plain-text notification template,
   success message and optional autoresponder. Choose an email field for reply-to
   and the autoresponder. Templates support `{{formName}}` and `{{fields}}`.
   Notification emails always contain every configured field label and value,
   including optional fields, even without the `{{fields}}` placeholder.
4. Preview the form, save it and turn on **Active** when ready.
5. Open a flexible page, add the new **Dynamic Form** section, select the form and
   choose left/right placement. Configure title, subtitle and body with the
   existing content editors. Save and publish the page.

On mobile, content appears above the form in either placement. All previews
disable submission and can display inactive forms. Changing a saved form updates
every page referencing it. Page assignment and layout are saved in the flexible
page's existing JSON content; no extra page schema is needed.

Forms referenced by any saved page, including a draft, cannot be deleted. Remove
the Dynamic Form section or change its selection and save the page first. Inactive
or unassigned forms cannot be loaded or submitted through the public API.

## Email and uploads

The feature reuses the existing Resend-first, SMTP-fallback delivery setup.
`EMAIL_USER` and `RESEND_FROM_EMAIL` are allowed senders automatically. Additional
provider-verified addresses can be listed in the server environment:

```dotenv
DYNAMIC_FORM_ALLOWED_SENDERS=verified@example.com,another@example.com
```

Resend must verify selected sender addresses/domains. SMTP always uses `EMAIL_USER`
as the address, with the configured display name; visitors' addresses are reply-to
addresses. Recipients, templates and sender settings are read exclusively from
the saved server configuration and are omitted from the public form definition.

Files are handled in bounded memory and sent as email attachments. They are not
written to the public uploads folder, retained on the server, or stored in the
database. Submitted answers are delivered by email; this feature does not add a
submission inbox or connect dynamic forms to the landing-form Google Sheets hook.
The recipient's mailbox is the record of submissions.

Allowed files are PDF, PNG, JPEG and UTF-8 TXT, with extension, MIME and content
signature checks. Admins can narrow this list and choose a 1 MB or 2 MB per-file
limit. Maximum: 3 file fields, one file each, 40 total fields, 50 choices per field.
Notification delivery failure returns an error for the visitor to retry. An
autoresponder failure after notification delivery logs a warning and still shows
success to avoid encouraging duplicate submissions. Emails are not queued for
automatic retries, and provider acceptance does not guarantee inbox delivery.

## Validation and abuse controls

Both browser and backend validate required fields, lengths, email/phone formats,
choice membership and file limits. Optional validation rules cover letters,
alphanumeric text and HTTP/HTTPS URLs. Arbitrary administrator-supplied regular
expressions are not executed. The backend rejects unknown fields and uploads,
escapes submitted text in HTML emails, and never renders user-entered HTML.

Forms administration requires an Admin JWT. Public submissions require an active
form referenced by a published flexible page, use a honeypot, and have per-process
limits of 10 attempts per IP per 15 minutes and 120 total attempts per minute.
Configure the production proxy/WAF for shared rate limits, request size/time limits,
and trusted client IP forwarding when running behind a proxy or multiple workers.
The application does not trust arbitrary forwarded IP headers by default.

## Verification

```sh
cd server
npm test -- --coverage=false
```

```sh
cd client
npm test -- --run src/components/common/__tests__/DynamicForm.test.jsx src/pages/admin/__tests__/FormManager.test.jsx src/components/admin/__tests__/DynamicFormSection.test.jsx
npm run build:ssr
```

After deployment, create a test form, verify both form positions on desktop and
mobile, submit valid and invalid values, test an allowed attachment, confirm the
notification and autoresponder arrive, then deactivate the test form.
