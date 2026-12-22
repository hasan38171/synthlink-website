"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import { IAM, isGroupPlan, marketFromSearch, MARKETS, MAX_RESUME_BYTES, PLAN_ZH, planFromSearch, PLANS, REPLY, RESUME_EXT, STUDENTS_PER_MONTH } from "@/lib/lead-constants";
import { WeChatIcon, WhatsAppIcon } from "./icons";
import { SmartLink, cx } from "./ui";

type Contact = { whatsapp: string; wechatHref: string };
type State = { status: "idle" | "sending" } | { status: "sent"; name: string; channel: string } | { status: "failed" };

const field = "flex flex-col gap-1.5 text-[15px] font-semibold";
const input =
  "w-full rounded-input border border-mint-line bg-white p-[13px] text-base font-normal text-ink aria-[invalid=true]:border-error-red";
const errorText = "text-sm font-medium text-error-red";

/** Hidden field holding the time the form appeared (anti-spam: too-fast submits are dropped). */
function StartedAt() {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (ref.current) ref.current.value = String(Date.now());
  }, []);
  return <input ref={ref} type="hidden" name="startedAt" defaultValue="0" />;
}

function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}

function ChatLinks({ contact }: { contact: Contact }) {
  if (!contact.whatsapp && !contact.wechatHref) return null;
  const btn = "inline-flex min-h-[48px] items-center gap-2 rounded-pill border border-line-strong bg-white px-5 font-semibold text-ink no-underline hover:text-ink";
  return (
    <div className="flex flex-wrap gap-3">
      {contact.whatsapp ? (
        <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className={btn}>
          <WhatsAppIcon size={20} />
          WhatsApp
        </a>
      ) : null}
      {contact.wechatHref ? (
        <SmartLink href={contact.wechatHref} className={btn}>
          <WeChatIcon size={20} />
          WeChat
        </SmartLink>
      ) : null}
    </div>
  );
}

function Outcome({ state, contact, formRef }: { state: State; contact: Contact; formRef: React.RefObject<HTMLDivElement | null> }) {
  if (state.status === "sent") {
    return (
      <div ref={formRef} tabIndex={-1} role="status" className="flex flex-col gap-4 rounded-card bg-white p-[26px] outline-none">
        <p className="font-heading text-2xl font-bold">
          {state.channel ? `Thanks, ${state.name}. We'll reply on ${state.channel}.` : `Thanks, ${state.name}. We'll reply soon.`}
        </p>
        <ChatLinks contact={contact} />
      </div>
    );
  }
  return (
    <div ref={formRef} tabIndex={-1} role="alert" className="flex flex-col gap-4 rounded-card border border-error-red bg-white p-[26px] outline-none">
      <p className="text-lg font-semibold">Sorry, that didn&apos;t send. Please message us on WhatsApp or WeChat.</p>
      <ChatLinks contact={contact} />
    </div>
  );
}

async function send(form: HTMLFormElement): Promise<{ ok: boolean; name?: string; channel?: string; fields?: Record<string, string> }> {
  try {
    const res = await fetch("/api/lead", { method: "POST", body: new FormData(form) });
    const data = await res.json().catch(() => ({ ok: false }));
    return data;
  } catch {
    return { ok: false };
  }
}

function Consent({ error }: { error?: string }) {
  return (
    <div className="col-span-full flex flex-col gap-1">
      <label className="flex items-start gap-2.5 text-[15px] leading-normal">
        <input type="checkbox" name="consent" value="yes" required aria-invalid={!!error} className="mt-1 h-5 w-5 shrink-0 accent-green" />
        <span>
          I agree to the <Link href="/privacy">privacy policy</Link> and to SynthLink contacting me about my request.
        </span>
      </label>
      {error ? <span className={errorText}>{error}</span> : null}
    </div>
  );
}

function Submit({ sending, children }: { sending: boolean; children: ReactNode }) {
  return (
    <button
      type="submit"
      disabled={sending}
      className="col-span-full min-h-[52px] cursor-pointer justify-self-start rounded-pill border-0 bg-green px-7 text-[17px] font-semibold text-white hover:bg-green-hover disabled:cursor-wait disabled:opacity-70"
    >
      {sending ? "Sending…" : children}
    </button>
  );
}

