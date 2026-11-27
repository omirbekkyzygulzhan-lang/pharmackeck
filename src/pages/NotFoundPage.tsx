import React from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export const NotFoundPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <p className="font-display text-6xl font-extrabold text-primary">404</p>
      <h1 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-foreground">
        {t.notFound.title}
      </h1>
      <p className="mt-2 text-sm sm:text-base text-muted-foreground">{t.notFound.subtitle}</p>
      <Link
        to="/"
        className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-gradient-primary px-6 text-sm font-semibold text-primary-foreground shadow-sm hover:brightness-105"
      >
        <Home className="h-4 w-4" />
        <span>{t.notFound.backHome}</span>
      </Link>
    </div>
  );
};
