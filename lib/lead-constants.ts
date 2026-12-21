/** Form options and limits, shared by the forms (client) and /api/lead (server). */
export const MAX_RESUME_BYTES = 5 * 1024 * 1024;
export const MIN_FILL_MS = 3000;
export const RESUME_EXT = [".pdf", ".doc", ".docx"] as const;

export const IAM = ["Student", "Parent", "Agency"] as const;
export const MARKETS = ["United States", "Hong Kong", "Other"] as const;
export const REPLY = ["WhatsApp", "WeChat", "Email"] as const;
export const STUDENTS_PER_MONTH = ["1–5", "6–20", "21–50", "50+"] as const;
