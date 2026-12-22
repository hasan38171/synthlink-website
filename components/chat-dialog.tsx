"use client";

import { useId, useRef, type ReactNode } from "react";
import { ChatIcon, CloseIcon } from "./icons";

/**
 * Floating "Chat with us" button and its pop-up (a sheet at the bottom on phones). A native modal
 * <dialog>: the browser keeps focus inside, closes it with Esc and gives focus back to the button.
 */
export function ChatDialog({ label, closeLabel, className, children }: { label: string; closeLabel: string; className: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  return (
    <>
      <button type="button" aria-haspopup="dialog" onClick={() => ref.current?.showModal()} className={`${className} cursor-pointer border-0`}>
        <ChatIcon />
        {label}
      </button>
      <dialog
        ref={ref}
        aria-labelledby={titleId}
        onClick={(e) => {
          // the dark area around the pop-up, or a link inside it
          if (e.target === e.currentTarget || (e.target as Element).closest("a")) ref.current?.close();
        }}
        className="chat-dialog m-auto max-h-[calc(100dvh-24px)] w-[min(600px,calc(100vw-32px))] overflow-y-auto rounded-band border-0 bg-off-white p-0 text-ink backdrop:bg-deep-green/60 max-sm:mb-0 max-sm:w-full max-sm:max-w-full max-sm:rounded-b-none"
      >
        <div className="flex flex-col gap-4 p-[clamp(16px,4vw,28px)]">
          <div className="flex items-center justify-between gap-4">
            <h2 id={titleId} className="text-2xl font-bold tracking-[-0.02em]">
              {label}
            </h2>
            <button
              type="button"
              aria-label={closeLabel}
              onClick={() => ref.current?.close()}
              className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-input border border-line bg-white text-ink"
            >
              <CloseIcon />
            </button>
          </div>
          {children}
        </div>
      </dialog>
    </>
  );
}
