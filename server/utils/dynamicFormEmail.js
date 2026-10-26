const { createSmtpTransporter } = require('./emailTransport');
const { allowedSenders } = require('./dynamicForms');

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[char]));

function renderTemplate(template, formName, values, includeFields = true) {
  const fields = values.map(({ label, value }) => `${label}: ${value || 'Not provided'}`).join('\n');
  const hasFields = template.includes('{{fields}}');
  const result = (template || 'New submission for {{formName}}\n\n{{fields}}')
    .replace(/\{\{(fields|formName)\}\}/g, (_, key) => key === 'fields' ? fields : formName);
  return includeFields && !hasFields && template ? `${result}\n\n${fields}` : result;
}

async function deliver(settings, message) {
  const sender = settings.fromEmail || process.env.RESEND_FROM_EMAIL || process.env.EMAIL_USER;
  if (!sender || !allowedSenders().includes(sender.toLowerCase())) throw new Error('Email sender is not configured.');
  if (process.env.RESEND_API_KEY && !process.env.RESEND_API_KEY.includes('your_api_key_here')) {
    try {
      const { Resend } = require('resend');
      const client = new Resend(process.env.RESEND_API_KEY);
      const { error } = await client.emails.send({
        from: `${settings.fromName} <${sender}>`,
        to: [message.to], replyTo: message.replyTo,
        subject: message.subject, text: message.text,
        html: `<div style="white-space:pre-wrap;font-family:Arial,sans-serif">${escapeHtml(message.text)}</div>`,
        attachments: message.attachments?.map((file) => ({
          filename: file.filename, content: file.content.toString('base64'),
        })),
      });
      if (error) throw new Error('Resend rejected the email.');
      return;
    } catch {
      console.warn('Dynamic form Resend delivery failed; trying SMTP.');
    }
  }
  const transporter = createSmtpTransporter();
  const result = await transporter.sendMail({
    from: { name: settings.fromName, address: process.env.EMAIL_USER },
    to: message.to, replyTo: message.replyTo,
    subject: message.subject, text: message.text,
    html: `<div style="white-space:pre-wrap;font-family:Arial,sans-serif">${escapeHtml(message.text)}</div>`,
    attachments: message.attachments,
  });
  if (!result.accepted?.length) throw new Error('The mail server did not accept the recipient.');
}

async function sendDynamicFormEmail(form, values, attachments) {
  const settings = form.config.email;
  const userEmail = values.find((value) => value.id === settings.emailFieldId)?.value;
  await deliver(settings, {
    to: settings.to, replyTo: userEmail || undefined,
    subject: settings.subject.replaceAll('{{formName}}', form.name).replace(/[\r\n]/g, ' '),
    text: renderTemplate(settings.template, form.name, values), attachments,
  });
  // The notification is already delivered. A failed autoresponder must not
  // encourage a visitor to resubmit and send duplicate notifications.
  if (settings.autoresponder && userEmail) {
    try {
      await deliver(settings, {
        to: userEmail, replyTo: settings.to,
        subject: settings.confirmationSubject.replaceAll('{{formName}}', form.name).replace(/[\r\n]/g, ' '),
        text: renderTemplate(settings.confirmationTemplate, form.name, values, false),
      });
    } catch {
      console.warn(`Dynamic form ${form.id}: notification sent, autoresponder failed.`);
    }
  }
}
module.exports = { sendDynamicFormEmail, renderTemplate };
