import { PageHeader } from "./ui";

export function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <PageHeader eyebrow="Legal" title={title} />
      <div className="container-x py-12">
        <p
          role="note"
          className="max-w-3xl rounded-xl border border-accent/60 bg-accent-soft p-4 font-semibold"
        >
          Draft – to be reviewed. This text is a placeholder and is not yet legally reviewed.
        </p>
        <div className="prose-vatt max-w-3xl">{children}</div>
      </div>
    </>
  );
}
