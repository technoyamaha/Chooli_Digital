const { DynamicForm, Page } = require('../models');
const { validateConfig, publicForm, pageUsesForm, text, allowedSenders, validateSubmission } = require('../utils/dynamicForms');
const { sendDynamicFormEmail } = require('../utils/dynamicFormEmail');

async function assignedPages(id, publishedOnly = false) {
  const pages = await Page.findAll({
    attributes: ['id', 'title', 'content'], ...(publishedOnly ? { where: { status: 'published' } } : {}),
  });
  return pages.filter((page) => pageUsesForm(page.content, id)).map(({ id: pageId, title }) => ({ id: pageId, title }));
}
const wrap = (handler) => async (req, res, next) => {
  try { await handler(req, res, next); } catch (error) { next(error); }
};
const getForm = async (id) => {
  const form = await DynamicForm.findByPk(id);
  if (!form) throw Object.assign(new Error('Form not found.'), { statusCode: 404 });
  return form;
};

exports.list = wrap(async (req, res) => {
  const forms = await DynamicForm.findAll({ order: [['updatedAt', 'DESC']] });
  res.json({ forms, allowedSenders: allowedSenders() });
});
exports.get = wrap(async (req, res) => {
  const form = await getForm(req.params.id);
  res.json({ form, pages: await assignedPages(form.id), allowedSenders: allowedSenders() });
});
exports.create = wrap(async (req, res) => {
  const config = validateConfig(req.body.config);
  const form = await DynamicForm.create({
    name: text(req.body.name, 'Form name', 150, true), active: req.body.active === true, config,
  });
  res.status(201).json({ form });
});
exports.update = wrap(async (req, res) => {
  const form = await getForm(req.params.id);
  await form.update({
    name: text(req.body.name, 'Form name', 150, true), active: req.body.active === true,
    config: validateConfig(req.body.config),
  });
  res.json({ form });
});
exports.remove = wrap(async (req, res) => {
  const form = await getForm(req.params.id);
  const pages = await assignedPages(form.id);
  if (pages.length) return res.status(409).json({ message: 'Remove this form from its flexible pages before deleting it.', pages });
  await form.destroy();
  res.json({ success: true });
});
exports.loadPublic = wrap(async (req, res, next) => {
  const form = await getForm(req.params.id);
  if (!form.active || !(await assignedPages(form.id, true)).length) {
    return res.status(404).json({ message: 'This form is unavailable.' });
  }
  req.dynamicForm = form;
  if (req.method === 'GET') return res.json({ form: publicForm(form) });
  next();
});
exports.submit = wrap(async (req, res) => {
  const form = req.dynamicForm;
  const body = req.body || {};
  if (body.website) return res.status(400).json({ message: 'Unable to submit this form.' });
  const { errors, values, attachments } = validateSubmission(form.config, body, req.files || []);
  if (Object.keys(errors).length) return res.status(400).json({ message: 'Please check the highlighted fields.', errors });
  try {
    await sendDynamicFormEmail(form, values, attachments);
  } catch {
    console.warn(`Dynamic form ${form.id}: notification email failed.`);
    return res.status(502).json({ message: 'Your enquiry could not be sent. Please try again later.' });
  }
  res.json({ success: true, message: form.config.successMessage });
});
