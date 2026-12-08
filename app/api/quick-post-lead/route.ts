import { NextResponse } from "next/server";
import { transporter } from "@/lib/email";

export const runtime = "nodejs";

const EMAIL_RE =
  /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;
const PHONE_RE = /^[+\d()\s.-]+$/;
const MAX_BODY_BYTES = 32 * 1024;
const hits = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 8;

const WORK_LABELS: Record<string, string> = {
  "bug-fix": "Fix a bug",
  "new-build": "New build / MVP",
  stalled: "Stalled project",
  "co-worker": "Co-worker · 12 hrs",
  "pcb-hardware": "PCB / hardware",
  "not-sure": "Not sure",
};

const BUDGET_LABELS: Record<string, string> = {
  "under-15k": "Under ₹15k",
  "15-50k": "₹15k–50k",
  "50k-2l": "₹50k–2L",
  "2l-plus": "₹2L+",
  "guide-me": "Guide me",
};

const WHEN_LABELS: Record<string, string> = {
  today: "Today",
  "this-week": "This week",
  "this-month": "This month",
};

interface QuickPostLead {
  type: string;
  budget: string;
  when: string;
  description: string;
  name: string;
  phone: string;
  email: string;
  company: string;
  page: string;
}

const cleanText = (value: unknown, maxLength: number): string | null =>
  typeof value === "string" && value.trim().length <= maxLength
    ? value.trim()
    : null;

const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const withBreaks = (value: string): string =>
  escapeHtml(value).replace(/\r?\n/g, "<br>");

function isRateLimited(request: Request): boolean {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const ip = forwardedFor?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS
  );
  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);

  if (hits.size > 1000) {
    for (const [key, timestamps] of hits) {
      if (
        !timestamps.some((timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS)
      ) {
        hits.delete(key);
      }
    }
  }
  return false;
}

function parseQuickPostLead(body: unknown): QuickPostLead | null {
  if (!body || typeof body !== "object" || Array.isArray(body)) return null;
  const data = body as Record<string, unknown>;

  const type = cleanText(data.type, 64);
  const budget = cleanText(data.budget ?? "", 64);
  const when = cleanText(data.when ?? "", 64);
  const description = cleanText(data.description, 2000);
  const name = cleanText(data.name, 160);
  const phone = cleanText(data.phone ?? "", 32);
  const email = cleanText(data.email ?? "", 254);
  const company = cleanText(data.company ?? "", 160);
  const page = cleanText(data.page ?? "", 500);

  if (
    type === null ||
    budget === null ||
    when === null ||
    description === null ||
    name === null ||
    phone === null ||
    email === null ||
    company === null ||
    page === null
  ) {
    return null;
  }

  if (!type || description.length < 10 || !name) {
    return null;
  }

  const digits = phone.replace(/\D/g, "");
  const hasValidPhone =
    Boolean(phone) && PHONE_RE.test(phone) && digits.length >= 8 && digits.length <= 15;
  const hasValidEmail = Boolean(email) && EMAIL_RE.test(email);

  if (email && !hasValidEmail) return null;
  if (phone && !hasValidPhone) return null;
  if (!hasValidPhone && !hasValidEmail) return null;

  return {
    type,
    budget,
    when,
    description,
    name,
    phone,
    email,
    company,
    page,
  };
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json(
      { error: "Your brief is too large to send." },
      { status: 413 }
    );
  }

  if (isRateLimited(request)) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a few minutes and try again." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 }
    );
  }

  const lead = parseQuickPostLead(body);
  if (!lead) {
    return NextResponse.json(
      {
        error:
          "Please include your name, brief (at least 10 characters), and a valid WhatsApp/phone number or email.",
      },
      { status: 400 }
    );
  }

  const from = process.env.EMAIL_USER;
  const to = process.env.SMTP_ADMIN_TO || from;
  if (!from || !to) {
    console.error("[quick-post-lead] EMAIL_USER or SMTP_ADMIN_TO is not configured.");
    return NextResponse.json(
      { error: "We couldn't send your brief right now. Please try again shortly." },
      { status: 500 }
    );
  }

  const workLabel = WORK_LABELS[lead.type] || lead.type;
  const budgetLabel = lead.budget
    ? BUDGET_LABELS[lead.budget] || lead.budget
    : "Not set";
  const whenLabel = lead.when ? WHEN_LABELS[lead.when] || lead.when : "Not specified";

  const rows: [string, string][] = [
    ["Name", lead.name],
    ["Work Type", workLabel],
    ["Budget", budgetLabel],
    ["Timeline", whenLabel],
    ["WhatsApp / Phone", lead.phone || "Not provided"],
    ["Email", lead.email || "Not provided"],
    ...(lead.company ? [["Company / Startup", lead.company] as [string, string]] : []),
    ...(lead.page ? [["Page URL", lead.page] as [string, string]] : []),
  ];

  const textBody = [
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    "Brief:",
    lead.description,
  ].join("\n");

  try {
    await transporter.sendMail({
      from,
      to,
      ...(lead.email ? { replyTo: lead.email } : {}),
      subject: `Quick Post Brief (${workLabel}) from ${lead.name}`,
      text: textBody,
      html: `<div style="font-family:Arial,sans-serif;max-width:640px;margin:auto;color:#050A30">
        <h2 style="margin-bottom:12px">New Quick-Post Brief (Nashedi)</h2>
        <table style="border-collapse:collapse;width:100%">
          ${rows
            .map(
              ([label, value]) =>
                `<tr><th style="padding:8px 10px;border:1px solid #E4E6F0;background:#F6F7FB;text-align:left;width:160px">${escapeHtml(label)}</th><td style="padding:8px 10px;border:1px solid #E4E6F0">${escapeHtml(value)}</td></tr>`
            )
            .join("")}
        </table>
        <h3 style="margin-top:18px;margin-bottom:8px">What should happen</h3>
        <p style="line-height:1.6;background:#F6F7FB;padding:12px;border-radius:8px;border:1px solid #E4E6F0">${withBreaks(lead.description)}</p>
      </div>`,
    });
  } catch (error) {
    console.error("[quick-post-lead] Admin email delivery failed:", error);
    return NextResponse.json(
      { error: "We couldn't send your brief right now. Please try again." },
      { status: 500 }
    );
  }

  if (lead.email) {
    try {
      await transporter.sendMail({
        from,
        to: lead.email,
        subject: "We received your Tech Engi project brief",
        text: `Hi ${lead.name},\n\nThanks for sharing your brief (${workLabel}) with Tech Engi. Nashedi is matching your requirements with a verified engineer, and our team will reach out to you shortly (typically within ~2 hours).\n\nBest regards,\nTeam Tech Engi`,
        html: `<div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;color:#050A30;line-height:1.6">
          <h2>Brief received!</h2>
          <p>Hi ${escapeHtml(lead.name)},</p>
          <p>Thanks for sharing your <strong>${escapeHtml(workLabel)}</strong> brief with Tech Engi. Most projects are matched with a verified engineer within ~2 hours.</p>
          <p style="background:#F6F7FB;padding:12px;border-radius:8px;border:1px solid #E4E6F0">${withBreaks(lead.description)}</p>
          <p>Best regards,<br>Team Tech Engi</p>
        </div>`,
      });
    } catch (error) {
      console.error("[quick-post-lead] Client confirmation email failed:", error);
    }
  }

  return NextResponse.json({ success: true });
}
