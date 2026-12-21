import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export const BLOG_CATEGORIES = ["US visas", "Hong Kong", "Reading job posts", "Referrals", "Résumés"] as const;

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  category: string;
  date: string;
  updated?: string;
  featured?: boolean;
};

const DIR = path.join(process.cwd(), "content", "blog");

function files(): string[] {
  if (!fs.existsSync(DIR)) return [];
  return fs.readdirSync(DIR).filter((f) => f.endsWith(".mdx"));
}

function read(file: string) {
  const raw = fs.readFileSync(path.join(DIR, file), "utf8");
  const { data, content } = matter(raw);
  const meta: PostMeta = {
    slug: file.replace(/\.mdx$/, ""),
    title: String(data.title ?? ""),
    description: String(data.description ?? ""),
    category: String(data.category ?? ""),
    date: String(data.date ?? ""),
    updated: data.updated ? String(data.updated) : undefined,
    featured: Boolean(data.featured),
  };
  return { meta, content, published: data.published === true && meta.title !== "" };
}

/** Published posts, newest first. */
export function getPosts(): PostMeta[] {
  return files()
    .map(read)
    .filter((p) => p.published)
    .map((p) => p.meta)
    .sort((a, b) => (b.updated ?? b.date).localeCompare(a.updated ?? a.date));
}

export function getPost(slug: string): { meta: PostMeta; content: string } | null {
  const file = `${slug}.mdx`;
  if (!files().includes(file)) return null;
  const p = read(file);
  return p.published ? { meta: p.meta, content: p.content } : null;
}

/** "DEC 2026" */
export function monthLabel(date: string): string {
  const d = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" }).toUpperCase();
}
