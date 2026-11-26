import React, { useEffect, useId, useState } from 'react';
import { ArrowLeft, Globe2, Languages, PhoneCall, RotateCw, ShieldAlert } from 'lucide-react';
import { getUiLocale } from '../data/ui-locales';
import {
  CARD_LANGUAGES,
  type CardLanguageCode,
  type UiLocaleCode,
} from '../data/languages';
import { loadCardLocale, en as enCardLocale, type CardLocale } from '../data/card-locales';
import {
  decodeCardState,
  encodeCardState,
  extractPhoneNumber,
  type CardConfig,
} from '../utils/cardState';
import { ensureCardFontsReady } from '../utils/fontLoader';
import { CardRenderer } from './CardRenderer';

interface DigitalCardViewProps {
  uiLang?: UiLocaleCode;
  brandName?: string;
}

const QUICK_LANGUAGES: CardLanguageCode[] = [
  'en',
  'es',
  'fr',
  'de',
  'nl',
  'ja',
  'th',
  'zh',
  'ar',
];

export function DigitalCardView({
  uiLang = 'en',
  brandName = 'MyAllergyCard',
}: DigitalCardViewProps) {
  const ui = getUiLocale(uiLang);
  const langSelectId = useId();
  const [config, setConfig] = useState<CardConfig | null>(null);
  const [loaded, setLoaded] = useState(false);

  const [displayLang, setDisplayLang] = useState<CardLanguageCode>('en');
  const [displaySide, setDisplaySide] = useState<'front' | 'back'>('front');
  const [showBilingual, setShowBilingual] = useState(false);

  const [targetLocale, setTargetLocale] = useState<CardLocale>(enCardLocale);
  const [refLocale, setRefLocale] = useState<CardLocale>(enCardLocale);

  useEffect(() => {
    const readHash = () => {
      const hash = window.location.hash || window.location.search;
      const decoded = decodeCardState(hash);
      setConfig(decoded);
      if (decoded) {
        setDisplayLang(decoded.targetLang);
        setShowBilingual(decoded.bilingual);
      }
      setLoaded(true);
    };
    readHash();
    window.addEventListener('hashchange', readHash);
    return () => window.removeEventListener('hashchange', readHash);
  }, []);

  useEffect(() => {
    if (!config) return;
    let active = true;
    Promise.all([
      loadCardLocale(displayLang),
      loadCardLocale(config.referenceLang),
      ensureCardFontsReady([displayLang, config.referenceLang]),
    ]).then(([tLoc, rLoc]) => {
      if (!active) return;
      setTargetLocale(tLoc);
      setRefLocale(rLoc);
    });
    return () => {
      active = false;
    };
  }, [config, displayLang]);

  const builderHref =
    uiLang === 'en'
      ? config
        ? `/#card=${encodeCardState(config)}`
        : '/'
      : config
      ? `/${uiLang}/#card=${encodeCardState(config)}`
      : `/${uiLang}/`;

  if (!loaded) {
    return (
      <div className="mx-auto max-w-md py-16 text-center text-[#57534e]">
        Loading digital allergy card...
      </div>
    );
  }

  if (!config) {
    return (
      <div className="mx-auto max-w-md rounded-2xl border border-[#e7e5e0] bg-white p-8 text-center shadow-xs">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#eef5f2] text-[#1b4d3e]">
          <ShieldAlert size={24} aria-hidden="true" />
        </div>
        <p className="text-sm font-medium text-[#57534e]">{ui.digitalView.emptyNotice}</p>
        <a
          href={uiLang === 'en' ? '/' : `/${uiLang}/`}
          className="mt-5 inline-flex items-center justify-center rounded-xl bg-[#1b4d3e] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#143b2f]"
        >
          {ui.digitalView.createOwn}
        </a>
      </div>
    );
  }

  const emergencyPhone = extractPhoneNumber(config.emergencyInfo);
  const effectiveConfig: CardConfig = {
    ...config,
    targetLang: displayLang,
    bilingual: showBilingual,
    includeQr: false,
  };

  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-4">
      {/* 28-Language Instant Translator Panel for Chefs & Responders */}
      <div className="w-full rounded-2xl border border-[#e7e5e0] bg-white p-4 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label
            htmlFor={langSelectId}
            className="flex items-center gap-1.5 text-sm font-bold text-[#18181b]"
          >
            <Globe2 size={16} className="text-[#1b4d3e]" aria-hidden="true" />
            <span>{ui.digitalView.switchLanguageLabel}</span>
          </label>

          <select
            id={langSelectId}
            value={displayLang}
            onChange={(e) => setDisplayLang(e.target.value as CardLanguageCode)}
            className="rounded-lg border border-[#e7e5e0] bg-[#faf9f6] px-3 py-1.5 text-sm font-semibold text-[#18181b]"
          >
            {CARD_LANGUAGES.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.nativeName} ({lang.nameEn})
              </option>
            ))}
          </select>
        </div>

        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {QUICK_LANGUAGES.map((code) => {
            const langObj = CARD_LANGUAGES.find((l) => l.code === code);
            if (!langObj) return null;
            const active = displayLang === code;
            return (
              <button
                key={code}
                type="button"
                onClick={() => setDisplayLang(code)}
                className={`rounded-lg px-3 py-1.5 text-[13px] font-semibold transition ${
                  active
                    ? 'bg-[#1b4d3e] text-white'
                    : 'bg-[#f3f1ec] text-[#57534e] hover:text-[#18181b]'
                }`}
              >
                {langObj.nativeName}
              </button>
            );
          })}
        </div>
      </div>

      {/* One-Tap Emergency Call CTA (only if phone number is present) */}
      {emergencyPhone && (
        <a
          href={`tel:${emergencyPhone}`}
          className="flex w-full items-center justify-center gap-2 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-[15px] font-bold text-[#991b1b] shadow-xs transition hover:bg-red-100"
        >
          <PhoneCall size={18} aria-hidden="true" />
          <span>
            {ui.digitalView.callEmergencyBtn}: {emergencyPhone}
          </span>
        </a>
      )}

      {/* Card Side & Bilingual Bar */}
      <div className="flex w-full flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#e7e5e0] bg-white px-3.5 py-2.5 shadow-xs">
        <a
          href={builderHref}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#e7e5e0] bg-[#faf9f6] px-3 py-1.5 text-sm font-semibold text-[#18181b] transition hover:bg-[#f3f1ec]"
        >
          <ArrowLeft size={15} aria-hidden="true" />
          {ui.digitalView.backToBuilder}
        </a>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowBilingual((v) => !v)}
            aria-pressed={showBilingual}
            className={`inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 text-sm font-semibold transition ${
              showBilingual
                ? 'border-[#1b4d3e] bg-[#eef5f2] text-[#143b2f]'
                : 'border-[#e7e5e0] bg-white text-[#57534e]'
            }`}
          >
            <Languages size={15} aria-hidden="true" />
            {ui.digitalView.viewBilingual}
          </button>

          <div className="inline-flex rounded-lg bg-[#f3f1ec] p-0.5">
            <button
              type="button"
              onClick={() => setDisplaySide('front')}
              className={`rounded-md px-3 py-1.5 text-sm font-semibold transition ${
                displaySide === 'front'
                  ? 'bg-white text-[#18181b] shadow-xs'
                  : 'text-[#57534e]'
              }`}
            >
              {ui.digitalView.viewTargetOnly}
            </button>
            <button
              type="button"
              onClick={() => setDisplaySide('back')}
              className={`inline-flex items-center gap-1 rounded-md px-3 py-1.5 text-sm font-semibold transition ${
                displaySide === 'back'
                  ? 'bg-white text-[#18181b] shadow-xs'
                  : 'text-[#57534e]'
              }`}
            >
              <RotateCw size={12} aria-hidden="true" />
              {ui.digitalView.viewBack}
            </button>
          </div>
        </div>
      </div>

      {/* Rendered Digital Card */}
      <div className="flex w-full justify-center overflow-x-auto py-1">
        {displaySide === 'back' ? (
          <CardRenderer
            config={effectiveConfig}
            targetLocale={targetLocale}
            refLocale={refLocale}
            variant="a6"
            side="back"
            brandName={brandName}
          />
        ) : (
          <CardRenderer
            config={effectiveConfig}
            targetLocale={targetLocale}
            refLocale={refLocale}
            variant="phone"
            side="front"
            brandName={brandName}
          />
        )}
      </div>

      <div className="w-full rounded-xl border border-[#e7e5e0] bg-white px-4 py-3 text-center text-[13px] leading-relaxed text-[#57534e]">
        <p>{ui.digitalView.liabilityNotice}</p>
        <a
          href="/disclaimer/"
          className="mt-1 inline-block font-semibold text-[#1b4d3e] underline hover:text-[#143b2f]"
        >
          {ui.builder.disclaimerLinkLabel}
        </a>
      </div>

      <p className="text-center text-[13px] text-[#78716c]">{ui.digitalView.privacyNote}</p>
    </div>
  );
}
