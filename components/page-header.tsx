export function PageHeader({
  eyebrow,
  title,
  description
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="mb-6">
      <p className="text-sm font-semibold uppercase tracking-wide text-navy-600">{eyebrow}</p>
      <h1 className="mt-2 text-3xl font-semibold text-navy-900">{title}</h1>
      <p className="mt-2 max-w-3xl text-clinical-ink/75">{description}</p>
    </section>
  );
}

