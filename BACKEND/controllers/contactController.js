import Contact from '../models/Contact.js';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

function isValidEmail(email) {
  const re = /^(?:[a-zA-Z0-9_'^&\/+-])+(?:\.(?:[a-zA-Z0-9_'^&\/+-])+)*@(?:(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,})$/;
  return re.test(String(email).toLowerCase());
}

const EMAIL_USER = (process.env.EMAIL_USER || '').trim();
const EMAIL_PASS = (process.env.EMAIL_PASS || '').trim();

const transporter = (EMAIL_USER && EMAIL_PASS)
  ? nodemailer.createTransport({
      service: 'gmail',
      auth: { user: EMAIL_USER, pass: EMAIL_PASS },
    })
  : null;

function escapeHtml(s = '') {
  return String(s).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]));
}

function confirmationTemplate({ name, subject, message }) {
  const safeName = escapeHtml(name);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message).replace(/\n/g, '<br />');
  return `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>We received your message</title>
</head>
<body style="margin:0;padding:0;background:linear-gradient(135deg,#ecfdf5,#d1fae5);font-family:system-ui,-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#0f172a;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:32px 0;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;background:white;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0;">
          <tr>
            <td style="background:linear-gradient(135deg,#10b981,#14b8a6);padding:24px;color:white;">
              <h1 style="margin:0;font-size:20px;">HealthCare+</h1>
              <p style="margin:4px 0 0 0;opacity:.9">Thanks for contacting us</p>
            </td>
          </tr>
          <tr>
            <td style="padding:24px;">
              <p style="margin:0 0 16px 0;">Hi ${safeName},</p>
              <p style="margin:0 0 12px 0;">We received your message and our team will get back to you shortly.</p>
              <div style="margin:16px 0;padding:16px;border:1px solid #e2e8f0;border-radius:12px;background:#f8fafc;">
                <div style="font-weight:600;margin-bottom:8px;">Your submission</div>
                <div><strong>Subject:</strong> ${safeSubject}</div>
                <div style="margin-top:8px"><strong>Message:</strong><br/>${safeMessage}</div>
              </div>
              <p style="margin:16px 0 0 0;font-size:12px;color:#64748b;">If you didn’t submit this request, you can ignore this email.</p>
            </td>
          </tr>
          <tr>
            <td style="padding:16px 24px;border-top:1px solid #e2e8f0;color:#64748b;font-size:12px;">© ${new Date().getFullYear()} HealthCare+. All rights reserved.</td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export const createContact = async (req, res) => {
  try {
    const { name, email, phone = '', subject, message } = req.body || {};

    const errors = {};

    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      errors.name = 'Name is required and must be at least 2 characters.';
    }
    if (!email || typeof email !== 'string' || !isValidEmail(email)) {
      errors.email = 'Valid email is required.';
    }
    if (!subject || typeof subject !== 'string' || subject.trim().length < 3) {
      errors.subject = 'Subject must be at least 3 characters.';
    }
    if (!message || typeof message !== 'string' || message.trim().length < 10) {
      errors.message = 'Message must be at least 10 characters.';
    }

    if (Object.keys(errors).length) {
      return res.status(400).json({ success: false, errors });
    }

    const doc = await Contact.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: String(phone || '').trim(),
      subject: subject.trim(),
      message: message.trim(),
    });

    let emailSent = false;
    if (transporter && EMAIL_USER) {
      try {
        await transporter.sendMail({
          from: `HealthCare+ <${EMAIL_USER}>`,
          to: doc.email,
          subject: `We received your message: ${doc.subject}`,
          html: confirmationTemplate({ name: doc.name, subject: doc.subject, message: doc.message }),
        });
        emailSent = true;
      } catch (mailErr) {
        console.error('Email send error:', mailErr);
      }
    }

    return res.status(201).json({ success: true, data: { id: doc._id, emailSent } });
  } catch (err) {
    console.error('Contact create error:', err);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
};
