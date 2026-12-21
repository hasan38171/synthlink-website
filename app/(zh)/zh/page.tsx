import Image from "next/image";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { ArrowLink, ButtonLink, Container, PictureSlot, Section, SectionHead, StepNumber, cx } from "@/components/ui";
import { CheckIcon, CrossIcon, DocIcon, PeopleIcon, SendIcon, WhatsAppIcon } from "@/components/icons";
import { CountersRow, LogoStrip, ResultCard } from "@/components/results";
import { FaqList } from "@/components/faq-list";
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

const steps = [
  ["发送简历", "你的简历、求职要求和所选套餐。"],
  ["整理需求表", "每一条要求都变成我们核对的规则。"],
  ["寻找并核对岗位", "每个岗位都完整阅读，逐条核对你的规则。"],
  ["投递与内推", "每次投递都有截图；内推只来自员工的真实回复。"],
  ["随时掌握进度", "实时进度链接；面试邮件当天转达；每日岗位清单。"],
];

const compareRows = [
  ["在雇主官网投递", "可以，但要花大量时间", "常卡在登录环节", "可以，由真人完成"],
  ["回答筛选问题", "可以", "常被跳过", "可以，依据你的资料"],
  ["每个岗位核对你的要求", "看你有没有时间", "关键词匹配", "每条规则、每个岗位"],
  ["每次投递的证明", "自己记录", "后台状态", "每条记录都有截图"],
  ["员工内推", "取决于你认识谁", "没有", "有，同意后才计费"],
];

