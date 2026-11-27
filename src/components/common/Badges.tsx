import React from 'react';
import { CheckCircle2, FileText, FlaskConical, ShieldCheck, Sparkles } from 'lucide-react';
import type { PrescriptionStatus } from '../../types/medicine';
import { useLanguage } from '../../i18n/LanguageContext';

export const VerifiedBadge: React.FC<{ label?: string }> = ({ label }) => {
  const { t } = useLanguage();
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-verified/20 bg-verified-soft px-3 py-1 text-xs font-semibold text-verified-foreground">
      <CheckCircle2 className="h-3.5 w-3.5 text-verified" />
      {label ?? t.badges.verifiedInfo}
    </span>
  );
};

export const HeroVerifiedBadge: React.FC = () => {
  const { t } = useLanguage();
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-verified/25 bg-verified-soft px-3.5 py-1.5 text-xs font-semibold text-verified-foreground">
      <ShieldCheck className="h-3.5 w-3.5 text-verified" />
      {t.badges.verifiedSourcesAi}
    </span>
  );
};

export const AiBadge: React.FC<{ label?: string }> = ({ label }) => {
  const { t } = useLanguage();
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-ai/20 bg-ai-soft px-3 py-1 text-xs font-semibold text-ai-foreground">
      <Sparkles className="h-3.5 w-3.5 text-ai" />
      {label ?? t.badges.aiExplanation}
    </span>
  );
};

export const DemoBadge: React.FC = () => {
  const { t } = useLanguage();
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-warning/25 bg-warning-soft px-2.5 py-0.5 text-xs font-semibold text-warning-foreground">
      <FlaskConical className="h-3 w-3 text-warning" />
      {t.badges.demoData}
    </span>
  );
};

export const PrescriptionBadge: React.FC<{ status: PrescriptionStatus }> = ({ status }) => {
  const { t } = useLanguage();
  if (status === 'otc') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-verified/20 bg-verified-soft px-2.5 py-1 text-xs font-semibold text-verified-foreground">
        <CheckCircle2 className="h-3.5 w-3.5 text-verified" />
        {t.badges.otc}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-destructive/20 bg-destructive-soft px-2.5 py-1 text-xs font-semibold text-destructive-foreground">
      <FileText className="h-3.5 w-3.5 text-destructive" />
      {t.badges.rx}
    </span>
  );
};
