"use client";

import { useState } from "react";
import { formatPrice, plans, type Billing } from "@/config/pricing";
import { WaitlistButton } from "./WaitlistButton";

export function PricingTable() {
  const [billing, setBilling] = useState<Billing>("monthly");

  return (
    <div>
      <div className="flex justify-center">
        <div role="radiogroup" aria-label="Billing period" className="inline-flex rounded-full border border-line bg-elev p-1">
          {(["monthly", "yearly"] as const).map((b) => (
            <button
              key={b}
              type="button"
              role="radio"
              aria-checked={billing === b}
              onClick={() => setBilling(b)}
              className={`min-h-10 rounded-full px-5 text-sm font-semibold capitalize transition-colors ${
                billing === b ? "bg-accent text-accent-ink" : "text-muted hover:text-fg"
              }`}
            >
              {b}
            </button>
          ))}
        </div>
      </div>

      <ul className="mt-10 grid gap-5 lg:grid-cols-3">
        {plans.map((plan) => {
          const price = formatPrice(plan, billing);
          return (
            <li
              key={plan.id}
              className={`card relative flex flex-col p-6 ${plan.highlighted ? "border-accent ring-1 ring-accent" : ""}`}
            >
              {plan.highlighted && (
                <span className="absolute -top-3 left-6 rounded-full bg-accent px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-accent-ink">
                  Includes meeting mode
                </span>
              )}
              <h3 className="text-xl font-bold">{plan.name}</h3>
              <p className="mt-1 text-sm text-muted">{plan.summary}</p>
              <p className="mt-5 flex items-baseline gap-1.5">
                <span className="font-display text-4xl font-extrabold tracking-tight">{price.amount}</span>
                {price.unit && <span className="text-sm text-muted">{price.unit}</span>}
              </p>
              <p className="mt-1 h-5 text-xs text-muted">{price.note}</p>
              <ul className="mt-5 flex-1 space-y-2.5 text-sm">
                {plan.features.map((f) => (
                  <li key={f.text} className="flex items-start gap-2">
                    <svg viewBox="0 0 16 16" className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" aria-hidden>
                      <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span>
                      {f.text}
                      {f.comingSoon && (
                        <span className="ml-2 rounded border border-line px-1.5 py-0.5 text-[11px] text-muted">Coming soon</span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <WaitlistButton
                  label={plan.cta}
                  plan={plan.id}
                  source="waitlist"
                  title={`${plan.name}: get early access`}
                  className={`btn w-full ${plan.highlighted ? "btn-primary" : "btn-secondary"}`}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
