import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="relative overflow-hidden">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden />
      <div className="container-x relative flex min-h-[60vh] flex-col items-start justify-center py-20">
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-3 text-4xl font-extrabold sm:text-6xl">No connection to this page.</h1>
        <p className="mt-4 max-w-lg text-lg text-muted">
          The page you asked for does not exist, or it moved. Check the address, or start from the home page.
        </p>
        <div className="mt-6 flex items-center gap-2 rounded-md bg-[#d93025] px-3 py-2 font-mono text-sm text-white" aria-hidden>
          <span className="h-2 w-2 rounded-full bg-white" /> Disconnected
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-primary">
            Go to the home page
          </Link>
          <Link href="/help/" className="btn btn-secondary">
            Help
          </Link>
        </div>
      </div>
    </section>
  );
}
