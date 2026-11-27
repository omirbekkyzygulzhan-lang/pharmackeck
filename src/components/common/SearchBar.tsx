import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Pill, Search, X } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { searchMedicines } from '../../data/medicines';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (value: string) => void;
  showSuggestionsDropdown?: boolean;
  compactMobileButton?: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  onSubmit,
  showSuggestionsDropdown = true,
  compactMobileButton = false,
}) => {
  const { language, t } = useLanguage();
  const [focused, setFocused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const suggestions = searchMedicines(value).slice(0, 5);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setFocused(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFocused(false);
    onSubmit(value);
  };

  return (
    <div ref={containerRef} className="relative w-full">
      <form
        onSubmit={handleFormSubmit}
        className="flex items-center gap-2 rounded-2xl border border-border bg-background p-1.5 shadow-card transition-shadow focus-within:border-primary/40 focus-within:ring-2 focus-within:ring-ring/30"
      >
        <div className="flex flex-1 items-center gap-2.5 pl-3">
          <Search className="h-5 w-5 shrink-0 text-primary" />
          <input
            type="text"
            value={value}
            onFocus={() => setFocused(true)}
            onChange={(e) => onChange(e.target.value)}
            placeholder={t.hero.searchPlaceholder}
            aria-label={t.hero.searchPlaceholder}
            className="w-full bg-transparent py-2.5 text-sm sm:text-base text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          {value && (
            <button
              type="button"
              onClick={() => onChange('')}
              aria-label="Clear search"
              className="rounded-lg p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <button
          type="submit"
          className="inline-flex h-11 sm:h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-primary px-4 sm:px-6 text-sm sm:text-base font-semibold text-primary-foreground shadow-glow transition-all hover:brightness-105 hover:-translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {compactMobileButton ? (
            <>
              <Search className="h-4 w-4 sm:hidden" />
              <span className="hidden sm:inline">{t.hero.searchButton}</span>
            </>
          ) : (
            <span>{t.hero.searchButton}</span>
          )}
        </button>
      </form>

      {showSuggestionsDropdown && focused && suggestions.length > 0 && (
        <div className="absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border border-border bg-card shadow-elevated">
          <div className="border-b border-border/70 bg-muted/40 px-4 py-2 text-xs font-semibold text-muted-foreground">
            {t.searchPage.suggestionsHeading}
          </div>
          <ul className="divide-y divide-border/60">
            {suggestions.map((med) => (
              <li key={med.slug}>
                <Link
                  to={`/medicines/${med.slug}`}
                  onClick={() => setFocused(false)}
                  className="flex items-center justify-between gap-3 px-4 py-2.5 transition-colors hover:bg-primary-soft/60"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
                      <Pill className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-foreground">
                        {med.name[language]}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        {med.inn} · {med.dosageForm[language]}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
