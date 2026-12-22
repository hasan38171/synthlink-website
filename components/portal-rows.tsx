import { portalRows } from "@/content/portal";
import { MonoLabel, MonoPill } from "./flow-chips";

/** The four things a student sees in the student portal (/how-it-works, step 5). */
export function PortalRows() {
  return (
    <ul className="m-0 flex list-none flex-col p-0">
      {portalRows.map((r, i) => (
        <li key={r.name} className="flex items-center gap-x-4 border-b border-line-soft py-4">
          <MonoLabel className="w-5 shrink-0 text-stone">{`0${i + 1}`}</MonoLabel>
          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-4 gap-y-2.5">
            <div className="flex min-w-0 flex-[1_1_220px] flex-col gap-1">
              <h3 className="font-heading text-[17px] font-bold">{r.name}</h3>
              <p className="text-[15px] leading-normal text-stone">{r.text}</p>
            </div>
            <MonoPill>{r.pill}</MonoPill>
          </div>
        </li>
      ))}
    </ul>
  );
}
