import type { ComponentProps } from "react";
import Image from "next/image";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { ArrowLink, ButtonLink, Container, PictureSlot, Section, SectionHead, StepNumber, cx } from "@/components/ui";
import { CheckIcon, CrossIcon, DocIcon, PeopleIcon, SendIcon, WhatsAppIcon } from "@/components/icons";
import { CountersRow, LogoStrip, ResultCard } from "@/components/results";
import { CompareTable } from "@/components/compare-table";
import { FlowChips } from "@/components/flow-chips";
import { WeChatButton } from "@/components/contact-buttons";
import { StepCard } from "@/components/step-card";
import { PricingBlock } from "@/components/pricing-block";
import { FaqList } from "@/components/faq-list";
import { pricingHead, priceSummary } from "@/content/pricing";
import { cases } from "@/content/results";
import { config, hasWechat, joinParts, whatsappUrl, zhMonth, SITE_URL } from "@/lib/config";
import { faqLd, pageMetadata } from "@/lib/seo";

const languages = { en: SITE_URL, "zh-Hans": `${SITE_URL}/zh`, "x-default": SITE_URL };

export const metadata = pageMetadata({
  path: "/zh",
  title: "SynthLink · 真人替你投递 | 美国与香港求职",
  description: "面向国际学生的简历投递与员工内推服务：按你的要求核对每个岗位，在雇主官网投递并保存截图，内推同意后才计费。",
  locale: "zh_CN",
  languages,
});

type Step = { title: string; text: string; flow?: ComponentProps<typeof FlowChips> };

const steps: Step[] = [
  { title: "发送简历", text: "你的简历、求职要求和所选套餐。" },
  { title: "整理需求表", text: "每一条要求都变成我们核对的规则。" },
  { title: "寻找并核对岗位", text: "每个岗位都完整阅读，逐条核对你的规则。", flow: { items: ["搜索", "完整阅读职位描述", "适合你"] } },
  {
    title: "投递与内推",
    text: "每次投递都有截图；内推只来自员工的真实回复。",
    flow: { items: ["新岗位", "团队在雇主官网投递", "截图已保存"] },
  },
  { title: "随时掌握进度", text: "在学员中心查看进度；面试邮件当天转达；每日岗位清单。" },
];

const packages = [
  { name: "标准版", text: "按需求表匹配岗位，核心核对，每次投递有截图，可在学员中心查看。" },
  { name: "高级版", featured: true, text: "标准版全部内容，另加：确认接受国际学生、只投直招雇主、每家公司一个岗位、只投 24–48 小时内发布的岗位。" },
  { name: "员工内推", text: "针对你投递的岗位，联系该公司员工，每个岗位一条个性化消息，同意后才计数。" },
  { name: "ATS 简历 + 求职信", text: "保留原版式按岗位定制，每个岗位一封求职信。" },
];

const faq = [
  { id: "guarantee", q: "能保证结果吗？", a: "不能。没有人能诚实地保证面试或录用。我们保证的是：每个岗位都核对你的要求，每次投递都有记录。" },
  { id: "who", q: "谁来投递我的申请？", a: "我们的团队，在雇主官网使用你的简历和你确认过的信息投递。" },
  { id: "charged", q: "内推怎么收费？", a: "只有员工同意内推你时才计费，发出消息不收费。" },
  { id: "f1", q: "持 F-1 CPT、OPT 或 STEM OPT 可以吗？", a: "可以。我们的大多数学员都是国际学生。高级版会在投递前确认每个岗位接受国际学生。" },
  { id: "contact", q: "怎么联系你们？", a: "WhatsApp、微信、邮件或表单都可以，我们用中文或英文回复。" },
];

