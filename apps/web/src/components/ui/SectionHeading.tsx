import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  description,
  action
}: {
  eyebrow: string;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-coral">{eyebrow}</p>
        <h2 className="mt-3 font-display text-4xl leading-tight md:text-5xl">{title}</h2>
        <p className="mt-4 text-lg leading-8 text-charcoal/70 dark:text-white/70">{description}</p>
      </div>
      {action}
    </div>
  );
}