const packages = [
  { name: "标准版", text: "按需求表匹配岗位，核心核对，每次投递有截图，实时进度链接。" },
  { name: "高级版", featured: true, text: "标准版全部内容，另加：确认接受国际学生、只投直招雇主、每家公司一个岗位、只投 24–48 小时内发布的岗位。" },
  { name: "员工内推", text: "联系目标公司员工，每个岗位一条个性化消息，同意后才计数。" },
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
      <Section id="top" className="pt-[clamp(48px,7vw,88px)]">
        <div className="mx-auto flex max-w-[960px] flex-col items-center gap-[22px] text-center">
          <span className="rounded-pill border border-mint-line bg-mint px-4 py-2 text-sm font-semibold text-green-hover">简历投递 · 员工内推 · 美国与香港</span>
          <h1 className="text-h1 font-extrabold text-balance">
            由<span className="mark-highlight">真人</span>替你投递，更快拿到面试
          </h1>
          <p className="max-w-[720px] text-lead text-pretty text-stone">
            我们的团队按你的书面要求逐项核对每个岗位，在雇主官网完成投递，每次投递都保存截图。员工内推只有在员工同意后才计费。
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <ButtonLink href="/zh#start" className="px-7">
              免费领取 5 个职位
            </ButtonLink>
            {wa ? (
              <ButtonLink href={wa} variant="outline" className="px-6">
                <WhatsAppIcon size={20} />
                WhatsApp 咨询
              </ButtonLink>
            ) : null}
          </div>
          <ul className="m-0 flex list-none flex-wrap justify-center gap-x-[22px] gap-y-2 p-0 text-[15px] text-stone">
            {["真人投递", "每次投递都有截图", "内推同意后才计费"].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <CheckIcon />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="mx-auto mt-14 max-w-[1080px] rounded-t-band bg-mint px-[clamp(14px,3vw,28px)] pt-[clamp(14px,3vw,28px)]">
          <div className="rounded-t-[18px] border border-b-0 border-mint-line-soft bg-white p-[clamp(16px,3vw,28px)] shadow-[0_-6px_30px] shadow-deep-green/6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2.5">
              <p className="flex flex-wrap items-center gap-2 font-heading text-lg font-bold">
                学员 A · 实时进度
                <span className="rounded-pill border border-line px-2 py-0.5 font-body text-xs font-semibold text-stone">示例</span>
              </p>
              <span className="rounded-pill bg-mint px-3 py-1.5 text-[13px] font-semibold text-green-hover">无需登录</span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-pill bg-line-soft" role="img" aria-label="示例进度：150 个中已投递 100 个">
              <div className="h-2.5 w-[66%] bg-bright-green" />
            </div>
            <dl className="mt-4 mb-[18px] grid grid-cols-[repeat(auto-fit,minmax(min(120px,100%),1fr))] gap-2.5">
              {[
                ["100", "已投递"],
                ["8", "今日"],
                ["50", "剩余"],
                ["150", "套餐"],
              ].map(([n, l]) => (
                <div key={l} className="flex flex-col-reverse rounded-input border border-line-soft bg-off-white px-3.5 py-3">
                  <dt className="text-[13px] text-stone">{l}</dt>
                  <dd className="m-0 font-heading text-2xl font-extrabold">{n}</dd>
                </div>
              ))}
            </dl>
            <ul className="m-0 flex list-none flex-col p-0 text-[15px]">
              {[
                ["Data Scientist, Risk · 纽约", "已投递 · 有截图", "text-green"],
                ["Software Engineer · 旧金山", "已投递 · 有截图", "text-green"],
                ["Strategy Analyst · 香港", "内推已同意", "text-green"],
                ["Data Analyst · 芝加哥", "排队中", "text-queued-amber"],
              ].map(([job, status, color]) => (
                <li key={job} className="flex flex-wrap justify-between gap-x-3 gap-y-1.5 border-t border-line-soft py-3">
                  <span>{job}</span>
                  <span className={cx("font-semibold", color)}>{status}</span>
                </li>
              ))}
            </ul>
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
              { icon: <PeopleIcon />, title: "员工内推", text: "我们针对具体岗位，向目标公司的员工发送个性化消息，直到有员工同意内推你。", counted: "员工同意后才计费" },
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
            {steps.map(([title, text], i) => (
              <li key={title} className="flex flex-col gap-2.5 rounded-[20px] bg-off-white p-6">
                <StepNumber n={i + 1} />
                <strong className="text-lg">{title}</strong>
                <span className="text-base leading-[1.55] text-text-2">{text}</span>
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
              ["进度链接截图", "实时进度链接", "每个岗位、公司和状态，对照你的套餐逐日更新，无需登录。"],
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
          <div className="overflow-x-auto rounded-card border border-line bg-white" tabIndex={0} role="region" aria-label="对比一览">
            <table className="w-full min-w-[760px] border-collapse text-base">
              <thead>
                <tr className="text-left">
                  <td className="border-b border-line px-[22px] py-[18px]" />
                  <th scope="col" className="border-b border-line px-[22px] py-[18px] font-semibold text-stone">
                    自己投递
                  </th>
                  <th scope="col" className="border-b border-line px-[22px] py-[18px] font-semibold text-stone">
                    批量投递工具
                  </th>
                  <th scope="col" className="border-b border-mint-line bg-mint px-[22px] py-[18px] font-heading font-extrabold text-green-hover">
                    SynthLink
                  </th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map(([label, diy, tools, us], i) => {
                  const last = i === compareRows.length - 1;
                  return (
                    <tr key={label}>
                      <th scope="row" className={cx("px-[22px] py-4 text-left font-semibold", !last && "border-b border-line-soft")}>
                        {label}
                      </th>
                      <td className={cx("px-[22px] py-4 text-text-2", !last && "border-b border-line-soft")}>{diy}</td>
                      <td className={cx("px-[22px] py-4 text-text-2", !last && "border-b border-line-soft")}>{tools}</td>
                      <td className={cx("bg-mint-soft px-[22px] py-4 font-semibold", !last && "border-b border-mint-line-soft")}>{us}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Container>
      </Section>

      <Section id="packages" className="py-14">
        <Container className="flex flex-col gap-8">
          <SectionHead title="按需选择，按量报价" sub="价格请咨询；美国与香港分别报价。" />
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
          <ArrowLink href="/services#packages" className="self-center">
            比较套餐 →
          </ArrowLink>
        </Container>
      </Section>

      <Section id="agencies" className="pb-14">
        <Container className="on-dark flex flex-wrap items-center gap-x-12 gap-y-8 rounded-band bg-deep-green p-[clamp(28px,5vw,56px)] text-white">
          <div className="flex min-w-0 flex-[999_1_480px] flex-col gap-4">
            <p className="text-[13px] font-bold tracking-[0.08em] text-light-green">面向留学与求职机构</p>
            <h2 className="text-[clamp(28px,3.6vw,40px)] font-extrabold tracking-[-0.03em]">为合作机构提供求职执行服务</h2>
            <p className="text-lg leading-[1.6] text-footer-text">
              机构提供学生与需求，我们负责岗位匹配、投递、内推与实时进度；学生看到的页面不显示 SynthLink 品牌。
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
                        : "扫码添加微信"}
                  </span>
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
