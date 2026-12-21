import { PageShell } from "@/components/page-shell";
import { ButtonLink, Container, PageHero, Section } from "@/components/ui";
import { BlogList } from "@/components/blog-list";
import { BLOG_CATEGORIES, getPosts, monthLabel } from "@/lib/blog";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/blog",
  title: "Blog · Answers for international job seekers · SynthLink",
  description:
    "Articles on US visas, Hong Kong jobs, reading job posts, referrals and résumés. One question per article, answered in the first lines and dated.",
});

export default function BlogPage() {
  const posts = getPosts().map((p) => ({
    ...p,
    label: [p.category.toUpperCase(), p.updated ? `UPDATED ${monthLabel(p.updated)}` : monthLabel(p.date)].filter(Boolean).join(" · "),
  }));
  const categories = BLOG_CATEGORIES.filter((c) => posts.some((p) => p.category === c));

  return (
    <PageShell current="blog" jsonLd={[breadcrumbLd([{ name: "Blog", path: "/blog" }])]}>
      <PageHero
        id="blog"
        eyebrow="Blog"
        title="Straight answers for international job seekers"
        lead="Articles on US visas, Hong Kong jobs, reading job posts, referrals and résumés. One question per article, answered in the first lines and dated."
      />

      {posts.length ? (
        <BlogList posts={posts} categories={categories} />
      ) : (
        <Section className="pt-6 pb-16">
          <Container>
            <p className="rounded-card border border-line px-6 py-10 text-center text-lg text-stone">Our first articles are on the way.</p>
          </Container>
        </Section>
      )}

      <Section className="pb-[88px]">
        <Container className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5 rounded-band bg-mint p-[clamp(28px,5vw,48px)]">
          <div className="flex min-w-0 flex-[999_1_420px] flex-col gap-2">
            <h2 className="text-[clamp(26px,3.2vw,34px)] font-extrabold tracking-[-0.03em]">Also in Chinese on Zhihu, Xiaohongshu and WeChat</h2>
            <p className="text-[17px] text-text-2">
              Follow SynthLink to get new articles as they come out. <span lang="zh-Hans">关注 SynthLink，获取最新文章。</span>
            </p>
          </div>
          <ButtonLink href="/contact">Ask us a question</ButtonLink>
        </Container>
      </Section>
    </PageShell>
  );
}
