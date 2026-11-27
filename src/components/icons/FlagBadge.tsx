import type { CardLanguage } from '../../data/languages';

/**
 * Architectural ISO language stamp showing country code + native language label.
 * Pure vector/CSS so SVG/Canvas/PDF exports never render broken emoji boxes.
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
      className="inline-flex items-center gap-1.5 rounded-md bg-white px-2 py-0.5 text-[#18181b]"
      style={{ fontSize: compact ? '12px' : '13px', lineHeight: 1.2, fontWeight: 700 }}
    >
      <span
        className="inline-flex items-center justify-center rounded-[3px] bg-[#18181b] px-1 py-px text-[10px] font-extrabold tracking-widest text-white"
        aria-hidden="true"
      >
        {language.countryCode}
      </span>
      <span>{language.nativeName}</span>
    </span>
  );
}
