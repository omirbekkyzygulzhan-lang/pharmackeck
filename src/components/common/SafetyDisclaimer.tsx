import React from 'react';
import { ShieldAlert } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';

interface SafetyDisclaimerProps {
  variant?: 'full' | 'compact';
}

export const SafetyDisclaimer: React.FC<SafetyDisclaimerProps> = ({ variant = 'compact' }) => {
  const { t } = useLanguage();

  return (
    <div
      role="note"
      className="rounded-2xl border border-warning/25 bg-warning-soft p-4 sm:p-5 text-warning-foreground"
    >
      <div className="flex items-start gap-3">
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-background/80 text-warning shadow-sm">
          <ShieldAlert className="h-4 w-4" />
        </span>
        <div className="space-y-1 text-xs sm:text-sm leading-relaxed">
          <p className="font-bold text-warning-foreground">{t.disclaimer.title}</p>
          <p>{variant === 'full' ? t.disclaimer.fullBody : t.disclaimer.compactBody}</p>
          <p className="font-semibold">{t.disclaimer.emergency}</p>
        </div>
      </div>
    </div>
  );
};
