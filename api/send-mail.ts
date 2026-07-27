import type { VercelRequest, VercelResponse } from "@vercel/node";
import nodemailer from "nodemailer";

const RECIPIENT = "kanchana@ckmexports.com";
const ALLOWED_ORIGINS = ["https://ckmexports.com"];

type InquiryPayload = {
  name?: string;
  email?: string;
  phone?: string;
  commodity?: string;
  quantity?: string;
  message?: string;
};

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const buildHtml = (
  data: Required<Pick<InquiryPayload, "name" | "email" | "commodity" | "message">> & InquiryPayload,
) => `
  <div style="font-family: Arial, sans-serif; color: #111; max-width: 640px;">
    <h2 style="color:#d90928; margin-bottom: 4px;">New Inquiry — CKM Exports</h2>
    <p style="color:#555; margin-top:0;">Submitted via the website contact form.</p>
    <table style="border-collapse: collapse; width: 100%; margin-top: 16px;">
      <tbody>
        <tr><td style="padding:6px 10px; background:#f6f6f6; font-weight:bold;">Name</td><td style="padding:6px 10px;">${escapeHtml(data.name)}</td></tr>
        <tr><td style="padding:6px 10px; background:#f6f6f6; font-weight:bold;">Email</td><td style="padding:6px 10px;">${escapeHtml(data.email)}</td></tr>
        <tr><td style="padding:6px 10px; background:#f6f6f6; font-weight:bold;">Phone</td><td style="padding:6px 10px;">${escapeHtml(data.phone ?? "—")}</td></tr>
        <tr><td style="padding:6px 10px; background:#f6f6f6; font-weight:bold;">Commodity</td><td style="padding:6px 10px;">${escapeHtml(data.commodity)}</td></tr>
        <tr><td style="padding:6px 10px; background:#f6f6f6; font-weight:bold;">Quantity</td><td style="padding:6px 10px;">${escapeHtml(data.quantity ?? "—")}</td></tr>
      </tbody>
    </table>
    <h3 style="margin-top: 24px;">Message</h3>
    <p style="white-space: pre-wrap; line-height: 1.55;">${escapeHtml(data.message)}</p>
  </div>
`;

const applyCors = (req: VercelRequest, res: VercelResponse) => {
  const origin = req.headers.origin;
  if (origin && ALLOWED_ORIGINS.includes(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
  }
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Access-Control-Max-Age", "86400");
};

export default async function handler(req: VercelRequest, res: VercelResponse) {
  applyCors(req, res);

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST, OPTIONS");
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  const raw = req.body;
  let payload: InquiryPayload;
  if (raw && typeof raw === "object") {
    payload = raw as InquiryPayload;
  } else if (typeof raw === "string") {
    try {
      payload = JSON.parse(raw);
    } catch {
      return res.status(400).json({ error: "Invalid JSON body" });
    }
  } else {
    payload = {};
  }

  const name = payload.name?.trim();
  const email = payload.email?.trim();
  const commodity = payload.commodity?.trim();
  const message = payload.message?.trim();

  if (!name || !email || !commodity || !message) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: "Invalid email address" });
  }

  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  if (!smtpUser || !smtpPass) {
    console.error("SMTP_USER / SMTP_PASS are not configured");
    return res.status(500).json({ error: "Mail service not configured" });
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST ?? "smtp.hostinger.com",
    port: Number(process.env.SMTP_PORT ?? 465),
    secure: true,
    auth: { user: smtpUser, pass: smtpPass },
  });

  const html = buildHtml({
    name,
    email,
    phone: payload.phone?.trim(),
    commodity,
    quantity: payload.quantity?.trim(),
    message,
  });

  try {
    await transporter.sendMail({
      from: `"CKM Website" <${smtpUser}>`,
      to: RECIPIENT,
      replyTo: `"${name}" <${email}>`,
      subject: `New inquiry — ${commodity} — ${name}`,
      html,
      text:
        `New inquiry from ${name} (${email})\n` +
        `Phone: ${payload.phone ?? "—"}\n` +
        `Commodity: ${commodity}\n` +
        `Quantity: ${payload.quantity ?? "—"}\n\n` +
        `Message:\n${message}\n`,
    });
  } catch (err) {
    console.error("nodemailer send failed", err);
    return res.status(502).json({ error: "Failed to send mail" });
  }

  return res.status(200).json({ ok: true });
}
