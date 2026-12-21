"use client";

import { useState } from "react";

/** "Copy WeChat ID". Without JavaScript the ID stays visible and selectable above the button. */
export function CopyButton({ text, label, done }: { text: string; label: string; done: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 2500);
        } catch {
          setCopied(false);
        }
      }}
      className="mt-auto min-h-[52px] w-full cursor-pointer rounded-pill border border-line-strong bg-white px-4 py-3 text-[17px] font-semibold text-ink hover:border-stone-light"
    >
      <span aria-live="polite">{copied ? done : label}</span>
    </button>
  );
}
