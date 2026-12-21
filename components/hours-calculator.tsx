"use client";

import { useId, useState } from "react";

/** /services: applications × minutes → hours and working days. Server HTML shows the default (500 × 15). */
export function HoursCalculator() {
  const [apps, setApps] = useState(500);
  const [mins, setMins] = useState(15);
  const id = useId();
  const hours = Math.round((apps * mins) / 60);
  const days = Math.round(hours / 8);

  return (
    <>
      <div className="flex min-w-0 flex-[999_1_380px] flex-col gap-[18px]">
        <h2 className="text-[clamp(26px,3vw,34px)] font-extrabold tracking-[-0.03em]">How much time do you get back?</h2>
        <label htmlFor={`${id}-a`} className="flex flex-col gap-2 text-base font-semibold">
          <span>
            Applications: <output htmlFor={`${id}-a`}>{apps}</output>
          </span>
          <input id={`${id}-a`} className="h-11 cursor-pointer" type="range" min={50} max={1000} step={50} value={apps} onChange={(e) => setApps(Number(e.target.value))} />
        </label>
        <label htmlFor={`${id}-m`} className="flex flex-col gap-2 text-base font-semibold">
          <span>
            Minutes per application: <output htmlFor={`${id}-m`}>{mins}</output>
          </span>
          <input id={`${id}-m`} className="h-11 cursor-pointer" type="range" min={5} max={40} step={5} value={mins} onChange={(e) => setMins(Number(e.target.value))} />
        </label>
      </div>
      <div className="flex-[1_1_260px] rounded-card bg-deep-green p-[30px] text-center text-white" aria-live="polite">
        <div className="font-heading text-[60px] font-extrabold text-light-green">{hours.toLocaleString("en-US")}</div>
        <div className="text-lg">hours of applying</div>
        <div className="mt-2 text-base text-footer-text">
          about {days.toLocaleString("en-US")} full working {days === 1 ? "day" : "days"}
        </div>
      </div>
    </>
  );
}
