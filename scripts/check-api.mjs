/**
 * Exercises POST /api/lead against `next start`, with a local mock in place of the email API
 * (EMAIL_API_URL). Fake data only. Run after `npm run build`.
 *   - valid lead and partner forms send one email each, with the right subject, body and attachment
 *   - the plan and the group members are in the email; an unknown plan is refused
 *   - missing fields come back as 422 with a message per field
 *   - honeypot filled / sent too fast: answered "ok", nothing sent
 *   - a résumé that is not really a PDF is refused
 *   - email env vars missing: 503, nothing sent
 */
import { spawn } from "node:child_process";
import http from "node:http";
import path from "node:path";

const ROOT = process.cwd();
const errors = [];
const fail = (m) => errors.push(m);
const sent = [];

const mock = http.createServer((req, res) => {
  let b = "";
  req.on("data", (c) => (b += c));
  req.on("end", () => {
    sent.push({ auth: req.headers.authorization, body: JSON.parse(b) });
    res.writeHead(200, { "content-type": "application/json" }).end('{"id":"test"}');
  });
});
await new Promise((r) => mock.listen(3996, "127.0.0.1", r));

function start(port, env) {
  return spawn(process.execPath, [path.join(ROOT, "node_modules/next/dist/bin/next"), "start", "-p", String(port)], {
    cwd: ROOT,
    env: { ...process.env, ...env },
    stdio: ["ignore", "pipe", "inherit"],
  });
}
async function ready(base) {
  for (let i = 0; i < 120; i++) {
    try {
      if ((await fetch(base + "/robots.txt")).ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`server at ${base} did not start`);
}

const old = Date.now() - 60_000;
const lead = (extra = {}) => {
  const f = new FormData();
  const v = { form: "lead", name: "Test Person", contact: "test@example.com", iam: "Student", market: "Hong Kong", roles: "Data Analyst", reply: "Email", consent: "yes", page: "/contact", startedAt: String(old), website: "", ...extra };
  for (const [k, x] of Object.entries(v)) if (x !== undefined) f.append(k, x);
  return f;
};
const pdf = () => new File([Buffer.from("%PDF-1.4\n% test file\n")], "cv.pdf", { type: "application/pdf" });

const env = { EMAIL_API_KEY: "test-key", LEADS_FROM_EMAIL: "SynthLink <leads@example.com>", LEADS_TO_EMAIL: "inbox@example.com", EMAIL_API_URL: "http://127.0.0.1:3996/emails" };
const a = start(3995, env);
const b = start(3994, {});
try {
  await ready("http://127.0.0.1:3995");
  await ready("http://127.0.0.1:3994");
  const post = async (port, form) => {
    const r = await fetch(`http://127.0.0.1:${port}/api/lead`, { method: "POST", body: form });
    return { status: r.status, body: await r.json() };
  };

  // valid lead with résumé
  let f = lead();
  f.append("resume", pdf());
  let r = await post(3995, f);
  if (r.status !== 200 || !r.body.ok || r.body.channel !== "Email") fail(`valid lead: got ${r.status} ${JSON.stringify(r.body)}`);
  const e = sent.at(-1)?.body;
  if (!e) fail("valid lead: no email sent");
  else {
    if (sent.at(-1).auth !== "Bearer test-key") fail("valid lead: API key not sent as Bearer");
    if (e.subject !== "New lead: Student · Hong Kong · Test Person") fail(`valid lead: subject "${e.subject}"`);
    if (e.reply_to !== "test@example.com") fail("valid lead: reply_to not set to the email given");
    for (const s of ["Name: Test Person", "Data Analyst", "Page: /contact", "Asia/Karachi", "Résumé: attached (cv.pdf)"]) if (!e.text.includes(s)) fail(`valid lead: body missing "${s}"`);
    if (e.attachments?.[0]?.filename !== "cv.pdf" || Buffer.from(e.attachments[0].content, "base64").toString().slice(0, 4) !== "%PDF") fail("valid lead: résumé not attached");
  }

  // plan and group members
  r = await post(3995, lead({ plan: "Standard with friends (2 or 3 students)", groupMembers: "Test Friend" }));
  if (r.status !== 200 || !sent.at(-1).body.text.includes("Plan: Standard with friends (2 or 3 students)\nGroup members: Test Friend")) fail("group lead: plan or group members missing in the email");
  r = await post(3995, lead({ plan: "Precision", groupMembers: "Test Friend" }));
  if (r.status !== 200 || !sent.at(-1).body.text.includes("Plan: Precision") || sent.at(-1).body.text.includes("Group members")) fail("single lead: should list the plan and no group members");
  r = await post(3995, lead({ plan: "Something else" }));
  if (r.status !== 422 || !r.body.fields?.plan) fail(`unknown plan: got ${r.status}`);

  // partner
  const p = new FormData();
  for (const [k, x] of Object.entries({ form: "partner", agency: "Test Agency", name: "Test Partner", contact: "+85200000000", students: "6–20", message: "", consent: "yes", startedAt: String(old) })) p.append(k, x);
  const before = sent.length;
  r = await post(3995, p);
  if (r.status !== 200 || r.body.channel !== "WhatsApp") fail(`partner: got ${r.status} ${JSON.stringify(r.body)}`);
  if (sent.length !== before + 1 || sent.at(-1).body.subject !== "New lead: Agency · Partner · Test Partner") fail(`partner: subject "${sent.at(-1)?.body.subject}"`);

  // missing fields
  r = await post(3995, lead({ name: "", consent: undefined }));
  if (r.status !== 422 || !r.body.fields?.name || !r.body.fields?.consent) fail(`missing fields: got ${r.status} ${JSON.stringify(r.body)}`);

  // spam
  const n = sent.length;
  r = await post(3995, lead({ website: "http://spam.example" }));
  if (r.status !== 200 || !r.body.ok) fail("honeypot: should answer ok");
  r = await post(3995, lead({ startedAt: String(Date.now()) }));
  if (r.status !== 200 || !r.body.ok) fail("too fast: should answer ok");
  if (sent.length !== n) fail("spam: an email was sent");

  // fake résumé
  f = lead();
  f.append("resume", new File(["not a pdf"], "cv.pdf"));
  r = await post(3995, f);
  if (r.status !== 422 || !r.body.fields?.resume) fail(`fake résumé: got ${r.status}`);
  if (sent.length !== n) fail("fake résumé: an email was sent");

  // not configured
  r = await post(3994, lead());
  if (r.status !== 503 || r.body.error !== "not_configured") fail(`no email env: got ${r.status} ${JSON.stringify(r.body)}`);
  if (sent.length !== n) fail("no email env: an email was sent");
} catch (err) {
  fail(String(err));
} finally {
  a.kill("SIGTERM");
  b.kill("SIGTERM");
  mock.close();
}

if (errors.length) {
  console.error(`check:api failed (${errors.length}):\n- ` + errors.join("\n- "));
  process.exit(1);
}
console.log("check:api passed (lead, partner, validation, spam, résumé signature, not configured).");
