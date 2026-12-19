/**
 * Sends email through the studio's own mailbox (Hostinger SMTP: hello@c2bstudio.in).
 * Configured by SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS and SMTP_FROM_NAME.
 * Files in api/_lib are helpers, not endpoints.
 */
import nodemailer from 'nodemailer';

export const smtpConfigured = () =>
  Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);

export const smtpFrom = () => process.env.SMTP_FROM || process.env.SMTP_USER;

let transporter = null;
function smtpTransport() {
  if (!transporter) {
    const port = Number(process.env.SMTP_PORT) || 465;
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
    });
  }
  return transporter;
}

/** Sends one email from the studio mailbox. replyTo defaults to the studio address. */
export async function sendStudioMail({ to, subject, text, html, replyTo, fromName }) {
  const from = smtpFrom();
  await smtpTransport().sendMail({
    from: { name: fromName || process.env.SMTP_FROM_NAME || 'C2B Studio', address: from },
    to,
    replyTo: replyTo || from,
    subject,
    text,
    html,
  });
}
