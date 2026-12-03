"use client";

import { useRef, useState } from "react";
import { WaitlistForm, type Os } from "./WaitlistForm";

type Props = {
  label: string;
  plan?: string;
  os?: Os;
  source?: string;
  title?: string;
  subtitle?: string;
  className?: string;
};

/** A button that opens the waitlist / notify-me form in a modal dialog. */
export function WaitlistButton({
  label,
  plan,
  os,
  source = "waitlist",
  title = "Join the waitlist",
  subtitle = "Payments open soon. Join the waitlist and we will email you first.",
  className = "btn btn-primary",
}: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [key, setKey] = useState(0);

  const open = () => {
    setKey((k) => k + 1); // fresh form each time
    ref.current?.showModal();
  };
  const close = () => ref.current?.close();

  return (
    <>
      <button type="button" className={className} onClick={open} aria-haspopup="dialog">
        {label}
      </button>
      <dialog
        ref={ref}
        className="vatt-dialog"
        aria-labelledby={`wl-title-${source}-${plan ?? ""}-${os ?? ""}`}
        onClick={(e) => {
          if (e.target === ref.current) close();
        }}
      >
        <div className="p-6">
          <div className="mb-5 flex items-start justify-between gap-4">
            <div>
              <h2 id={`wl-title-${source}-${plan ?? ""}-${os ?? ""}`} className="text-xl font-bold">
                {title}
              </h2>
              <p className="mt-1 text-sm text-muted">{subtitle}</p>
            </div>
            <button
              type="button"
              onClick={close}
              className="-mr-2 -mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-muted hover:text-fg"
              aria-label="Close"
            >
              <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden>
                <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <WaitlistForm key={key} defaultPlan={plan} defaultOs={os} source={source} onDone={close} />
        </div>
      </dialog>
    </>
  );
}
