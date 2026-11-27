import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertCircle,
  AlertTriangle,
  Archive,
  ArrowLeft,
  ArrowLeftRight,
  Bot,
  CalendarDays,
  FlaskConical,
  Pill,
  Sparkles,
  Stethoscope,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { getMedicineBySlug } from '../data/medicines';
import { DemoBadge, PrescriptionBadge } from '../components/common/Badges';
import { DemoNoticeBanner } from '../components/common/DemoNoticeBanner';
import { MedicineSectionCard } from '../components/medicine/MedicineSectionCard';
import { SourcesCard } from '../components/common/SourcesCard';
import { SafetyDisclaimer } from '../components/common/SafetyDisclaimer';
import { NotFoundPage } from './NotFoundPage';

export const MedicineDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { language, t } = useLanguage();
  const medicine = getMedicineBySlug(slug);

  useEffect(() => {
    if (medicine) {
      document.title = `${medicine.name[language]} — PharmaCheck`;
    }
  }, [medicine, language]);

  if (!medicine) {
    return <NotFoundPage />;
  }

  const anchors = [
    {
      id: 'activeIngredients',
      label: t.detailPage.sections.activeIngredients,
      icon: <FlaskConical className="h-4 w-4 text-primary" />,
    },
    {
      id: 'indications',
      label: t.detailPage.sections.indications,
      icon: <Stethoscope className="h-4 w-4 text-verified" />,
    },
    {
      id: 'contraindications',
      label: t.detailPage.sections.contraindications,
      icon: <AlertCircle className="h-4 w-4 text-destructive" />,
    },
    {
      id: 'sideEffects',
      label: t.detailPage.sections.sideEffects,
      icon: <AlertTriangle className="h-4 w-4 text-warning" />,
    },
    {
      id: 'storage',
      label: t.detailPage.sections.storage,
      icon: <Archive className="h-4 w-4 text-verified" />,
    },
  ];

  return (
    <div>
      {/* Header Band */}
      <section className="bg-gradient-hero border-b border-border/60 py-8 sm:py-10">
        <div className="container-page space-y-6">
          <Link
            to="/search"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-strong"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{t.detailPage.backToSearch}</span>
          </Link>

          <div className="rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-card">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <PrescriptionBadge status={medicine.prescriptionStatus} />
                  <DemoBadge />
                </div>

                <div className="flex items-center gap-3.5">
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-sm">
                    <Pill className="h-6 w-6 -rotate-45" />
                  </span>
                  <div>
                    <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-foreground">
                      {medicine.name[language]}
                    </h1>
                    <p className="text-sm font-medium text-muted-foreground">{medicine.inn}</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  to={`/compare?a=${medicine.slug}`}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-border bg-background px-4 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
                >
                  <ArrowLeftRight className="h-4 w-4 text-primary" />
                  <span>{t.detailPage.compareButton}</span>
                </Link>
                <Link
                  to={`/assistant?medicine=${medicine.slug}`}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-gradient-primary px-5 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:brightness-105"
                >
                  <Bot className="h-4 w-4" />
                  <span>{t.detailPage.askAiButton}</span>
                </Link>
              </div>
            </div>

            {/* 4 Metadata Tiles */}
            <div className="mt-6 grid grid-cols-1 gap-3 border-t border-border pt-6 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl bg-muted/60 p-3.5">
                <p className="text-xs font-medium text-muted-foreground">
                  {t.detailPage.pharmaGroup}
                </p>
                <p className="mt-1 text-sm font-semibold text-foreground">
                  {medicine.pharmaGroup[language]}
                </p>
              </div>
              <div className="rounded-2xl bg-muted/60 p-3.5">
                <p className="text-xs font-medium text-muted-foreground">
                  {t.detailPage.dosageForm}
                </p>
                <p className="mt-1 text-sm font-semibold text-foreground">
                  {medicine.dosageForm[language]}
                </p>
              </div>
              <div className="rounded-2xl bg-muted/60 p-3.5">
                <p className="text-xs font-medium text-muted-foreground">{t.detailPage.inn}</p>
                <p className="mt-1 text-sm font-semibold text-foreground">{medicine.inn}</p>
              </div>
              <div className="rounded-2xl bg-muted/60 p-3.5">
                <p className="text-xs font-medium text-muted-foreground">
                  {t.detailPage.tradeNames}
                </p>
                <p className="mt-1 text-sm font-semibold text-foreground">
                  {medicine.tradeNames.join(', ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container-page space-y-6 pt-8">
        <DemoNoticeBanner />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left Main Column */}
          <div className="space-y-5 lg:col-span-8">
            <MedicineSectionCard
              id="activeIngredients"
              title={t.detailPage.sections.activeIngredients}
              icon={<FlaskConical className="h-5 w-5" />}
              iconBgClass="bg-primary-soft text-primary"
              items={medicine.activeIngredients[language]}
              footnote={t.detailPage.perDoseNote}
            />

            <MedicineSectionCard
              id="indications"
              title={t.detailPage.sections.indications}
              icon={<Stethoscope className="h-5 w-5" />}
              iconBgClass="bg-verified-soft text-verified"
              items={medicine.indications[language]}
            />

            <MedicineSectionCard
              id="contraindications"
              title={t.detailPage.sections.contraindications}
              icon={<AlertCircle className="h-5 w-5" />}
              iconBgClass="bg-destructive-soft text-destructive"
              items={medicine.contraindications[language]}
            />

            <MedicineSectionCard
              id="sideEffects"
              title={t.detailPage.sections.sideEffects}
              icon={<AlertTriangle className="h-5 w-5" />}
              iconBgClass="bg-warning-soft text-warning"
              items={medicine.sideEffects[language]}
            />

            <MedicineSectionCard
              id="storage"
              title={t.detailPage.sections.storage}
              icon={<Archive className="h-5 w-5" />}
              iconBgClass="bg-verified-soft text-verified"
              items={medicine.storage[language]}
            />

            {/* AI Explanation Card */}
            <div className="rounded-2xl border border-ai/20 bg-ai-soft p-5 sm:p-6">
              <div className="flex items-center gap-2 text-sm font-bold text-ai-foreground">
                <Sparkles className="h-4 w-4 text-ai" />
                <span>{t.badges.aiExplanation}</span>
              </div>
              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-foreground/90">
                {medicine.aiExplanation[language]}
              </p>
              <p className="mt-3 text-xs font-medium text-ai-foreground/80">
                {t.detailPage.aiFooter}
              </p>
            </div>
          </div>

          {/* Right Sticky Sidebar */}
          <aside className="space-y-5 lg:sticky lg:top-24 lg:col-span-4">
            <nav
              aria-label="Sections"
              className="rounded-2xl border border-border bg-card p-4 shadow-card"
            >
              <ul className="space-y-1">
                {anchors.map((a) => (
                  <li key={a.id}>
                    <a
                      href={`#${a.id}`}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-foreground/85 transition-colors hover:bg-primary-soft hover:text-primary-strong"
                    >
                      {a.icon}
                      <span>{a.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <SourcesCard sources={medicine.sources} />

            <div className="flex items-center gap-2 px-1 text-xs font-medium text-muted-foreground">
              <CalendarDays className="h-4 w-4" />
              <span>
                {t.detailPage.lastChecked} {medicine.lastChecked}
              </span>
            </div>

            <SafetyDisclaimer variant="compact" />
          </aside>
        </div>
      </section>
    </div>
  );
};
