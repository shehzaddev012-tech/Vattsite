import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Terms of use (draft)",
  description: `Draft terms of use for Sky Bridge by ${site.company}. To be reviewed.`,
  path: "/terms/",
});

// TODO(owner): have these terms reviewed before launch.
export default function TermsPage() {
  return (
    <LegalPage title="Terms of use">
      <p>
        These terms apply to the Sky Bridge app and this website, provided by {site.company}. By using Sky Bridge you agree to them.
      </p>

      <h2>Using Sky Bridge</h2>
      <ul>
        <li>Only connect to computers you are allowed to access, and only with the consent of the person responsible.</li>
        <li>Do not use Sky Bridge for anything illegal, or to access, watch or control someone without their knowledge.</li>
        <li>Keep your ID and password to yourself unless you want someone to connect.</li>
      </ul>

      <h2>Plans and payments</h2>
      <p>
        No payments are taken on this website yet. Prices shown on the pricing page can change before payments open.
        Terms for paid plans will be published before any payment is taken.
      </p>

      <h2>The software</h2>
      <p>
        Sky Bridge is new software, provided “as is”. We work to keep it reliable and secure, but we cannot promise it will
        be free of errors or available at all times.
      </p>

      <h2>Liability</h2>
      <p>To the extent the law allows, {site.company} is not liable for indirect or consequential losses from using Sky Bridge.</p>

      <h2>Contact</h2>
      <p>
        <a href={`mailto:${site.contactEmail}`} className="link">
          {site.contactEmail}
        </a>
      </p>
    </LegalPage>
  );
}
