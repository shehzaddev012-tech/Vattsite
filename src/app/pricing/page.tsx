import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import { PricingTable } from "@/components/PricingTable";
import { pricingFaq, pricingNote } from "@/config/pricing";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Pricing",
  description: `Sky Bridge plans: Free for personal use, Pro and Team. ${pricingNote}`,
  path: "/pricing/",
});

export default function PricingPage() {
  return (
    <>
      <PageHeader eyebrow="Pricing" title="Simple plans. Free for personal use." lead={pricingNote} />
      <div className="container-x py-14">
        <PricingTable />

        <p className="mx-auto mt-10 max-w-xl rounded-xl border border-line bg-elev p-4 text-center text-sm text-muted">
          <strong className="text-fg">No payments are taken on this site yet.</strong> Every plan button opens the
          waitlist form.
        </p>

        <section aria-labelledby="faq" className="mx-auto mt-20 max-w-3xl">
          <h2 id="faq" className="text-2xl font-bold">
            Pricing questions
          </h2>
          <div className="mt-6 divide-y divide-line rounded-2xl border border-line bg-elev">
            {pricingFaq.map((f) => (
              <details key={f.q} className="group p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden className="text-accent-text transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
