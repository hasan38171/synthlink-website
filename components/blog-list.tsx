"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { PostMeta } from "@/lib/blog";
import { SearchIcon } from "./icons";
import { cx } from "./ui";

type Item = PostMeta & { label: string };

/** Search + category chips + post cards. Server HTML lists every post. */
export function BlogList({ posts, categories }: { posts: Item[]; categories: string[] }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");
  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return posts.filter(
      (p) => (!cat || p.category === cat) && (!needle || `${p.title} ${p.description} ${p.category}`.toLowerCase().includes(needle)),
    );
  }, [posts, q, cat]);
  const featured = !q && !cat ? shown.find((p) => p.featured) : undefined;
  const rest = shown.filter((p) => p !== featured);
  const chip = (active: boolean) =>
    cx(
      "min-h-[44px] cursor-pointer rounded-pill px-4 text-[15px]",
      active ? "border border-deep-green bg-deep-green font-semibold text-white" : "border border-line bg-white font-medium text-ink",
    );

  return (
    <>
      <div className="mx-auto -mt-2 flex max-w-[860px] flex-col items-center gap-5 px-side">
        <label className="flex w-full max-w-[560px] items-center gap-2.5 rounded-pill border border-line-strong bg-white py-1.5 pr-2 pl-5">
          <SearchIcon />
          <input
            type="search"
            aria-label="Search the blog"
            placeholder="Search articles, e.g. OPT or referral"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="min-w-0 flex-auto border-0 py-2.5 text-base outline-none"
          />
        </label>
        <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Categories">
          <button type="button" aria-pressed={!cat} className={chip(!cat)} onClick={() => setCat("")}>
            All
          </button>
          {categories.map((c) => (
            <button key={c} type="button" aria-pressed={cat === c} className={chip(cat === c)} onClick={() => setCat(cat === c ? "" : c)}>
              {c}
            </button>
          ))}
        </div>
      </div>
      <section aria-label="Articles" className="px-side pt-14 pb-16">
        <div className="mx-auto flex max-w-container flex-col gap-5">
          {featured ? (
            <Link
              href={`/blog/${featured.slug}`}
              className="on-dark flex flex-wrap items-center gap-x-12 gap-y-6 rounded-band bg-deep-green p-[clamp(24px,4vw,44px)] text-white no-underline hover:text-white"
            >
              <span className="flex min-w-0 flex-[999_1_420px] flex-col gap-3">
                <span className="text-[13px] font-bold tracking-[0.06em] text-light-green">{featured.label}</span>
                <span className="font-heading text-[clamp(26px,3vw,36px)] leading-[1.15] font-bold tracking-[-0.025em]">{featured.title}</span>
                <span className="text-[17px] leading-[1.55] text-footer-text">{featured.description}</span>
              </span>
              <span className="shrink-0 rounded-pill bg-white px-[22px] py-3.5 font-bold text-deep-green">Read the article</span>
            </Link>
          ) : null}
          {rest.length ? (
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(340px,100%),1fr))] gap-4">
              {rest.map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}`} className="flex flex-col gap-2.5 rounded-card border border-line p-[26px] text-ink no-underline hover:text-ink">
                  <span className="text-[13px] font-bold tracking-[0.06em] text-green">{p.label}</span>
                  <span className="font-heading text-[21px] leading-[1.3] font-bold">{p.title}</span>
                  <span className="text-base leading-normal text-stone">{p.description}</span>
                </Link>
              ))}
            </div>
          ) : null}
          {!shown.length ? <p className="text-center text-lg text-stone">No articles match your search.</p> : null}
        </div>
      </section>
    </>
  );
}
