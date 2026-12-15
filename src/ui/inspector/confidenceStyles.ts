import type { BilingualText, ConfidenceLevel } from '../../spec/types';

export interface ConfidenceStyle {
  en: string;
  ko: string;
  short: BilingualText;
  badgeClass: string;
}

export const CONFIDENCE_STYLES: Record<ConfidenceLevel, ConfidenceStyle> = {
  explicit: {
    en: 'Explicit in Scripture',
    ko: '성경 직접 명시',
    short: { en: 'Explicit', ko: '명시' },
    badgeClass: 'border-emerald-500/40 bg-emerald-500/12 text-emerald-300',
  },
  derived: {
    en: 'Arithmetically Derived',
    ko: '치수 합산 도출',
    short: { en: 'Derived', ko: '도출' },
    badgeClass: 'border-amber-400/40 bg-amber-400/12 text-amber-200',
  },
  reconstructed: {
    en: 'Scholarly Reconstruction',
    ko: '학술적 재구성',
    short: { en: 'Recon', ko: '추정' },
    badgeClass: 'border-sky-400/40 bg-sky-400/12 text-sky-200',
  },
};
