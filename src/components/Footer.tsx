import Link from "next/link";
import { site } from "@/config/site";
import { Wordmark } from "./Logo";

const product = [
  { href: "/download/", label: "Download" },
  { href: "/features/", label: "Features" },
  { href: "/meetings/", label: "Meeting mode" },
  { href: "/security/", label: "Security" },
  { href: "/pricing/", label: "Pricing" },
  { href: "/help/", label: "Help" },
];

const legal = [
  { href: "/privacy/", label: "Privacy" },
  { href: "/terms/", label: "Terms" },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 border-t border-line bg-sunk">
      <div className="container-x grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <Wordmark />
          <p className="mt-4 max-w-sm text-sm text-muted">
            Vatt is a product of{" "}
            <a href={site.companyUrl} className="link">
              {site.company}
            </a>
            .
          </p>
          <p className="mt-2 text-sm text-muted">
            Contact:{" "}
            <a href={`mailto:${site.contactEmail}`} className="link">
              {site.contactEmail}
            </a>
          </p>
        </div>
        <nav aria-label="Product">
          <h2 className="text-sm font-semibold text-fg">Product</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {product.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-muted hover:text-fg">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Legal">
          <h2 className="text-sm font-semibold text-fg">Legal</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-muted hover:text-fg">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-line">
        <p className="container-x py-5 text-xs text-muted">
          © {year} {site.company}. Vatt {site.downloadVersion} for Windows.
        </p>
      </div>
    </footer>
  );
}
