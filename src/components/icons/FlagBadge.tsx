import React from 'react';
import type { CardLanguage } from '../../data/languages';

/**
 * Pure vector/CSS badge showing country code + native language label.
 * Avoids OS emoji flags, which frequently render as blank boxes inside SVG/Canvas/PDF exports.
 */
export function FlagBadge({
  language,
  compact = false,
}: {
  language: CardLanguage;
  compact?: boolean;
}) {
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-0.5 text-slate-900 shadow-xs ring-1 ring-black/10"
      style={{ fontSize: compact ? '10px' : '11px', lineHeight: 1.2, fontWeight: 700 }}
    >
      <span
        className="inline-flex items-center justify-center rounded-xs bg-slate-900 px-1 py-0.5 text-[9px] font-extrabold tracking-wider text-white"
        aria-hidden="true"
      >
        {language.countryCode}
      </span>
      <span>{language.nativeName}</span>
    </span>
  );
}
