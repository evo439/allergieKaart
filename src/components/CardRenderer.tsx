import { useMemo } from 'react';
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
    headerSub: string;
    border: string;
    softBg: string;
    tileBg: string;
    softBorder: string;
    badgeText: string;
    dot: string;
  }
> = {
  anaphylaxis: {
    headerBg: '#991b1b',
    headerSub: '#fee2e2',
    border: '#991b1b',
    softBg: '#fef2f2',
    tileBg: '#fff8f8',
    softBorder: '#f5b8b8',
    badgeText: '#7f1d1d',
    dot: '#b91c1c',
  },
  severe: {
    headerBg: '#b43403',
    headerSub: '#ffedd5',
    border: '#b43403',
    softBg: '#fff7ed',
    tileBg: '#fffaf5',
    softBorder: '#f6c89f',
    badgeText: '#7c2d12',
    dot: '#c2410c',
  },
  intolerance: {
    headerBg: '#92400e',
    headerSub: '#fef3c7',
    border: '#92400e',
    softBg: '#fffbeb',
    tileBg: '#fffdf4',
    softBorder: '#f3d48b',
    badgeText: '#78350f',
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
      className="block rounded-sm bg-white"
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
  // 1. WALLET CARD — FRONT (514 x 324) — Swiss Medical Pass
  // =========================================================================
  if (variant === 'wallet' && side === 'front') {
    const visibleDetails = detailItems.slice(0, 8);
    const hasDetails = visibleDetails.length > 0;
    const count = allergenEntries.length;
    const isSingle = count === 1;

    const chipScale =
      count <= 2
        ? {
            fontSize: hasDetails ? '16px' : '19.5px',
            pad: hasDetails ? 'px-2.5 py-1.5' : 'px-3.5 py-2',
            iconBox: hasDetails ? 'h-6 w-6' : 'h-7 w-7',
            icon: hasDetails ? 15 : 18,
          }
        : count <= 4
        ? {
            fontSize: hasDetails ? '13.5px' : '16px',
            pad: hasDetails ? 'px-2.5 py-1' : 'px-3 py-1.5',
            iconBox: hasDetails ? 'h-5 w-5' : 'h-6 w-6',
            icon: hasDetails ? 13 : 15,
          }
        : count <= 6
        ? {
            fontSize: hasDetails ? '12px' : '14px',
            pad: hasDetails ? 'px-2 py-1' : 'px-2.5 py-1.5',
            iconBox: 'h-5 w-5',
            icon: 13,
          }
        : count <= 10
        ? {
            fontSize: hasDetails ? '12px' : '13.5px',
            pad: hasDetails ? 'px-2 py-0.5' : 'px-2.5 py-1',
            iconBox: 'h-4 w-4',
            icon: 12,
          }
        : {
            fontSize: hasDetails ? '11px' : '12px',
            pad: 'px-1.5 py-0.5',
            iconBox: 'h-4 w-4',
            icon: 11,
          };

    return (
      <div
        lang={config.targetLang}
        dir={targetLangObj.dir}
        className={`relative flex flex-col overflow-hidden rounded-xl border bg-white text-[#18181b] select-none ${scriptClass}`}
        style={{
          width: `${dims.width}px`,
          height: `${dims.height}px`,
          borderColor: palette.headerBg,
          borderWidth: '1.5px',
          boxSizing: 'border-box',
        }}
      >
        {/* Full-Bleed Medical Alert Band */}
        <div
          className="flex shrink-0 items-center justify-between gap-3 px-4 py-2 text-white"
          style={{ backgroundColor: palette.headerBg }}
        >
          <div className="flex min-w-0 items-center gap-2">
            <AlertTriangle size={16} className="shrink-0" strokeWidth={2.5} aria-hidden="true" />
            <span
              className="truncate font-extrabold tracking-wider uppercase"
              style={{ fontSize: '13.5px' }}
            >
              {targetLocale.phrases.alertBanner[config.severity]}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {config.userName && (
              <span
                className="max-w-[110px] truncate rounded bg-white/15 px-2 py-0.5 text-[12px] font-bold"
                style={{ color: palette.headerSub }}
              >
                {config.userName}
              </span>
            )}
            <FlagBadge language={targetLangObj} compact />
          </div>
        </div>

        {/* Direct-on-Paper Allergen Hero Zone (No Nested Card) */}
        <div className="flex min-h-0 flex-1 flex-col justify-center px-4 py-2.5">
          <div
            className="font-semibold text-[#57534e]"
            style={{ fontSize: count >= 9 ? '12.5px' : '14px', lineHeight: 1.25 }}
          >
            {targetLocale.phrases.statementPrefix[config.severity]}
          </div>

          {count === 0 ? (
            <div className="mt-2.5 flex items-center gap-3">
              <div
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-dashed border-[#d6d3cd] text-[#a8a29e]"
                aria-hidden="true"
              >
                <ShieldAlert size={20} />
              </div>
              <span className="text-base font-semibold text-[#a8a29e]">—</span>
            </div>
          ) : isSingle ? (
            <div className="mt-2.5 flex items-center gap-4">
              <div
                className="flex shrink-0 items-center justify-center rounded-xl border"
                style={{
                  width: hasDetails ? '48px' : '60px',
                  height: hasDetails ? '48px' : '60px',
                  backgroundColor: palette.softBg,
                  borderColor: palette.softBorder,
                  color: palette.headerBg,
                }}
                aria-hidden="true"
              >
                <AllergenVectorIcon
                  id={allergenEntries[0].id || 'peanut'}
                  size={hasDetails ? 26 : 32}
                />
              </div>
              <div
                className="min-w-0 flex-1 font-extrabold tracking-tight text-[#18181b]"
                style={{
                  fontSize: hasDetails ? '24px' : '32px',
                  lineHeight: 1.1,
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
                  className={`inline-flex items-center gap-1.5 rounded-lg border font-extrabold text-[#18181b] ${chipScale.pad}`}
                  style={{
                    backgroundColor: palette.tileBg,
                    borderColor: palette.softBorder,
                    fontSize: chipScale.fontSize,
                    lineHeight: 1.15,
                  }}
                >
                  {entry.id && (
                    <span
                      className={`flex shrink-0 items-center justify-center rounded ${chipScale.iconBox}`}
                      style={{ backgroundColor: palette.softBg, color: palette.headerBg }}
                      aria-hidden="true"
                    >
                      <AllergenVectorIcon id={entry.id} size={chipScale.icon} />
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
              className={`mt-2 flex items-baseline gap-1.5 border-t border-[#efede8] pt-1.5 text-[12.5px] leading-snug text-[#57534e] ${refScriptClass}`}
            >
              <span className="shrink-0 rounded bg-[#eef5f2] px-1.5 py-0.5 text-[11px] font-bold text-[#143b2f]">
                {refLangObj.nativeName}
              </span>
              <span className="truncate font-semibold text-[#18181b]">{refHeadlineText}</span>
            </div>
          )}
        </div>

        {/* Hairline-Separated Secondary Band (Details OR Chef Confirmation) */}
        {hasDetails ? (
          <div className="shrink-0 border-t border-[#e7e5e0] bg-[#faf9f6] px-4 py-1.5">
            <div
              className="mb-1 font-extrabold tracking-wider uppercase"
              style={{ color: palette.badgeText, fontSize: '11px' }}
            >
              {targetLocale.phrases.avoidHeading}
            </div>
            <div className="grid grid-cols-2 gap-x-3 gap-y-0.5">
              {visibleDetails.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-1.5 truncate font-semibold text-[#18181b]"
                  style={{ fontSize: '12.5px', lineHeight: 1.26 }}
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
          </div>
        ) : (
          <div
            className={`flex shrink-0 items-center gap-2 border-t border-[#e7e5e0] bg-[#faf9f6] px-4 ${
              count <= 4 ? 'py-2.5' : 'py-2'
            }`}
          >
            <UtensilsCrossed
              size={count <= 4 ? 15 : 14}
              className="shrink-0 text-[#1b4d3e]"
              aria-hidden="true"
            />
            <span
              className={`leading-snug font-semibold text-[#44403c] ${
                count <= 4 ? 'text-[13.5px]' : 'text-[12.5px]'
              }`}
            >
              {targetLocale.phrases.chefConfirm}
            </span>
          </div>
        )}

        {/* Full-Bleed Anchored Severity Warning Footer */}
        <div
          className={`shrink-0 border-t px-4 text-center font-extrabold ${
            !hasDetails && count <= 4 ? 'py-2.5' : 'py-1.5'
          }`}
          style={{
            backgroundColor: palette.softBg,
            borderTopColor: palette.softBorder,
            color: palette.badgeText,
            fontSize: !hasDetails && count <= 4 ? '14px' : '12.5px',
            lineHeight: 1.25,
          }}
        >
          {targetLocale.phrases.severityWarning[config.severity]}
        </div>
      </div>
    );
  }

  // =========================================================================
  // 2. WALLET CARD — BACK (514 x 324) — Two-Column Precision Protocol Pass
  // =========================================================================
  if (variant === 'wallet' && side === 'back') {
    const visibleRules = config.kitchenRules.slice(0, 6);
    const ruleCount = visibleRules.length;
    const hasQr = config.includeQr && Boolean(qrUrl);

    const visualLen = (str: string) =>
      Array.from(str).reduce((sum, ch) => sum + (ch.charCodeAt(0) > 0x2e7f ? 1.65 : 1), 0);
    const maxRuleVisualLen = visibleRules.reduce(
      (max, id) => Math.max(max, visualLen(targetLocale.kitchenRules[id] || '')),
      0
    );

    // Only step down font size when the actual rule text needs horizontal room (e.g. long rules beside QR)
    const walletRuleScale =
      ruleCount <= 2
        ? {
            fontSize: hasQr && maxRuleVisualLen > 34 ? '15.5px' : '17.5px',
            iconBox: 'h-7 w-7',
            icon: 16,
          }
        : ruleCount === 3
        ? {
            fontSize: hasQr && maxRuleVisualLen > 36 ? '14.5px' : '16px',
            iconBox: 'h-7 w-7',
            icon: 15,
          }
        : ruleCount === 4
        ? {
            fontSize:
              hasQr && maxRuleVisualLen > 38
                ? '13px'
                : !hasQr && maxRuleVisualLen > 48
                ? '14px'
                : '15px',
            iconBox: 'h-6 w-6',
            icon: 14,
          }
        : ruleCount === 5
        ? {
            fontSize:
              hasQr && maxRuleVisualLen > 38
                ? '12px'
                : !hasQr && maxRuleVisualLen > 48
                ? '13px'
                : '14px',
            iconBox: 'h-5 w-5',
            icon: 13,
          }
        : {
            fontSize:
              hasQr && maxRuleVisualLen > 36
                ? '11.5px'
                : !hasQr && maxRuleVisualLen > 46
                ? '12.5px'
                : '13.5px',
            iconBox: 'h-5 w-5',
            icon: 12,
          };

    return (
      <div
        lang={config.targetLang}
        dir={targetLangObj.dir}
        className={`relative flex flex-col overflow-hidden rounded-xl border border-[#14241e] bg-white text-[#18181b] select-none ${scriptClass}`}
        style={{
          width: `${dims.width}px`,
          height: `${dims.height}px`,
          borderWidth: '1.5px',
          boxSizing: 'border-box',
        }}
      >
        {/* Deep Botanical-Black Header */}
        <div className="flex shrink-0 items-center justify-between gap-2 bg-[#14241e] px-4 py-2 text-white">
          <div className="flex min-w-0 items-center gap-2 text-[13px] font-extrabold tracking-wider uppercase">
            <ShieldAlert size={14} className="shrink-0 text-[#86efac]" aria-hidden="true" />
            <span className="truncate">{targetLocale.phrases.kitchenRulesHeading}</span>
          </div>
          <span className="shrink-0 text-[11px] font-bold tracking-wide text-[#bbf7d0]">
            {brandName}.app
          </span>
        </div>

        {/* Main Split Grid — Rules Fill Available Height & Scale Typography */}
        <div className="flex min-h-0 flex-1 overflow-hidden">
          <div className="flex min-w-0 flex-1 flex-col divide-y divide-[#efede8] overflow-hidden px-4">
            {visibleRules.map((ruleId) => (
              <div key={ruleId} className="flex flex-1 items-center gap-2.5 py-0.5">
                <span
                  className={`flex shrink-0 items-center justify-center rounded bg-[#eef5f2] text-[#1b4d3e] ${walletRuleScale.iconBox}`}
                  aria-hidden="true"
                >
                  <KitchenRuleVectorIcon id={ruleId} size={walletRuleScale.icon} />
                </span>
                <span
                  className="min-w-0 flex-1 leading-tight font-semibold text-[#18181b]"
                  style={{ fontSize: walletRuleScale.fontSize }}
                >
                  {targetLocale.kitchenRules[ruleId]}
                </span>
              </div>
            ))}
          </div>

          {config.includeQr && qrUrl && (
            <div className="flex w-[112px] shrink-0 flex-col items-center justify-center border-s border-[#e7e5e0] bg-[#faf9f6] px-2 py-2 text-center">
              <div className="rounded border border-[#e7e5e0] bg-white p-1">
                <QrSvg url={qrUrl} size={68} />
              </div>
              <span className="mt-1.5 text-[10.5px] leading-tight font-semibold text-[#57534e]">
                {targetLocale.phrases.scanQrLabel}
              </span>
              <span className="mt-1 rounded bg-[#14241e] px-1.5 py-0.5 text-[10px] font-bold text-[#bbf7d0]">
                28 languages
              </span>
            </div>
          )}
        </div>

        {/* Full-Width Single-Line Emergency & EpiPen Strip */}
        {hasEmergencyOrEpipen && (
          <div
            className="flex shrink-0 items-center gap-2 border-t px-4 py-1.5 text-[12px] leading-none font-bold"
            style={{
              backgroundColor: palette.softBg,
              borderTopColor: palette.softBorder,
              color: palette.badgeText,
            }}
          >
            <PhoneCall size={13} className="shrink-0" aria-hidden="true" />
            <span className="min-w-0 flex-1 truncate whitespace-nowrap text-[#18181b]">
              {emergencySummary}
            </span>
          </div>
        )}

        {/* Grounded Full-Bleed Footer */}
        <div className="flex shrink-0 items-center justify-between border-t border-[#e7e5e0] bg-[#f5f4f0] px-4 py-1.5 text-[12px] font-semibold text-[#57534e]">
          <span className="truncate">{targetLocale.phrases.thankYou}</span>
          <span className="shrink-0 font-bold text-[#44403c]">{targetLocale.phrases.backLabel}</span>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 3. A6 KITCHEN CARD — FRONT (525 x 740) — High-Visibility Chef Pass
  // =========================================================================
  if (variant === 'a6' && side === 'front') {
    const visibleDetails = detailItems.slice(0, 16);
    const hasDetails = visibleDetails.length > 0;
    const count = allergenEntries.length;
    const isSingle = count === 1;

    const a6GridCols = count <= 4 ? 'grid-cols-1' : 'grid-cols-2';
    const a6ItemStyle =
      count <= 3
        ? {
            fontSize: hasDetails ? '22px' : '27px',
            pad: hasDetails ? 'px-4 py-3' : 'px-4 py-3.5',
            iconBox: hasDetails ? 'h-10 w-10' : 'h-12 w-12',
            icon: hasDetails ? 21 : 25,
          }
        : count === 4
        ? {
            fontSize: hasDetails ? '18.5px' : '22px',
            pad: 'px-3.5 py-2.5',
            iconBox: 'h-9 w-9',
            icon: 19,
          }
        : count <= 8
        ? {
            fontSize: hasDetails ? '14.5px' : '17px',
            pad: 'px-3 py-2',
            iconBox: 'h-8 w-8',
            icon: 17,
          }
        : count <= 12
        ? {
            fontSize: hasDetails ? '13px' : '14.5px',
            pad: 'px-2.5 py-1.5',
            iconBox: 'h-7 w-7',
            icon: 15,
          }
        : {
            fontSize: '12px',
            pad: 'px-2 py-1',
            iconBox: 'h-6 w-6',
            icon: 13,
          };

    return (
      <div
        lang={config.targetLang}
        dir={targetLangObj.dir}
        className={`flex flex-col overflow-hidden rounded-2xl border bg-white text-[#18181b] select-none ${scriptClass}`}
        style={{
          width: `${dims.width}px`,
          height: `${dims.height}px`,
          borderColor: palette.headerBg,
          borderWidth: '1.5px',
          boxSizing: 'border-box',
        }}
      >
        {/* Full-Bleed Chef Alert Header */}
        <div
          className="flex shrink-0 items-center justify-between gap-3 px-6 py-4 text-white"
          style={{ backgroundColor: palette.headerBg }}
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <AlertTriangle size={21} className="shrink-0" strokeWidth={2.5} aria-hidden="true" />
            <span className="truncate text-[16.5px] font-extrabold tracking-wider uppercase">
              {targetLocale.phrases.alertBanner[config.severity]}
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {config.userName && (
              <span
                className="max-w-[120px] truncate rounded bg-white/15 px-2.5 py-1 text-[13px] font-bold"
                style={{ color: palette.headerSub }}
              >
                {config.userName}
              </span>
            )}
            <FlagBadge language={targetLangObj} />
          </div>
        </div>

        {/* Direct-on-Paper Allergen Hero Zone */}
        <div className="flex min-h-0 flex-1 flex-col justify-center px-6 py-5">
          <p className="text-[16.5px] font-semibold text-[#57534e]">
            {targetLocale.phrases.statementPrefix[config.severity]}
          </p>

          {count === 0 ? (
            <div className="mt-4 flex items-center gap-4">
              <div
                className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-dashed border-[#d6d3cd] text-[#a8a29e]"
                aria-hidden="true"
              >
                <ShieldAlert size={28} />
              </div>
              <span className="text-xl font-semibold text-[#a8a29e]">—</span>
            </div>
          ) : isSingle ? (
            <div className="mt-4 flex items-center gap-5">
              <div
                className="flex shrink-0 items-center justify-center rounded-2xl border"
                style={{
                  width: hasDetails ? '72px' : '88px',
                  height: hasDetails ? '72px' : '88px',
                  backgroundColor: palette.softBg,
                  borderColor: palette.softBorder,
                  color: palette.headerBg,
                }}
                aria-hidden="true"
              >
                <AllergenVectorIcon
                  id={allergenEntries[0].id || 'peanut'}
                  size={hasDetails ? 38 : 48}
                />
              </div>
              <p
                className="min-w-0 flex-1 font-extrabold tracking-tight text-[#18181b]"
                style={{ fontSize: hasDetails ? '32px' : '42px', lineHeight: 1.08 }}
              >
                {allergenEntries[0].label}
              </p>
            </div>
          ) : (
            <div className={`mt-3.5 grid gap-2.5 ${a6GridCols}`}>
              {allergenEntries.map((entry, idx) => (
                <div
                  key={`${entry.label}-${idx}`}
                  className={`flex items-center gap-3 rounded-xl border ${a6ItemStyle.pad}`}
                  style={{
                    backgroundColor: palette.tileBg,
                    borderColor: palette.softBorder,
                  }}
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
                    style={{ fontSize: a6ItemStyle.fontSize, lineHeight: 1.15 }}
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
              className={`mt-4 border-t border-[#efede8] pt-3 text-[14px] text-[#57534e] ${refScriptClass}`}
            >
              <span className="mr-1.5 rounded bg-[#eef5f2] px-1.5 py-0.5 text-[12px] font-bold text-[#143b2f]">
                {refLangObj.nativeName}
              </span>
              <span>{refLocale.phrases.statementPrefix[config.severity]} </span>
              <span className="font-bold text-[#18181b]">{refHeadlineText}</span>
            </div>
          )}
        </div>

        {/* Hairline-Separated Specific Avoid Band */}
        {hasDetails && (
          <div className="shrink-0 border-t border-[#e7e5e0] bg-[#faf9f6] px-6 py-3.5">
            <div
              className="mb-2 text-[12.5px] font-extrabold tracking-wider uppercase"
              style={{ color: palette.badgeText }}
            >
              {targetLocale.phrases.avoidHeading}
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
              {visibleDetails.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 text-[15px] leading-snug font-semibold text-[#18181b]"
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
                className={`mt-2.5 border-t border-[#e7e5e0] pt-2 text-[13px] text-[#57534e] ${refScriptClass}`}
              >
                <span className="font-bold text-[#1b4d3e]">{refLangObj.nativeName}: </span>
                <span>{refDetailItems.slice(0, 12).join(' · ')}</span>
              </div>
            )}
          </div>
        )}

        {/* Hairline-Separated Chef Confirmation Strip */}
        <div
          className={`flex shrink-0 items-center gap-3 border-t border-[#e7e5e0] bg-white px-6 ${
            !hasDetails && count <= 4 ? 'py-3.5' : 'py-3'
          }`}
        >
          <UtensilsCrossed
            size={!hasDetails && count <= 4 ? 19 : 17}
            className="shrink-0 text-[#1b4d3e]"
            aria-hidden="true"
          />
          <p
            className={`leading-snug font-semibold text-[#44403c] ${
              !hasDetails && count <= 4 ? 'text-[17px]' : 'text-[15px]'
            }`}
          >
            {targetLocale.phrases.chefConfirm}
          </p>
        </div>

        {/* Full-Bleed Anchored Severity Warning Footer */}
        <div
          className={`shrink-0 border-t px-6 text-center font-extrabold ${
            !hasDetails && count <= 4 ? 'py-4 text-[18px]' : 'py-3.5 text-[16px]'
          }`}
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
  // 4. A6 KITCHEN CARD — BACK (525 x 740) — Full-Bleed Protocol Sheet
  // =========================================================================
  if (variant === 'a6' && side === 'back') {
    const a6RuleCount = config.kitchenRules.length;
    const a6RuleScale =
      a6RuleCount <= 2
        ? { fontSize: '22px', iconBox: 'h-11 w-11', icon: 22 }
        : a6RuleCount <= 4
        ? { fontSize: '19.5px', iconBox: 'h-10 w-10', icon: 20 }
        : { fontSize: '17px', iconBox: 'h-8 w-8', icon: 17 };

    return (
      <div
        lang={config.targetLang}
        dir={targetLangObj.dir}
        className={`flex flex-col overflow-hidden rounded-2xl border border-[#14241e] bg-white text-[#18181b] select-none ${scriptClass}`}
        style={{
          width: `${dims.width}px`,
          height: `${dims.height}px`,
          borderWidth: '1.5px',
          boxSizing: 'border-box',
        }}
      >
        {/* Deep Botanical-Black Header */}
        <div className="flex shrink-0 items-center justify-between gap-3 bg-[#14241e] px-6 py-4 text-white">
          <div className="flex min-w-0 items-center gap-2 text-[15.5px] font-extrabold tracking-wider uppercase">
            <ShieldAlert size={18} className="shrink-0 text-[#86efac]" aria-hidden="true" />
            <span className="truncate">{targetLocale.phrases.kitchenRulesHeading}</span>
          </div>
          <FlagBadge language={targetLangObj} />
        </div>

        {/* Direct-on-Paper Kitchen Protocol Checklist (Fills Available Height & Scales) */}
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
          <div className="flex min-h-0 flex-1 flex-col divide-y divide-[#efede8] px-6 py-2">
            {config.kitchenRules.map((ruleId) => (
              <div key={ruleId} className="flex flex-1 items-center gap-3.5 py-2">
                <div
                  className={`flex shrink-0 items-center justify-center rounded-lg bg-[#eef5f2] text-[#1b4d3e] ${a6RuleScale.iconBox}`}
                >
                  <KitchenRuleVectorIcon id={ruleId} size={a6RuleScale.icon} />
                </div>
                <span
                  className="min-w-0 flex-1 leading-snug font-semibold text-[#18181b]"
                  style={{ fontSize: a6RuleScale.fontSize }}
                >
                  {targetLocale.kitchenRules[ruleId]}
                </span>
              </div>
            ))}
          </div>

          {hasEmergencyOrEpipen && (
            <div
              className="shrink-0 border-t px-6 py-3.5"
              style={{
                backgroundColor: palette.softBg,
                borderTopColor: palette.softBorder,
                color: palette.badgeText,
              }}
            >
              <div className="flex items-center gap-1.5 text-[12px] font-extrabold tracking-wider uppercase">
                <PhoneCall size={14} aria-hidden="true" />
                <span>{targetLocale.phrases.emergencyHeading}</span>
              </div>
              {config.emergencyInfo && (
                <p className="mt-1 text-[15.5px] font-bold text-[#18181b]">
                  {config.emergencyInfo}
                </p>
              )}
              {config.epipenInfo && (
                <p className="mt-0.5 text-[15px] font-semibold text-[#18181b]">
                  {config.epipenInfo}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Grounded Full-Bleed Gratitude + QR Bar */}
        <div className="flex shrink-0 items-center justify-between gap-4 border-t border-[#e7e5e0] bg-[#f5f4f0] px-6 py-3.5">
          <div>
            <p className="text-[15px] font-bold text-[#18181b]">{targetLocale.phrases.thankYou}</p>
            <p className="mt-0.5 text-[13px] font-medium text-[#78716c]">
              {brandName}.app • {targetLocale.phrases.backLabel}
            </p>
          </div>
          {config.includeQr && qrUrl && (
            <div className="flex items-center gap-2.5 rounded-lg border border-[#e7e5e0] bg-white px-2.5 py-1.5">
              <QrSvg url={qrUrl} size={62} />
              <div className="max-w-[105px]">
                <span className="block text-[11px] leading-tight font-semibold text-[#57534e]">
                  {targetLocale.phrases.scanQrLabel}
                </span>
                <span className="mt-1 inline-block rounded bg-[#14241e] px-1.5 py-0.5 text-[10px] font-bold text-[#bbf7d0]">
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
  // 5. PHONE SCREEN 9:16 VERTICAL (450 x 800) — Full-Bleed Digital Pass
  // =========================================================================
  const phoneDetails = detailItems.slice(0, 12);
  const hasPhoneDetails = phoneDetails.length > 0;
  const phoneCount = allergenEntries.length;
  const isSinglePhone = phoneCount === 1;

  const phoneChipStyle =
    phoneCount <= 3
      ? {
          fontSize: hasPhoneDetails ? '17.5px' : '20px',
          pad: 'px-3 py-2',
          iconBox: 'h-7 w-7',
          icon: 18,
        }
      : phoneCount <= 6
      ? {
          fontSize: hasPhoneDetails ? '14.5px' : '16.5px',
          pad: 'px-2.5 py-1.5',
          iconBox: 'h-6 w-6',
          icon: 15,
        }
      : phoneCount <= 10
      ? {
          fontSize: hasPhoneDetails ? '12.5px' : '14px',
          pad: 'px-2.5 py-1',
          iconBox: 'h-5 w-5',
          icon: 13,
        }
      : {
          fontSize: '12px',
          pad: 'px-2 py-1',
          iconBox: 'h-4 w-4',
          icon: 11,
        };

  return (
    <div
      lang={config.targetLang}
      dir={targetLangObj.dir}
      className={`flex flex-col overflow-hidden rounded-2xl border bg-white text-[#18181b] select-none ${scriptClass}`}
      style={{
        width: `${dims.width}px`,
        height: `${dims.height}px`,
        borderColor: palette.headerBg,
        borderWidth: '1.5px',
        boxSizing: 'border-box',
      }}
    >
      {/* Full-Bleed Alert Header */}
      <div
        className="flex shrink-0 items-center justify-between gap-2 px-5 py-3.5 text-white"
        style={{ backgroundColor: palette.headerBg }}
      >
        <div className="flex min-w-0 items-center gap-2">
          <AlertTriangle size={18} className="shrink-0" strokeWidth={2.5} aria-hidden="true" />
          <span className="truncate text-[15px] font-extrabold tracking-wider uppercase">
            {targetLocale.phrases.alertBanner[config.severity]}
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          {config.userName && (
            <span
              className="max-w-[90px] truncate rounded bg-white/15 px-2 py-0.5 text-[12px] font-bold"
              style={{ color: palette.headerSub }}
            >
              {config.userName}
            </span>
          )}
          <FlagBadge language={targetLangObj} compact />
        </div>
      </div>

      {/* Direct-on-Paper Allergen Hero Zone */}
      <div className="flex min-h-0 flex-1 flex-col justify-center overflow-hidden px-5 py-4">
        <p className="text-[15.5px] font-semibold text-[#57534e]">
          {targetLocale.phrases.statementPrefix[config.severity]}
        </p>

        {phoneCount === 0 ? (
          <div className="mt-3 flex items-center gap-3.5">
            <div
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-dashed border-[#d6d3cd] text-[#a8a29e]"
              aria-hidden="true"
            >
              <ShieldAlert size={24} />
            </div>
            <span className="text-lg font-semibold text-[#a8a29e]">—</span>
          </div>
        ) : isSinglePhone ? (
          <div className="mt-3 flex items-center gap-4">
            <div
              className="flex shrink-0 items-center justify-center rounded-2xl border"
              style={{
                width: hasPhoneDetails ? '58px' : '70px',
                height: hasPhoneDetails ? '58px' : '70px',
                backgroundColor: palette.softBg,
                borderColor: palette.softBorder,
                color: palette.headerBg,
              }}
              aria-hidden="true"
            >
              <AllergenVectorIcon
                id={allergenEntries[0].id || 'peanut'}
                size={hasPhoneDetails ? 32 : 38}
              />
            </div>
            <p
              className="min-w-0 flex-1 font-extrabold tracking-tight text-[#18181b]"
              style={{ fontSize: hasPhoneDetails ? '28px' : '36px', lineHeight: 1.1 }}
            >
              {allergenEntries[0].label}
            </p>
          </div>
        ) : (
          <div className={`mt-3 flex flex-wrap ${phoneCount >= 9 ? 'gap-1.5' : 'gap-2'}`}>
            {allergenEntries.map((entry, idx) => (
              <span
                key={`${entry.label}-${idx}`}
                className={`inline-flex items-center gap-1.5 rounded-lg border font-extrabold text-[#18181b] ${phoneChipStyle.pad}`}
                style={{
                  backgroundColor: palette.tileBg,
                  borderColor: palette.softBorder,
                  fontSize: phoneChipStyle.fontSize,
                  lineHeight: 1.15,
                }}
              >
                {entry.id && (
                  <span
                    className={`flex shrink-0 items-center justify-center rounded ${phoneChipStyle.iconBox}`}
                    style={{ backgroundColor: palette.softBg, color: palette.headerBg }}
                    aria-hidden="true"
                  >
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
            className={`mt-3 border-t border-[#efede8] pt-2 text-[13.5px] text-[#57534e] ${refScriptClass}`}
          >
            <span className="mr-1.5 rounded bg-[#eef5f2] px-1.5 py-0.5 text-[11.5px] font-bold text-[#143b2f]">
              {refLangObj.nativeName}
            </span>
            <span className="font-semibold text-[#18181b]">{refHeadlineText}</span>
          </div>
        )}
      </div>

      {/* Hairline-Separated Specific Avoid Band */}
      {hasPhoneDetails && (
        <div className="shrink-0 border-t border-[#e7e5e0] bg-[#faf9f6] px-5 py-2.5">
          <div
            className="mb-1.5 text-[12px] font-extrabold tracking-wider uppercase"
            style={{ color: palette.badgeText }}
          >
            {targetLocale.phrases.avoidHeading}
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-1">
            {phoneDetails.map((item, i) => (
              <div key={i} className="flex items-center gap-1.5 truncate text-[14px] font-semibold text-[#18181b]">
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: palette.dot }}
                  aria-hidden="true"
                />
                <span className="truncate">{item}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Hairline-Separated Kitchen Rules Band */}
      {config.kitchenRules.length > 0 && (
        <div className="shrink-0 border-t border-[#e7e5e0] bg-white px-5 py-2.5">
          <div className="mb-1 flex items-center gap-1.5 text-[12px] font-extrabold tracking-wider text-[#143b2f] uppercase">
            <ShieldAlert size={13} className="text-[#1b4d3e]" aria-hidden="true" />
            <span>{targetLocale.phrases.kitchenRulesHeading}</span>
          </div>
          <div className="divide-y divide-[#efede8]">
            {config.kitchenRules.slice(0, 4).map((ruleId) => (
              <div key={ruleId} className="flex items-center gap-2 py-1.5 text-[14px] font-semibold text-[#18181b]">
                <span
                  className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#eef5f2] text-[#1b4d3e]"
                  aria-hidden="true"
                >
                  <KitchenRuleVectorIcon id={ruleId} size={13} />
                </span>
                <span className="truncate">{targetLocale.kitchenRules[ruleId]}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Full-Bleed Emergency & EpiPen Band */}
      {hasEmergencyOrEpipen && (
        <div
          className="flex shrink-0 items-center gap-2 border-t px-5 py-2.5 text-[14px] font-bold"
          style={{
            backgroundColor: palette.softBg,
            borderTopColor: palette.softBorder,
            color: palette.badgeText,
          }}
        >
          <PhoneCall size={15} className="shrink-0" aria-hidden="true" />
          <span className="truncate text-[#18181b]">{emergencySummary}</span>
        </div>
      )}

      {/* Full-Bleed Severity Warning + Optional QR Band */}
      <div
        className={`flex shrink-0 items-center justify-between gap-3 border-t px-5 ${
          !hasPhoneDetails && phoneCount <= 4 ? 'py-3.5' : 'py-2.5'
        }`}
        style={{
          backgroundColor: palette.softBg,
          borderTopColor: palette.softBorder,
          color: palette.badgeText,
        }}
      >
        <p
          className={`flex-1 leading-snug font-extrabold ${
            !hasPhoneDetails && phoneCount <= 4 ? 'text-[15.5px]' : 'text-[13.5px]'
          }`}
        >
          {targetLocale.phrases.severityWarning[config.severity]}
        </p>
        {config.includeQr && qrUrl && (
          <div className="shrink-0 rounded-lg border border-[#e7e5e0] bg-white p-1">
            <QrSvg url={qrUrl} size={58} />
          </div>
        )}
      </div>

      {/* Grounded Bottom Brand Strip */}
      <div
        className={`flex shrink-0 items-center justify-between border-t border-[#e7e5e0] bg-[#f5f4f0] px-5 font-semibold text-[#57534e] ${
          !hasPhoneDetails && phoneCount <= 4 ? 'py-2.5 text-[14px]' : 'py-2 text-[13px]'
        }`}
      >
        <span className="truncate">{targetLocale.phrases.thankYou}</span>
        <span className="shrink-0 font-bold text-[#44403c]">{brandName}.app</span>
      </div>
    </div>
  );
}