function useSubmit(validate?: (f: HTMLFormElement) => Record<string, string>) {
  const [state, setState] = useState<State>({ status: "idle" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const outcomeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.status === "sent" || state.status === "failed") outcomeRef.current?.focus();
  }, [state.status]);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formEl = e.currentTarget;
    const local = validate?.(formEl) ?? {};
    setErrors(local);
    if (Object.keys(local).length) return;
    setState({ status: "sending" });
    const r = await send(formEl);
    if (r.ok) setState({ status: "sent", name: r.name ?? "", channel: r.channel ?? "" });
    else if (r.fields && Object.keys(r.fields).length) {
      setErrors(r.fields);
      setState({ status: "idle" });
    } else setState({ status: "failed" });
  };
  return { state, errors, onSubmit, outcomeRef };
}

const noSubscribe = () => () => {};

/** "Market" choice; the Hong Kong price cards open the form with ?market=hk. */
function MarketField() {
  const fromUrl = useSyncExternalStore(noSubscribe, () => marketFromSearch(window.location.search), () => MARKETS[0]);
  const [chosen, setChosen] = useState<string | null>(null);
  return (
    <label className={field}>
      Market
      <select name="market" value={chosen ?? fromUrl} onChange={(e) => setChosen(e.target.value)} className={input}>
        {MARKETS.map((v) => (
          <option key={v}>{v}</option>
        ))}
      </select>
    </label>
  );
}

/**
 * "Plan" choice, plus the group members' names for a group plan. The pricing buttons open
 * /contact?plan=…, read here in the browser so that the page itself stays static.
 * Labels are in both languages: the Chinese home sends its visitors to this form too.
 */
function PlanFields({ errors }: { errors: Record<string, string> }) {
  const fromUrl = useSyncExternalStore(noSubscribe, () => planFromSearch(window.location.search), () => "");
  const [chosen, setChosen] = useState<string | null>(null);
  const plan = chosen ?? fromUrl;
  return (
    <>
      <label className={field}>
        <span>
          Plan · <span lang="zh-Hans">方案</span>
        </span>
        <select name="plan" value={plan} onChange={(e) => setChosen(e.target.value)} className={input}>
          <option value="">Not sure yet · 还没决定</option>
          {PLANS.map((v) => (
            <option key={v} value={v}>
              {v} · {PLAN_ZH[v]}
            </option>
          ))}
        </select>
      </label>
      {isGroupPlan(plan) ? (
        <label className={field}>
          <span>
            Your group members&apos; names or WeChat IDs · <span lang="zh-Hans">队友姓名或微信号</span>
          </span>
          <input name="groupMembers" type="text" maxLength={300} aria-invalid={!!errors.groupMembers} className={input} />
          {errors.groupMembers ? <span className={errorText}>{errors.groupMembers}</span> : null}
        </label>
      ) : null}
    </>
  );
}

