import React, { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  AlertTriangle,
  Archive,
  ArrowLeftRight,
  ExternalLink,
  FlaskConical,
  Pill,
  Search,
  Stethoscope,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { getMedicineBySlug, MEDICINES } from '../data/medicines';
import { PrescriptionBadge, VerifiedBadge } from '../components/common/Badges';
import { DemoNoticeBanner } from '../components/common/DemoNoticeBanner';
import { SourcesCard } from '../components/common/SourcesCard';
import { SafetyDisclaimer } from '../components/common/SafetyDisclaimer';

export const ComparePage: React.FC = () => {
  const { language, t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();

  const slugA = searchParams.get('a') ?? '';
  const slugB = searchParams.get('b') ?? '';

  const medA = getMedicineBySlug(slugA);
  const medB = getMedicineBySlug(slugB);

  useEffect(() => {
    document.title = t.meta.compareTitle;
  }, [t.meta.compareTitle]);

  const updateSelection = (nextA: string, nextB: string) => {
    const params: Record<string, string> = {};
    if (nextA) params.a = nextA;
    if (nextB) params.b = nextB;
    setSearchParams(params);
  };

  const handleSwap = () => {
    updateSelection(slugB, slugA);
  };

  const sections = [
    {
      key: 'activeIngredients' as const,
      title: t.detailPage.sections.activeIngredients,
      icon: <FlaskConical className="h-5 w-5" />,
      iconClass: 'bg-primary-soft text-primary',
    },
    {
      key: 'indications' as const,
      title: t.detailPage.sections.indications,
      icon: <Stethoscope className="h-5 w-5" />,
      iconClass: 'bg-verified-soft text-verified',
    },
    {
      key: 'contraindications' as const,
      title: t.detailPage.sections.contraindications,
      icon: <AlertCircle className="h-5 w-5" />,
      iconClass: 'bg-destructive-soft text-destructive',
    },
    {
      key: 'sideEffects' as const,
      title: t.detailPage.sections.sideEffects,
      icon: <AlertTriangle className="h-5 w-5" />,
      iconClass: 'bg-warning-soft text-warning',
    },
    {
      key: 'storage' as const,
      title: t.detailPage.sections.storage,
      icon: <Archive className="h-5 w-5" />,
      iconClass: 'bg-verified-soft text-verified',
    },
  ];

  return (
    <div>
      {/* Header + Selectors Band */}
      <section className="bg-gradient-hero border-b border-border/60 py-10 sm:py-12">
        <div className="container-page space-y-6">
          <div className="space-y-2">
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-foreground">
              {t.comparePage.title}
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground">
              {t.comparePage.subtitle}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <div className="flex-1 space-y-1.5">
              <label
                htmlFor="compare-select-a"
                className="block text-xs font-bold text-foreground/80"
              >
                {t.comparePage.firstMedicine}
              </label>
              <select
                id="compare-select-a"
                value={slugA}
                onChange={(e) => updateSelection(e.target.value, slugB)}
                className="h-12 w-full rounded-2xl border border-border bg-background px-4 text-sm font-semibold text-foreground shadow-card focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30"
              >
                <option value="">{t.comparePage.selectPlaceholder}</option>
                {MEDICINES.map((m) => (
                  <option key={m.slug} value={m.slug}>
                    {m.name[language]} · {m.inn}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={handleSwap}
              aria-label={t.comparePage.swapAriaLabel}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center self-center rounded-full border border-border bg-background text-muted-foreground shadow-card transition-colors hover:border-primary/40 hover:bg-primary-soft hover:text-primary sm:mb-0.5"
            >
              <ArrowLeftRight className="h-4 w-4" />
            </button>

            <div className="flex-1 space-y-1.5">
              <label
                htmlFor="compare-select-b"
                className="block text-xs font-bold text-foreground/80"
              >
                {t.comparePage.secondMedicine}
              </label>
              <select
                id="compare-select-b"
                value={slugB}
                onChange={(e) => updateSelection(slugA, e.target.value)}
                className="h-12 w-full rounded-2xl border border-border bg-background px-4 text-sm font-semibold text-foreground shadow-card focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30"
              >
                <option value="">{t.comparePage.selectPlaceholder}</option>
                {MEDICINES.map((m) => (
                  <option key={m.slug} value={m.slug}>
                    {m.name[language]} · {m.inn}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="container-page space-y-6 pt-8">
        <DemoNoticeBanner />

        {!medA || !medB ? (
          <div className="rounded-3xl border border-border bg-card p-10 sm:p-12 text-center shadow-card">
            <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft text-primary">
              <Search className="h-6 w-6" />
            </span>
            <h2 className="mt-4 font-display text-xl font-bold text-foreground">
              {t.comparePage.emptyTitle}
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
              {t.comparePage.emptyDescription}
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="rounded-2xl border border-ai/20 bg-ai-soft px-4 py-3 text-xs sm:text-sm font-medium text-ai-foreground">
              {medA.slug === medB.slug
                ? t.comparePage.sameMedicineNotice
                : t.comparePage.infoBanner}
            </div>

            {/* Summary Header Cards */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {[medA, medB].map((med, idx) => (
                <div
                  key={`${med.slug}-${idx}`}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-card p-5 shadow-card"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-primary text-primary-foreground">
                      <Pill className="h-5 w-5 -rotate-45" />
                    </span>
                    <div className="min-w-0">
                      <h2 className="truncate font-display text-lg font-bold text-foreground">
                        {med.name[language]}
                      </h2>
                      <p className="truncate text-xs text-muted-foreground">
                        {med.pharmaGroup[language]}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-1.5">
                    <PrescriptionBadge status={med.prescriptionStatus} />
                    <Link
                      to={`/medicines/${med.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                    >
                      <span>{t.comparePage.detailsLink}</span>
                      <ExternalLink className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* Side-by-side Section Cards */}
            {sections.map((section) => (
              <div
                key={section.key}
                className="overflow-hidden rounded-2xl border border-border bg-card shadow-card"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/80 px-5 py-4">
                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ${section.iconClass}`}
                    >
                      {section.icon}
                    </span>
                    <h3 className="font-display text-base sm:text-lg font-bold text-foreground">
                      {section.title}
                    </h3>
                  </div>
                  <VerifiedBadge />
                </div>

                <div className="grid grid-cols-1 divide-y divide-border/80 md:grid-cols-2 md:divide-x md:divide-y-0">
                  {[medA, medB].map((med, colIdx) => (
                    <div key={`${med.slug}-${section.key}-${colIdx}`} className="p-5">
                      <ul className="space-y-2">
                        {med[section.key][language].map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground/90"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-verified" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Side-by-side Sources */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <SourcesCard sources={medA.sources} titlePrefix={medA.name[language]} />
              <SourcesCard sources={medB.sources} titlePrefix={medB.name[language]} />
            </div>
          </div>
        )}

        <div className="pt-2">
          <SafetyDisclaimer variant="compact" />
        </div>
      </section>
    </div>
  );
};
