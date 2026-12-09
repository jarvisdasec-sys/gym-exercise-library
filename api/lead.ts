import type { IncomingMessage, ServerResponse } from "node:http";

// Email-only lead notifications. Nothing is stored: each valid submission is
// forwarded to the BTB inbox via Resend. Configure on Vercel:
// RESEND_API_KEY, BTB_LEADS_TO, BTB_LEADS_FROM (a sender on a Resend-verified domain).

const KINDS: Record<string, string> = {
  "starter-pdf": "7-day starter plan (email optional)",
  "plus-waitlist": "BTB Plus waitlist",
};
const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,253}\.[^\s@]{2,}$/;
const MAX_BODY = 4096;

function send(res: ServerResponse, status: number, body: unknown) {
  res
    .writeHead(status, {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    })
    .end(JSON.stringify(body));
}

async function readBody(req: IncomingMessage & { body?: unknown }): Promise<string> {
  if (typeof req.body === "string") return req.body;
  if (req.body && typeof req.body === "object") return JSON.stringify(req.body);
  let size = 0;
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    size += (chunk as Buffer).length;
    if (size > MAX_BODY) throw new Error("too-large");
    chunks.push(chunk as Buffer);
  }
  return Buffer.concat(chunks).toString("utf8");
}

export default async function lead(
  req: IncomingMessage & { body?: unknown },
  res: ServerResponse
) {
  if (req.method !== "POST") {
    res.writeHead(405, { Allow: "POST", "Cache-Control": "no-store" }).end();
    return;
  }

  let data: { kind?: unknown; email?: unknown; website?: unknown };
  try {
    data = JSON.parse(await readBody(req));
  } catch (error) {
    send(res, 400, {
      ok: false,
      error: error instanceof Error && error.message === "too-large" ? "Request too large." : "Invalid request.",
    });
    return;
  }

  // Honeypot: real users never fill the hidden "website" field.
  if (typeof data.website === "string" && data.website.trim() !== "") {
    send(res, 200, { ok: true });
    return;
  }

  const kind = typeof data.kind === "string" ? KINDS[data.kind] : undefined;
  const email = typeof data.email === "string" ? data.email.trim().slice(0, 254) : "";
  if (!kind) {
    send(res, 400, { ok: false, error: "Unknown signup type." });
    return;
  }
  if (!EMAIL_RE.test(email)) {
    send(res, 400, { ok: false, error: "Enter a valid email address." });
    return;
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.BTB_LEADS_TO;
  const from = process.env.BTB_LEADS_FROM;
  if (!apiKey || !to || !from) {
    send(res, 503, { ok: false, error: "Sign-up is temporarily unavailable. Please try again later." });
    return;
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: `BTB Leads <${from}>`,
        to: to.split(",").map((value) => value.trim()).filter(Boolean),
        reply_to: email,
        subject: `BTB lead: ${kind}`,
        text: `Type: ${kind}\nEmail: ${email}\nTime: ${new Date().toISOString()}`,
      }),
    });
    if (!response.ok) throw new Error(`Resend ${response.status}`);
    send(res, 200, { ok: true });
  } catch {
    send(res, 502, { ok: false, error: "We could not record your email right now. Please try again." });
  }
}
