jest.mock('../utils/emailTransport', () => ({ createSmtpTransporter: jest.fn() }));
jest.mock('resend', () => ({ Resend: jest.fn() }));
const { createSmtpTransporter } = require('../utils/emailTransport');
const { Resend } = require('resend');
const { sendDynamicFormEmail } = require('../utils/dynamicFormEmail');
const originalEnv = { ...process.env };
let smtp;
let resend;
beforeEach(() => {
  jest.resetAllMocks();
  process.env = { ...originalEnv, EMAIL_USER: 'sender@example.com', RESEND_FROM_EMAIL: 'sender@example.com' };
  delete process.env.RESEND_API_KEY;
  smtp = jest.fn().mockResolvedValue({ accepted: ['team@example.com'] });
  resend = jest.fn().mockResolvedValue({ data: { id: 'sent' } });
  createSmtpTransporter.mockReturnValue({ sendMail: smtp });
  Resend.mockImplementation(() => ({ emails: { send: resend } }));
});
afterAll(() => { process.env = originalEnv; });
function form(autoresponder = false) {
  return { id: 4, name: 'Campaign', config: { email: {
    to: 'team@example.com', fromName: 'Campaign team', fromEmail: '',
    subject: 'New {{formName}}', template: 'Enquiry', emailFieldId: 'email',
    autoresponder, confirmationSubject: 'Thanks', confirmationTemplate: 'Thanks {{formName}}',
  } } };
}
const values = [{ id: 'email', label: 'Email', value: 'alice@example.com' }, { id: 'goals', label: 'Goals', value: '<script>test</script>' }];

test('SMTP uses the server account, selected display name and visitor reply-to', async () => {
  await sendDynamicFormEmail(form(), values, []);
  expect(smtp).toHaveBeenCalledWith(expect.objectContaining({
    from: { name: 'Campaign team', address: 'sender@example.com' },
    to: 'team@example.com', replyTo: 'alice@example.com', subject: 'New Campaign',
    text: expect.stringContaining('Goals: <script>test</script>'),
    html: expect.stringContaining('&lt;script&gt;test&lt;/script&gt;'),
  }));
});
test('Resend gets encoded attachments and optional autoresponder', async () => {
  process.env.RESEND_API_KEY = 'test';
  await sendDynamicFormEmail(form(true), values, [{ filename: 'brief.txt', content: Buffer.from('Brief'), contentType: 'text/plain' }]);
  expect(resend).toHaveBeenCalledTimes(2);
  expect(resend.mock.calls[0][0].attachments).toEqual([{ filename: 'brief.txt', content: Buffer.from('Brief').toString('base64') }]);
  expect(resend.mock.calls[1][0]).toEqual(expect.objectContaining({ to: ['alice@example.com'], text: 'Thanks Campaign' }));
  expect(smtp).not.toHaveBeenCalled();
});
test('Resend notification rejection falls back to SMTP', async () => {
  process.env.RESEND_API_KEY = 'test';
  resend.mockResolvedValue({ error: { message: 'Rejected' } });
  const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
  await sendDynamicFormEmail(form(), values, []);
  expect(smtp).toHaveBeenCalledTimes(1);
  warn.mockRestore();
});
test('autoresponder failure does not fail an already delivered notification', async () => {
  smtp.mockResolvedValueOnce({ accepted: ['team@example.com'] }).mockRejectedValueOnce(new Error('Failed'));
  const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
  await expect(sendDynamicFormEmail(form(true), values, [])).resolves.toBeUndefined();
  expect(smtp).toHaveBeenCalledTimes(2);
  expect(warn).toHaveBeenCalledWith(expect.stringContaining('autoresponder failed'));
  warn.mockRestore();
});
test('notification rejection propagates to the submission handler', async () => {
  smtp.mockResolvedValue({ accepted: [] });
  await expect(sendDynamicFormEmail(form(true), values, [])).rejects.toThrow('did not accept');
  expect(smtp).toHaveBeenCalledTimes(1);
});
