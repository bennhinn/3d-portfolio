import { NextResponse } from "next/server";

export const runtime = "nodejs";

const answer = (body: object, status = 200) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");
const line = (value: unknown) => text(value).replace(/\s+/g, " ");
const later = "That didn’t send. Your message is still here, so please try again in a while.";

/* A gentle brake: five messages in ten minutes from one place. It lives in memory, so it only slows a flood down. */
const seen = new Map<string, number[]>();
function tooMany(who: string) {
  const now = Date.now();
  const recent = (seen.get(who) ?? []).filter((t) => now - t < 600_000);
  if (seen.size > 500) seen.clear();
  seen.set(who, [...recent, now]);
  return recent.length >= 5;
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (origin && URL.canParse(origin) && new URL(origin).host !== host) return answer({ error: later }, 403);
  if (!request.headers.get("content-type")?.startsWith("application/json")) return answer({ error: later }, 415);

  const raw = await request.text();
  if (raw.length > 6000) return answer({ error: "That message is too long. Please shorten it a little." }, 413);
  let form: Record<string, unknown>;
  try {
    form = Object(JSON.parse(raw));
  } catch {
    return answer({ error: later }, 400);
  }

  if (text(form.website)) return answer({ ok: true }); // only a robot fills in the hidden field

  const name = line(form.name);
  const email = line(form.email);
  const message = text(form.message);
  if (!name || name.length > 100) return answer({ error: "Please add your name." }, 400);
  if (email.length > 254 || !/^[^\s@<>,]+@[^\s@<>,]+\.[^\s@<>,]+$/.test(email))
    return answer({ error: "Please check your email address." }, 400);
  if (!message) return answer({ error: "Please write a message first." }, 400);
  if (message.length > 3000) return answer({ error: "That message is too long. Please shorten it a little." }, 400);

  const { RESEND_API_KEY: key, CONTACT_TO_EMAIL: to, CONTACT_FROM_EMAIL: from } = process.env;
  if (!key || !to) {
    console.error("Contact form: set RESEND_API_KEY and CONTACT_TO_EMAIL to receive messages.");
    return answer({ error: "Messages aren’t connected yet. Please find me on LinkedIn for now." }, 503);
  }
  if (tooMany(request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown"))
    return answer({ error: "That’s a few messages in a row. Please try again in ten minutes." }, 429);

  try {
    const sent = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: from || "Portfolio <onboarding@resend.dev>",
        to: [to],
        reply_to: email,
        subject: `Portfolio message from ${name}`,
        text: `${message}\n\n${name}\n${email}`,
      }),
      signal: AbortSignal.timeout(15000),
    });
    if (sent.ok) return answer({ ok: true });
    console.error("Contact form: Resend answered", sent.status);
  } catch (error) {
    console.error("Contact form: Resend could not be reached", error);
  }
  return answer({ error: later }, 502);
}
