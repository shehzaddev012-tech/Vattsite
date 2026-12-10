"use client";

import { useId, useState } from "react";
import { site } from "@/config/site";
import { plans } from "@/config/pricing";

export type Os = "Windows" | "macOS" | "Linux";
const osOptions: Os[] = ["Windows", "macOS", "Linux"];

type Props = {
  defaultPlan?: string;
  defaultOs?: Os;
  /** What the submission is for, sent as the "source" field. */
  source?: string;
  submitLabel?: string;
  onDone?: () => void;
};

type Errors = Partial<Record<"name" | "email" | "plan" | "os", string>>;
type Status = "idle" | "sending" | "success" | "mailto" | "error";

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function WaitlistForm({ defaultPlan = "pro", defaultOs = "Windows", source = "waitlist", submitLabel = "Join the waitlist", onDone }: Props) {
  const uid = useId();
  const [values, setValues] = useState({ name: "", email: "", plan: defaultPlan, os: defaultOs as string });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  const set = (k: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setValues((v) => ({ ...v, [k]: e.target.value }));

  function validate(): Errors {
    const e: Errors = {};
    if (values.name.trim().length < 2) e.name = "Please enter your name.";
    if (!emailRe.test(values.email.trim())) e.email = "Please enter a valid email address.";
    if (!plans.some((p) => p.id === values.plan)) e.plan = "Please choose a plan.";
    if (!osOptions.includes(values.os as Os)) e.os = "Please choose an operating system.";
    return e;
  }

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) {
      const first = Object.keys(e)[0];
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }

    const payload = {
      name: values.name.trim(),
      email: values.email.trim(),
      plan: plans.find((p) => p.id === values.plan)?.name ?? values.plan,
      os: values.os,
      source,
    };

    if (!site.waitlistEndpoint) {
      const subject = `Sky Bridge ${source === "notify" ? "notify me" : "waitlist"}: ${payload.plan} (${payload.os})`;
      const body = `Name: ${payload.name}\nEmail: ${payload.email}\nPlan: ${payload.plan}\nOperating system: ${payload.os}\n`;
      const href = `mailto:${site.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = href;
      setStatus("mailto");
      setMessage(`Your email app should open with the details filled in. Send that email to ${site.contactEmail} to join.`);
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(site.waitlistEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("success");
      setMessage("You are on the list. We will email you first.");
    } catch {
      setStatus("error");
      setMessage(`Something went wrong. Please try again, or email us at ${site.contactEmail}.`);
    }
  }

  if (status === "success" || status === "mailto") {
    return (
      <div role="status" className="rounded-xl border border-line bg-accent-soft p-5">
        <p className="font-semibold text-fg">{status === "success" ? "Thanks!" : "Almost done"}</p>
        <p className="mt-1 text-sm text-muted">{message}</p>
        {status === "mailto" && (
          <p className="mt-3 text-sm">
            <a
              className="link"
              href={`mailto:${site.contactEmail}?subject=${encodeURIComponent("Sky Bridge waitlist")}`}
            >
              Open email again
            </a>
          </p>
        )}
        {onDone && (
          <button type="button" className="btn btn-secondary mt-4" onClick={onDone}>
            Close
          </button>
        )}
      </div>
    );
  }

  const fieldError = (k: keyof Errors) =>
    errors[k] ? (
      <p id={`${uid}-${k}-err`} className="mt-1 text-sm text-danger">
        {errors[k]}
      </p>
    ) : null;

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-4">
      <div>
        <label htmlFor={`${uid}-name`} className="mb-1 block text-sm font-medium">
          Name
        </label>
        <input
          id={`${uid}-name`}
          name="name"
          autoComplete="name"
          className="field"
          value={values.name}
          onChange={set("name")}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? `${uid}-name-err` : undefined}
        />
        {fieldError("name")}
      </div>
      <div>
        <label htmlFor={`${uid}-email`} className="mb-1 block text-sm font-medium">
          Email
        </label>
        <input
          id={`${uid}-email`}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          className="field"
          value={values.email}
          onChange={set("email")}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? `${uid}-email-err` : undefined}
        />
        {fieldError("email")}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-plan`} className="mb-1 block text-sm font-medium">
            Plan
          </label>
          <select
            id={`${uid}-plan`}
            name="plan"
            className="field"
            value={values.plan}
            onChange={set("plan")}
            aria-invalid={errors.plan ? true : undefined}
          >
            {plans.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
          {fieldError("plan")}
        </div>
        <div>
          <label htmlFor={`${uid}-os`} className="mb-1 block text-sm font-medium">
            Operating system
          </label>
          <select
            id={`${uid}-os`}
            name="os"
            className="field"
            value={values.os}
            onChange={set("os")}
            aria-invalid={errors.os ? true : undefined}
          >
            {osOptions.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
          {fieldError("os")}
        </div>
      </div>
      {status === "error" && (
        <p role="alert" className="rounded-lg border border-danger/50 p-3 text-sm text-danger">
          {message}
        </p>
      )}
      <button type="submit" className="btn btn-primary w-full" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : submitLabel}
      </button>
      <p className="text-xs text-muted">
        We only use these details to email you about Sky Bridge. No payment is taken.
        {!site.waitlistEndpoint && " Submitting opens your email app."}
      </p>
    </form>
  );
}
