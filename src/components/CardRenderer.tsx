import React, { useMemo } from 'react';
import QRCode from 'qrcode';
import { AlertTriangle, PhoneCall, ShieldAlert } from 'lucide-react';
import type { CardLocale } from '../data/card-locales';
import { getCardLanguage } from '../data/languages';
import type { SeverityLevel } from '../data/allergen-meta';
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
  { headerBg: string; border: string; softBg: string; badgeText: string }
> = {
  anaphylaxis: {
    headerBg: '#991b1b',
    border: '#991b1b',
    softBg: '#fef2f2',
    badgeText: '#7f1d1d',
  },
  severe: {
    headerBg: '#c2410c',
    border: '#c2410c',
    softBg: '#fff7ed',
    badgeText: '#9a3412',
  },
  intolerance: {
    headerBg: '#b45309',
    border: '#b45309',
    softBg: '#fffbeb',
    badgeText: '#92400e',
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

  const targetAllergenNames = config.allergens.map(
    (id) => targetLocale.allergens[id]?.name || id
  );

  const refAllergenNames =
    showBilingual && refLocale
      ? config.allergens.map((id) => refLocale.allergens[id]?.name || id)
      : [];

  const detailItems = collectDetailItems(config, targetLocale);
  const refDetailItems =
    showBilingual && refLocale ? collectDetailItems(config, refLocale) : [];

  const headlineItems = [...targetAllergenNames, ...config.customTags];
  const headlineText = headlineItems.join(' • ');
  const refHeadlineText = [...refAllergenNames, ...config.customTags].join(' • ');

  const qrUrl = config.includeQr ? buildDigitalCardUrl(config) : '';

  const dims =
    variant === 'wallet'
      ? { width: 514, height: 324 }
      : variant === 'a6'
      ? { width: 525, height: 740 }
      : { width: 450, height: 800 };

  // WALLET FRONT (514 x 324)
  if (variant === 'wallet' && side === 'front') {
    const visibleDetails = detailItems.slice(0, 10);
    const hasDetails = visibleDetails.length > 0;

    return (
      <div
        lang={config.targetLang}
        dir={targetLangObj.dir}
        className={`relative flex flex-col justify-between overflow-hidden rounded-xl border bg-white text-[#18181b] select-none ${scriptClass}`}
        style={{
          width: `${dims.width}px`,
          height: `${dims.height}px`,
          borderColor: palette.border,
          borderWidth: '1.5px',
          boxSizing: 'border-box',
        }}
      >
        <div
          className="flex items-center justify-between px-5 py-2.5 text-white"
          style={{ backgroundColor: palette.headerBg }}
        >
          <div
            className="flex items-center gap-2 font-bold tracking-wide uppercase"
            style={{ fontSize: '12.5px' }}
          >
            <AlertTriangle size={15} aria-hidden="true" />
            <span>{targetLocale.phrases.alertBanner[config.severity]}</span>
          </div>
          <FlagBadge language={targetLangObj} compact />
        </div>

        <div className="flex flex-1 flex-col justify-between px-5 py-3">
          <div className="flex items-start gap-3.5">
            <div
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border bg-[#faf9f6]"
              style={{ borderColor: palette.border, color: palette.border }}
              aria-hidden="true"
            >
              <AllergenVectorIcon id={config.allergens[0] || 'peanut'} size={22} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-xs font-semibold text-[#57534e]" style={{ lineHeight: 1.28 }}>
                {targetLocale.phrases.statementPrefix[config.severity]}
              </div>
              <div
                className="mt-1 font-extrabold text-[#18181b]"
                style={{
                  fontSize: hasDetails
                    ? headlineText.length > 36
                      ? '16px'
                      : '19px'
                    : headlineText.length > 36
                    ? '19px'
                    : '24px',
                  lineHeight: 1.18,
                }}
              >
                {headlineText}
              </div>

              {showBilingual && refLocale && (
                <div
                  lang={config.referenceLang}
                  dir={refLangObj.dir}
                  className={`mt-1 text-[11px] leading-snug text-[#57534e] ${refScriptClass}`}
                >
                  <span className="font-bold text-[#1b4d3e]">{refLangObj.nativeName}: </span>
                  <span className="font-semibold text-[#18181b]">{refHeadlineText}</span>
                </div>
              )}

              {config.userName && (
                <div className="mt-0.5 text-[11px] font-medium text-[#57534e]">
                  {config.userName}
                </div>
              )}
            </div>
          </div>

          {hasDetails ? (
            <div className="mt-2 rounded-lg border border-[#e7e5e0] bg-[#faf9f6] px-3.5 py-2">
              <div
                className="mb-1 font-bold tracking-wider uppercase"
                style={{ color: palette.badgeText, fontSize: '9.5px' }}
              >
                {targetLocale.phrases.avoidHeading}
              </div>
              <div className="grid grid-cols-2 gap-x-3 gap-y-0.5">
                {visibleDetails.map((item, i) => (
                  <div
                    key={i}
                    className="truncate font-semibold text-[#18181b]"
                    style={{ fontSize: '11px', lineHeight: 1.32 }}
                  >
                    • {item}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="my-auto rounded-lg border border-[#e7e5e0] bg-[#faf9f6] px-4 py-2 text-xs font-semibold text-[#57534e]">
              {targetLocale.phrases.chefConfirm}
            </div>
          )}

          <div
            className="mt-1.5 rounded-md px-3 py-1.5 text-center font-bold"
            style={{
              backgroundColor: palette.softBg,
              color: palette.badgeText,
              fontSize: '10.5px',
              lineHeight: 1.28,
            }}
          >
            {targetLocale.phrases.severityWarning[config.severity]}
          </div>
        </div>
      </div>
    );
  }

  // WALLET BACK (514 x 324)
  if (variant === 'wallet' && side === 'back') {
    const visibleRules = config.kitchenRules.slice(0, 5);
    return (
      <div
        lang={config.targetLang}
        dir={targetLangObj.dir}
        className={`relative flex flex-col justify-between overflow-hidden rounded-xl border border-[#18181b] bg-white text-[#18181b] select-none ${scriptClass}`}
        style={{
          width: `${dims.width}px`,
          height: `${dims.height}px`,
          borderWidth: '1.5px',
          boxSizing: 'border-box',
        }}
      >
        <div className="flex items-center justify-between bg-[#18181b] px-5 py-2.5 text-white">
          <div className="flex items-center gap-1.5 text-xs font-bold tracking-wide uppercase">
            <ShieldAlert size={14} aria-hidden="true" />
            <span>{targetLocale.phrases.kitchenRulesHeading}</span>
          </div>
          <span className="text-[10px] font-medium text-stone-300">{brandName}.org</span>
        </div>

        <div className="flex flex-1 gap-3.5 px-5 py-3">
          <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
            <div className="grid grid-cols-1 gap-1">
              {visibleRules.map((ruleId) => (
                <div
                  key={ruleId}
                  className="flex items-center gap-2 rounded-md border border-[#e7e5e0] bg-[#faf9f6] px-2.5 py-1"
                >
                  <span className="text-[#1b4d3e]" aria-hidden="true">
                    <KitchenRuleVectorIcon id={ruleId} size={13} />
                  </span>
                  <span className="truncate text-[11px] font-semibold text-[#18181b]">
                    {targetLocale.kitchenRules[ruleId]}
                  </span>
                </div>
              ))}
            </div>

            {(config.emergencyInfo || config.personalNote) && (
              <div className="space-y-1">
                {config.emergencyInfo && (
                  <div className="flex items-center gap-1.5 rounded-md border border-[#d6d3cd] bg-[#f3f1ec] px-2.5 py-1 text-[10.5px] font-semibold text-[#18181b]">
                    <PhoneCall size={12} className="shrink-0 text-[#1b4d3e]" aria-hidden="true" />
                    <span className="truncate">{config.emergencyInfo}</span>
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
                className={`rounded-md border border-[#e7e5e0] bg-[#eef5f2] px-2.5 py-1 text-[10px] text-[#143b2f] ${refScriptClass}`}
              >
                <span className="font-bold">{refLangObj.nativeName}: </span>
                <span>
                  {refLocale.phrases.statementPrefix[config.severity]} {refHeadlineText}
                </span>
              </div>
            )}
          </div>

          {config.includeQr && qrUrl && (
            <div className="flex w-24 shrink-0 flex-col items-center justify-center rounded-lg border border-[#e7e5e0] bg-[#faf9f6] p-1.5 text-center">
              <QrSvg url={qrUrl} size={74} />
              <span className="mt-1 text-[8px] leading-tight font-semibold text-[#57534e]">
                {targetLocale.phrases.scanQrLabel}
              </span>
              <span className="text-[7.5px] font-bold text-[#1b4d3e]">28 languages</span>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#e7e5e0] bg-[#faf9f6] px-5 py-1.5 text-[10px] font-semibold text-[#57534e]">
          <span className="truncate">{targetLocale.phrases.thankYou}</span>
          <span className="shrink-0 text-[#78716c]">{targetLocale.phrases.backLabel}</span>
        </div>
      </div>
    );
  }

  // A6 FRONT (525 x 740)
  if (variant === 'a6' && side === 'front') {
    const visibleDetails = detailItems.slice(0, 16);
    const hasDetails = visibleDetails.length > 0;

    return (
      <div
        lang={config.targetLang}
        dir={targetLangObj.dir}
        className={`flex flex-col justify-between overflow-hidden rounded-2xl border bg-white text-[#18181b] select-none ${scriptClass}`}
        style={{
          width: `${dims.width}px`,
          height: `${dims.height}px`,
          borderColor: palette.border,
          borderWidth: '1.5px',
          boxSizing: 'border-box',
        }}
      >
        <div
          className="flex items-center justify-between px-6 py-4 text-white"
          style={{ backgroundColor: palette.headerBg }}
        >
          <div className="flex items-center gap-2.5 text-base font-bold tracking-wide uppercase">
            <AlertTriangle size={20} aria-hidden="true" />
            <span>{targetLocale.phrases.alertBanner[config.severity]}</span>
          </div>
          <FlagBadge language={targetLangObj} />
        </div>

        <div className="flex flex-1 flex-col justify-between px-7 py-5">
          <div>
            <div className="flex items-center gap-4">
              <div
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border bg-[#faf9f6]"
                style={{ borderColor: palette.border, color: palette.border }}
                aria-hidden="true"
              >
                <AllergenVectorIcon id={config.allergens[0] || 'peanut'} size={30} />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#57534e]">
                  {targetLocale.phrases.statementPrefix[config.severity]}
                </p>
                {config.userName && (
                  <p className="mt-0.5 text-xs font-medium text-[#78716c]">{config.userName}</p>
                )}
              </div>
            </div>

            <div className="mt-3.5 rounded-xl border border-[#e7e5e0] bg-[#faf9f6] px-5 py-4">
              <p
                className="font-extrabold text-[#18181b]"
                style={{
                  fontSize: hasDetails
                    ? headlineText.length > 50
                      ? '20px'
                      : '24px'
                    : headlineText.length > 50
                    ? '24px'
                    : '29px',
                  lineHeight: 1.24,
                }}
              >
                {headlineText}
              </p>

              {showBilingual && refLocale && (
                <div
                  lang={config.referenceLang}
                  dir={refLangObj.dir}
                  className={`mt-2.5 border-t border-[#e7e5e0] pt-2.5 text-xs text-[#57534e] ${refScriptClass}`}
                >
                  <span className="font-bold text-[#1b4d3e]">{refLangObj.nativeName}: </span>
                  <span>{refLocale.phrases.statementPrefix[config.severity]} </span>
                  <span className="font-bold text-[#18181b]">{refHeadlineText}</span>
                </div>
              )}
            </div>
          </div>

          {hasDetails && (
            <div className="my-2.5 rounded-xl border border-[#e7e5e0] bg-[#faf9f6] px-5 py-3.5">
              <div
                className="mb-2 text-xs font-bold tracking-wider uppercase"
                style={{ color: palette.badgeText }}
              >
                {targetLocale.phrases.avoidHeading}
              </div>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
                {visibleDetails.map((item, i) => (
                  <div key={i} className="text-[13px] leading-snug font-semibold text-[#18181b]">
                    • {item}
                  </div>
                ))}
              </div>
              {showBilingual && refDetailItems.length > 0 && (
                <div
                  lang={config.referenceLang}
                  dir={refLangObj.dir}
                  className={`mt-2.5 border-t border-[#e7e5e0] pt-2 text-[11px] text-[#57534e] ${refScriptClass}`}
                >
                  <span className="font-bold text-[#1b4d3e]">{refLangObj.nativeName}: </span>
                  <span>{refDetailItems.slice(0, 12).join(' · ')}</span>
                </div>
              )}
            </div>
          )}

          <div className="space-y-2.5">
            <p className="rounded-lg border border-[#e7e5e0] bg-[#faf9f6] px-4 py-2.5 text-xs font-semibold text-[#57534e]">
              {targetLocale.phrases.chefConfirm}
            </p>
            <div
              className="rounded-xl px-4 py-3 text-center text-sm font-bold"
              style={{ backgroundColor: palette.softBg, color: palette.badgeText }}
            >
              {targetLocale.phrases.severityWarning[config.severity]}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // A6 BACK (525 x 740)
  if (variant === 'a6' && side === 'back') {
    return (
      <div
        lang={config.targetLang}
        dir={targetLangObj.dir}
        className={`flex flex-col justify-between overflow-hidden rounded-2xl border border-[#18181b] bg-white text-[#18181b] select-none ${scriptClass}`}
        style={{
          width: `${dims.width}px`,
          height: `${dims.height}px`,
          borderWidth: '1.5px',
          boxSizing: 'border-box',
        }}
      >
        <div className="flex items-center justify-between bg-[#18181b] px-6 py-4 text-white">
          <div className="flex items-center gap-2 text-sm font-bold tracking-wide uppercase">
            <ShieldAlert size={18} aria-hidden="true" />
            <span>{targetLocale.phrases.kitchenRulesHeading}</span>
          </div>
          <FlagBadge language={targetLangObj} />
        </div>

        <div className="flex flex-1 flex-col justify-between px-7 py-5">
          <div className="grid grid-cols-1 gap-2">
            {config.kitchenRules.map((ruleId) => (
              <div
                key={ruleId}
                className="flex items-start gap-3 rounded-xl border border-[#e7e5e0] bg-[#faf9f6] px-4 py-2"
              >
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#eef5f2] text-[#1b4d3e]">
                  <KitchenRuleVectorIcon id={ruleId} size={15} />
                </div>
                <div className="min-w-0">
                  <span className="block text-[13px] font-semibold text-[#18181b]">
                    {targetLocale.kitchenRules[ruleId]}
                  </span>
                  {showBilingual && refLocale && (
                    <span
                      lang={config.referenceLang}
                      dir={refLangObj.dir}
                      className={`mt-0.5 block text-[11px] text-[#57534e] ${refScriptClass}`}
                    >
                      {refLocale.kitchenRules[ruleId]}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-2.5">
            {config.emergencyInfo && (
              <div className="rounded-xl border border-[#d6d3cd] bg-[#f3f1ec] px-4 py-2.5 text-[#18181b]">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase">
                  <PhoneCall size={14} className="text-[#1b4d3e]" aria-hidden="true" />
                  <span>{targetLocale.phrases.emergencyHeading}</span>
                </div>
                <p className="mt-1 text-sm font-semibold">{config.emergencyInfo}</p>
              </div>
            )}

            {config.personalNote && (
              <div className="rounded-xl border border-[#e7e5e0] bg-[#faf9f6] px-4 py-2.5">
                <p className="text-xs font-bold text-[#78716c] uppercase">
                  {targetLocale.phrases.personalNoteHeading}
                </p>
                <p className="mt-1 text-sm text-[#18181b]">{config.personalNote}</p>
              </div>
            )}

            {showBilingual && refLocale && (
              <div
                lang={config.referenceLang}
                dir={refLangObj.dir}
                className={`rounded-xl border border-[#e7e5e0] bg-[#eef5f2] px-4 py-2.5 text-[#143b2f] ${refScriptClass}`}
              >
                <p className="text-xs font-bold uppercase">
                  {refLocale.phrases.bilingualRefLabel} ({refLangObj.nativeName})
                </p>
                <p className="mt-1 text-xs font-semibold">
                  {refLocale.phrases.statementPrefix[config.severity]} {refHeadlineText}
                </p>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-[#e7e5e0] pt-3.5">
            <div>
              <p className="text-sm font-bold text-[#18181b]">{targetLocale.phrases.thankYou}</p>
              <p className="mt-0.5 text-xs text-[#78716c]">
                {brandName}.org • {targetLocale.phrases.backLabel}
              </p>
            </div>
            {config.includeQr && qrUrl && (
              <div className="flex flex-col items-center rounded-lg border border-[#e7e5e0] bg-white p-1.5">
                <QrSvg url={qrUrl} size={70} />
                <span className="mt-1 text-[8.5px] font-semibold text-[#57534e]">
                  {targetLocale.phrases.scanQrLabel}
                </span>
                <span className="text-[8px] font-bold text-[#1b4d3e]">28 languages</span>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // PHONE SCREEN 9:16 VERTICAL (450 x 800)
  const phoneDetails = detailItems.slice(0, 12);
  const hasPhoneDetails = phoneDetails.length > 0;

  return (
    <div
      lang={config.targetLang}
      dir={targetLangObj.dir}
      className={`flex flex-col justify-between overflow-hidden rounded-2xl border bg-white text-[#18181b] select-none ${scriptClass}`}
      style={{
        width: `${dims.width}px`,
        height: `${dims.height}px`,
        borderColor: palette.border,
        borderWidth: '1.5px',
        boxSizing: 'border-box',
      }}
    >
      <div
        className="flex items-center justify-between px-5 py-3.5 text-white"
        style={{ backgroundColor: palette.headerBg }}
      >
        <div className="flex items-center gap-2 text-sm font-bold tracking-wide uppercase">
          <AlertTriangle size={18} aria-hidden="true" />
          <span>{targetLocale.phrases.alertBanner[config.severity]}</span>
        </div>
        <FlagBadge language={targetLangObj} compact />
      </div>

      <div className="flex flex-1 flex-col justify-between px-6 py-4">
        <div>
          <p className="text-sm font-semibold text-[#57534e]">
            {targetLocale.phrases.statementPrefix[config.severity]}
          </p>
          <p
            className="mt-1 font-extrabold text-[#18181b]"
            style={{
              fontSize: hasPhoneDetails
                ? headlineText.length > 40
                  ? '20px'
                  : '24px'
                : headlineText.length > 40
                ? '24px'
                : '29px',
              lineHeight: 1.2,
            }}
          >
            {headlineText}
          </p>

          {showBilingual && refLocale && (
            <div
              lang={config.referenceLang}
              dir={refLangObj.dir}
              className={`mt-2 rounded-lg border border-[#e7e5e0] bg-[#eef5f2] px-3 py-1.5 text-xs text-[#143b2f] ${refScriptClass}`}
            >
              <span className="font-bold">{refLangObj.nativeName}: </span>
              <span>{refLocale.phrases.statementPrefix[config.severity]} </span>
              <span className="font-bold">{refHeadlineText}</span>
            </div>
          )}

          {config.userName && (
            <p className="mt-1 text-xs font-medium text-[#78716c]">{config.userName}</p>
          )}
        </div>

        {hasPhoneDetails && (
          <div className="rounded-xl border border-[#e7e5e0] bg-[#faf9f6] px-4 py-3">
            <div
              className="mb-1.5 text-[11px] font-bold tracking-wider uppercase"
              style={{ color: palette.badgeText }}
            >
              {targetLocale.phrases.avoidHeading}
            </div>
            <div className="grid grid-cols-2 gap-x-3 gap-y-1">
              {phoneDetails.map((item, i) => (
                <div key={i} className="truncate text-xs font-semibold text-[#18181b]">
                  • {item}
                </div>
              ))}
            </div>
          </div>
        )}

        {config.kitchenRules.length > 0 && (
          <div className="rounded-xl border border-[#e7e5e0] bg-[#faf9f6] px-4 py-2.5">
            <p className="mb-1.5 text-[11px] font-bold text-[#57534e] uppercase">
              {targetLocale.phrases.kitchenRulesHeading}
            </p>
            <div className="space-y-1">
              {config.kitchenRules.slice(0, 4).map((ruleId) => (
                <div key={ruleId} className="flex items-center gap-2 text-xs font-semibold text-[#18181b]">
                  <span className="text-[#1b4d3e]" aria-hidden="true">
                    <KitchenRuleVectorIcon id={ruleId} size={13} />
                  </span>
                  <span className="truncate">{targetLocale.kitchenRules[ruleId]}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {config.emergencyInfo && (
          <div className="rounded-lg border border-[#d6d3cd] bg-[#f3f1ec] px-3.5 py-2 text-xs font-semibold text-[#18181b]">
            <PhoneCall size={13} className="mr-1.5 inline text-[#1b4d3e]" aria-hidden="true" />
            {config.emergencyInfo}
          </div>
        )}

        <div className="flex items-center justify-between gap-3">
          <div
            className="flex-1 rounded-xl px-3.5 py-2.5 text-xs leading-snug font-bold"
            style={{ backgroundColor: palette.softBg, color: palette.badgeText }}
          >
            {targetLocale.phrases.severityWarning[config.severity]}
          </div>
          {config.includeQr && qrUrl && (
            <div className="shrink-0 rounded-lg border border-[#e7e5e0] bg-white p-1">
              <QrSvg url={qrUrl} size={62} />
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#e7e5e0] bg-[#faf9f6] px-5 py-2 text-[11px] font-semibold text-[#57534e]">
        <span>{targetLocale.phrases.thankYou}</span>
        <span className="text-[#78716c]">{brandName}.org</span>
      </div>
    </div>
  );
}
