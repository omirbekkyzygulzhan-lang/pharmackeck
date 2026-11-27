import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { LogIn, Menu, X } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { BrandLogo } from '../common/BrandLogo';
import { DemoBadge } from '../common/Badges';

export const Header: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);

  const navItems = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/search', label: t.nav.search, end: false },
    { to: '/compare', label: t.nav.compare, end: false },
    { to: '/assistant', label: t.nav.assistant, end: false },
    { to: '/about', label: t.nav.about, end: false },
  ];

  const desktopLinkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
      isActive
        ? 'bg-primary-soft text-primary-strong font-semibold'
        : 'text-muted-foreground hover:bg-muted hover:text-foreground'
    }`;

  const mobileLinkClass = ({ isActive }: { isActive: boolean }) =>
    `block rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
      isActive
        ? 'bg-primary-soft text-primary-strong'
        : 'text-foreground hover:bg-muted'
    }`;

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
        <div className="container-page flex h-16 items-center justify-between gap-4">
          <Link to="/" className="shrink-0" onClick={() => setMobileOpen(false)}>
            <BrandLogo />
          </Link>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end} className={desktopLinkClass}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <div
              role="group"
              aria-label="Language"
              className="inline-flex items-center rounded-full border border-border bg-muted/70 p-0.5"
            >
              <button
                type="button"
                onClick={() => setLanguage('kz')}
                aria-pressed={language === 'kz'}
                className={`rounded-full px-2.5 py-1 text-xs font-bold transition-all ${
                  language === 'kz'
                    ? 'bg-background text-primary-strong shadow-card'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                ҚАЗ
              </button>
              <button
                type="button"
                onClick={() => setLanguage('ru')}
                aria-pressed={language === 'ru'}
                className={`rounded-full px-2.5 py-1 text-xs font-bold transition-all ${
                  language === 'ru'
                    ? 'bg-background text-primary-strong shadow-card'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                РУС
              </button>
            </div>

            <button
              type="button"
              onClick={() => setLoginOpen(true)}
              className="hidden sm:inline-flex h-9 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-xs font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <LogIn className="h-3.5 w-3.5" />
              <span>{t.nav.login}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={t.nav.menu}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background text-foreground transition-colors hover:bg-muted lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-foreground/30 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="fixed right-0 top-0 bottom-0 flex w-72 max-w-[85vw] flex-col border-l border-border bg-background p-5 shadow-elevated">
            <div className="flex items-center justify-between pb-4">
              <BrandLogo size="sm" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label={t.nav.closeMenu}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav className="mt-2 flex-1 space-y-1.5" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileOpen(false)}
                  className={mobileLinkClass}
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="pt-4 border-t border-border">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setLoginOpen(true);
                }}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary-strong"
              >
                <LogIn className="h-4 w-4" />
                <span>{t.nav.login}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Demo Login Info Modal */}
      {loginOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-foreground/35 backdrop-blur-sm"
            onClick={() => setLoginOpen(false)}
          />
          <div className="relative z-10 w-full max-w-md rounded-3xl border border-border bg-card p-6 shadow-elevated">
            <div className="flex items-center justify-between gap-2">
              <DemoBadge />
              <button
                type="button"
                onClick={() => setLoginOpen(false)}
                aria-label={t.loginModal.close}
                className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <h2 className="mt-4 font-display text-xl font-bold text-foreground">
              {t.loginModal.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {t.loginModal.description}
            </p>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setLoginOpen(false)}
                className="inline-flex h-10 items-center justify-center rounded-xl bg-gradient-primary px-5 text-sm font-semibold text-primary-foreground shadow-sm hover:brightness-105"
              >
                {t.loginModal.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
