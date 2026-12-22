import Link from "next/link";
import type { ReactNode } from "react";

export function cx(...c: Array<string | false | null | undefined>) {
  return c.filter(Boolean).join(" ");
}

/** <Link> for pages of this site, <a> for everything else (web addresses open in a new tab). */
export function SmartLink({
  href,
  children,
  ...rest
}: {
  href: string;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
  "aria-label"?: string;
}) {
  if (/^(https?:|mailto:|tel:)/.test(href)) {
    return (
      <a href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} {...rest}>
      {children}
    </Link>
  );
}

type Variant = "primary" | "outline" | "light" | "darkOutline";
type Size = "lg" | "md" | "block";

const variants: Record<Variant, string> = {
  primary: "bg-green text-white hover:bg-green-hover hover:text-white",
  outline: "bg-white text-ink border border-line-strong hover:border-stone-light hover:text-ink",
  light: "bg-white text-deep-green font-bold hover:bg-mint hover:text-deep-green",
  darkOutline: "text-white border border-footer-line hover:border-light-green hover:text-white",
};

const sizes: Record<Size, string> = {
  lg: "min-h-[52px] px-[26px] py-3 text-[17px]",
  md: "min-h-[44px] px-5 py-2.5 text-[15px]",
  block: "min-h-[48px] w-full px-4 py-3 text-base",
};

export function ButtonLink({
  href,
  variant = "primary",
  size = "lg",
  className,
  children,
  ...rest
}: {
  href: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
  "aria-label"?: string;
}) {
  const cls = cx(
    "inline-flex items-center justify-center gap-2 rounded-pill text-center font-semibold no-underline transition-colors",
    variants[variant],
    sizes[size],
    className,
  );
  return (
    <SmartLink href={href} className={cls} {...rest}>
      {children}
    </SmartLink>
  );
}

/** Text link with an arrow, e.g. "Learn more →". */
export function ArrowLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={cx("inline-flex min-h-[44px] items-center font-semibold no-underline", className)}>
      <span>{children}</span>
    </Link>
  );
}

/** Outer section: side padding + optional background. Inner content: <Container>. */
export function Section({
  id,
  className,
  children,
  label,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
  label?: string;
}) {
  return (
    <section id={id} aria-label={label} className={cx("px-side", className)}>
      {children}
    </section>
  );
}

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cx("mx-auto max-w-container", className)}>{children}</div>;
}

export function SectionHead({ title, sub, subClass }: { title: ReactNode; sub?: ReactNode; subClass?: string }) {
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <h2 className="text-h2 font-extrabold text-balance">{title}</h2>
      {sub ? <p className={cx("max-w-[640px] text-lg text-stone", subClass)}>{sub}</p> : null}
    </div>
  );
}

/** Small pill above a hero heading. */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cx("rounded-pill border border-mint-line bg-mint px-4 py-2 text-sm font-semibold text-green-hover", className)}>
      {children}
    </span>
  );
}

/** Centred page hero used by inner pages. */
export function PageHero({
  id = "top",
  eyebrow,
  title,
  lead,
  children,
  maxWidth = "max-w-[860px]",
  className = "pb-8",
}: {
  id?: string;
  eyebrow: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
  maxWidth?: string;
  className?: string;
}) {
  return (
    <Section id={id} className={cx("pt-[clamp(48px,7vw,80px)]", className)}>
      <div className={cx("mx-auto flex flex-col items-center gap-5 text-center", maxWidth)}>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="text-h1page font-extrabold text-balance">{title}</h1>
        {lead ? <p className="max-w-[680px] text-lead text-pretty text-stone">{lead}</p> : null}
        {children}
      </div>
    </Section>
  );
}

/** Grey box the owner fills with a screenshot later. */
export function PictureSlot({ label, className, bg = "bg-line-soft" }: { label: string; className?: string; bg?: string }) {
  return (
    <div
      role="img"
      aria-label={`${label} (placeholder)`}
      className={cx("flex items-center justify-center p-3 text-center text-sm text-stone", bg, className)}
    >
      {label}
    </div>
  );
}

/** Numbered circle used in step lists. */
export function StepNumber({ n, size = 40 }: { n: number; size?: 40 | 44 }) {
  return (
    <span
      aria-hidden="true"
      className={cx(
        "flex shrink-0 items-center justify-center rounded-pill bg-green font-heading font-extrabold text-white",
        size === 44 ? "h-11 w-11" : "h-10 w-10",
      )}
    >
      {n}
    </span>
  );
}

export function Tag({ children, dark }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className={cx(
        "rounded-pill border px-2.5 py-1 text-[13px]",
        dark ? "border-footer-line text-footer-text" : "border-line text-stone",
      )}
    >
      {children}
    </span>
  );
}

/** Heading of a dark or mint call-to-action band. */
export function CtaBand({
  id = "start",
  tone,
  title,
  text,
  children,
  className = "pt-6 pb-[88px]",
  titleClass = "text-band",
  padding = "p-[clamp(28px,5vw,56px)]",
}: {
  id?: string;
  tone: "mint" | "dark";
  title: ReactNode;
  text: ReactNode;
  children: ReactNode;
  className?: string;
  titleClass?: string;
  padding?: string;
}) {
  const dark = tone === "dark";
  return (
    <Section id={id} className={className}>
      <Container
        className={cx(
          "flex flex-wrap items-center justify-between gap-x-10 gap-y-6 rounded-band",
          padding,
          dark ? "on-dark bg-deep-green text-white" : "bg-mint",
        )}
      >
        <div className="flex min-w-0 flex-[999_1_420px] flex-col gap-2.5">
          <h2 className={cx("font-extrabold", titleClass)}>{title}</h2>
          <p className={cx("text-lg", dark ? "text-footer-text" : "text-text-2")}>{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">{children}</div>
      </Container>
    </Section>
  );
}
