// TODO(owner): confirm plans and prices before launch

/**
 * Plans shown on /pricing and in the home page teaser.
 * Prices are numbers in `currency`. `null` means "no price for this billing period".
 * Every plan button opens the waitlist form; no payments are taken on this site yet.
 */

export type Billing = "monthly" | "yearly";

export type PlanFeature = {
  text: string;
  /** Shows a "Coming soon" label next to the feature. */
  comingSoon?: boolean;
};

export type Plan = {
  id: "free" | "pro" | "team";
  name: string;
  summary: string;
  /** Price per month when billed monthly. 0 = free. */
  monthly: number | null;
  /** Price per year when billed yearly. */
  yearly: number | null;
  /** Unit after the price, e.g. "/ month" or "/ user / month". */
  unitMonthly: string;
  unitYearly: string;
  features: PlanFeature[];
  cta: string;
  highlighted?: boolean;
};

export const currency = "$";

export const plans: Plan[] = [
  {
    id: "free",
    name: "Free",
    summary: "For personal use.",
    monthly: 0,
    yearly: 0,
    unitMonthly: "",
    unitYearly: "",
    features: [
      { text: "Personal use" },
      { text: "All core features" },
      { text: "Community support" },
    ],
    cta: "Get early access",
  },
  {
    id: "pro",
    name: "Pro",
    summary: "For professionals.",
    monthly: 9,
    yearly: 90,
    unitMonthly: "/ month",
    unitYearly: "/ year",
    features: [
      { text: "For professional use" },
      { text: "Hear remote sound" },
      { text: "Priority support" },
    ],
    cta: "Join the waitlist",
    highlighted: true,
  },
  {
    id: "team",
    name: "Team",
    summary: "For teams.",
    monthly: 19,
    yearly: null,
    unitMonthly: "/ user / month",
    unitYearly: "/ user / month",
    features: [
      { text: "Everything in Pro" },
      { text: "Central billing", comingSoon: true },
      { text: "Team onboarding", comingSoon: true },
    ],
    cta: "Join the waitlist",
  },
];

export const pricingNote = "Payments open soon. Join the waitlist and we will email you first.";

export const pricingFaq: { q: string; a: string }[] = [
  {
    q: "Can I pay now?",
    a: "Not yet. Payments open soon. Join the waitlist and we will email you first.",
  },
  {
    q: "Can I use Sky Bridge today?",
    a: "Yes. The Windows app is available to download now, with no sign-up.",
  },
  {
    q: "Are these prices final?",
    a: "They can still change before payments open. Everyone on the waitlist hears about the final prices first.",
  },
  {
    q: "What happens when I join the waitlist?",
    a: "We keep your name, email, chosen plan and operating system, and email you when payments or your platform open. Nothing else.",
  },
  {
    q: "Is there a version for macOS or Linux?",
    a: "Not yet. Both are coming soon. Pick your system in the form and we will tell you when it is ready.",
  },
];

/** Format a plan price for the given billing period. */
export function formatPrice(plan: Plan, billing: Billing): { amount: string; unit: string; note?: string } {
  if (plan.monthly === 0) return { amount: `${currency}0`, unit: "", note: "Free for personal use" };
  if (billing === "yearly") {
    if (plan.yearly === null) {
      return {
        amount: `${currency}${plan.monthly}`,
        unit: plan.unitMonthly,
        note: "Yearly billing not offered yet",
      };
    }
    return { amount: `${currency}${plan.yearly}`, unit: plan.unitYearly, note: "Billed yearly" };
  }
  return { amount: `${currency}${plan.monthly}`, unit: plan.unitMonthly, note: "Billed monthly" };
}
