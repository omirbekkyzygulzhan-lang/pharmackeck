import React from 'react';
import { Pill } from 'lucide-react';

interface BrandLogoProps {
  size?: 'sm' | 'md';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 'md' }) => {
  const iconBox = size === 'sm' ? 'h-8 w-8' : 'h-9 w-9';
  const textSize = size === 'sm' ? 'text-base' : 'text-lg';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className={`relative inline-flex ${iconBox} shrink-0 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground shadow-sm`}
      >
        <Pill className="h-4 w-4 -rotate-45" strokeWidth={2.2} />
        <span
          className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-background bg-verified"
          aria-hidden="true"
        />
      </span>
      <span className={`font-display ${textSize} font-bold tracking-tight`}>
        <span className="text-foreground">Pharma</span>
        <span className="text-primary">Check</span>
      </span>
    </span>
  );
};
