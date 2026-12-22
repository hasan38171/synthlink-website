import { config } from "@/lib/config";
import type { Locale } from "@/lib/i18n";

/** Shown next to the live progress link: "Prefer an account? Student log in." */
export function LoginHint({ locale = "en" }: { locale?: Locale }) {
  if (!config.studentLoginUrl) return null;
  const zh = locale === "zh";
  return (
    <p className="text-[15px] text-stone">
      {zh ? "想用账号查看？" : "Prefer an account? "}
      <a href={config.studentLoginUrl} target="_blank" rel="noopener noreferrer">
        {zh ? "学员登录" : "Student log in"}
      </a>
      {zh ? "。" : "."}
    </p>
  );
}
