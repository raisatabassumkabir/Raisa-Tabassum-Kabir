import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { meetingTypes, site } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

// Very small in-memory rate limit: 5 requests / 10 minutes per IP.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_REQUESTS;
}

function str(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_request", message: "Invalid request." }, { status: 400 });
  }

  // Honeypot — bots fill hidden fields; pretend success.
  if (str(body.company, 200)) return NextResponse.json({ ok: true });

  const name = str(body.name, 100).replace(/[\r\n"<>]+/g, " ");
  const email = str(body.email, 200);
  const message = str(body.message, 5000);
  const date = str(body.date, 10);
  const time = str(body.time, 40);
  const timezone = str(body.timezone, 80);
  const typeId = str(body.meetingType, 40);
  const meeting = meetingTypes.find((m) => m.id === typeId);

  const errors: Record<string, string> = {};
  if (!name) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(email)) errors.email = "Please enter a valid email address.";
  if (message.length < 10) errors.message = "Please write a short message (at least 10 characters).";
  if (date && !DATE_RE.test(date)) errors.date = "Please pick a valid date.";
  if (Object.keys(errors).length) {
    return NextResponse.json({ error: "validation", message: "Please check the highlighted fields.", errors }, { status: 422 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (rateLimited(ip)) {
    return NextResponse.json(
      { error: "rate_limited", message: "Too many requests. Please try again in a few minutes." },
      { status: 429 }
    );
  }

  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) {
    console.error("[contact] SMTP_USER / SMTP_PASS are not set — cannot send email.");
    return NextResponse.json(
      { error: "not_configured", message: "The booking form isn't connected to email yet." },
      { status: 503 }
    );
  }

  const port = Number(process.env.SMTP_PORT || 465);
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  const kind = meeting ? `${meeting.title} (${meeting.duration})` : "General message";
  const subject = meeting ? `Meeting request: ${kind} — ${name}` : `New message from ${name}`;
  const when = [date, time].filter(Boolean).join(" at ") || "Not specified";

  const rows: [string, string][] = [
    ["Type", kind],
    ["Name", name],
    ["Email", email],
    ["Preferred time", when],
    ["Visitor timezone", timezone || "Unknown"],
  ];

  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${message}\n\n— Sent from your portfolio. Reply to this email to answer ${name} directly.`;
  const html = `
  <div style="font-family:-apple-system,Segoe UI,Helvetica,Arial,sans-serif;max-width:560px;margin:0 auto;color:#0f172a">
    <p style="font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#2563eb;margin:0 0 8px">Portfolio · ${escapeHtml(kind)}</p>
    <h2 style="font-family:Georgia,serif;font-weight:400;font-size:26px;margin:0 0 20px">${escapeHtml(subject)}</h2>
    <table style="width:100%;border-collapse:collapse;font-size:14px">
      ${rows
        .map(
          ([k, v]) =>
            `<tr><td style="padding:8px 0;border-bottom:1px solid #eee;color:#475569;width:140px">${k}</td><td style="padding:8px 0;border-bottom:1px solid #eee">${escapeHtml(v)}</td></tr>`
        )
        .join("")}
    </table>
    <div style="margin-top:20px;padding:16px;background:#f1f5f9;border-radius:12px;font-size:15px;line-height:1.6;white-space:pre-wrap">${escapeHtml(message)}</div>
    <p style="margin-top:20px;font-size:12px;color:#475569">Hit reply to answer ${escapeHtml(name)} directly.</p>
  </div>`;

  try {
    await transporter.sendMail({
      from: `"${site.name} · Portfolio" <${user}>`,
      to: process.env.CONTACT_TO || site.email,
      replyTo: { name, address: email },
      subject,
      text,
      html,
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] Failed to send email:", err);
    return NextResponse.json(
      { error: "send_failed", message: "Your message couldn't be sent right now." },
      { status: 502 }
    );
  }
}