export default function ChineseHomePage() {
  const wa = whatsappUrl();

  return (
    <PageShell locale="zh" current="home" jsonLd={[faqLd(faq.map((f) => ({ q: f.q, a: f.a })))]}>
      <Section id="top" className="pt-[clamp(48px,7vw,88px)] pb-[clamp(48px,6vw,80px)]">
        <div className="mx-auto grid max-w-container items-center gap-x-14 gap-y-12 lg2:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <div className="mx-auto flex max-w-[960px] flex-col items-center gap-[22px] text-center lg2:mx-0 lg2:items-start lg2:text-left">
          <span className="rounded-pill border border-mint-line bg-mint px-4 py-2 text-sm font-semibold text-green-hover">简历投递 · 员工内推 · 美国与香港</span>
          <h1 className="text-h1 font-extrabold text-balance lg2:text-[clamp(44px,4.7vw,60px)]">
            由<span className="mark-highlight">真人</span>替你投递，更快拿到面试
          </h1>
          <p className="max-w-[720px] text-lead text-pretty text-stone">
            我们的团队按你的书面要求逐项核对每个岗位，在雇主官网完成投递，每次投递都保存截图。员工内推只有在员工同意后才计费。
          </p>
          <div className="flex flex-wrap justify-center gap-3 lg2:justify-start">
            <ButtonLink href="/zh#start" className="px-7">
              免费领取 5 个职位
            </ButtonLink>
            {config.studentLoginUrl ? (
              <ButtonLink href={config.studentLoginUrl} variant="outline" className="px-6">
                学员登录
              </ButtonLink>
            ) : null}
            {wa ? (
              <ButtonLink href={wa} variant="outline" className="px-6">
                <WhatsAppIcon size={20} />
                WhatsApp 咨询
              </ButtonLink>
            ) : null}
          </div>
          <ul className="m-0 flex list-none flex-wrap justify-center gap-x-[22px] gap-y-2 p-0 text-[15px] text-stone lg2:justify-start">
            {["真人投递", "每次投递都有截图", "内推同意后才计费"].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <CheckIcon />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="mx-auto w-full max-w-[620px] min-w-0 pr-3 lg2:max-w-none">
          <StepCard locale="zh" />
        </div>
      </div>
      </Section>

      <LogoStrip
        title="我们的学员曾获得以下雇主的内推与面试"
        note={
          <>
            标志仅表示学员获得内推或面试的雇主，不代表背书。<Link href="/wall-of-wins">查看喜报墙 →</Link>
          </>
        }
      />

      <Section id="what" label="SynthLink 是什么" className="bg-off-white py-16">
        <Container className="flex flex-wrap items-start gap-x-12 gap-y-6">
          <h2 className="flex-[1_1_280px] text-[clamp(28px,3.4vw,36px)] font-extrabold tracking-[-0.025em]">SynthLink 是什么？</h2>
          <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-3">
            <p className="text-[19px] leading-[1.65] text-pretty">
              SynthLink
              是一家为国际学生提供简历投递与员工内推服务的公司，帮助学生在美国和香港寻找实习与毕业生工作。我们的团队先按学生的书面要求逐项核对每个岗位，再在雇主官网完成投递，每次投递均保存截图；员工内推只有在员工同意后才计费。
            </p>
            <p className="text-sm text-stone">
              {joinParts([config.lastUpdated ? `更新于 ${zhMonth(config.lastUpdated)}` : "", "市场：美国、香港", "语言：English、中文"])}
            </p>
          </div>
        </Container>
      </Section>

      <Section id="services" className="pt-[88px] pb-10">
        <Container className="flex flex-col gap-8">
          <SectionHead title="三项服务，帮你拿到工作" sub="同一支团队提供三项服务，可单选，也可组合成套餐。" />
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-5">
            {[
              { icon: <SendIcon />, title: "简历投递", text: "按你的要求匹配岗位，在雇主官网完成投递，每次投递都有截图。", counted: "按投递次数计" },
              { icon: <PeopleIcon />, title: "员工内推", text: "针对你投递的岗位，联系该公司员工并发送个性化消息，直到有员工同意内推你。", counted: "员工同意后才计费" },
              { icon: <DocIcon />, title: "ATS 简历与求职信", text: "保留你原有的版式，按每个岗位描述定制简历，并为每个岗位撰写求职信。", counted: "按份计" },
            ].map((s) => (
              <article key={s.title} className="flex flex-col gap-3.5 rounded-card border border-line bg-white p-7">
                <span className="flex h-[52px] w-[52px] items-center justify-center rounded-[14px] bg-mint">{s.icon}</span>
                <h3 className="text-[22px] font-bold tracking-[-0.02em]">{s.title}</h3>
                <p className="text-[17px] leading-[1.6] text-text-2">{s.text}</p>
                <span className="self-start rounded-pill border border-line bg-off-white px-3 py-1.5 text-sm text-stone">{s.counted}</span>
                <ArrowLink href="/zh#packages" className="mt-auto">
                  了解更多<span className="sr-only">：{s.title}</span> →
                </ArrowLink>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section id="how" className="py-12">
        <Container className="flex flex-col gap-8">
          <SectionHead title="服务流程" sub="五个步骤，每一步你都看得到。" />
          <ol className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-4 p-0">
            {steps.map(({ title, text, flow }, i) => (
              <li key={title} className="flex flex-col gap-2.5 rounded-[20px] bg-off-white p-6">
                <StepNumber n={i + 1} />
                <strong className="text-lg">{title}</strong>
                <span className="text-base leading-[1.55] text-text-2">{text}</span>
                {flow ? <FlowChips {...flow} className="mt-auto pt-2" /> : null}
              </li>
            ))}
          </ol>
          <ArrowLink href="/how-it-works" className="self-center">
            查看完整流程 →
          </ArrowLink>
        </Container>
      </Section>

      <Section className="py-14">
        <Container className="flex flex-col gap-8">
          <SectionHead
            title="为什么每份申请都由真人完成"
            sub="雇主官网需要登录、验证和回答筛选问题。批量投递工具往往在这里停下，而我们的团队会继续完成。"
            subClass="max-w-[680px]"
          />
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(440px,100%),1fr))] gap-5">
            <div className="flex flex-col gap-4 rounded-card border border-line bg-off-white p-[30px]">
              <h3 className="text-xl font-bold text-stone">批量投递工具卡在哪里</h3>
              <ul className="m-0 flex list-none flex-col gap-4 p-0">
                {["遇到登录、验证和人工审核就停下", "跳过或乱填筛选问题", "只匹配关键词，不看年限、学历和签证要求"].map((t) => (
                  <li key={t} className="flex items-start gap-3 text-[17px] leading-normal">
                    <CrossIcon className="mt-0.5" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-4 rounded-card border border-mint-line bg-mint p-[30px]">
              <h3 className="text-xl font-bold text-green-hover">我们的团队怎么做</h3>
              <ul className="m-0 flex list-none flex-col gap-4 p-0">
                {["在雇主官网完成每一份申请", "按你确认过的资料回答筛选问题", "每个岗位都逐条核对你的需求表"].map((t) => (
                  <li key={t} className="flex items-start gap-3 text-[17px] leading-normal">
                    <CheckIcon size={22} className="mt-0.5" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="bg-off-white py-14">
        <Container className="flex flex-col gap-8">
          <SectionHead title="看得见的证明" sub="我们工作时你能看到什么，无需等待报告。" />
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-5">
            {[
              ["学员中心截图", "你的学员中心", "用顾问提供的账号登录后，可查看每个岗位、投递截图和状态。"],
              ["投递截图", "投递时即时截图", "在提交的那一刻截图并保存在该岗位记录中，每一份申请都可查。"],
              ["面试邮件提醒", "面试邮件当天转达", "面试邀请与在线测评附简要说明转给你，不错过任何截止日期。"],
            ].map(([slot, title, text]) => (
              <article key={title} className="flex flex-col gap-3 rounded-card border border-line bg-white p-[22px]">
                <PictureSlot label={slot} className="aspect-[16/10] w-full rounded-[14px]" />
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="text-base leading-[1.55] text-text-2">{text}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section id="results" className="pt-[88px] pb-12">
        <Container className="flex flex-col gap-8">
          <SectionHead title="近期成果" sub="学员的近期成果，已隐去个人信息。" />
          <CountersRow locale="zh" />
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-4">
            {cases.map((c) => (
              <ResultCard key={c.company} item={c} zh />
            ))}
          </div>
          <ArrowLink href="/wall-of-wins" className="self-center">
            查看喜报墙 →
          </ArrowLink>
        </Container>
      </Section>

      <Section className="py-12">
        <Container className="flex flex-col gap-8">
          <SectionHead title="对比一览" />
          <CompareTable locale="zh" />
        </Container>
      </Section>

      <Section id="packages" className="py-14">
        <Container className="flex flex-col gap-8">
          <SectionHead title="按需选择" sub={`${priceSummary.zh}。`} subClass="max-w-[760px]" />
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-4">
            {packages.map((p) => (
              <article key={p.name} className={cx("flex flex-col gap-3 rounded-card bg-white p-[26px]", p.featured ? "border-2 border-green" : "border border-line")}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[22px] font-bold">{p.name}</h3>
                  {p.featured ? <span className="rounded-pill bg-mint px-2.5 py-[5px] text-[13px] font-bold text-green-hover">最多人选</span> : null}
                </div>
                <p className="text-base leading-[1.55] text-text-2">{p.text}</p>
                <ButtonLink href="/zh#start" variant={p.featured ? "primary" : "outline"} size="block" className="mt-auto">
                  获取报价<span className="sr-only">：{p.name}</span>
                </ButtonLink>
              </article>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-x-8">
            <ArrowLink href="/zh#pricing">查看价格 →</ArrowLink>
            <ArrowLink href="/services#packages">比较套餐 →</ArrowLink>
          </div>
        </Container>
      </Section>

      <Section id="pricing" className="py-14">
        <div className="flex flex-col gap-8">
          <SectionHead title={pricingHead.zh.title} sub={pricingHead.zh.sub} />
          <PricingBlock locale="zh" />
        </div>
      </Section>

      <Section id="agencies" className="pb-14">
        <Container className="on-dark flex flex-wrap items-center gap-x-12 gap-y-8 rounded-band bg-deep-green p-[clamp(28px,5vw,56px)] text-white">
          <div className="flex min-w-0 flex-[999_1_480px] flex-col gap-4">
            <p className="text-[13px] font-bold tracking-[0.08em] text-light-green">面向留学与求职机构</p>
            <h2 className="text-[clamp(28px,3.6vw,40px)] font-extrabold tracking-[-0.03em]">为合作机构提供求职执行服务</h2>
            <p className="text-lg leading-[1.6] text-footer-text">
              机构提供学生与需求，我们负责岗位匹配、投递与内推，并为每位学生提供学员中心，页面不显示 SynthLink 名称。
            </p>
          </div>
          <ButtonLink href="/zh#start" variant="light" className="shrink-0">
            成为合作机构
          </ButtonLink>
        </Container>
      </Section>

      <Section id="faq" className="py-14">
        <div className="mx-auto flex max-w-[860px] flex-col gap-2">
          <h2 className="mb-4 text-center text-h2 font-extrabold">常见问题</h2>
          <FaqList items={faq} />
          <ArrowLink href="/faq" className="mt-4 self-center">
            查看全部问题 →
          </ArrowLink>
        </div>
      </Section>

      <Section id="start" className="pb-[88px]">
        <Container className="flex flex-col gap-7 rounded-band bg-mint p-[clamp(28px,5vw,56px)]">
          <div className="flex flex-col items-center gap-2.5 text-center">
            <h2 className="text-h2 font-extrabold">还有问题？直接联系我们</h2>
            <p className="text-lg text-text-2">选择你常用的软件，我们用中文或英文回复。</p>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-4">
            {wa ? (
              <div className="flex flex-col gap-2.5 rounded-card bg-white p-[26px]">
                <h3 className="text-xl font-bold">WhatsApp</h3>
                <span className="text-base text-text-2">{config.whatsappNumber}</span>
                <ButtonLink href={wa} size="block" className="mt-2">
                  WhatsApp 咨询
                </ButtonLink>
              </div>
            ) : null}
            {hasWechat() ? (
              <div id="wechat" className="flex items-center gap-4 rounded-card bg-white p-[26px]">
                {config.wechatQrImage ? (
                  <Image src={config.wechatQrImage} alt="SynthLink 微信二维码" width={112} height={112} className="h-28 w-28 shrink-0 rounded-input object-contain" />
                ) : null}
                <div className="flex flex-col gap-2">
                  <h3 className="text-xl font-bold">微信</h3>
                  <span className="text-base text-text-2">
                    {config.wechatQrImage && config.wechatId
                      ? `扫码，或搜索微信号 ${config.wechatId}`
                      : config.wechatId
                        ? `搜索微信号 ${config.wechatId}`
                        : config.wechatQrImage
                          ? "扫码添加微信"
                          : "直接联系我们的团队"}
                  </span>
                  {config.wecomContactUrl ? <WeChatButton size="md" label="添加微信" className="self-start" /> : null}
                </div>
              </div>
            ) : null}
            <div className="flex flex-col gap-2.5 rounded-card bg-white p-[26px]">
              <h3 className="text-xl font-bold">5 个免费职位</h3>
              <span className="text-base text-text-2">发送简历和目标岗位，48 小时内回复。</span>
              <ButtonLink href="/contact#start" variant="outline" size="block" className="mt-2">
                填写表单
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Section>
    </PageShell>
  );
}
