import Link from "next/link";
import type { FaqItem } from "@/content/faq";

export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <>
      {items.map((it) => (
        <details key={it.id} className="rounded-2xl border border-line px-[22px]">
          <summary className="min-h-[44px] py-5 text-lg font-semibold">{it.q}</summary>
          <p className="mb-5 text-[17px] leading-[1.6] text-text-2">{it.a}</p>
          {it.link ? (
            <p className="-mt-2 mb-5">
              <Link href={it.link.href} className="font-semibold no-underline">
                {it.link.label}
              </Link>
            </p>
          ) : null}
        </details>
      ))}
    </>
  );
}
