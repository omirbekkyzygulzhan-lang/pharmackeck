import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SearchX } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { MEDICINES, POPULAR_SLUGS, searchMedicines } from '../data/medicines';
import { SearchBar } from '../components/common/SearchBar';
import { DemoNoticeBanner } from '../components/common/DemoNoticeBanner';
import { MedicineCard } from '../components/medicine/MedicineCard';
import { SafetyDisclaimer } from '../components/common/SafetyDisclaimer';

export const SearchPage: React.FC = () => {
  const { language, t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') ?? '';
  const [inputValue, setInputValue] = useState(initialQuery);

  useEffect(() => {
    document.title = t.meta.searchTitle;
  }, [t.meta.searchTitle]);

  useEffect(() => {
    setInputValue(searchParams.get('q') ?? '');
  }, [searchParams]);

  const activeQuery = searchParams.get('q') ?? '';
  const results = searchMedicines(inputValue);

  const handleSubmit = (val: string) => {
    const trimmed = val.trim();
    if (trimmed) {
      setSearchParams({ q: trimmed });
    } else {
      setSearchParams({});
    }
  };

  const handleChange = (val: string) => {
    setInputValue(val);
    if (!val.trim()) {
      setSearchParams({});
    }
  };

  const popularMedicines = POPULAR_SLUGS.map((slug) =>
    MEDICINES.find((m) => m.slug === slug)
  ).filter((m): m is NonNullable<typeof m> => Boolean(m));

  const displayQuery = inputValue.trim() || activeQuery.trim();

  return (
    <div>
      {/* Top Header Band */}
      <section className="bg-gradient-hero border-b border-border/60 py-10 sm:py-12">
        <div className="container-page space-y-5">
          <div className="space-y-2">
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-foreground">
              {t.searchPage.title}
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground">
              {t.searchPage.subtitle}
            </p>
          </div>

          <div className="max-w-2xl">
            <SearchBar
              value={inputValue}
              onChange={handleChange}
              onSubmit={handleSubmit}
              showSuggestionsDropdown={false}
            />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container-page space-y-6 pt-8">
        <DemoNoticeBanner />

        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-display text-xl font-bold text-foreground">
            {displayQuery
              ? `${t.searchPage.resultsHeadingPrefix} «${displayQuery}»`
              : t.searchPage.allMedicinesHeading}
          </h2>
          <p className="text-sm font-medium text-muted-foreground">
            {t.searchPage.foundCount(results.length)}
          </p>
        </div>

        {results.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((med) => (
              <MedicineCard key={med.slug} medicine={med} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-border bg-card p-10 text-center shadow-card">
            <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft text-primary">
              <SearchX className="h-6 w-6" />
            </span>
            <h3 className="mt-4 font-display text-lg font-bold text-foreground">
              {t.searchPage.emptyTitle}
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
              {t.searchPage.emptyDescription}
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              {popularMedicines.map((med) => (
                <button
                  key={med.slug}
                  type="button"
                  onClick={() => handleSubmit(med.name[language])}
                  className="rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:bg-primary-soft hover:text-primary-strong"
                >
                  {med.name[language]}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                setInputValue('');
                setSearchParams({});
              }}
              className="mt-6 inline-flex h-10 items-center justify-center rounded-xl bg-primary-soft px-5 text-sm font-semibold text-primary-strong hover:bg-primary hover:text-primary-foreground"
            >
              {t.searchPage.resetFilter}
            </button>
          </div>
        )}

        <div className="pt-4">
          <SafetyDisclaimer variant="compact" />
        </div>
      </section>
    </div>
  );
};
