"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { StudentVideo } from "@/content/results";
import { CloseIcon } from "./icons";

/** 3-column video cards; a click opens the video in a light box (file or embeddable link, never YouTube). */
export function VideoWall({ videos }: { videos: StudentVideo[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState<StudentVideo | null>(null);

  const open = (v: StudentVideo) => {
    setCurrent(v);
    dialog.current?.showModal();
  };
  const close = () => {
    dialog.current?.close();
    setCurrent(null);
  };
  const isFile = (src: string) => src.startsWith("/") || /\.(mp4|webm|mov)(\?|$)/i.test(src);

  return (
    <>
      <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-4 p-0 lg2:grid-cols-3">
        {videos.map((v) => {
          const label = `${v.initial} · ${v.role} · ${v.company}`;
          return (
            <li key={v.src}>
              <a
                href={v.src}
                onClick={(e) => {
                  e.preventDefault();
                  open(v);
                }}
                className="flex flex-col gap-3 rounded-card border border-line bg-white p-3 text-ink no-underline hover:text-ink"
              >
                <span className="relative block aspect-video overflow-hidden rounded-[14px] bg-line-soft">
                  <Image src={v.cover} alt="" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
                </span>
                <span className="px-1 pb-1 font-semibold">
                  {label}
                  <span className="sr-only"> (play video)</span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
      <dialog
        ref={dialog}
        onClose={() => setCurrent(null)}
        onClick={(e) => e.target === dialog.current && close()}
        className="m-auto w-[min(960px,calc(100vw-32px))] rounded-card bg-black p-0 backdrop:bg-deep-green/80"
        aria-label={current ? `${current.initial} · ${current.role} · ${current.company}` : "Video"}
      >
        {current ? (
          <div className="relative">
            <button type="button" onClick={close} aria-label="Close video" className="absolute top-2 right-2 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-pill bg-white text-ink">
              <CloseIcon />
            </button>
            {isFile(current.src) ? (
              <video src={current.src} controls autoPlay playsInline className="block aspect-video w-full" />
            ) : (
              <iframe src={current.src} title={`${current.role} · ${current.company}`} allow="autoplay; fullscreen" className="block aspect-video w-full border-0" />
            )}
          </div>
        ) : null}
      </dialog>
    </>
  );
}
