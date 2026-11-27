import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { BrandLogo } from '../common/BrandLogo';

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="mt-24 border-t border-border bg-muted/60">
      <div className="container-page py-12 sm:py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <BrandLogo />
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              {t.footer.tagline}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold text-foreground">{t.footer.serviceTitle}</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link to="/search" className="transition-colors hover:text-primary">
                  {t.nav.search}
                </Link>
              </li>
              <li>
                <Link to="/compare" className="transition-colors hover:text-primary">
                  {t.nav.compare}
                </Link>
              </li>
              <li>
                <Link to="/assistant" className="transition-colors hover:text-primary">
                  {t.nav.assistant}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-foreground">{t.footer.infoTitle}</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link to="/about" className="transition-colors hover:text-primary">
                  {t.footer.infoLinks.about}
                </Link>
              </li>
              <li>
                <Link to="/about#sources" className="transition-colors hover:text-primary">
                  {t.footer.infoLinks.sources}
                </Link>
              </li>
              <li>
                <Link to="/about#principles" className="transition-colors hover:text-primary">
                  {t.footer.infoLinks.terms}
                </Link>
              </li>
              <li>
                <Link to="/about#contact" className="transition-colors hover:text-primary">
                  {t.footer.infoLinks.privacy}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-foreground">{t.footer.contactsTitle}</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <a
                  href="mailto:info@pharmacheck.kz"
                  className="inline-flex items-center gap-2 transition-colors hover:text-primary"
                >
                  <Mail className="h-4 w-4 text-primary" />
                  <span>info@pharmacheck.kz</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+77270000000"
                  className="inline-flex items-center gap-2 transition-colors hover:text-primary"
                >
                  <Phone className="h-4 w-4 text-primary" />
                  <span>+7 (727) 000-00-00</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                <span>{t.footer.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>{t.footer.copyright}</p>
          <p>{t.disclaimer.compactBody}</p>
        </div>
      </div>
    </footer>
  );
};
