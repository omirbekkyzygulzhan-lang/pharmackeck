import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeftRight, ArrowRight, Pill } from 'lucide-react';
import type { Medicine } from '../../types/medicine';
import { useLanguage } from '../../i18n/LanguageContext';
import { DemoBadge, PrescriptionBadge } from '../common/Badges';

interface MedicineCardProps {
  medicine: Medicine;
}

export const MedicineCard: React.FC<MedicineCardProps> = ({ medicine }) => {
  const { language, t } = useLanguage();

  return (
    <article className="flex flex-col justify-between rounded-2xl border border-border bg-card p-5 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-elevated">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
              <Pill className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <h2 className="font-display text-lg font-bold text-foreground truncate">
                {medicine.name[language]}
              </h2>
              <p className="text-xs font-medium text-muted-foreground">{medicine.inn}</p>
            </div>
          </div>
          <div className="shrink-0">
            <PrescriptionBadge status={medicine.prescriptionStatus} />
          </div>
        </div>

        <div className="mt-4 space-y-1 text-sm">
          <p className="font-medium text-foreground/90">{medicine.pharmaGroup[language]}</p>
          <p className="text-xs text-muted-foreground">{medicine.dosageForm[language]}</p>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          <DemoBadge />
          {medicine.tradeNames.map((trade) => (
            <span
              key={trade}
              className="rounded-full bg-primary-soft px-2.5 py-0.5 text-xs font-medium text-primary-strong"
            >
              {trade}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-5 flex items-center gap-2 pt-2">
        <Link
          to={`/medicines/${medicine.slug}`}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary-soft px-4 py-2.5 text-sm font-semibold text-primary-strong transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          <span>{t.searchPage.detailsButton}</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to={`/compare?a=${medicine.slug}`}
          title={t.searchPage.compareTooltip}
          aria-label={t.searchPage.compareTooltip}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-background text-muted-foreground transition-colors hover:border-primary/40 hover:bg-primary-soft hover:text-primary"
        >
          <ArrowLeftRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
};
