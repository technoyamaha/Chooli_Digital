const TYPES = ['text', 'email', 'phone', 'textarea', 'dropdown', 'radio', 'checkbox', 'file'];
const RULES = {
  letters: /^[\p{L}\s'-]+$/u,
  alphanumeric: /^[\p{L}\p{N}\s_-]+$/u,
  url: /^https?:\/\/[^\s]+$/i,
};
const EMAIL = /^[^\s@<>\r\n]+@[^\s@<>\r\n]+\.[^\s@<>\r\n]+$/;
const FILE_TYPES = {
  '.pdf': 'application/pdf', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg', '.txt': 'text/plain',
};
const fail = (message) => { throw Object.assign(new Error(message), { statusCode: 400 }); };
function text(value, label, max = 250, required = false) {
  if (value == null && !required) return '';
  if (typeof value !== 'string' || value.length > max || (required && !value.trim())) {
    fail(`${label} is required and must be at most ${max} characters.`);
  }
  return value.trim();
}
function allowedSenders() {
  return [...new Set([
    process.env.EMAIL_USER, process.env.RESEND_FROM_EMAIL,
    ...(process.env.DYNAMIC_FORM_ALLOWED_SENDERS || '').split(','),
  ].map((value) => value?.trim().toLowerCase()).filter(Boolean))];
}
function validateConfig(input) {
  if (!input || typeof input !== 'object') fail('Invalid form configuration.');
  if (!Array.isArray(input.fields) || !input.fields.length || input.fields.length > 40) {
    fail('Add between 1 and 40 fields.');
  }
  const ids = new Set();
  let fileCount = 0;
  const fields = input.fields.map((field) => {
    if (!field || typeof field !== 'object') fail('Invalid field.');
    const id = text(field.id, 'Field ID', 80, true);
    if (!/^[a-zA-Z][a-zA-Z0-9_-]*$/.test(id) || ids.has(id)
        || ['__proto__', 'constructor', 'prototype', 'website'].includes(id)) fail('Field IDs must be unique and valid.');
    ids.add(id);
    if (!TYPES.includes(field.type)) fail('Unsupported field type.');
    const width = field.width ?? 'full';
    if (!['full', 'half', 'third', 'quarter'].includes(width)) fail('Invalid field width.');
    if (field.startNewRow !== undefined && typeof field.startNewRow !== 'boolean') fail('Invalid field row setting.');
    const result = {
      id, type: field.type, label: text(field.label, 'Field label', 150, true),
      placeholder: text(field.placeholder, 'Placeholder'), required: field.required === true,
      width, startNewRow: field.startNewRow === true,
    };
    if (['dropdown', 'radio', 'checkbox'].includes(field.type)) {
      if (!Array.isArray(field.options) || !field.options.length || field.options.length > 50) fail('Choice fields need 1–50 options.');
      result.options = field.options.map((option) => text(option, 'Option', 150, true));
      if (new Set(result.options).size !== result.options.length) fail('Options must be unique.');
    } else if (field.type === 'file') {
      if (++fileCount > 3) fail('Use at most 3 file fields.');
      result.accept = Array.isArray(field.accept) ? field.accept : Object.keys(FILE_TYPES);
      if (!result.accept.length || result.accept.some((ext) => !Object.hasOwn(FILE_TYPES, ext))) fail('Unsupported upload type.');
      result.maxFileSizeMB = Number(field.maxFileSizeMB ?? 2);
      if (![1, 2].includes(result.maxFileSizeMB)) fail('File size must be 1 or 2 MB.');
    } else {
      result.minLength = Number(field.minLength || 0);
      result.maxLength = Number(field.maxLength || (field.type === 'textarea' ? 5000 : 250));
      if (!Number.isInteger(result.minLength) || !Number.isInteger(result.maxLength)
          || result.minLength < 0 || result.maxLength < 1 || result.maxLength > 5000
          || result.minLength > result.maxLength) fail('Invalid field length limits.');
      result.validation = field.validation || '';
      if (result.validation && !Object.hasOwn(RULES, result.validation)) fail('Invalid validation rule.');
    }
    return result;
  });
  const email = input.email || {};
  const to = text(email.to, 'Recipient email', 254, true);
  if (!EMAIL.test(to)) fail('Enter one valid recipient email.');
  const fromEmail = text(email.fromEmail, 'Sender email', 254);
  if (fromEmail && !allowedSenders().includes(fromEmail.toLowerCase())) fail('Select an allowed sender address.');
  const subject = text(email.subject, 'Email subject', 200, true);
  const fromName = text(email.fromName, 'Sender name', 100) || 'Chooli Digital';
  const confirmationSubject = text(email.confirmationSubject, 'Confirmation subject', 200) || 'Thank you for your enquiry';
  if ([subject, fromName, confirmationSubject].some((value) => /[\r\n<>]/.test(value))) fail('Email headers cannot contain newlines or angle brackets.');
  const emailFieldId = text(email.emailFieldId, 'Email field ID', 80);
  if (emailFieldId && !fields.some((field) => field.id === emailFieldId && field.type === 'email')) fail('Select a valid email field.');
  if (email.autoresponder && !emailFieldId) fail('Select an email field for the autoresponder.');
  return {
    title: text(input.title, 'Form title', 200),
    description: text(input.description, 'Form description', 2000),
    fields, submitText: text(input.submitText, 'Submit button', 100, true),
    successMessage: text(input.successMessage, 'Success message', 1000, true),
    email: {
      to, subject, fromName, fromEmail,
      template: text(email.template, 'Email template', 10000),
      emailFieldId, autoresponder: email.autoresponder === true,
      confirmationSubject,
      confirmationTemplate: text(email.confirmationTemplate, 'Confirmation template', 10000)
        || 'Thank you. We have received your enquiry and will be in touch soon.',
    },
  };
}
function validFile(file, field) {
  const ext = require('path').extname(file.originalname).toLowerCase();
  if (!field.accept.includes(ext) || file.mimetype !== FILE_TYPES[ext]
      || file.size > field.maxFileSizeMB * 1024 * 1024 || !file.size) return false;
  const b = file.buffer;
  if (ext === '.pdf') return b.subarray(0, 5).toString() === '%PDF-';
  if (ext === '.png') return b.subarray(0, 8).equals(Buffer.from('89504e470d0a1a0a', 'hex'));
  if (ext === '.jpg' || ext === '.jpeg') return b[0] === 255 && b[1] === 216 && b[2] === 255;
  // Only UTF-8 text, with no binary control bytes.
  return !/[\x00-\x08\x0b\x0c\x0e-\x1f\ufffd]/.test(b.toString('utf8'));
}
function validateSubmission(config, body = {}, files = []) {
  const errors = {};
  const values = [];
  const attachments = [];
  const fieldIds = new Set(config.fields.map((field) => field.id));
  if (Object.keys(body).some((key) => !fieldIds.has(key) && key !== 'website')
      || files.some((file) => !config.fields.some((field) => field.id === file.fieldname && field.type === 'file'))) {
    fail('Unexpected form fields. Please reload the page.');
  }
  for (const field of config.fields) {
    const raw = body[field.id];
    let value = '';
    if (field.type === 'file') {
      const matches = files.filter((file) => file.fieldname === field.id);
      const file = matches[0];
      if (raw !== undefined || matches.length > 1 || (file && !validFile(file, field))) {
        errors[field.id] = 'Choose an allowed file within the size limit.';
      } else if (file) {
        value = require('path').basename(file.originalname).replace(/[\r\n\x00-\x1f]/g, '').slice(-150);
        attachments.push({ filename: value, content: file.buffer, contentType: file.mimetype });
      }
    } else if (field.type === 'checkbox') {
      const selected = raw === undefined ? [] : Array.isArray(raw) ? raw : [raw];
      if (selected.some((option) => typeof option !== 'string' || !field.options.includes(option))
          || new Set(selected).size !== selected.length) errors[field.id] = 'Choose valid options.';
      value = selected.join(', ');
    } else if (raw !== undefined && typeof raw !== 'string') {
      errors[field.id] = 'Enter a single value.';
    } else {
      value = (raw || '').trim();
      if (value && ['dropdown', 'radio'].includes(field.type)) {
        if (!field.options.includes(value)) errors[field.id] = 'Choose a valid option.';
      } else if (value) {
        if (value.length < field.minLength || value.length > field.maxLength) errors[field.id] = `Use ${field.minLength}–${field.maxLength} characters.`;
        else if (field.type === 'email' && !EMAIL.test(value)) errors[field.id] = 'Enter a valid email address.';
        else if (field.type === 'phone' && !/^\+?[0-9() .-]{7,30}$/.test(value)) errors[field.id] = 'Enter a valid phone number.';
        else if (field.validation && !RULES[field.validation].test(value)) errors[field.id] = `Use a valid ${field.validation} value.`;
      }
    }
    if (field.required && !value) errors[field.id] = `${field.label} is required.`;
    values.push({ id: field.id, label: field.label, value });
  }
  return { errors, values, attachments };
}
function publicForm(form) {
  return {
    id: form.id, name: form.name,
    title: form.config.title || '', description: form.config.description || '',
    fields: form.config.fields, submitText: form.config.submitText,
  };
}
function pageUsesForm(content, formId) {
  try {
    const data = JSON.parse(content);
    return data?.layout === 'flexible' && data.sections?.some((section) => section.type === 'dynamic_form' && String(section.formId) === String(formId));
  } catch { return false; }
}
module.exports = { TYPES, FILE_TYPES, allowedSenders, validateConfig, validateSubmission, publicForm, pageUsesForm, text };
