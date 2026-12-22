import { PageShell } from "@/components/page-shell";
import { LegalPage } from "@/components/legal-page";
import { privacyPolicyDate } from "@/content/legal";
import { config } from "@/lib/config";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/privacy",
  title: "Privacy policy · SynthLink",
  description:
    "What SynthLink collects through its forms, why, who sees it, where it is kept, how long, and how to see or delete your details. No tracking cookies.",
});

export default function PrivacyPage() {
  const email = config.email ? <a href={`mailto:${config.email}`}>{config.email}</a> : null;
  return (
    <PageShell jsonLd={[breadcrumbLd([{ name: "Privacy policy", path: "/privacy" }])]}>
      <LegalPage eyebrow="Legal" title="Privacy policy" date={privacyPolicyDate}>
        <p>This policy explains what we collect when you contact SynthLink, and what we do with it.</p>

        <h2>What we collect</h2>
        <ul>
          <li>
            <strong>&quot;Get 5 free sample positions&quot; form:</strong> your name; your WhatsApp number, WeChat ID or email; whether you
            are a student, parent or agency; your market; the plan you choose and, for a group, your group members&apos; names or WeChat IDs; your target roles; your résumé file; and the app you want us to reply on.
          </li>
          <li>
            <strong>&quot;Become a partner&quot; form:</strong> your agency name, your name, your WhatsApp number, WeChat ID or email, how
            many students you have per month, and your message.
          </li>
          <li>Anything you send us yourself on WhatsApp, WeChat or by email.</li>
        </ul>

        <h2>Why we collect it</h2>
        <p>To reply to you, to send you sample positions, and to give you a quote.</p>

        <h2>Who sees it</h2>
        <p>SynthLink staff only. We never sell your details.</p>

        <h2>Where it is kept</h2>
        <p>Form submissions are sent to our email inbox. The website itself does not store them.</p>

        {config.privacyRetention ? (
          <>
            <h2>How long we keep it</h2>
            <p>We keep your details for {config.privacyRetention}.</p>
          </>
        ) : null}

        <h2>How to see or delete your details</h2>
        <p>
          {email ? <>Email {email}</> : <>Message us on WhatsApp or WeChat</>} and we will tell you what we hold about you, or delete it.
        </p>

        <h2>Cookies</h2>
        <p>This website uses no tracking cookies.</p>
      </LegalPage>
    </PageShell>
  );
}
