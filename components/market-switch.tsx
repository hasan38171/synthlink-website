"use client";

import { useId, useState, type ReactNode } from "react";
import type { Market } from "@/lib/config-types";
import { cx } from "./ui";

/** "United States | Hong Kong" pills. Both panels are in the HTML; the second is hidden until chosen. */
export function MarketSwitch({ label, panels }: { label: string; panels: Array<{ market: Market; name: string; content: ReactNode }> }) {
  const [market, setMarket] = useState<Market>(panels[0].market);
  const id = useId();
  return (
    <div className="flex flex-col gap-6">
      <div role="group" aria-label={label} className="flex gap-1 self-center rounded-pill border border-line bg-off-white p-1">
        {panels.map((p) => (
          <button
            key={p.market}
            type="button"
            aria-pressed={p.market === market}
            aria-controls={`${id}-${p.market}`}
            onClick={() => setMarket(p.market)}
            className={cx(
              "min-h-[44px] cursor-pointer rounded-pill border-0 px-5 text-base font-semibold",
              p.market === market ? "bg-green text-white" : "bg-transparent text-text-2 hover:text-green",
            )}
          >
            {p.name}
          </button>
        ))}
      </div>
      {panels.map((p) => (
        <div key={p.market} id={`${id}-${p.market}`} data-market={p.market} hidden={p.market !== market}>
          {p.content}
        </div>
      ))}
    </div>
  );
}
