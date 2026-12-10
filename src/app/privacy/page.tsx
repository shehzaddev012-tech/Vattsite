import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Privacy policy (draft)",
  description: `Draft privacy policy for Sky Bridge by ${site.company}. To be reviewed.`,
  path: "/privacy/",
});

// TODO(owner): have this policy reviewed before launch.
export default function PrivacyPage() {
  const analyticsOn = Boolean(site.analytics.plausibleDomain);
  return (
    <LegalPage title="Privacy policy">
      <p>
        This policy explains what {site.company} (“we”) collects through this website and the Sky Bridge app. Questions:{" "}
        <a href={`mailto:${site.contactEmail}`} className="link">
          {site.contactEmail}
        </a>
        .
      </p>

      <h2>This website</h2>
      <p>
        {analyticsOn
          ? "This website uses Plausible, a privacy-friendly analytics service that does not use cookies, to count page visits."
          : "This website does not use tracking or analytics scripts, and does not set cookies."}
      </p>
      <p>
        If you join the waitlist or ask to be notified, we receive the name, email address, plan and operating system you
        enter. {site.waitlistEndpoint
          ? "The form is delivered to us through a form service."
          : "The form opens your email app, and we receive the email you send."}{" "}
        We use these details only to email you about Sky Bridge, and you can ask us to delete them at any time.
      </p>

      <h2>The Sky Bridge app</h2>
      <p>
        Sky Bridge sessions are end-to-end encrypted. The relay server that connects two computers sees which IDs connect to
        each other and when. It never sees screen or sound content, and it cannot read the session or guess the password.
      </p>
      <p>Sky Bridge does not require an account, so we do not hold a user profile for you.</p>

      <h2>Your rights</h2>
      <p>
        You can ask us what we hold about you, and ask us to correct or delete it, by emailing{" "}
        <a href={`mailto:${site.contactEmail}`} className="link">
          {site.contactEmail}
        </a>
        .
      </p>

      <h2>Changes</h2>
      <p>We will update this page if anything changes.</p>
    </LegalPage>
  );
}
