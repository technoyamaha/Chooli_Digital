const nodemailer = require("nodemailer");

const sendContactEmail = async (req, res, next) => {
  try {
    const { name, email, message, phone, businessName } = req.body || {};
    const isLandingSubmission = req.body?.source === 'landing';

    if (typeof name !== 'string' || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Name is required",
      });
    }

    if (typeof email !== 'string' || !email.trim()) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    if (!isLandingSubmission && (typeof message !== 'string' || !message.trim())) {
      return res.status(400).json({
        success: false,
        message: "Message is required",
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email address",
      });
    }

    const notificationEmail = isLandingSubmission
      ? (process.env.LANDING_FORM_NOTIFICATION_EMAIL || 'adwords@choolidigitalmarketing.com')
      : process.env.ADMIN_EMAIL;

    if (!notificationEmail?.trim()) {
      return res.status(503).json({
        success: false,
        message: 'Your message could not be sent. Please try again later or contact our team directly.',
      });
    }

    const submissionHtml = isLandingSubmission
      ? `<div style="font-family: Arial, sans-serif; line-height: 1.6;">
          <h2>New Landing Page Lead</h2>
          <p><strong>Name:</strong> ${escapeHtml(name.trim())}</p>
          <p><strong>Phone:</strong> ${escapeHtml(phone || 'Not provided')}</p>
          <p><strong>Email:</strong> ${escapeHtml(email.trim())}</p>
          <p><strong>Business Name:</strong> ${escapeHtml(businessName || 'Not provided')}</p>
        </div>`
      : `<div style="font-family: Arial, sans-serif; line-height: 1.6;">
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Message:</strong></p>
          <div style="padding: 12px; background: #f5f5f5; border-radius: 6px;">
            ${escapeHtml(message).replace(/\n/g, "<br>")}
          </div>
        </div>`;

    const submissionText = isLandingSubmission
      ? `New Landing Page Lead\n\nName: ${name.trim()}\nPhone: ${phone || 'Not provided'}\nEmail: ${email.trim()}\nBusiness Name: ${businessName || 'Not provided'}`
      : `New Contact Form Submission\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;

    // Try Resend API first (if configured)
if (process.env.RESEND_API_KEY && process.env.RESEND_API_KEY !== 're_123456789_your_api_key_here') {

      try {
        const { Resend } = require('resend');
        const resend = new Resend(process.env.RESEND_API_KEY);
        
        console.log("Sending email via Resend API...");
        const { data, error } = await resend.emails.send({
          from: getResendFrom(),
          to: [notificationEmail],
          replyTo: email,
          subject: `New Contact Form Message from ${name}`,
          html: submissionHtml,
        });

        if (error) {
          console.error("Resend API error:", error);
          throw error;
        }

        const { data: confirmationData, error: confirmationError } = await resend.emails.send({
          from: getResendFrom(),
          to: [email],
          replyTo: process.env.EMAIL_USER,
          subject: 'Thanks for reaching out to Chooli Digital',
          html: thankYouEmail(name),
        });
        if (confirmationError) throw confirmationError;
        console.info('Thank-you email accepted by Resend:', confirmationData?.id);

        console.log("Email sent successfully via Resend! ID:", data.id);
        return res.status(200).json({
          success: true,
          message: "Your message has been sent successfully. We'll get back to you soon!",
        });
      } catch (resendError) {
        console.warn("Resend API failed, trying SMTP fallback:", resendError.message);
      }
    }

    // Fallback to SMTP (if Resend not configured or failed)
    try {
      console.log("Trying SMTP...");
      const transporter = createSmtpTransporter();

      await transporter.verify();

      const delivery = await transporter.sendMail({
        from: `"Website Contact Form" <${process.env.EMAIL_USER}>`,
        to: notificationEmail,
        replyTo: email,
        subject: `New Contact Form Message from ${name}`,
        html: submissionHtml,
        text: submissionText,
      });

      if (!delivery.accepted?.length) {
        throw new Error('The mail server did not accept the recipient');
      }

      await sendThankYouEmail(email, name, transporter);
      
      console.log("Email sent successfully via SMTP!");
    } catch (emailError) {
      console.warn("SMTP failed:", emailError.message);
      return res.status(502).json({
        success: false,
        message: 'Your message could not be sent. Please try again later or contact our team directly.',
      });
    }

    res.status(200).json({
      success: true,
      message: "Your message has been sent successfully. We'll get back to you soon!",
    });
  } catch (error) {
    next(error);
  }
};

function escapeHtml(str = "") {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function createSmtpTransporter() {
  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST || "smtp.gmail.com",
    port: Number(process.env.EMAIL_PORT) || 587,
    secure: Number(process.env.EMAIL_PORT) === 465,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
    connectionTimeout: 10000,
  });
}

function getResendFrom() {
  const fromAddress = process.env.RESEND_FROM_EMAIL || process.env.EMAIL_USER;
  if (!fromAddress) {
    throw new Error('Set RESEND_FROM_EMAIL to a sender address verified with Resend');
  }
  return `Chooli Digital <${fromAddress}>`;
}

async function sendThankYouEmail(email, name, transporter = createSmtpTransporter()) {
  const confirmation = await transporter.sendMail({
    from: `"Chooli Digital" <${process.env.EMAIL_USER}>`,
    to: email, // Email submitted through the contact form
    replyTo: process.env.EMAIL_USER,
    subject: 'Thanks for reaching out to Chooli Digital',
    html: thankYouEmail(name),
    text: `Hi ${name},

Thanks for reaching out to Chooli Digital. We have received your enquiry and our team will be in touch soon.

Chooli Digital`,
  });

  if (!confirmation.accepted?.includes(email)) {
    throw new Error('SMTP did not accept the thank-you email recipient');
  }

  console.info('Thank-you email accepted:', confirmation.messageId);
}

function thankYouEmail(name) {
  return `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #222;">
      <h2>Thanks for reaching out, ${escapeHtml(name)}!</h2>
      <p>We have received your enquiry. Our team will review the details and get back to you soon.</p>
      <p>Best,<br />Chooli Digital</p>
    </div>
  `;
}

module.exports = {
  sendContactEmail,
};
