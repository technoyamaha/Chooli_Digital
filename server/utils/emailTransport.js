const nodemailer = require('nodemailer');

function createSmtpTransporter() {
  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST || 'smtp.gmail.com',
    port: Number(process.env.EMAIL_PORT) || 587,
    secure: Number(process.env.EMAIL_PORT) === 465,
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 20000,
  });
}
function getResendFrom() {
  const fromAddress = process.env.RESEND_FROM_EMAIL || process.env.EMAIL_USER;
  if (!fromAddress) throw new Error('Set RESEND_FROM_EMAIL to a sender address verified with Resend');
  return `Chooli Digital <${fromAddress}>`;
}
module.exports = { createSmtpTransporter, getResendFrom };
