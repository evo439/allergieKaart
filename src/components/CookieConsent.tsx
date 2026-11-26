import React, { useEffect, useRef, useState } from 'react';
import { Cookie, ShieldCheck, X } from 'lucide-react';
import { getUiLocale } from '../data/ui-locales';
import type { UiLocaleCode } from '../data/languages';

interface ConsentState {
  analytics: boolean;
  ads: boolean;
  updatedAt: number;
}

const CONSENT_KEY = 'myallergycard_consent_v1';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __allerpassGaLoaded?: boolean;
    __allerpassAdsLoaded?: boolean;
  }
}

interface CookieConsentProps {
  uiLang: UiLocaleCode;
  ga4Id?: string;
  adsenseId?: string;
}

function applyGtagConsent(state: ConsentState) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  window.gtag('consent', 'update', {
    analytics_storage: state.analytics ? 'granted' : 'denied',
    ad_storage: state.ads ? 'granted' : 'denied',
    ad_user_data: state.ads ? 'granted' : 'denied',
    ad_personalization: state.ads ? 'granted' : 'denied',
  });
}

function injectMonetizationScripts(state: ConsentState, ga4Id?: string, adsenseId?: string) {
  if (typeof document === 'undefined') return;

  if (state.analytics && ga4Id && !window.__allerpassGaLoaded) {
    window.__allerpassGaLoaded = true;
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}`;
    document.head.appendChild(s);
    window.gtag?.('js', new Date());
    window.gtag?.('config', ga4Id, { anonymize_ip: true });
  }

  if (state.ads && adsenseId && !window.__allerpassAdsLoaded) {
    window.__allerpassAdsLoaded = true;
    const s = document.createElement('script');
    s.async = true;
    s.crossOrigin = 'anonymous';
    s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(adsenseId)}`;
    document.head.appendChild(s);
  }
}

