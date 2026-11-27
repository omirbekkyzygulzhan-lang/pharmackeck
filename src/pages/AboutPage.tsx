import React, { useEffect } from 'react';
import { ExternalLink, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { DemoNoticeBanner } from '../components/common/DemoNoticeBanner';
import { SafetyDisclaimer } from '../components/common/SafetyDisclaimer';

export const AboutPage: React.FC = () => {
  const { t } = useLanguage();

  useEffect(() => {
    document.title = t.meta.aboutTitle;
  }, [t.meta.aboutTitle]);

  return (
    <div>
      {/* Header Band */}
      <section className="bg-gradient-hero border-b border-border/60 py-10 sm:py-14">
        <div className="container-page space-y-4 max-w-4xl">
          <p className="text-xs font-bold uppercase tracking-wider text-primary">
            {t.aboutPage.eyebrow}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold leading-tight text-foreground">
            {t.aboutPage.title}
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground">
            {t.aboutPage.subtitle}
          </p>
        </div>
      </section>

      <div className="container-page space-y-12 pt-8">
        <DemoNoticeBanner />

        {/* Official Sources Section */}
        <section id="sources" className="scroll-mt-24 space-y-5">
          <div className="space-y-1.5">
            <h2 className="font-display text-2xl font-extrabold text-foreground">
              {t.aboutPage.sourcesHeading}
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              {t.aboutPage.sourcesIntro}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {t.aboutPage.sourcesList.map((src) => (
              <div
                key={src.id}
                className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-card"
              >
                <div>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary-soft text-xs font-bold text-primary-strong">
                    {src.id}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-foreground">
                    {src.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-verified-foreground">{src.org}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {src.description}
                  </p>
                </div>

                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                >
                  <span>{src.url.replace(/^https?:\/\//, '')}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Principles & Terms Section */}
        <section id="principles" className="scroll-mt-24 space-y-5">
          <h2 className="font-display text-2xl font-extrabold text-foreground">
            {t.aboutPage.principlesHeading}
          </h2>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {t.aboutPage.principlesList.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-border bg-card p-6 shadow-card"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-verified-soft text-verified">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          className="scroll-mt-24 rounded-3xl border border-border bg-gradient-soft p-6 sm:p-8 shadow-card"
        >
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:items-center">
            <div className="space-y-2">
              <h2 className="font-display text-2xl font-extrabold text-foreground">
                {t.aboutPage.contactHeading}
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground">
                {t.aboutPage.contactDescription}
              </p>
              <p className="text-xs font-medium text-muted-foreground">{t.aboutPage.demoNote}</p>
            </div>

            <div className="space-y-3 rounded-2xl border border-border/80 bg-background/95 p-5 shadow-card text-sm">
              <a
                href="mailto:info@pharmacheck.kz"
                className="flex items-center gap-3 font-medium text-foreground hover:text-primary"
              >
                <Mail className="h-4 w-4 text-primary" />
                <span>info@pharmacheck.kz</span>
              </a>
              <a
                href="tel:+77270000000"
                className="flex items-center gap-3 font-medium text-foreground hover:text-primary"
              >
                <Phone className="h-4 w-4 text-primary" />
                <span>+7 (727) 000-00-00</span>
              </a>
              <div className="flex items-center gap-3 font-medium text-foreground">
                <MapPin className="h-4 w-4 text-primary" />
                <span>{t.footer.address}</span>
              </div>
            </div>
          </div>
        </section>

        <SafetyDisclaimer variant="full" />
      </div>
    </div>
  );
};
