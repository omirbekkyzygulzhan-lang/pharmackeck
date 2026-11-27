import React from 'react';
import { FlaskConical } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';

export const DemoNoticeBanner: React.FC = () => {
  const { t } = useLanguage();
  return (
    <div className="flex items-start gap-2.5 rounded-2xl border border-warning/25 bg-warning-soft px-4 py-3 text-xs sm:text-sm text-warning-foreground">
      <FlaskConical className="mt-0.5 h-4 w-4 shrink-0 text-warning" />
      <p>
        <strong className="font-semibold">{t.demoNotice.title}</strong> {t.demoNotice.body}
      </p>
    </div>
  );
};
