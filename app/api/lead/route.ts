import { NextResponse } from "next/server";
import { checkResume, guessChannel, isGroupPlan, leadSchema, MIN_FILL_MS, partnerSchema, type Lead, type Partner } from "@/lib/lead";

/**
 * POST /api/lead — "Get 5 free sample positions" and "Become a partner".
 * v1 delivery: one email to LEADS_TO_EMAIL through Resend (or any service with
 * the same API via EMAIL_API_URL). Nothing is stored and no personal data is logged.
 */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Result = { ok: true; name: string; channel: string } | { ok: false; error: string; fields?: Record<string, string> };

const json = (body: Result, status = 200) => NextResponse.json(body, { status });

function times(now: Date) {
  const fmt = (timeZone: string) =>
    new Intl.DateTimeFormat("en-GB", { timeZone, dateStyle: "medium", timeStyle: "short", hourCycle: "h23" }).format(now);
  return { utc: `${fmt("UTC")} UTC`, karachi: `${fmt("Asia/Karachi")} (Asia/Karachi)` };
}

function emailFor(data: Lead | Partner, now: Date) {
  const t = times(now);
  if (data.form === "lead") {
    return {
      subject: `New lead: ${data.iam} · ${data.market} · ${data.name}`,
      lines: [
        "Form: Get 5 free sample positions",
        `Name: ${data.name}`,
        `WhatsApp number, WeChat ID or email: ${data.contact}`,
        `I am a: ${data.iam}`,
        `Market: ${data.market}`,
        `Plan: ${data.plan || "Not sure yet"}`,
        ...(isGroupPlan(data.plan) ? [`Group members: ${data.groupMembers || "—"}`] : []),
        `Target roles: ${data.roles || "—"}`,
        `Reply to me on: ${data.reply}`,
        `Consent: agreed to the privacy policy and to be contacted`,
        `Page: ${data.page || "—"}`,
        `Time: ${t.utc} · ${t.karachi}`,
      ],
    };
  }
  return {
    subject: `New lead: Agency · Partner · ${data.name}`,
    lines: [
      "Form: Become a partner",
      `Agency name: ${data.agency}`,
      `Name: ${data.name}`,
      `WhatsApp, WeChat ID or email: ${data.contact}`,
      `Students per month: ${data.students}`,
      `Anything we should know: ${data.message || "—"}`,
      `Consent: agreed to the privacy policy and to be contacted`,
      `Page: ${data.page || "—"}`,
      `Time: ${t.utc} · ${t.karachi}`,
    ],
  };
}

export async function POST(req: Request) {
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return json({ ok: false, error: "bad_request" }, 400);
  }

  const raw = Object.fromEntries([...form.entries()].filter(([, v]) => typeof v === "string"));
  const schema = raw.form === "partner" ? partnerSchema : leadSchema;
  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const issue of parsed.error.issues) fields[String(issue.path[0])] ||= issue.message;
    return json({ ok: false, error: "invalid", fields }, 422);
  }
  const data = parsed.data;

  // Spam: honeypot filled, or sent less than 3 s after the form appeared. Pretend it worked.
  const now = new Date();
  if (data.website || now.getTime() - data.startedAt < MIN_FILL_MS) {
    return json({ ok: true, name: data.name, channel: "" });
  }

  let resume: File | null = null;
  if (data.form === "lead") {
    const f = form.get("resume");
    if (f instanceof File && f.size > 0) {
      const problem = await checkResume(f);
      if (problem) return json({ ok: false, error: "invalid", fields: { resume: problem } }, 422);
      resume = f;
    }
  }

  const apiKey = process.env.EMAIL_API_KEY;
  const from = process.env.LEADS_FROM_EMAIL;
  const to = process.env.LEADS_TO_EMAIL;
  if (!apiKey || !from || !to) return json({ ok: false, error: "not_configured" }, 503);

  const { subject, lines } = emailFor(data, now);
  const body: Record<string, unknown> = {
    from,
    to: to.split(",").map((s) => s.trim()).filter(Boolean),
    subject,
    text: lines.join("\n") + (resume ? `\nRésumé: attached (${resume.name})` : "\nRésumé: not attached"),
  };
  if (data.contact.includes("@")) body.reply_to = data.contact;
  if (resume) {
    body.attachments = [{ filename: resume.name, content: Buffer.from(await resume.arrayBuffer()).toString("base64") }];
  }

  try {
    const res = await fetch(process.env.EMAIL_API_URL || "https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      console.error(`lead email failed: HTTP ${res.status}`); // status only, never the content
      return json({ ok: false, error: "send_failed" }, 502);
    }
  } catch {
    console.error("lead email failed: network error");
    return json({ ok: false, error: "send_failed" }, 502);
  }

  const channel = data.form === "lead" ? data.reply : guessChannel(data.contact);
  return json({ ok: true, name: data.name, channel });
}
