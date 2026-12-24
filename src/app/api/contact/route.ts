import { NextResponse } from "next/server";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  website?: unknown;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "invalid request body." },
      { status: 400 },
    );
  }

  // Silently accept honeypot submissions to avoid tipping off bots
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || name.length > 120) {
    return NextResponse.json(
      { ok: false, error: "please enter your name." },
      { status: 400 },
    );
  }

  if (!EMAIL_RE.test(email) || email.length > 160) {
    return NextResponse.json(
      { ok: false, error: "please enter a valid email address." },
      { status: 400 },
    );
  }

  if (!message || message.length > 2000) {
    return NextResponse.json(
      { ok: false, error: "please include a short message." },
      { status: 400 },
    );
  }

  // TODO: Wire your preferred delivery provider (e.g. Resend, Postmark, or Linear)
  // using server-side Sensitive env vars before going live.
  return NextResponse.json({ ok: true });
}
