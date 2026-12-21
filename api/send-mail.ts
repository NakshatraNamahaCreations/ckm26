import type { VercelRequest, VercelResponse } from "@vercel/node";
import nodemailer from "nodemailer";

const RECIPIENT = "kanchana@ckmexports.com";
const ALLOWED_ORIGINS = ["https://ckmexports.com"];

type Source = "contact" | "navbar" | "category" | "product";

type InquiryPayload = {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  country?: string;
  commodity?: string;
  productName?: string;
  category?: string;
  quantity?: string;
  message?: string;
  source?: Source | string;
};

const SOURCE_LABELS: Record<string, string> = {
  contact: "Contact page",
  navbar: "Navbar quote modal",
  category: "Category page enquiry",
  product: "Product page enquiry",
};

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

type CleanPayload = {
  name: string;
  email: string;
  message: string;
  phone?: string;
  company?: string;
  country?: string;
  commodity?: string;
  productName?: string;
  category?: string;
  quantity?: string;
  source?: string;
};

const buildSubject = (data: CleanPayload) => {
  const subject = data.productName
    ? data.category
      ? `${data.productName} (${data.category})`
      : data.productName
    : data.commodity ?? data.category ?? "General enquiry";
  return `New inquiry — ${subject} — ${data.name}`;
};

const row = (label: string, value?: string) =>
  value
    ? `<tr><td style="padding:6px 10px; background:#f6f6f6; font-weight:bold; width:150px;">${escapeHtml(label)}</td><td style="padding:6px 10px;">${escapeHtml(value)}</td></tr>`
    : "";

const buildHtml = (data: CleanPayload) => {
  const sourceLabel = data.source ? SOURCE_LABELS[data.source] ?? data.source : undefined;
  return `
  <div style="font-family: Arial, sans-serif; color: #111; max-width: 640px;">
    <h2 style="color:#d90928; margin-bottom: 4px;">New Inquiry — CKM Exports</h2>
    <p style="color:#555; margin-top:0;">${sourceLabel ? `Submitted via ${escapeHtml(sourceLabel)}.` : "Submitted via the website."}</p>
    <table style="border-collapse: collapse; width: 100%; margin-top: 16px;">
      <tbody>
        ${row("Name", data.name)}
        ${row("Email", data.email)}
        ${row("Phone", data.phone)}
        ${row("Company", data.company)}
        ${row("Country", data.country)}
        ${row("Category", data.category)}
        ${row("Product", data.productName ?? data.commodity)}
        ${row("Quantity", data.quantity)}
      </tbody>
    </table>
    <h3 style="margin-top: 24px;">Message</h3>
    <p style="white-space: pre-wrap; line-height: 1.55;">${escapeHtml(data.message)}</p>
  </div>
`;
};

const buildText = (data: CleanPayload) => {
  const sourceLabel = data.source ? SOURCE_LABELS[data.source] ?? data.source : "website";
  const lines: string[] = [
    `New inquiry via ${sourceLabel}`,
    ``,
    `Name:     ${data.name}`,
    `Email:    ${data.email}`,
  ];
  if (data.phone) lines.push(`Phone:    ${data.phone}`);
  if (data.company) lines.push(`Company:  ${data.company}`);
  if (data.country) lines.push(`Country:  ${data.country}`);
  if (data.category) lines.push(`Category: ${data.category}`);
  if (data.productName ?? data.commodity)
    lines.push(`Product:  ${data.productName ?? data.commodity}`);
  if (data.quantity) lines.push(`Quantity: ${data.quantity}`);
  lines.push(``, `Message:`, data.message, ``);
  return lines.join("\n");
};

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

const clean = (value: unknown): string | undefined => {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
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

  const name = clean(payload.name);
  const email = clean(payload.email);
  const message = clean(payload.message);

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Missing required fields (name, email, message)" });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: "Invalid email address" });
  }

  const data: CleanPayload = {
    name,
    email,
    message,
    phone: clean(payload.phone),
    company: clean(payload.company),
    country: clean(payload.country),
    commodity: clean(payload.commodity),
    productName: clean(payload.productName),
    category: clean(payload.category),
    quantity: clean(payload.quantity),
    source: clean(payload.source),
  };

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

  try {
    await transporter.verify();
    await transporter.sendMail({
      from: `"CKM Website" <${smtpUser}>`,
      to: RECIPIENT,
      replyTo: `"${name}" <${email}>`,
      subject: buildSubject(data),
      html: buildHtml(data),
      text: buildText(data),
    });
  } catch (err) {
    const detail = err instanceof Error ? `${err.name}: ${err.message}` : String(err);
    console.error("nodemailer send failed", err);
    return res.status(502).json({ error: "Failed to send mail", detail });
  }

  return res.status(200).json({ ok: true });
}