export function CookieConsent({ uiLang, ga4Id, adsenseId }: CookieConsentProps) {
  const ui = getUiLocale(uiLang);
  const [showBanner, setShowBanner] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [ads, setAds] = useState(false);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(CONSENT_KEY);
      if (!raw) {
        setShowBanner(true);
      } else {
        const parsed = JSON.parse(raw) as ConsentState;
        setAnalytics(Boolean(parsed.analytics));
        setAds(Boolean(parsed.ads));
        applyGtagConsent(parsed);
        injectMonetizationScripts(parsed, ga4Id, adsenseId);
      }
    } catch {
      setShowBanner(true);
    }

    const openSettings = () => {
      dialogRef.current?.showModal();
    };
    window.addEventListener('open-cookie-settings', openSettings);
    return () => window.removeEventListener('open-cookie-settings', openSettings);
  }, [ga4Id, adsenseId]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      const onDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) dialog.close();
      };
      dialog.addEventListener('pointerdown', onDown);
      dialog.addEventListener('pointerup', onUp);
      return () => {
        dialog.removeEventListener('pointerdown', onDown);
        dialog.removeEventListener('pointerup', onUp);
      };
    }
  }, []);

  const persistChoice = (nextAnalytics: boolean, nextAds: boolean) => {
    const payload: ConsentState = {
      analytics: nextAnalytics,
      ads: nextAds,
      updatedAt: Date.now(),
    };
    setAnalytics(nextAnalytics);
    setAds(nextAds);
    setShowBanner(false);
    try {
      window.localStorage.setItem(CONSENT_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage failures
    }
    applyGtagConsent(payload);
    injectMonetizationScripts(payload, ga4Id, adsenseId);
    dialogRef.current?.close();
  };

  const closedByProps = { closedby: 'any' } as Record<string, string>;

  return (
    <div className="cookie-banner-root no-print">
      {showBanner && (
        <aside
          aria-label={ui.cookie.dialogTitle}
          className="fixed inset-x-0 bottom-0 z-50 border-t border-[#e7e5e0] bg-white/95 p-4 shadow-xl backdrop-blur-md"
        >
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <div className="flex items-start gap-3">
              <Cookie size={19} className="mt-0.5 shrink-0 text-[#1b4d3e]" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-[#57534e]">
                {ui.cookie.bannerText}
              </p>
            </div>
            <div className="flex w-full shrink-0 flex-wrap items-center gap-2 md:w-auto">
              <button
                type="button"
                onClick={() => persistChoice(false, false)}
                className="flex-1 rounded-xl border border-[#e7e5e0] bg-white px-4 py-2.5 text-sm font-semibold text-[#18181b] transition hover:bg-[#f3f1ec] md:flex-none"
              >
                {ui.cookie.rejectAll}
              </button>
              <button
                type="button"
                onClick={() => dialogRef.current?.showModal()}
                className="flex-1 rounded-xl border border-[#e7e5e0] bg-[#faf9f6] px-4 py-2.5 text-sm font-semibold text-[#18181b] transition hover:bg-[#f3f1ec] md:flex-none"
              >
                {ui.cookie.customize}
              </button>
              <button
                type="button"
                onClick={() => persistChoice(true, true)}
                className="flex-1 rounded-xl bg-[#1b4d3e] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#143b2f] md:flex-none"
              >
                {ui.cookie.acceptAll}
              </button>
            </div>
          </div>
        </aside>
      )}

      <dialog
        ref={dialogRef}
        aria-labelledby="cookie-dialog-heading"
        className="w-full max-w-lg rounded-2xl bg-white p-0 shadow-2xl open:block"
        {...closedByProps}
      >
        <div className="relative rounded-2xl bg-white p-6">
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label={ui.cookie.close}
            className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200"
          >
            <X size={18} aria-hidden="true" />
          </button>

          <div className="mb-4 flex items-center gap-2.5">
            <ShieldCheck size={22} className="text-[#1b4d3e]" aria-hidden="true" />
            <h1 id="cookie-dialog-heading" className="font-display text-xl font-bold text-[#18181b]">
              {ui.cookie.dialogTitle}
            </h1>
          </div>

          <p className="mb-4 text-sm leading-relaxed text-[#57534e]">
            {ui.cookie.dialogIntro}
          </p>

          <div className="space-y-3">
            <div className="flex items-start justify-between gap-3 rounded-xl border border-[#e7e5e0] bg-[#faf9f6] p-3.5">
              <div>
                <div className="text-[15px] font-semibold text-[#18181b]">{ui.cookie.essentialTitle}</div>
                <p className="mt-0.5 text-[13px] text-[#57534e]">{ui.cookie.essentialDesc}</p>
              </div>
              <span className="shrink-0 rounded-full bg-[#eef5f2] px-2.5 py-0.5 text-xs font-semibold text-[#1b4d3e]">
                {ui.cookie.alwaysOn}
              </span>
            </div>

            <label className="brand-checkbox-wrap flex cursor-pointer items-start justify-between gap-3 rounded-xl border border-[#e7e5e0] bg-white p-3.5">
              <span>
                <span className="block text-[15px] font-semibold text-[#18181b]">
                  {ui.cookie.analyticsTitle}
                </span>
                <span className="mt-0.5 block text-[13px] text-[#57534e]">
                  {ui.cookie.analyticsDesc}
                </span>
              </span>
              <input
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
                className="fallback-checkbox mt-1 h-4 w-4 shrink-0"
              />
            </label>

            <label className="brand-checkbox-wrap flex cursor-pointer items-start justify-between gap-3 rounded-xl border border-[#e7e5e0] bg-white p-3.5">
              <span>
                <span className="block text-[15px] font-semibold text-[#18181b]">{ui.cookie.adsTitle}</span>
                <span className="mt-0.5 block text-[13px] text-[#57534e]">{ui.cookie.adsDesc}</span>
              </span>
              <input
                type="checkbox"
                checked={ads}
                onChange={(e) => setAds(e.target.checked)}
                className="fallback-checkbox mt-1 h-4 w-4 shrink-0"
              />
            </label>
          </div>

          <div className="mt-5 flex flex-wrap justify-end gap-2">
            <button
              type="button"
              onClick={() => persistChoice(false, false)}
              className="rounded-xl border border-[#e7e5e0] bg-white px-4 py-2.5 text-sm font-semibold text-[#18181b] hover:bg-[#f3f1ec]"
            >
              {ui.cookie.rejectAll}
            </button>
            <button
              type="button"
              onClick={() => persistChoice(analytics, ads)}
              className="rounded-xl bg-[#1b4d3e] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#143b2f]"
            >
              {ui.cookie.savePreferences}
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
