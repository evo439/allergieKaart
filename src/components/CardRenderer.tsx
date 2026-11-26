import React, { useMemo } from 'react';
import QRCode from 'qrcode';
import { AlertTriangle, PhoneCall, ShieldAlert, UtensilsCrossed } from 'lucide-react';
import type { CardLocale } from '../data/card-locales';
import { getCardLanguage } from '../data/languages';
import type { AllergenId, SeverityLevel } from '../data/allergen-meta';
import type { CardConfig } from '../utils/cardState';
import { buildDigitalCardUrl } from '../utils/cardState';
import { AllergenVectorIcon, KitchenRuleVectorIcon } from './icons/AllergenIcons';
import { FlagBadge } from './icons/FlagBadge';

export type CardLayoutVariant = 'wallet' | 'a6' | 'phone';
export type CardSide = 'front' | 'back';

interface CardRendererProps {
  config: CardConfig;
  targetLocale: CardLocale;
  refLocale?: CardLocale;
  variant: CardLayoutVariant;
  side?: CardSide;
  brandName?: string;
}

const SEVERITY_COLORS: Record<
  SeverityLevel,
  {
    headerBg: string;
    border: string;
    softBg: string;
    softBorder: string;
    badgeText: string;
    dot: string;
  }
> = {
  anaphylaxis: {
    headerBg: '#991b1b',
    border: '#991b1b',
    softBg: '#fef2f2',
    softBorder: '#fecaca',
    badgeText: '#7f1d1d',
    dot: '#b91c1c',
  },
  severe: {
    headerBg: '#c2410c',
    border: '#c2410c',
    softBg: '#fff7ed',
    softBorder: '#fed7aa',
    badgeText: '#9a3412',
    dot: '#c2410c',
  },
  intolerance: {
    headerBg: '#b45309',
    border: '#b45309',
    softBg: '#fffbeb',
    softBorder: '#fde68a',
    badgeText: '#92400e',
    dot: '#b45309',
  },
};

function QrSvg({ url, size }: { url: string; size: number }) {
  const qrData = useMemo(() => {
    try {
      const qr = QRCode.create(url, { errorCorrectionLevel: 'M' });
      const count = qr.modules.size;
      const parts: string[] = [];
      for (let y = 0; y < count; y++) {
        let x = 0;
        while (x < count) {
          if (qr.modules.get(y, x)) {
            let run = 1;
            while (x + run < count && qr.modules.get(y, x + run)) {
              run++;
            }
            parts.push(`M${x},${y}h${run}v1h-${run}z`);
            x += run;
          } else {
            x++;
          }
        }
      }
      return { count, path: parts.join('') };
    } catch {
      return null;
    }
  }, [url]);

  if (!qrData) return null;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`-1 -1 ${qrData.count + 2} ${qrData.count + 2}`}
      role="img"
      aria-label="QR code for 28-language digital allergy card"
      className="block rounded bg-white"
    >
      <rect x="-1" y="-1" width={qrData.count + 2} height={qrData.count + 2} fill="#ffffff" />
      <path d={qrData.path} fill="#18181b" />
    </svg>
  );
}

function collectDetailItems(config: CardConfig, locale: CardLocale): string[] {
  const items: string[] = [];
  for (const id of config.allergens) {
    if (id === 'peanut') {
      if (config.showPeanutDetails) {
        const allPeanutTags = locale.allergens.peanut?.tags || [];
        for (const idx of config.peanutItems) {
          const item = allPeanutTags[idx];
          if (item && !items.includes(item)) items.push(item);
        }
      }
    } else if (id === 'treenut') {
      if (config.showTreeNutDetails) {
        for (const nutId of config.treeNuts) {
          const nutLabel = locale.treeNuts[nutId];
          if (nutLabel && !items.includes(nutLabel)) items.push(nutLabel);
        }
        for (const customNut of config.customNuts || []) {
          if (customNut && !items.includes(customNut)) items.push(customNut);
        }
      }
    } else if (config.showHiddenSources) {
      const tags = locale.allergens[id]?.tags || [];
      for (const t of tags) {
        if (!items.includes(t)) items.push(t);
      }
    }
  }
  return items;
}

interface AllergenEntry {
  id?: AllergenId;
  label: string;
}

