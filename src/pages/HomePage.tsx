import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Bot,
  CheckCircle2,
  FlaskConical,
  GitCompareArrows,
  Languages,
  Pill,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { MEDICINES, POPULAR_SLUGS } from '../data/medicines';
import { DemoBadge, HeroVerifiedBadge } from '../components/common/Badges';
import { SearchBar } from '../components/common/SearchBar';
import { SafetyDisclaimer } from '../components/common/SafetyDisclaimer';

export const HomePage: React.FC = () => {
  const { language, t } = useLanguage();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  useEffect(() => {
    document.title = t.meta.homeTitle;
  }, [t.meta.homeTitle]);

  const previewMed = MEDICINES[0]; // Paracetamol
  const popularMedicines = POPULAR_SLUGS.map((slug) =>
    MEDICINES.find((m) => m.slug === slug)
  ).filter((m): m is NonNullable<typeof m> => Boolean(m));

  const handleSearchSubmit = (val: string) => {
    const trimmed = val.trim();
    navigate(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : '/search');
  };

  const featureIcons = [
    <BookOpen key="book" className="h-5 w-5" />,
    <FlaskConical key="flask" className="h-5 w-5" />,
    <AlertTriangle key="warn" className="h-5 w-5" />,
    <GitCompareArrows key="cmp" className="h-5 w-5" />,
    <Bot key="bot" className="h-5 w-5" />,
  ];

  const toneClasses = {
    primary: 'bg-primary-soft text-primary',
    verified: 'bg-verified-soft text-verified',
    warning: 'bg-warning-soft text-warning',
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-hero border-b border-border/50 pb-16 pt-10 sm:pb-24 sm:pt-14">
        <div className="container-page grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Hero Column */}
          <div className="lg:col-span-7 space-y-6">
            <HeroVerifiedBadge />

            <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              {t.hero.title}
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {t.hero.subtitle}
            </p>

            <div className="max-w-xl pt-1">
              <SearchBar
                value={query}
                onChange={setQuery}
                onSubmit={handleSearchSubmit}
                compactMobileButton
              />
            </div>

            {/* Popular medicine chips */}
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
              <span className="font-medium text-muted-foreground">{t.hero.popularLabel}</span>
              {popularMedicines.map((med) => (
                <Link
                  key={med.slug}
                  to={`/medicines/${med.slug}`}
                  className="rounded-full border border-border bg-background/90 px-3 py-1 text-xs font-semibold text-foreground shadow-sm transition-colors hover:border-primary/40 hover:bg-primary-soft hover:text-primary-strong"
                >
                  {med.name[language]}
                </Link>
              ))}
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-3 gap-4 border-t border-border/80 pt-6 max-w-xl">
              <div>
                <p className="font-display text-2xl sm:text-3xl font-extrabold text-primary">
                  {t.hero.metrics.sourcesCount}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
                  {t.hero.metrics.sourcesLabel}
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-extrabold text-primary">
                  {t.hero.metrics.languagesCount}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
                  {t.hero.metrics.languagesLabel}
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-extrabold text-primary">
                  {t.hero.metrics.diagnosesCount}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
                  {t.hero.metrics.diagnosesLabel}
                </p>
              </div>
            </div>
          </div>

          {/* Right Hero Preview Card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <Link
                to={`/medicines/${previewMed.slug}`}
                className="block rounded-3xl border border-border bg-card p-6 shadow-elevated transition-transform hover:-translate-y-0.5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-sm">
                      <Pill className="h-5 w-5 -rotate-45" />
                    </span>
                    <div>
                      <h2 className="font-display text-lg font-bold text-foreground">
                        {previewMed.name[language]}
                      </h2>
                      <p className="text-xs font-medium text-muted-foreground">
                        {previewMed.dosageForm[language]}
                      </p>
                    </div>
                  </div>
                  <DemoBadge />
                </div>

                {/* Green Verified Inner Box */}
                <div className="mt-5 rounded-2xl border border-verified/20 bg-verified-soft p-4">
                  <p className="inline-flex items-center gap-1.5 text-xs font-bold text-verified-foreground">
                    <CheckCircle2 className="h-3.5 w-3.5 text-verified" />
                    <span>{t.hero.previewSectionLabel}</span>
                  </p>
                  <ul className="mt-2.5 space-y-1.5 text-xs sm:text-sm text-foreground/90">
                    {previewMed.indications[language].map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-verified" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Blue AI Explanation Inner Box */}
                <div className="mt-3.5 rounded-2xl border border-ai/20 bg-ai-soft p-4">
                  <p className="inline-flex items-center gap-1.5 text-xs font-bold text-ai-foreground">
                    <Sparkles className="h-3.5 w-3.5 text-ai" />
                    <span>{t.badges.aiExplanation}</span>
                  </p>
                  <p className="mt-2 line-clamp-3 text-xs sm:text-sm leading-relaxed text-foreground/85">
                    {previewMed.aiExplanation[language]}
                  </p>
                </div>
              </Link>

              {/* Floating Language Pill */}
              <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-border bg-background px-3.5 py-2 text-xs font-semibold text-foreground shadow-elevated sm:absolute sm:-bottom-4 sm:left-5 sm:mt-0">
                <Languages className="h-3.5 w-3.5 text-primary" />
                <span>{t.badges.bilingualPill}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Assistant Spotlight Banner */}
      <section className="container-page pt-16 sm:pt-20">
        <div className="rounded-3xl border border-border bg-gradient-soft p-6 sm:p-10 shadow-card">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs font-bold uppercase tracking-wider text-primary">
                {t.spotlight.eyebrow}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold leading-tight text-foreground">
                {t.spotlight.title}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
                {t.spotlight.description}
              </p>
              <div className="pt-2">
                <Link
                  to="/assistant"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-gradient-primary px-6 text-sm font-semibold text-primary-foreground shadow-glow transition-all hover:brightness-105 hover:-translate-y-px"
                >
                  <Bot className="h-4 w-4" />
                  <span>{t.spotlight.cta}</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {t.spotlight.rules.map((rule) => (
                <div
                  key={rule}
                  className="flex items-center gap-3 rounded-2xl border border-border/80 bg-background/95 p-4 shadow-card"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-verified-soft text-verified">
                    <CheckCircle2 className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-semibold text-foreground">{rule}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container-page pt-16 sm:pt-24">
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-primary">
            {t.features.eyebrow}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-foreground">
            {t.features.title}
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-6">
          {t.features.items.map((item, idx) => {
            const spanClass = idx < 3 ? 'md:col-span-2' : 'md:col-span-3';
            return (
              <Link
                key={item.title}
                to={item.href}
                className={`${spanClass} group flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-elevated`}
              >
                <div>
                  <span
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${toneClasses[item.tone]}`}
                  >
                    {featureIcons[idx]}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>

                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-transform group-hover:translate-x-0.5">
                  <span>{t.features.openLink}</span>
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* How It Works */}
      <section className="container-page pt-16 sm:pt-24">
        <div className="text-center space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-primary">
            {t.howItWorks.eyebrow}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-foreground">
            {t.howItWorks.title}
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {t.howItWorks.steps.map((step) => (
            <div
              key={step.number}
              className="rounded-2xl border border-border bg-card p-6 shadow-card"
            >
              <span className="inline-flex rounded-xl bg-primary-soft px-3 py-1 font-display text-sm font-extrabold text-primary">
                {step.number}
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Full Safety Disclaimer */}
      <section className="container-page pt-16 sm:pt-20">
        <SafetyDisclaimer variant="full" />
      </section>
    </div>
  );
};