/** "Get 5 free sample positions" (/contact#start). */
export function LeadForm({ contact, page }: { contact: Contact; page: string }) {
  const { state, errors, onSubmit, outcomeRef } = useSubmit((f): Record<string, string> => {
    const file = (f.elements.namedItem("resume") as HTMLInputElement | null)?.files?.[0];
    if (!file) return {};
    if (!RESUME_EXT.some((x) => file.name.toLowerCase().endsWith(x))) return { resume: "The résumé must be a PDF, DOC or DOCX file." };
    if (file.size > MAX_RESUME_BYTES) return { resume: "The résumé must be 5 MB or smaller." };
    return {};
  });
  if (state.status === "sent" || state.status === "failed") return <Outcome state={state} contact={contact} formRef={outcomeRef} />;

  return (
    <form onSubmit={onSubmit} noValidate={false} className="relative grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-3.5" encType="multipart/form-data">
      <input type="hidden" name="form" value="lead" />
      <input type="hidden" name="page" value={page} />
      <StartedAt />
      <Honeypot />
      <label className={field}>
        Name
        <input name="name" type="text" required maxLength={100} autoComplete="name" aria-invalid={!!errors.name} className={input} />
        {errors.name ? <span className={errorText}>{errors.name}</span> : null}
      </label>
      <label className={field}>
        WhatsApp number, WeChat ID or email
        <input name="contact" type="text" required maxLength={200} aria-invalid={!!errors.contact} className={input} />
        {errors.contact ? <span className={errorText}>{errors.contact}</span> : null}
      </label>
      <label className={field}>
        I am a
        <select name="iam" defaultValue="Student" className={input}>
          {IAM.map((v) => (
            <option key={v}>{v}</option>
          ))}
        </select>
      </label>
      <MarketField />
      <PlanFields errors={errors} />
      <label className={field}>
        Target roles
        <input name="roles" type="text" maxLength={500} aria-invalid={!!errors.roles} className={input} />
      </label>
      <label className={field}>
        Résumé (PDF or Word)
        <input
          name="resume"
          type="file"
          accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          aria-invalid={!!errors.resume}
          aria-describedby="resume-hint"
          className={cx(input, "p-2.5 text-[15px]")}
        />
        <span id="resume-hint" className="text-[13px] font-normal text-stone">
          PDF, DOC or DOCX, up to 5 MB
        </span>
        {errors.resume ? <span className={errorText}>{errors.resume}</span> : null}
      </label>
      <fieldset className="col-span-full m-0 flex flex-wrap items-center gap-x-[22px] gap-y-2.5 border-0 p-0 text-base">
        <legend className="mb-2 p-0 text-[15px] font-semibold">Reply to me on</legend>
        {REPLY.map((v, i) => (
          <label key={v} className="flex min-h-[44px] items-center gap-2">
            <input type="radio" name="reply" value={v} defaultChecked={i === 0} className="h-5 w-5 accent-green" />
            {v}
          </label>
        ))}
      </fieldset>
      <Consent error={errors.consent} />
      <Submit sending={state.status === "sending"}>Send my résumé</Submit>
    </form>
  );
}

/** "Become a partner" (/agencies#partner-form). */
export function PartnerForm({ contact, page }: { contact: Contact; page: string }) {
  const { state, errors, onSubmit, outcomeRef } = useSubmit();
  if (state.status === "sent" || state.status === "failed") return <Outcome state={state} contact={contact} formRef={outcomeRef} />;

  return (
    <form onSubmit={onSubmit} className="relative grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-3.5">
      <input type="hidden" name="form" value="partner" />
      <input type="hidden" name="page" value={page} />
      <StartedAt />
      <Honeypot />
      <label className={field}>
        Agency name
        <input name="agency" type="text" required maxLength={150} autoComplete="organization" aria-invalid={!!errors.agency} className={input} />
        {errors.agency ? <span className={errorText}>{errors.agency}</span> : null}
      </label>
      <label className={field}>
        Your name
        <input name="name" type="text" required maxLength={100} autoComplete="name" aria-invalid={!!errors.name} className={input} />
        {errors.name ? <span className={errorText}>{errors.name}</span> : null}
      </label>
      <label className={field}>
        WhatsApp, WeChat ID or email
        <input name="contact" type="text" required maxLength={200} aria-invalid={!!errors.contact} className={input} />
        {errors.contact ? <span className={errorText}>{errors.contact}</span> : null}
      </label>
      <label className={field}>
        Students per month
        <select name="students" defaultValue={STUDENTS_PER_MONTH[0]} className={input}>
          {STUDENTS_PER_MONTH.map((v) => (
            <option key={v}>{v}</option>
          ))}
        </select>
      </label>
      <label className={cx(field, "col-span-full")}>
        Anything we should know
        <textarea name="message" rows={3} maxLength={3000} className={cx(input, "font-[inherit]")} />
      </label>
      <Consent error={errors.consent} />
      <Submit sending={state.status === "sending"}>Send</Submit>
    </form>
  );
}
