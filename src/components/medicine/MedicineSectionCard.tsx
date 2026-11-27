import React from 'react';
import { VerifiedBadge } from '../common/Badges';

interface MedicineSectionCardProps {
  id: string;
  title: string;
  icon: React.ReactNode;
  iconBgClass?: string;
  items: string[];
  footnote?: string;
}

export const MedicineSectionCard: React.FC<MedicineSectionCardProps> = ({
  id,
  title,
  icon,
  iconBgClass = 'bg-primary-soft text-primary',
  items,
  footnote,
}) => {
  return (
    <section
      id={id}
      className="scroll-mt-24 rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-card"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span
            className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${iconBgClass}`}
          >
            {icon}
          </span>
          <h2 className="font-display text-lg font-bold text-foreground">{title}</h2>
        </div>
        <VerifiedBadge />
      </div>

      <ul className="mt-4 space-y-2.5">
        {items.map((item) => (
          <li
            key={item}
            className="flex items-start gap-2.5 text-sm sm:text-[15px] leading-relaxed text-foreground/90"
          >
            <span
              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-verified"
              aria-hidden="true"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      {footnote && (
        <p className="mt-3 text-xs text-muted-foreground">{footnote}</p>
      )}
    </section>
  );
};
