import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { PageShell } from "@/components/page-shell";
import { ArrowLink, Section } from "@/components/ui";
import { getPost, getPosts, monthLabel } from "@/lib/blog";
import { absolute, breadcrumbLd, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMetadata({ path: `/blog/${slug}`, title: `${post.meta.title} · SynthLink`.slice(0, 60), description: post.meta.description.slice(0, 155) });
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const { meta } = post;
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: meta.title,
    description: meta.description,
    datePublished: meta.date,
    dateModified: meta.updated ?? meta.date,
    url: absolute(`/blog/${slug}`),
    author: { "@id": "https://synthlinkglobal.com/#organization" },
    publisher: { "@id": "https://synthlinkglobal.com/#organization" },
  };
  return (
    <PageShell
      current="blog"
      jsonLd={[article, breadcrumbLd([{ name: "Blog", path: "/blog" }, { name: meta.title, path: `/blog/${slug}` }])]}
    >
      <Section className="pt-[clamp(48px,7vw,80px)] pb-[88px]">
        <article className="mx-auto flex max-w-[760px] flex-col gap-5">
          <ArrowLink href="/blog" className="self-start">
            ← All articles
          </ArrowLink>
          <p className="text-[13px] font-bold tracking-[0.06em] text-green">
            {meta.category.toUpperCase()} · {meta.updated ? `UPDATED ${monthLabel(meta.updated)}` : monthLabel(meta.date)}
          </p>
          <h1 className="text-[clamp(32px,4.6vw,48px)] leading-[1.1] font-extrabold tracking-[-0.03em] text-balance">{meta.title}</h1>
          <div className="prose-sl flex flex-col gap-4 text-lg leading-[1.7] text-text-2">
            <MDXRemote source={post.content} />
          </div>
        </article>
      </Section>
    </PageShell>
  );
}
