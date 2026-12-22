import { z } from "zod";
import { IAM, MARKETS, MAX_RESUME_BYTES, PLANS, REPLY, RESUME_EXT, STUDENTS_PER_MONTH } from "./lead-constants";

export * from "./lead-constants";


const text = (max: number) => z.string().trim().max(max);
const required = (max: number, msg: string) => z.string().trim().min(1, msg).max(max);

const common = {
  page: text(200).default(""),
  startedAt: z.coerce.number().int().nonnegative(),
  /** honeypot: must stay empty */
  website: text(500).default(""),
  consent: z.literal("yes", { message: "Please agree to the privacy policy." }),
};

export const leadSchema = z.object({
  form: z.literal("lead"),
  name: required(100, "Please enter your name."),
  contact: required(200, "Please enter your WhatsApp number, WeChat ID or email."),
  iam: z.enum(IAM),
  market: z.enum(MARKETS),
  /** "" = not sure yet */
  plan: z.union([z.enum(PLANS), z.literal("")]).default(""),
  /** Only asked for a group plan. */
  groupMembers: text(300).default(""),
  roles: text(500).default(""),
  reply: z.enum(REPLY),
  ...common,
});

export const partnerSchema = z.object({
  form: z.literal("partner"),
  agency: required(150, "Please enter your agency name."),
  name: required(100, "Please enter your name."),
  contact: required(200, "Please enter your WhatsApp number, WeChat ID or email."),
  students: z.enum(STUDENTS_PER_MONTH),
  message: text(3000).default(""),
  ...common,
});

export type Lead = z.infer<typeof leadSchema>;
export type Partner = z.infer<typeof partnerSchema>;

/** Checks the résumé by extension, size and file signature (PDF, DOC, DOCX). */
export async function checkResume(file: File): Promise<string | null> {
  const name = file.name.toLowerCase();
  if (!RESUME_EXT.some((e) => name.endsWith(e))) return "The résumé must be a PDF, DOC or DOCX file.";
  if (file.size > MAX_RESUME_BYTES) return "The résumé must be 5 MB or smaller.";
  if (file.size === 0) return "The résumé file is empty.";
  const head = new Uint8Array(await file.slice(0, 8).arrayBuffer());
  const hex = Array.from(head, (b) => b.toString(16).padStart(2, "0")).join("");
  const ok =
    (name.endsWith(".pdf") && hex.startsWith("25504446")) || // %PDF
    (name.endsWith(".doc") && hex.startsWith("d0cf11e0")) || // OLE2
    (name.endsWith(".docx") && hex.startsWith("504b0304")); // ZIP
  return ok ? null : "That file doesn't look like a PDF or Word document.";
}

/** Which channel to name in the partner-form thank-you message. */
export function guessChannel(contact: string): (typeof REPLY)[number] {
  if (contact.includes("@")) return "Email";
  if (/^\+?[\d\s()-]{7,}$/.test(contact.trim())) return "WhatsApp";
  return "WeChat";
}
