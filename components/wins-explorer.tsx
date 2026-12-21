"use client";

import { useMemo, useState, type ReactNode } from "react";
import type { ResultCase } from "@/content/results";
import { ResultCard } from "./result-card";
import { cx } from "./ui";

type Group = { key: "kind" | "market" | "visa" | "service"; label: string; options: Array<{ label: string; value: string }> };

const groups: Group[] = [
  {
    key: "kind",
    label: "Result",
    options: [
      { label: "Offers", value: "offer" },
      { label: "Interviews", value: "interview" },
      { label: "Referrals", value: "referral" },
    ],
  },
  {
    key: "market",
    label: "Market",
    options: [
      { label: "United States", value: "United States" },
      { label: "Hong Kong", value: "Hong Kong" },
    ],
  },
  {
    key: "visa",
    label: "Visa",
    options: [
      { label: "F-1 OPT", value: "F-1 OPT" },
      { label: "STEM OPT", value: "STEM OPT" },
      { label: "H-1B", value: "H-1B" },
    ],
  },
  {
    key: "service",
    label: "Service",
    options: [
      { label: "Résumé submission", value: "Résumé submission" },
      { label: "Internal referral", value: "Internal referral" },
      { label: "ATS résumé", value: "ATS résumé" },
    ],
  },
];

type Filters = Record<Group["key"], string>;
const none: Filters = { kind: "", market: "", visa: "", service: "" };

function value(c: ResultCase, key: Group["key"]) {
  return key === "kind" ? c.kind : c.tags[key];
}

/**
 * Wall of Wins hero + filters + result cards. The server HTML shows every
 * card; the filter chips narrow them once the page is interactive.
 */
export function WinsExplorer({ cases, heroTop }: { cases: ResultCase[]; heroTop: ReactNode }) {
  const [filters, setFilters] = useState<Filters>(none);
  const shown = useMemo(
    () => cases.filter((c) => groups.every((g) => !filters[g.key] || value(c, g.key) === filters[g.key])),
    [cases, filters],
  );

  const chip = (active: boolean) =>
    cx(
      "min-h-[44px] cursor-pointer rounded-pill px-[15px] text-sm",
      active ? "border border-deep-green bg-deep-green font-semibold text-white" : "border border-line bg-white font-medium text-ink hover:border-stone-light",
    );

  return (
    <>
      <section id="top" className="px-side pt-[clamp(48px,7vw,80px)] pb-8">
        <div className="mx-auto flex max-w-[980px] flex-col items-center gap-5 text-center">
          {heroTop}
          <div role="group" aria-label="Filter results" className="flex w-full flex-col items-start gap-2.5 rounded-card border border-line px-5 py-[18px] text-left">
            {groups.map((g) => (
              <div key={g.key} role="group" aria-label={g.label} className="flex flex-wrap items-center gap-2">
                <span className="flex-[0_0_72px] text-[13px] font-bold tracking-[0.06em] text-stone uppercase">{g.label}</span>
                <button type="button" aria-pressed={!filters[g.key]} className={chip(!filters[g.key])} onClick={() => setFilters((f) => ({ ...f, [g.key]: "" }))}>
                  All
                </button>
                {g.options.map((o) => (
                  <button
                    key={o.value}
                    type="button"
                    aria-pressed={filters[g.key] === o.value}
                    className={chip(filters[g.key] === o.value)}
                    onClick={() => setFilters((f) => ({ ...f, [g.key]: f[g.key] === o.value ? "" : o.value }))}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="results" aria-label="Results" className="px-side pt-4 pb-12">
        <p className="sr-only" aria-live="polite">
          {shown.length} of {cases.length} results shown
        </p>
        {shown.length ? (
          <div className="mx-auto grid max-w-container grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-4">
            {shown.map((c) => (
              <ResultCard key={c.company} item={c} showTags />
            ))}
          </div>
        ) : (
          <div className="mx-auto flex max-w-container flex-col items-center gap-3 rounded-card border border-line p-8 text-center">
            <p className="text-lg text-stone">No results match these filters yet.</p>
            <button type="button" className={chip(false)} onClick={() => setFilters(none)}>
              Show all results
            </button>
          </div>
        )}
      </section>
    </>
  );
}
