import { NextResponse } from "next/server";
import { Resend } from "resend";
import { portfolio } from "@/data";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const hits = new Map<string, { n: number; reset: number }>(); // best-effort limiter (per server instance)
const MAX_PER_HOUR = 5;

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
const fail = (status: number, error: string) => NextResponse.json({ error }, { status });

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return fail(400, "Invalid request."); }

  // Spam protection: honeypot + minimum fill time + rate limit
  if (typeof body.website === "string" && body.website.trim()) return NextResponse.json({ ok: true });
  if (!Number(body.startedAt) || Date.now() - Number(body.startedAt) < 2500) return fail(400, "Please take a moment to fill in the form.");

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const now = Date.now();
  const rec = hits.get(ip);
  if (rec && rec.reset > now) { if (rec.n >= MAX_PER_HOUR) return fail(429, "Too many messages. Please try again later."); rec.n++; }
  else hits.set(ip, { n: 1, reset: now + 3_600_000 });

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const projectType = String(body.projectType ?? "").trim();
  const message = String(body.message ?? "").trim();

  if (!name || name.length > 100) return fail(422, "Enter your name.");
  if (!EMAIL_RE.test(email) || email.length > 200) return fail(422, "Enter a valid email address.");
  if (!portfolio.contact.form.projectTypes.includes(projectType)) return fail(422, "Choose a project type.");
  if (message.length < 10 || message.length > 4000) return fail(422, "Message must be between 10 and 4000 characters.");

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) return fail(503, "Contact form isn't configured yet. Please email me directly.");

  try {
    const { error } = await new Resend(apiKey).emails.send({
      from: process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>",
      to, replyTo: email,
      subject: `New portfolio message: ${projectType}`,
      html: `<p><b>Name:</b> ${esc(name)}</p><p><b>Email:</b> ${esc(email)}</p><p><b>Project type:</b> ${esc(projectType)}</p><p style="white-space:pre-wrap">${esc(message)}</p>`,
    });
    if (error) return fail(502, "The message couldn't be sent. Please try again later.");
    return NextResponse.json({ ok: true });
  } catch {
    return fail(502, "The message couldn't be sent. Please try again later.");
  }
}
