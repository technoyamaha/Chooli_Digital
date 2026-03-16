const nodemailer = require("nodemailer");

const sendContactEmail = async (req, res, next) => {
  try {
    console.log("send email start here-->")
    const { name, email, message } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Name is required",
      });
    }

    if (!email || !email.trim()) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    if (!message || !message.trim()) {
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

    // Try Resend API first (if configured)
if (process.env.RESEND_API_KEY && process.env.RESEND_API_KEY !== 're_123456789_your_api_key_here') {

      try {
        const { Resend } = require('resend');
        const resend = new Resend(process.env.RESEND_API_KEY);
        
        console.log("Sending email via Resend API...");
        const { data, error } = await resend.emails.send({
          from: 'Contact Form <onboarding@resend.dev>',
          to: [process.env.ADMIN_EMAIL],
          replyTo: email,
          subject: `New Contact Form Message from ${name}`,
          html: `
            <div style="font-family: Arial, sans-serif; line-height: 1.6;">
              <h2>New Contact Form Submission</h2>
              <p><strong>Name:</strong> ${escapeHtml(name)}</p>
              <p><strong>Email:</strong> ${escapeHtml(email)}</p>
              <p><strong>Message:</strong></p>
              <div style="padding: 12px; background: #f5f5f5; border-radius: 6px;">
                ${escapeHtml(message).replace(/\n/g, "<br>")}
              </div>
            </div>
          `,
        });

        if (error) {
          console.error("Resend API error:", error);
          throw error;
        }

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
      const transporter = nodemailer.createTransport({
        host: process.env.EMAIL_HOST || "smtp.gmail.com",
        port: Number(process.env.EMAIL_PORT) || 587,
        secure: Number(process.env.EMAIL_PORT) === 465,
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
        connectionTimeout: 10000, // 10 seconds timeout
      });

      await transporter.verify();

      await transporter.sendMail({
        from: `"Website Contact Form" <${process.env.EMAIL_USER}>`,
        to: process.env.ADMIN_EMAIL,
        replyTo: email,
        subject: `New Contact Form Message from ${name}`,
        html: `
          <div style="font-family: Arial, sans-serif; line-height: 1.6;">
            <h2>New Contact Form Submission</h2>
            <p><strong>Name:</strong> ${escapeHtml(name)}</p>
            <p><strong>Email:</strong> ${escapeHtml(email)}</p>
            <p><strong>Message:</strong></p>
            <div style="padding: 12px; background: #f5f5f5; border-radius: 6px;">
              ${escapeHtml(message).replace(/\n/g, "<br>")}
            </div>
          </div>
        `,
        text: `
New Contact Form Submission

Name: ${name}
Email: ${email}

Message:
${message}
        `,
      });
      
      console.log("Email sent successfully via SMTP!");
    } catch (emailError) {
      console.warn("SMTP failed:", emailError.message);
      // Don't fail the request - form submission still accepted
    }

    res.status(200).json({
      success: true,
      message: "Your message has been received successfully. We'll get back to you soon!",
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

module.exports = {
  sendContactEmail,
};
