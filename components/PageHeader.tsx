interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
}

export default function PageHeader({
  eyebrow,
  title,
  description,
}: PageHeaderProps) {
  return (
    <div className="border-b border-carbon-700/50 bg-carbon-900">
      <div className="mx-auto max-w-content px-4 pb-14 pt-32 sm:px-6 lg:px-8 lg:pt-40">
        {eyebrow && (
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-accent">
            {eyebrow}
          </p>
        )}
        <h1 className="font-display text-4xl font-extrabold tracking-tight text-bone sm:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-bone-muted">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
