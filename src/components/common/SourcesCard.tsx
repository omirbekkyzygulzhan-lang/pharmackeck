import React from 'react';
import { ExternalLink } from 'lucide-react';
import type { MedicineSource } from '../../types/medicine';
import { useLanguage } from '../../i18n/LanguageContext';

interface SourcesCardProps {
  sources: MedicineSource[];
  titlePrefix?: string;
}

export const SourcesCard: React.FC<SourcesCardProps> = ({ sources, titlePrefix }) => {
  const { language, t } = useLanguage();

  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-card">
      {titlePrefix && (
        <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-primary">
          {titlePrefix}
        </p>
      )}
      <h3 className="font-display text-base font-bold text-foreground">
        {t.detailPage.sourcesTitle}
      </h3>
      <ul className="mt-4 space-y-3.5">
        {sources.map((source) => (
          <li key={source.id} className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-soft text-xs font-bold text-primary-strong">
              {source.id}
            </span>
            <div className="min-w-0 flex-1">
              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-start gap-1.5 text-sm font-semibold text-foreground transition-colors hover:text-primary"
              >
                <span>{source.title[language]}</span>
                <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
              </a>
              <p className="mt-0.5 text-xs text-muted-foreground">{source.organization}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
