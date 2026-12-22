import type { ReactNode } from "react";
import { cx } from "./ui";

/** Small capitals label in Geist Mono (step names, pills, captions). */
export function MonoLabel({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cx("font-mono text-xs tracking-[0.08em] uppercase", className)}>{children}</span>;
}

export function MonoPill({ children, solid }: { children: ReactNode; solid?: boolean }) {
  return (
    <span
      className={cx(
        "shrink-0 rounded-pill border px-2.5 py-1 font-mono text-[11px] tracking-[0.06em] whitespace-nowrap uppercase",
        solid ? "border-green bg-green text-white" : "border-mint-line bg-mint text-green-hover",
      )}
    >
      {children}
    </span>
  );
}

export function Chip({ children, green }: { children: ReactNode; green?: boolean }) {
  return (
    <span
      className={cx(
        "rounded-[8px] border px-2.5 py-1.5 text-sm",
        green ? "border-mint-line bg-mint font-semibold text-green-hover" : "border-line bg-white text-text-2",
      )}
    >
      {children}
    </span>
  );
}

type Join = "×" | "+" | "→";

/**
 * Chips joined by "×", "+" or "→". `joins` is one sign for all gaps, or one per gap.
 * A chip reached by a final "→" is the result, so it is green.
 */
export function FlowChips({ items, joins = "→", caption, className }: { items: string[]; joins?: Join | Join[]; caption?: string; className?: string }) {
  const join = (i: number) => (typeof joins === "string" ? joins : joins[i]);
  const last = items.length - 1;
  return (
    <div className={cx("flex flex-col gap-2.5", className)}>
      <p className="flex flex-wrap items-center gap-x-2 gap-y-2">
        {items.map((item, i) => (
          // the sign stays on the same line as the chip it leads to
          <span key={item} className="inline-flex max-w-full items-center gap-2">
            {i > 0 ? <span className="font-bold text-green">{join(i - 1)}</span> : null}
            <Chip green={i === last && join(i - 1) === "→"}>{item}</Chip>
          </span>
        ))}
      </p>
      {caption ? <MonoLabel className="text-green">{caption}</MonoLabel> : null}
    </div>
  );
}

/** Grey panel that holds one or more FlowChips rows. */
export function FlowPanel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cx("flex min-w-0 flex-col justify-center gap-4 rounded-[18px] border border-line bg-off-white p-[clamp(16px,3vw,26px)]", className)}>
      {children}
    </div>
  );
}