export function CardRenderer({
  config,
  targetLocale,
  refLocale,
  variant,
  side = 'front',
  brandName = 'MyAllergyCard',
}: CardRendererProps) {
  const targetLangObj = getCardLanguage(config.targetLang);
  const refLangObj = getCardLanguage(config.referenceLang);
  const palette = SEVERITY_COLORS[config.severity];
  const scriptClass = targetLangObj.fontSpec?.scriptClass || '';
  const refScriptClass = refLangObj.fontSpec?.scriptClass || '';

  const showBilingual =
    config.bilingual && Boolean(refLocale) && config.referenceLang !== config.targetLang;

  const allergenEntries: AllergenEntry[] = [
    ...config.allergens.map((id) => ({
      id,
      label: targetLocale.allergens[id]?.name || id,
    })),
    ...config.customTags.map((label) => ({ label })),
  ];

  const refAllergenNames =
    showBilingual && refLocale
      ? config.allergens.map((id) => refLocale.allergens[id]?.name || id)
      : [];

  const detailItems = collectDetailItems(config, targetLocale);
  const refDetailItems =
    showBilingual && refLocale ? collectDetailItems(config, refLocale) : [];

  const refHeadlineText = [...refAllergenNames, ...config.customTags].join(' • ');
  const emergencySummary = [config.emergencyInfo, config.epipenInfo].filter(Boolean).join(' • ');
  const hasEmergencyOrEpipen = Boolean(config.emergencyInfo || config.epipenInfo);

  const qrUrl = config.includeQr ? buildDigitalCardUrl(config) : '';

  const dims =
    variant === 'wallet'
      ? { width: 514, height: 324 }
      : variant === 'a6'
      ? { width: 525, height: 740 }
      : { width: 450, height: 800 };

  // =========================================================================
  // 1. WALLET CARD — FRONT (514 x 324)
  // =========================================================================
  if (variant === 'wallet' && side === 'front') {
    const visibleDetails = detailItems.slice(0, 8);
    const hasDetails = visibleDetails.length > 0;
    const count = allergenEntries.length;
    const isSingle = count === 1;

    const walletChipStyle =
      count <= 2
        ? { fontSize: hasDetails ? '15.5px' : '18.5px', pad: hasDetails ? 'px-2.5 py-1.5' : 'px-3.5 py-2', icon: hasDetails ? 16 : 19 }
        : count <= 4
        ? { fontSize: hasDetails ? '13.5px' : '15.5px', pad: hasDetails ? 'px-2.5 py-1' : 'px-3 py-1.5', icon: hasDetails ? 14 : 16 }
        : count <= 6
        ? { fontSize: hasDetails ? '12px' : '14px', pad: hasDetails ? 'px-2 py-1' : 'px-2.5 py-1.5', icon: hasDetails ? 13 : 15 }
        : count <= 10
        ? { fontSize: hasDetails ? '11px' : '12.5px', pad: hasDetails ? 'px-2 py-0.5' : 'px-2.5 py-1', icon: hasDetails ? 11 : 13 }
        : { fontSize: hasDetails ? '10px' : '11px', pad: 'px-2 py-0.5', icon: 11 };

    return (
      <div
        lang={config.targetLang}
        dir={targetLangObj.dir}
        className={`relative flex flex-col justify-between overflow-hidden rounded-xl border bg-white text-[#18181b] select-none ${scriptClass}`}
        style={{
          width: `${dims.width}px`,
          height: `${dims.height}px`,
          borderColor: '#d6d3cd',
          borderWidth: '1.5px',
          boxSizing: 'border-box',
        }}
      >
        {/* Crisp Medical Alert Header */}
        <div
          className="flex items-center justify-between gap-3 px-4 py-2 text-white"
          style={{ backgroundColor: palette.headerBg }}
        >
          <div className="flex min-w-0 items-center gap-2">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white/15">
              <AlertTriangle size={14} aria-hidden="true" />
            </span>
            <span
              className="truncate font-extrabold tracking-wider uppercase"
              style={{ fontSize: '12px' }}
            >
              {targetLocale.phrases.alertBanner[config.severity]}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {config.userName && (
              <span className="max-w-[110px] truncate rounded-md bg-black/20 px-2 py-0.5 text-[10.5px] font-semibold text-white">
                {config.userName}
              </span>
            )}
            <FlagBadge language={targetLangObj} compact />
          </div>
        </div>

        {/* Main Content Area — Allergies Dominate */}
        <div className="flex flex-1 flex-col gap-2 px-3.5 py-2.5">
          {/* Primary Allergen Hero Box (fills available vertical space) */}
          <div
            className="flex flex-1 flex-col justify-center rounded-lg border px-3.5 py-2.5"
            style={{
              backgroundColor: '#faf9f6',
              borderColor: '#e7e5e0',
              borderInlineStartWidth: '4px',
              borderInlineStartColor: palette.headerBg,
            }}
          >
            <div
              className="font-semibold text-[#57534e]"
              style={{ fontSize: count >= 9 ? '10.5px' : '11.5px', lineHeight: 1.25 }}
            >
              {targetLocale.phrases.statementPrefix[config.severity]}
            </div>

            {count === 0 ? (
              <div className="mt-2 rounded-lg border border-dashed border-[#d6d3cd] bg-white/70 px-3 py-3 text-center text-xs font-medium text-[#78716c]">
                —
              </div>
            ) : isSingle ? (
              <div className="mt-2 flex items-center gap-3.5">
                <div
                  className="flex shrink-0 items-center justify-center rounded-xl border-2 bg-white"
                  style={{
                    width: hasDetails ? '46px' : '56px',
                    height: hasDetails ? '46px' : '56px',
                    borderColor: palette.softBorder,
                    color: palette.headerBg,
                  }}
                  aria-hidden="true"
                >
                  <AllergenVectorIcon
                    id={allergenEntries[0].id || 'peanut'}
                    size={hasDetails ? 24 : 30}
                  />
                </div>
                <div
                  className="min-w-0 flex-1 font-extrabold tracking-tight text-[#18181b]"
                  style={{
                    fontSize: hasDetails ? '23px' : '30px',
                    lineHeight: 1.12,
                  }}
                >
                  {allergenEntries[0].label}
                </div>
              </div>
            ) : (
              <div className={`mt-2 flex flex-wrap ${count >= 9 ? 'gap-1' : 'gap-1.5'}`}>
                {allergenEntries.map((entry, idx) => (
                  <span
                    key={`${entry.label}-${idx}`}
                    className={`inline-flex items-center gap-1.5 rounded-lg border bg-white font-extrabold text-[#18181b] shadow-2xs ${walletChipStyle.pad}`}
                    style={{
                      borderColor: palette.softBorder,
                      borderWidth: '1.5px',
                      fontSize: walletChipStyle.fontSize,
                      lineHeight: 1.15,
                    }}
                  >
                    {entry.id && (
                      <span className="shrink-0" style={{ color: palette.headerBg }} aria-hidden="true">
                        <AllergenVectorIcon id={entry.id} size={walletChipStyle.icon} />
                      </span>
                    )}
                    <span>{entry.label}</span>
                  </span>
                ))}
              </div>
            )}

            {showBilingual && refLocale && (
              <div
                lang={config.referenceLang}
                dir={refLangObj.dir}
                className={`mt-2 flex items-baseline gap-1.5 border-t border-[#e7e5e0] pt-1.5 text-[10.5px] leading-snug text-[#57534e] ${refScriptClass}`}
              >
                <span className="shrink-0 rounded bg-[#eef5f2] px-1.5 py-0.5 text-[9.5px] font-bold text-[#143b2f]">
                  {refLangObj.nativeName}
                </span>
                <span className="truncate font-semibold text-[#18181b]">{refHeadlineText}</span>
              </div>
            )}
          </div>

          {/* Compact Details Grid OR Compact Chef Confirmation */}
          {hasDetails ? (
            <div className="rounded-lg border border-[#e7e5e0] bg-white px-3 py-1.5">
              <div
                className="mb-0.5 flex items-center gap-1.5 font-extrabold tracking-wider uppercase"
                style={{ color: palette.badgeText, fontSize: '9px' }}
              >
                <span
                  className="inline-block h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: palette.dot }}
                  aria-hidden="true"
                />
                <span>{targetLocale.phrases.avoidHeading}</span>
              </div>
              <div className="grid grid-cols-2 gap-x-3 gap-y-0.5">
                {visibleDetails.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-1.5 truncate font-semibold text-[#18181b]"
                    style={{ fontSize: '10.5px', lineHeight: 1.28 }}
                  >
                    <span
                      className="h-1 w-1 shrink-0 rounded-full"
                      style={{ backgroundColor: palette.dot }}
                      aria-hidden="true"
                    />
                    <span className="truncate">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2 rounded-lg border border-[#e7e5e0] bg-white px-3 py-1.5">
              <span
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#eef5f2] text-[#1b4d3e]"
                aria-hidden="true"
              >
                <UtensilsCrossed size={13} />
              </span>
              <span className="text-[11px] leading-snug font-semibold text-[#44403c]">
                {targetLocale.phrases.chefConfirm}
              </span>
            </div>
          )}
        </div>

        {/* Full-Bleed Anchored Severity Footer */}
        <div
          className="border-t px-4 py-1.5 text-center font-bold"
          style={{
            backgroundColor: palette.softBg,
            borderTopColor: palette.softBorder,
            color: palette.badgeText,
            fontSize: '10.5px',
            lineHeight: 1.25,
          }}
        >
          {targetLocale.phrases.severityWarning[config.severity]}
        </div>
      </div>
    );
  }

  // =========================================================================
  // 2. WALLET CARD — BACK (514 x 324)
  // =========================================================================
  if (variant === 'wallet' && side === 'back') {
    const visibleRules = config.kitchenRules.slice(0, 5);
    return (
      <div
        lang={config.targetLang}
        dir={targetLangObj.dir}
        className={`relative flex flex-col justify-between overflow-hidden rounded-xl border border-[#27272a] bg-white text-[#18181b] select-none ${scriptClass}`}
        style={{
          width: `${dims.width}px`,
          height: `${dims.height}px`,
          borderWidth: '1.5px',
          boxSizing: 'border-box',
        }}
      >
        {/* Dark Editorial Header with Botanical Accent Line */}
        <div
          className="flex items-center justify-between bg-[#18181b] px-4 py-2.5 text-white"
          style={{ borderBottom: '2.5px solid #1b4d3e' }}
        >
          <div className="flex items-center gap-2 text-xs font-extrabold tracking-wider uppercase">
            <ShieldAlert size={14} className="text-[#6ee7b7]" aria-hidden="true" />
            <span>{targetLocale.phrases.kitchenRulesHeading}</span>
          </div>
          <span className="text-[10px] font-semibold tracking-wide text-stone-300">
            {brandName}.org
          </span>
        </div>

        <div className="flex flex-1 gap-3.5 px-4 py-2.5">
          <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
            {/* Clean Divided Kitchen Checklist */}
            <div className="divide-y divide-[#efede8] rounded-lg border border-[#e7e5e0] bg-[#faf9f6] px-2.5">
              {visibleRules.map((ruleId) => (
                <div key={ruleId} className="flex items-center gap-2 py-1.5">
                  <span
                    className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#eef5f2] text-[#1b4d3e]"
                    aria-hidden="true"
                  >
                    <KitchenRuleVectorIcon id={ruleId} size={12} />
                  </span>
                  <span className="truncate text-[11px] font-semibold text-[#18181b]">
                    {targetLocale.kitchenRules[ruleId]}
                  </span>
                </div>
              ))}
            </div>

            {(hasEmergencyOrEpipen || config.personalNote) && (
              <div className="space-y-1">
                {hasEmergencyOrEpipen && (
                  <div
                    className="flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[10.5px] font-bold"
                    style={{
                      backgroundColor: palette.softBg,
                      borderColor: palette.softBorder,
                      color: palette.badgeText,
                    }}
                  >
                    <PhoneCall size={12} className="shrink-0" aria-hidden="true" />
                    <span className="truncate">{emergencySummary}</span>
                  </div>
                )}
                {config.personalNote && (
                  <div className="line-clamp-2 rounded-md border border-[#e7e5e0] bg-white px-2.5 py-1 text-[10px] text-[#57534e]">
                    {config.personalNote}
                  </div>
                )}
              </div>
            )}

            {showBilingual && refLocale && (
              <div
                lang={config.referenceLang}
                dir={refLangObj.dir}
                className={`rounded-md border border-[#d1e5dc] bg-[#f4f8f6] px-2.5 py-1 text-[10px] text-[#143b2f] ${refScriptClass}`}
              >
                <span className="font-bold">{refLangObj.nativeName}: </span>
                <span>
                  {refLocale.phrases.statementPrefix[config.severity]} {refHeadlineText}
                </span>
              </div>
            )}
          </div>

          {config.includeQr && qrUrl && (
            <div className="flex w-[98px] shrink-0 flex-col items-center justify-center rounded-lg border border-[#e7e5e0] bg-[#faf9f6] p-2 text-center">
              <div className="rounded-md border border-[#e7e5e0] bg-white p-1">
                <QrSvg url={qrUrl} size={68} />
              </div>
              <span className="mt-1.5 text-[8px] leading-tight font-semibold text-[#57534e]">
                {targetLocale.phrases.scanQrLabel}
              </span>
              <span className="mt-0.5 rounded bg-[#eef5f2] px-1.5 py-0.5 text-[7.5px] font-bold text-[#143b2f]">
                28 languages
              </span>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#e7e5e0] bg-[#f5f4f0] px-4 py-1.5 text-[10px] font-semibold text-[#57534e]">
          <span className="truncate">{targetLocale.phrases.thankYou}</span>
          <span className="shrink-0 text-[#78716c]">{targetLocale.phrases.backLabel}</span>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 3. A6 KITCHEN CARD — FRONT (525 x 740)
  // =========================================================================
  if (variant === 'a6' && side === 'front') {
    const visibleDetails = detailItems.slice(0, 16);
    const hasDetails = visibleDetails.length > 0;
    const count = allergenEntries.length;
    const isSingle = count === 1;

    const a6GridCols = count <= 4 ? 'grid-cols-1' : 'grid-cols-2';
    const a6ItemStyle =
      count <= 3
        ? { fontSize: hasDetails ? '21px' : '25px', pad: hasDetails ? 'px-3.5 py-2.5' : 'px-4 py-3', iconBox: 'h-11 w-11', icon: 22 }
        : count === 4
        ? { fontSize: hasDetails ? '18px' : '21px', pad: 'px-3.5 py-2.5', iconBox: 'h-9 w-9', icon: 19 }
        : count <= 8
        ? { fontSize: hasDetails ? '14.5px' : '16.5px', pad: 'px-3 py-2', iconBox: 'h-8 w-8', icon: 17 }
        : count <= 12
        ? { fontSize: hasDetails ? '13px' : '14.5px', pad: 'px-2.5 py-1.5', iconBox: 'h-7 w-7', icon: 15 }
        : { fontSize: '12px', pad: 'px-2 py-1', iconBox: 'h-6 w-6', icon: 13 };

    return (
      <div
        lang={config.targetLang}
        dir={targetLangObj.dir}
        className={`flex flex-col justify-between overflow-hidden rounded-2xl border bg-white text-[#18181b] select-none ${scriptClass}`}
        style={{
          width: `${dims.width}px`,
          height: `${dims.height}px`,
          borderColor: '#d6d3cd',
          borderWidth: '1.5px',
          boxSizing: 'border-box',
        }}
      >
        {/* High-Visibility Chef Header */}
        <div
          className="flex items-center justify-between gap-3 px-6 py-4 text-white"
          style={{ backgroundColor: palette.headerBg }}
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/15">
              <AlertTriangle size={18} aria-hidden="true" />
            </span>
            <span className="truncate text-[15px] font-extrabold tracking-wider uppercase">
              {targetLocale.phrases.alertBanner[config.severity]}
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {config.userName && (
              <span className="max-w-[120px] truncate rounded-md bg-black/20 px-2.5 py-1 text-xs font-semibold text-white">
                {config.userName}
              </span>
            )}
            <FlagBadge language={targetLangObj} />
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-3 px-5 py-4">
          {/* Primary Allergen Showcase Box (fills main canvas) */}
          <div
            className="flex flex-1 flex-col justify-center rounded-xl border px-5 py-4"
            style={{
              backgroundColor: '#faf9f6',
              borderColor: '#e7e5e0',
              borderInlineStartWidth: '5px',
              borderInlineStartColor: palette.headerBg,
            }}
          >
            <p className="text-[14px] font-semibold text-[#57534e]">
              {targetLocale.phrases.statementPrefix[config.severity]}
            </p>

            {count === 0 ? (
              <div className="mt-2 rounded-lg border border-dashed border-[#d6d3cd] bg-white/70 px-3 py-3 text-center text-xs font-medium text-[#78716c]">
                —
              </div>
            ) : isSingle ? (
              <div className="mt-4 flex items-center gap-4">
                <div
                  className="flex shrink-0 items-center justify-center rounded-2xl border-2 bg-white"
                  style={{
                    width: hasDetails ? '68px' : '82px',
                    height: hasDetails ? '68px' : '82px',
                    borderColor: palette.softBorder,
                    color: palette.headerBg,
                  }}
                  aria-hidden="true"
                >
                  <AllergenVectorIcon
                    id={allergenEntries[0].id || 'peanut'}
                    size={hasDetails ? 36 : 44}
                  />
                </div>
                <p
                  className="min-w-0 flex-1 font-extrabold tracking-tight text-[#18181b]"
                  style={{ fontSize: hasDetails ? '30px' : '38px', lineHeight: 1.12 }}
                >
                  {allergenEntries[0].label}
                </p>
              </div>
            ) : (
              <div className={`mt-3 grid gap-2 ${a6GridCols}`}>
                {allergenEntries.map((entry, idx) => (
                  <div
                    key={`${entry.label}-${idx}`}
                    className={`flex items-center gap-2.5 rounded-xl border bg-white shadow-2xs ${a6ItemStyle.pad}`}
                    style={{ borderColor: palette.softBorder, borderWidth: '1.5px' }}
                  >
                    {entry.id && (
                      <span
                        className={`flex shrink-0 items-center justify-center rounded-lg ${a6ItemStyle.iconBox}`}
                        style={{ backgroundColor: palette.softBg, color: palette.headerBg }}
                        aria-hidden="true"
                      >
                        <AllergenVectorIcon id={entry.id} size={a6ItemStyle.icon} />
                      </span>
                    )}
                    <span
                      className="truncate font-extrabold text-[#18181b]"
                      style={{ fontSize: a6ItemStyle.fontSize, lineHeight: 1.18 }}
                    >
                      {entry.label}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {showBilingual && refLocale && (
              <div
                lang={config.referenceLang}
                dir={refLangObj.dir}
                className={`mt-3.5 border-t border-[#e7e5e0] pt-2.5 text-xs text-[#57534e] ${refScriptClass}`}
              >
                <span className="mr-1.5 rounded bg-[#eef5f2] px-1.5 py-0.5 text-[10.5px] font-bold text-[#143b2f]">
                  {refLangObj.nativeName}
                </span>
                <span>{refLocale.phrases.statementPrefix[config.severity]} </span>
                <span className="font-bold text-[#18181b]">{refHeadlineText}</span>
              </div>
            )}
          </div>

          {/* Specific Avoid Details Grid */}
          {hasDetails && (
            <div className="rounded-xl border border-[#e7e5e0] bg-white px-5 py-3">
              <div
                className="mb-1.5 flex items-center gap-1.5 text-[11px] font-extrabold tracking-wider uppercase"
                style={{ color: palette.badgeText }}
              >
                <span
                  className="inline-block h-2 w-2 rounded-full"
                  style={{ backgroundColor: palette.dot }}
                  aria-hidden="true"
                />
                <span>{targetLocale.phrases.avoidHeading}</span>
              </div>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                {visibleDetails.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 text-[13px] leading-snug font-semibold text-[#18181b]"
                  >
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: palette.dot }}
                      aria-hidden="true"
                    />
                    <span className="truncate">{item}</span>
                  </div>
                ))}
              </div>
              {showBilingual && refDetailItems.length > 0 && (
                <div
                  lang={config.referenceLang}
                  dir={refLangObj.dir}
                  className={`mt-2 border-t border-[#e7e5e0] pt-2 text-[11px] text-[#57534e] ${refScriptClass}`}
                >
                  <span className="font-bold text-[#1b4d3e]">{refLangObj.nativeName}: </span>
                  <span>{refDetailItems.slice(0, 12).join(' · ')}</span>
                </div>
              )}
            </div>
          )}

          {/* Compact Chef Confirmation Callout */}
          <div className="flex items-center gap-3 rounded-xl border border-[#e7e5e0] bg-[#faf9f6] px-4 py-2.5">
            <span
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#eef5f2] text-[#1b4d3e]"
              aria-hidden="true"
            >
              <UtensilsCrossed size={15} />
            </span>
            <p className="text-[12.5px] leading-snug font-semibold text-[#44403c]">
              {targetLocale.phrases.chefConfirm}
            </p>
          </div>
        </div>

        {/* Full-Bleed Anchored Severity Warning Footer */}
        <div
          className="border-t px-6 py-3 text-center text-sm font-extrabold"
          style={{
            backgroundColor: palette.softBg,
            borderTopColor: palette.softBorder,
            color: palette.badgeText,
          }}
        >
          {targetLocale.phrases.severityWarning[config.severity]}
        </div>
      </div>
    );
  }

  // =========================================================================
  // 4. A6 KITCHEN CARD — BACK (525 x 740)
  // =========================================================================
  if (variant === 'a6' && side === 'back') {
    const isDense =
      (config.kitchenRules.length >= 5 && showBilingual) ||
      (config.kitchenRules.length >= 5 &&
        hasEmergencyOrEpipen &&
        Boolean(config.personalNote)) ||
      (showBilingual && hasEmergencyOrEpipen && Boolean(config.personalNote));

    return (
      <div
        lang={config.targetLang}
        dir={targetLangObj.dir}
        className={`flex flex-col justify-between overflow-hidden rounded-2xl border border-[#27272a] bg-white text-[#18181b] select-none ${scriptClass}`}
        style={{
          width: `${dims.width}px`,
          height: `${dims.height}px`,
          borderWidth: '1.5px',
          boxSizing: 'border-box',
        }}
      >
        <div
          className={`flex shrink-0 items-center justify-between bg-[#18181b] text-white ${
            isDense ? 'px-5 py-3' : 'px-6 py-4'
          }`}
          style={{ borderBottom: '3px solid #1b4d3e' }}
        >
          <div className="flex items-center gap-2 text-sm font-extrabold tracking-wider uppercase">
            <ShieldAlert size={18} className="text-[#6ee7b7]" aria-hidden="true" />
            <span>{targetLocale.phrases.kitchenRulesHeading}</span>
          </div>
          <FlagBadge language={targetLangObj} />
        </div>

        <div
          className={`flex min-h-0 flex-1 flex-col justify-between overflow-hidden ${
            isDense ? 'gap-2 px-5 py-3' : 'gap-3 px-6 py-5'
          }`}
        >
          {/* Single Clean Divided Kitchen Checklist */}
          <div
            className={`divide-y divide-[#efede8] rounded-xl border border-[#e7e5e0] bg-[#faf9f6] ${
              isDense ? 'px-3.5' : 'px-4'
            }`}
          >
            {config.kitchenRules.map((ruleId) => (
              <div
                key={ruleId}
                className={`flex items-start gap-2.5 ${isDense ? 'py-1.5' : 'py-2.5'}`}
              >
                <div
                  className={`mt-0.5 flex shrink-0 items-center justify-center rounded-lg bg-[#eef5f2] text-[#1b4d3e] ${
                    isDense ? 'h-6 w-6' : 'h-7 w-7'
                  }`}
                >
                  <KitchenRuleVectorIcon id={ruleId} size={isDense ? 13 : 15} />
                </div>
                <div className="min-w-0 flex-1">
                  <span
                    className={`block leading-snug font-semibold text-[#18181b] ${
                      isDense ? 'text-[12.5px]' : 'text-[13.5px]'
                    }`}
                  >
                    {targetLocale.kitchenRules[ruleId]}
                  </span>
                  {showBilingual && refLocale && (
                    <span
                      lang={config.referenceLang}
                      dir={refLangObj.dir}
                      className={`mt-0.5 block leading-tight text-[#57534e] ${
                        isDense ? 'text-[10px]' : 'text-[11px]'
                      } ${refScriptClass}`}
                    >
                      {refLocale.kitchenRules[ruleId]}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className={isDense ? 'space-y-1.5' : 'space-y-2.5'}>
            {hasEmergencyOrEpipen && (
              <div
                className={`rounded-xl border ${isDense ? 'px-3.5 py-2' : 'px-4 py-3'}`}
                style={{
                  backgroundColor: palette.softBg,
                  borderColor: palette.softBorder,
                  color: palette.badgeText,
                }}
              >
                <div className="flex items-center gap-1.5 text-[10.5px] font-extrabold tracking-wider uppercase">
                  <PhoneCall size={13} aria-hidden="true" />
                  <span>{targetLocale.phrases.emergencyHeading}</span>
                </div>
                {config.emergencyInfo && (
                  <p className={`mt-0.5 font-bold text-[#18181b] ${isDense ? 'text-[13px]' : 'text-sm'}`}>
                    {config.emergencyInfo}
                  </p>
                )}
                {config.epipenInfo && (
                  <p className={`mt-0.5 font-semibold text-[#18181b] ${isDense ? 'text-[12.5px]' : 'text-[13.5px]'}`}>
                    {config.epipenInfo}
                  </p>
                )}
              </div>
            )}

            {config.personalNote && (
              <div
                className={`rounded-xl border border-[#e7e5e0] bg-[#faf9f6] ${
                  isDense ? 'px-3.5 py-2' : 'px-4 py-2.5'
                }`}
              >
                <p className="text-[10.5px] font-bold tracking-wider text-[#78716c] uppercase">
                  {targetLocale.phrases.personalNoteHeading}
                </p>
                <p
                  className={`mt-0.5 text-[#18181b] ${
                    isDense ? 'line-clamp-2 text-[12.5px]' : 'text-[13.5px]'
                  }`}
                >
                  {config.personalNote}
                </p>
              </div>
            )}

            {showBilingual && refLocale && (
              <div
                lang={config.referenceLang}
                dir={refLangObj.dir}
                className={`rounded-xl border border-[#d1e5dc] bg-[#f4f8f6] text-[#143b2f] ${
                  isDense ? 'px-3.5 py-2' : 'px-4 py-2.5'
                } ${refScriptClass}`}
              >
                <p className="text-[10.5px] font-bold uppercase">
                  {refLocale.phrases.bilingualRefLabel} ({refLangObj.nativeName})
                </p>
                <p
                  className={`mt-0.5 font-semibold ${
                    isDense ? 'line-clamp-2 text-[11px] leading-snug' : 'text-xs'
                  }`}
                >
                  {refLocale.phrases.statementPrefix[config.severity]} {refHeadlineText}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Grounded Bottom Gratitude + QR Bar */}
        <div
          className={`flex shrink-0 items-center justify-between gap-4 border-t border-[#e7e5e0] bg-[#f5f4f0] ${
            isDense ? 'px-5 py-2.5' : 'px-6 py-3.5'
          }`}
        >
          <div>
            <p className={`font-bold text-[#18181b] ${isDense ? 'text-[13px]' : 'text-sm'}`}>
              {targetLocale.phrases.thankYou}
            </p>
            <p className="mt-0.5 text-xs font-medium text-[#78716c]">
              {brandName}.org • {targetLocale.phrases.backLabel}
            </p>
          </div>
          {config.includeQr && qrUrl && (
            <div className="flex items-center gap-2.5 rounded-xl border border-[#e7e5e0] bg-white px-2.5 py-1.5">
              <QrSvg url={qrUrl} size={isDense ? 54 : 64} />
              <div className="max-w-[100px]">
                <span className="block text-[9px] leading-tight font-semibold text-[#57534e]">
                  {targetLocale.phrases.scanQrLabel}
                </span>
                <span className="mt-0.5 inline-block rounded bg-[#eef5f2] px-1.5 py-0.5 text-[8px] font-bold text-[#143b2f]">
                  28 languages
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // =========================================================================
  // 5. PHONE SCREEN 9:16 VERTICAL (450 x 800)
  // =========================================================================
  const phoneDetails = detailItems.slice(0, 12);
  const hasPhoneDetails = phoneDetails.length > 0;
  const phoneCount = allergenEntries.length;
  const isSinglePhone = phoneCount === 1;

  const phoneChipStyle =
    phoneCount <= 3
      ? { fontSize: hasPhoneDetails ? '17px' : '19.5px', pad: 'px-3 py-2', icon: 18 }
      : phoneCount <= 6
      ? { fontSize: hasPhoneDetails ? '14.5px' : '16px', pad: 'px-2.5 py-1.5', icon: 16 }
      : phoneCount <= 10
      ? { fontSize: hasPhoneDetails ? '12.5px' : '14px', pad: 'px-2.5 py-1', icon: 14 }
      : { fontSize: '12px', pad: 'px-2 py-1', icon: 12 };

  return (
    <div
      lang={config.targetLang}
      dir={targetLangObj.dir}
      className={`flex flex-col justify-between overflow-hidden rounded-2xl border bg-white text-[#18181b] select-none ${scriptClass}`}
      style={{
        width: `${dims.width}px`,
        height: `${dims.height}px`,
        borderColor: '#d6d3cd',
        borderWidth: '1.5px',
        boxSizing: 'border-box',
      }}
    >
      {/* Top Alert Header */}
      <div
        className="flex items-center justify-between gap-2 px-5 py-3.5 text-white"
        style={{ backgroundColor: palette.headerBg }}
      >
        <div className="flex min-w-0 items-center gap-2">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white/15">
            <AlertTriangle size={16} aria-hidden="true" />
          </span>
          <span className="truncate text-[13.5px] font-extrabold tracking-wider uppercase">
            {targetLocale.phrases.alertBanner[config.severity]}
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          {config.userName && (
            <span className="max-w-[90px] truncate rounded bg-black/20 px-2 py-0.5 text-[10.5px] font-semibold text-white">
              {config.userName}
            </span>
          )}
          <FlagBadge language={targetLangObj} compact />
        </div>
      </div>

      {/* Scroll-free Vertical Body — Allergies Dominate */}
      <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-hidden px-4 py-3">
        {/* Hero Allergen Showcase (fills primary vertical space) */}
        <div
          className="flex flex-1 flex-col justify-center rounded-xl border px-4 py-3"
          style={{
            backgroundColor: '#faf9f6',
            borderColor: '#e7e5e0',
            borderInlineStartWidth: '4.5px',
            borderInlineStartColor: palette.headerBg,
          }}
        >
          <p className="text-[13px] font-semibold text-[#57534e]">
            {targetLocale.phrases.statementPrefix[config.severity]}
          </p>

          {phoneCount === 0 ? (
            <div className="mt-2.5 rounded-xl border border-dashed border-[#d6d3cd] bg-white/70 px-4 py-4 text-center text-sm font-medium text-[#78716c]">
              —
            </div>
          ) : isSinglePhone ? (
            <div className="mt-3 flex items-center gap-3.5">
              <div
                className="flex shrink-0 items-center justify-center rounded-2xl border-2 bg-white"
                style={{
                  width: hasPhoneDetails ? '56px' : '66px',
                  height: hasPhoneDetails ? '56px' : '66px',
                  borderColor: palette.softBorder,
                  color: palette.headerBg,
                }}
                aria-hidden="true"
              >
                <AllergenVectorIcon
                  id={allergenEntries[0].id || 'peanut'}
                  size={hasPhoneDetails ? 30 : 36}
                />
              </div>
              <p
                className="min-w-0 flex-1 font-extrabold tracking-tight text-[#18181b]"
                style={{ fontSize: hasPhoneDetails ? '27px' : '34px', lineHeight: 1.12 }}
              >
                {allergenEntries[0].label}
              </p>
            </div>
          ) : (
            <div className={`mt-2.5 flex flex-wrap ${phoneCount >= 9 ? 'gap-1.5' : 'gap-2'}`}>
              {allergenEntries.map((entry, idx) => (
                <span
                  key={`${entry.label}-${idx}`}
                  className={`inline-flex items-center gap-1.5 rounded-lg border bg-white font-extrabold text-[#18181b] shadow-2xs ${phoneChipStyle.pad}`}
                  style={{
                    borderColor: palette.softBorder,
                    borderWidth: '1.5px',
                    fontSize: phoneChipStyle.fontSize,
                    lineHeight: 1.15,
                  }}
                >
                  {entry.id && (
                    <span className="shrink-0" style={{ color: palette.headerBg }} aria-hidden="true">
                      <AllergenVectorIcon id={entry.id} size={phoneChipStyle.icon} />
                    </span>
                  )}
                  <span>{entry.label}</span>
                </span>
              ))}
            </div>
          )}

          {showBilingual && refLocale && (
            <div
              lang={config.referenceLang}
              dir={refLangObj.dir}
              className={`mt-2.5 border-t border-[#e7e5e0] pt-2 text-[11.5px] text-[#57534e] ${refScriptClass}`}
            >
              <span className="mr-1.5 rounded bg-[#eef5f2] px-1.5 py-0.5 text-[10px] font-bold text-[#143b2f]">
                {refLangObj.nativeName}
              </span>
              <span className="font-semibold text-[#18181b]">{refHeadlineText}</span>
            </div>
          )}
        </div>

        {/* Specific Avoid List */}
        {hasPhoneDetails && (
          <div className="rounded-xl border border-[#e7e5e0] bg-white px-4 py-3">
            <div
              className="mb-1.5 flex items-center gap-1.5 text-[10.5px] font-extrabold tracking-wider uppercase"
              style={{ color: palette.badgeText }}
            >
              <span
                className="inline-block h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: palette.dot }}
                aria-hidden="true"
              />
              <span>{targetLocale.phrases.avoidHeading}</span>
            </div>
            <div className="grid grid-cols-2 gap-x-3 gap-y-1">
              {phoneDetails.map((item, i) => (
                <div key={i} className="flex items-center gap-1.5 truncate text-xs font-semibold text-[#18181b]">
                  <span
                    className="h-1 w-1 shrink-0 rounded-full"
                    style={{ backgroundColor: palette.dot }}
                    aria-hidden="true"
                  />
                  <span className="truncate">{item}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Kitchen Safety Rules */}
        {config.kitchenRules.length > 0 && (
          <div className="rounded-xl border border-[#e7e5e0] bg-[#faf9f6] px-4 py-2.5">
            <div className="mb-1.5 flex items-center gap-1.5 text-[10.5px] font-extrabold tracking-wider text-[#57534e] uppercase">
              <ShieldAlert size={12} className="text-[#1b4d3e]" aria-hidden="true" />
              <span>{targetLocale.phrases.kitchenRulesHeading}</span>
            </div>
            <div className="divide-y divide-[#efede8]">
              {config.kitchenRules.slice(0, 4).map((ruleId) => (
                <div key={ruleId} className="flex items-center gap-2 py-1.5 text-xs font-semibold text-[#18181b]">
                  <span
                    className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#eef5f2] text-[#1b4d3e]"
                    aria-hidden="true"
                  >
                    <KitchenRuleVectorIcon id={ruleId} size={12} />
                  </span>
                  <span className="truncate">{targetLocale.kitchenRules[ruleId]}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Emergency Contact & EpiPen */}
        {hasEmergencyOrEpipen && (
          <div
            className="flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-bold"
            style={{
              backgroundColor: palette.softBg,
              borderColor: palette.softBorder,
              color: palette.badgeText,
            }}
          >
            <PhoneCall size={14} className="shrink-0" aria-hidden="true" />
            <span className="truncate text-[#18181b]">{emergencySummary}</span>
          </div>
        )}

        {/* Bottom Warning + Optional QR */}
        <div className="flex items-center justify-between gap-3">
          <div
            className="flex-1 rounded-xl border px-3.5 py-2.5 text-xs leading-snug font-bold"
            style={{
              backgroundColor: palette.softBg,
              borderColor: palette.softBorder,
              color: palette.badgeText,
            }}
          >
            {targetLocale.phrases.severityWarning[config.severity]}
          </div>
          {config.includeQr && qrUrl && (
            <div className="shrink-0 rounded-xl border border-[#e7e5e0] bg-white p-1.5">
              <QrSvg url={qrUrl} size={62} />
            </div>
          )}
        </div>
      </div>

      {/* Bottom Brand & Thank-You Strip */}
      <div className="flex items-center justify-between border-t border-[#e7e5e0] bg-[#f5f4f0] px-5 py-2.5 text-[11px] font-semibold text-[#57534e]">
        <span className="truncate">{targetLocale.phrases.thankYou}</span>
        <span className="shrink-0 text-[#78716c]">{brandName}.org</span>
      </div>
    </div>
  );
}
