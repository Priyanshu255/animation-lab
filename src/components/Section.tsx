export function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="mb-10">
        <h2 className="text-2xl font-semibold text-white">{title}</h2>
        {description && (
          <p className="mt-2 max-w-2xl text-white/60">{description}</p>
        )}
      </div>

      {children}
    </section>
  );
}
