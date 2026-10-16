jest.mock('nodemailer', () => ({ createTransport: jest.fn() }));
jest.mock('resend', () => ({ Resend: jest.fn() }));

const nodemailer = require('nodemailer');
const { Resend } = require('resend');
const { sendContactEmail } = require('../controllers/contactController');

describe('contact email delivery for public forms', () => {
  const originalEnv = process.env;
  let transport;
  let res;
  let next;
  const body = {
    name: 'Alex', email: 'alex@example.com',
    message: 'More local enquiries\nPhone: 555-0100\nBusiness: Local Shop\nWebsite: example.com\nInterested in: Google Ads\nPage: https://example.com/louisville-local-business-marketing',
  };

  beforeEach(() => {
    jest.clearAllMocks();
    process.env = {
      ...originalEnv, RESEND_API_KEY: '', EMAIL_HOST: 'smtp.example.com', EMAIL_PORT: '465',
      EMAIL_USER: 'sender@example.com', EMAIL_PASS: 'existing-password', ADMIN_EMAIL: 'admin@example.com',
    };
    transport = {
      verify: jest.fn().mockResolvedValue(true),
      sendMail: jest.fn().mockResolvedValue({ accepted: ['admin@example.com'] }),
    };
    nodemailer.createTransport.mockReturnValue(transport);
    res = { status: jest.fn().mockReturnThis(), json: jest.fn() };
    next = jest.fn();
    jest.spyOn(console, 'log').mockImplementation(() => {});
    jest.spyOn(console, 'warn').mockImplementation(() => {});
    jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    process.env = originalEnv;
    jest.restoreAllMocks();
  });

  it('uses the existing SMTP credentials and sends all enquiry details to the existing admin', async () => {
    await sendContactEmail({ body }, res, next);
    expect(nodemailer.createTransport).toHaveBeenCalledWith(expect.objectContaining({
      host: 'smtp.example.com', port: 465, secure: true,
      auth: { user: 'sender@example.com', pass: 'existing-password' },
    }));
    expect(transport.sendMail).toHaveBeenCalledWith(expect.objectContaining({
      to: 'admin@example.com', replyTo: body.email, text: expect.stringContaining(body.message),
    }));
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ success: true }));
    expect(next).not.toHaveBeenCalled();
  });

  it.each(['authentication', 'delivery', 'recipient rejection'])('reports failure after SMTP %s failure', async (failure) => {
    if (failure === 'authentication') transport.verify.mockRejectedValue(new Error('Authentication failed'));
    if (failure === 'delivery') transport.sendMail.mockRejectedValue(new Error('Delivery failed'));
    if (failure === 'recipient rejection') transport.sendMail.mockResolvedValue({ accepted: [], rejected: ['admin@example.com'] });
    await sendContactEmail({ body }, res, next);
    expect(res.status).toHaveBeenCalledWith(502);
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ success: false }));
  });

  it('falls back to the existing SMTP account when Resend fails', async () => {
    process.env.RESEND_API_KEY = 'configured-key';
    Resend.mockImplementation(() => ({ emails: { send: jest.fn().mockResolvedValue({ error: { message: 'Unavailable' } }) } }));
    await sendContactEmail({ body }, res, next);
    expect(transport.sendMail).toHaveBeenCalledTimes(1);
    expect(res.status).toHaveBeenCalledWith(200);
  });

  it('keeps the existing Resend integration when configured', async () => {
    process.env.RESEND_API_KEY = 'configured-key';
    const send = jest.fn().mockResolvedValue({ data: { id: 'email-id' }, error: null });
    Resend.mockImplementation(() => ({ emails: { send } }));
    await sendContactEmail({ body }, res, next);
    expect(send).toHaveBeenCalledWith(expect.objectContaining({ to: ['admin@example.com'], replyTo: body.email }));
    expect(transport.sendMail).not.toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(200);
  });

  it('rejects submissions when no recipient is configured', async () => {
    delete process.env.ADMIN_EMAIL;
    await sendContactEmail({ body }, res, next);
    expect(res.status).toHaveBeenCalledWith(503);
    expect(transport.sendMail).not.toHaveBeenCalled();
  });

  it.each([
    { name: '' }, { email: 'invalid' }, { message: '  ' }, { name: {} }, { email: [] }, { message: 42 },
  ])('rejects invalid fields before attempting delivery: %j', async (invalid) => {
    await sendContactEmail({ body: { ...body, ...invalid } }, res, next);
    expect(res.status).toHaveBeenCalledWith(400);
    expect(transport.sendMail).not.toHaveBeenCalled();
    expect(next).not.toHaveBeenCalled();
  });
});
