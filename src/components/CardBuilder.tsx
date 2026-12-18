import React, { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  Check,
  Copy,
  ExternalLink,
  FolderOpen,
  Languages,
  Maximize2,
  PhoneCall,
  Plus,
  QrCode,
  RotateCw,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import {
  ALLERGEN_META,
  isUmbrellaTagAllergen,
  KITCHEN_RULE_IDS,
  SEVERITY_LEVELS,
  TREE_NUT_IDS,
  UMBRELLA_TAG_ALLERGEN_SPECIES,
  type AllergenId,
  type KitchenRuleId,
  type TreeNutId,
  type UmbrellaTagAllergenId,
} from '../data/allergen-meta';
import {
  CARD_LANGUAGES,
  type CardLanguageCode,
  type UiLocaleCode,
} from '../data/languages';
import { getUiLocale } from '../data/ui-locales';
import { en as enCardLocale, loadCardLocale, seedCardLocale, type CardLocale } from '../data/card-locales';
import {
  buildDigitalCardUrl,
  createDefaultCardConfig,
  decodeCardState,
  deleteCardPreset,
  encodeCardState,
  loadSavedCards,
  saveCardPreset,
  type CardConfig,
  type SavedCardPreset,
} from '../utils/cardState';
import { ensureCardFontsReady } from '../utils/fontLoader';
import {
  downloadA6PDF,
  downloadPhonePNG,
  downloadWalletPDF,
  printCardDirectly,
} from '../utils/exportCard';
import { CardRenderer } from './CardRenderer';
import { CardPreviewDialog } from './CardPreviewDialog';
import { AutoTranslateWarningDialog } from './AutoTranslateWarningDialog';
import { ExportDialog, type ExportActionType } from './ExportDialog';
import { translateCustomTerm } from '../utils/translate';
import { AllergenVectorIcon, KitchenRuleVectorIcon } from './icons/AllergenIcons';

interface CardBuilderProps {
  uiLang: UiLocaleCode;
  initialTargetLang?: CardLanguageCode;
  initialAllergens?: AllergenId[];
  initialTargetLocale?: CardLocale;
  initialUiCardLocale?: CardLocale;
  brandName?: string;
}

type PreviewFormat = 'wallet' | 'a6' | 'phone';
type PreviewSide = 'front' | 'back';

const TOP14_META = ALLERGEN_META.filter((a) => a.category === 'eu14');
const EXTRA_META = ALLERGEN_META.filter((a) => a.category !== 'eu14');

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/**
 * Scales fixed-pixel card layouts cleanly to fit any preview container width without blur or clipping.
 */
function ScaledCardFrame({
  cardWidth,
  cardHeight,
  children,
}: {
  cardWidth: number;
  cardHeight: number;
  children: React.ReactNode;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [measuredScale, setMeasuredScale] = useState<number | null>(null);

  useIsomorphicLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => {
      const available = el.clientWidth;
      if (available > 4) {
        setMeasuredScale(Math.min(1, (available - 2) / cardWidth));
      }
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [cardWidth]);

  return (
    <div className="flex w-full justify-center">
      <div
        ref={containerRef}
        className="scaled-card-stage w-full"
        style={
          {
            maxWidth: `${cardWidth + 2}px`,
            aspectRatio: `${cardWidth + 2} / ${cardHeight + 4}`,
            '--card-w': `${cardWidth}px`,
          } as React.CSSProperties
        }
      >
        <div
          className="scaled-card-inner"
          style={{
            width: `${cardWidth}px`,
            height: `${cardHeight}px`,
            ...(measuredScale !== null ? { transform: `scale(${measuredScale})` } : {}),
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

export function CardBuilder({
  uiLang,
  initialTargetLang,
  initialAllergens,
  initialTargetLocale,
  initialUiCardLocale,
  brandName = 'MyAllergyCard',
}: CardBuilderProps) {
  const ui = getUiLocale(uiLang);
  const baseId = useId();
  const resolvedInitialTargetLang = initialTargetLang || (uiLang === 'nl' ? 'es' : 'ja');

  if (initialTargetLocale) seedCardLocale(resolvedInitialTargetLang, initialTargetLocale);
  if (initialUiCardLocale) seedCardLocale(uiLang, initialUiCardLocale);

  const [config, setConfig] = useState<CardConfig>(() =>
    createDefaultCardConfig({
      targetLang: resolvedInitialTargetLang,
      referenceLang: uiLang,
      allergens: initialAllergens && initialAllergens.length ? initialAllergens : [],
    })
  );

  const [targetLocale, setTargetLocale] = useState<CardLocale>(initialTargetLocale || enCardLocale);
  const [refLocale, setRefLocale] = useState<CardLocale>(initialUiCardLocale || enCardLocale);
  const [uiCardLocale, setUiCardLocale] = useState<CardLocale>(initialUiCardLocale || enCardLocale);

  const [showAllAllergens, setShowAllAllergens] = useState(() =>
    Boolean(initialAllergens?.some((id) => EXTRA_META.some((e) => e.id === id)))
  );
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [showSavedDrawer, setShowSavedDrawer] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [customItemInput, setCustomItemInput] = useState('');
  const [customNutInput, setCustomNutInput] = useState('');
  const [customUmbrellaInputs, setCustomUmbrellaInputs] = useState<
    Partial<Record<UmbrellaTagAllergenId, string>>
  >({});
  const [autoTranslate, setAutoTranslate] = useState(false);
  const [isAutoTranslateWarningOpen, setIsAutoTranslateWarningOpen] = useState(false);
  const [pendingTranslateField, setPendingTranslateField] = useState<
    'epipenInfo' | 'personalNote' | null
  >(null);
  const [translatingField, setTranslatingField] = useState<
    'epipenInfo' | 'personalNote' | null
  >(null);
  const [isTranslatingCustom, setIsTranslatingCustom] = useState(false);
  const [allowLongerEmergencyText, setAllowLongerEmergencyText] = useState(false);
  const [presetName, setPresetName] = useState('');

  const combinedEmergencyMax = allowLongerEmergencyText ? 220 : 68;
  const emergencySepLen = config.emergencyInfo && config.epipenInfo ? 3 : 0;
  const combinedEmergencyLen =
    config.emergencyInfo.length + config.epipenInfo.length + emergencySepLen;

  const getEmergencyFieldMax = (
    field: 'emergencyInfo' | 'epipenInfo',
    current: Pick<CardConfig, 'emergencyInfo' | 'epipenInfo'>,
    limit: number
  ) => {
    const other = field === 'emergencyInfo' ? current.epipenInfo : current.emergencyInfo;
    const sep = other.length > 0 ? 3 : 0;
    return Math.max(0, limit - other.length - sep);
  };

  const emergencyInputMaxLen = getEmergencyFieldMax('emergencyInfo', config, combinedEmergencyMax);
  const epipenInputMaxLen = getEmergencyFieldMax('epipenInfo', config, combinedEmergencyMax);
  const [savedCards, setSavedCards] = useState<SavedCardPreset[]>([]);
  const [previewFormat, setPreviewFormat] = useState<PreviewFormat>('wallet');
  const [previewSide, setPreviewSide] = useState<PreviewSide>('front');
  const [isFullscreenPreviewOpen, setIsFullscreenPreviewOpen] = useState(false);
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [disclaimerAccepted, setDisclaimerAccepted] = useState(false);
  const [disclaimerError, setDisclaimerError] = useState(false);
  const [liveStatus, setLiveStatus] = useState('');

  const disclaimerCheckboxRef = useRef<HTMLInputElement | null>(null);
  const walletFrontRef = useRef<HTMLDivElement | null>(null);
  const walletBackRef = useRef<HTMLDivElement | null>(null);
  const a6FrontRef = useRef<HTMLDivElement | null>(null);
  const a6BackRef = useRef<HTMLDivElement | null>(null);
  const phoneRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setSavedCards(loadSavedCards());
    if (window.location.hash.includes('card=')) {
      const decoded = decodeCardState(window.location.hash);
      if (decoded) {
        setConfig(decoded);
        if (decoded.allergens.some((id) => EXTRA_META.some((e) => e.id === id))) {
          setShowAllAllergens(true);
        }
      }
    }
  }, []);

  useEffect(() => {
    let active = true;
    Promise.all([
      loadCardLocale(config.targetLang),
      loadCardLocale(config.referenceLang),
      loadCardLocale(uiLang),
      ensureCardFontsReady([config.targetLang, config.referenceLang]),
    ]).then(([tLoc, rLoc, uLoc]) => {
      if (!active) return;
      setTargetLocale(tLoc);
      setRefLocale(rLoc);
      setUiCardLocale(uLoc);
    });
    return () => {
      active = false;
    };
  }, [config.targetLang, config.referenceLang, uiLang]);

  const announce = (msg: string) => setLiveStatus(msg);

  const toggleAllergen = (id: AllergenId) => {
    setConfig((prev) => {
      const exists = prev.allergens.includes(id);
      if (exists) {
        return { ...prev, allergens: prev.allergens.filter((a) => a !== id) };
      }
      return { ...prev, allergens: [...prev.allergens, id] };
    });
  };

  const toggleTreeNut = (nutId: TreeNutId) => {
    setConfig((prev) => {
      const exists = prev.treeNuts.includes(nutId);
      if (exists) {
        if (prev.treeNuts.length === 1) return prev;
        return { ...prev, treeNuts: prev.treeNuts.filter((n) => n !== nutId) };
      }
      return { ...prev, treeNuts: [...prev.treeNuts, nutId] };
    });
  };

  const toggleAllTreeNuts = () => {
    setConfig((prev) => ({
      ...prev,
      treeNuts:
        prev.treeNuts.length === TREE_NUT_IDS.length ? ['walnut'] : [...TREE_NUT_IDS],
    }));
  };

  const toggleUmbrellaItem = (allergenId: UmbrellaTagAllergenId, idx: number) => {
    const allowed = UMBRELLA_TAG_ALLERGEN_SPECIES[allergenId] as readonly number[];
    setConfig((prev) => {
      const current = prev.umbrellaItems[allergenId]?.length
        ? prev.umbrellaItems[allergenId]!
        : [...allowed];
      const exists = current.includes(idx);
      let next: number[];
      if (exists) {
        if (current.length === 1) return prev;
        next = current.filter((i) => i !== idx);
      } else {
        next = [...current, idx].sort((a, b) => a - b);
      }
      return {
        ...prev,
        umbrellaItems: { ...prev.umbrellaItems, [allergenId]: next },
      };
    });
  };

  const toggleKitchenRule = (ruleId: KitchenRuleId) => {
    setConfig((prev) => {
      const exists = prev.kitchenRules.includes(ruleId);
      return {
        ...prev,
        kitchenRules: exists
          ? prev.kitchenRules.filter((r) => r !== ruleId)
          : [...prev.kitchenRules, ruleId],
      };
    });
  };

  const handleToggleAutoTranslate = (checked: boolean) => {
    if (checked) {
      setPendingTranslateField(null);
      setIsAutoTranslateWarningOpen(true);
    } else {
      setAutoTranslate(false);
    }
  };

  const runFieldTranslation = async (field: 'epipenInfo' | 'personalNote') => {
    const raw = config[field].trim();
    if (!raw || translatingField) return;
    setTranslatingField(field);
    try {
      const res = await translateCustomTerm(raw, uiLang, config.targetLang);
      if (res.text) {
        setConfig((prev) => {
          const limit =
            field === 'epipenInfo'
              ? getEmergencyFieldMax('epipenInfo', prev, combinedEmergencyMax)
              : 260;
          return { ...prev, [field]: res.text.slice(0, limit) };
        });
        announce(`${res.text}`);
      }
    } finally {
      setTranslatingField(null);
    }
  };

  const handleTranslateFieldClick = (field: 'epipenInfo' | 'personalNote') => {
    if (!config[field].trim() || translatingField) return;
    if (!autoTranslate) {
      setPendingTranslateField(field);
      setIsAutoTranslateWarningOpen(true);
      return;
    }
    void runFieldTranslation(field);
  };

  const handleAddCustomTag = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const cleaned = customItemInput.trim();
    if (!cleaned || isTranslatingCustom) return;
    setCustomItemInput('');

    let finalValue = cleaned;
    if (autoTranslate) {
      setIsTranslatingCustom(true);
      try {
        const res = await translateCustomTerm(cleaned, uiLang, config.targetLang);
        finalValue = res.text || cleaned;
      } finally {
        setIsTranslatingCustom(false);
      }
    }

    setConfig((prev) =>
      prev.customTags.includes(finalValue)
        ? prev
        : { ...prev, customTags: [...prev.customTags, finalValue] }
    );
    announce(`${finalValue} added`);
  };

  const handleAddCustomNut = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const cleaned = customNutInput.trim();
    if (!cleaned || isTranslatingCustom) return;
    setCustomNutInput('');

    let finalValue = cleaned;
    if (autoTranslate) {
      setIsTranslatingCustom(true);
      try {
        const res = await translateCustomTerm(cleaned, uiLang, config.targetLang);
        finalValue = res.text || cleaned;
      } finally {
        setIsTranslatingCustom(false);
      }
    }

    setConfig((prev) =>
      prev.customNuts.includes(finalValue)
        ? prev
        : { ...prev, customNuts: [...prev.customNuts, finalValue] }
    );
    announce(`${finalValue} added`);
  };

  const handleCustomKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (e.nativeEvent.isComposing || e.keyCode === 229) return;
      void handleAddCustomTag();
    }
  };

  const handleAddCustomUmbrellaItem = async (umbrellaId: UmbrellaTagAllergenId) => {
    const cleaned = (customUmbrellaInputs[umbrellaId] || '').trim();
    if (!cleaned || isTranslatingCustom) return;
    setCustomUmbrellaInputs((prev) => ({ ...prev, [umbrellaId]: '' }));

    let finalValue = cleaned;
    if (autoTranslate) {
      setIsTranslatingCustom(true);
      try {
        const res = await translateCustomTerm(cleaned, uiLang, config.targetLang);
        finalValue = res.text || cleaned;
      } finally {
        setIsTranslatingCustom(false);
      }
    }

    setConfig((prev) => {
      const existing = prev.customUmbrellaItems[umbrellaId] || [];
      if (existing.includes(finalValue)) return prev;
      return {
        ...prev,
        customUmbrellaItems: {
          ...prev.customUmbrellaItems,
          [umbrellaId]: [...existing, finalValue],
        },
      };
    });
    announce(`${finalValue} added`);
  };

  const handleCustomNutKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (e.nativeEvent.isComposing || e.keyCode === 229) return;
      void handleAddCustomNut();
    }
  };

  const handleSavePreset = (e: React.FormEvent) => {
    e.preventDefault();
    const label =
      presetName.trim() ||
      `${CARD_LANGUAGES.find((l) => l.code === config.targetLang)?.nameEn || config.targetLang} Card`;
    const next = saveCardPreset(label, config);
    setSavedCards(next);
    setPresetName('');
    announce(`Saved ${label}`);
  };

  const requireDisclaimerAccepted = () => {
    if (disclaimerAccepted) return true;
    setDisclaimerError(true);
    announce(ui.builder.disclaimerRequiredError);
    disclaimerCheckboxRef.current?.focus();
    return false;
  };

  const handleCopyShareLink = async () => {
    if (!requireDisclaimerAccepted()) return;
    const url = buildDigitalCardUrl(config);
    try {
      await navigator.clipboard.writeText(url);
      announce(ui.builder.linkCopiedMsg);
    } catch {
      window.location.hash = `card=${encodeCardState(config)}`;
      announce(ui.builder.linkCopiedMsg);
    }
  };

  const handleExportAction = async (type: ExportActionType) => {
    if (!requireDisclaimerAccepted()) return;
    const langs = [config.targetLang, config.referenceLang];
    if (type === 'wallet' && walletFrontRef.current && walletBackRef.current) {
      await downloadWalletPDF(
        walletFrontRef.current,
        walletBackRef.current,
        langs,
        `myallergycard-wallet-${config.targetLang}.pdf`
      );
      return;
    }
    if (type === 'a6' && a6FrontRef.current && a6BackRef.current) {
      await downloadA6PDF(
        a6FrontRef.current,
        a6BackRef.current,
        langs,
        `myallergycard-a6-${config.targetLang}.pdf`
      );
      return;
    }
    if (type === 'phone' && phoneRef.current) {
      await downloadPhonePNG(
        phoneRef.current,
        langs,
        `myallergycard-phone-${config.targetLang}.png`
      );
      return;
    }
    if (type === 'print') {
      await ensureCardFontsReady(langs);
      printCardDirectly();
    }
  };

  const visibleAllergens = useMemo(() => {
    const pool = showAllAllergens ? ALLERGEN_META : TOP14_META;
    const q = searchQuery.trim().toLowerCase();
    if (!q || !showAllAllergens) return pool;
    return pool.filter((meta) => {
      const uiName = (uiCardLocale.allergens[meta.id]?.name || '').toLowerCase();
      const targetName = (targetLocale.allergens[meta.id]?.name || '').toLowerCase();
      const enName = (enCardLocale.allergens[meta.id]?.name || '').toLowerCase();
      return uiName.includes(q) || targetName.includes(q) || enName.includes(q);
    });
  }, [showAllAllergens, searchQuery, targetLocale, uiCardLocale]);

  const hasTreeNut = config.allergens.includes('treenut');
  const selectedUmbrellaTagAllergens = config.allergens.filter(isUmbrellaTagAllergen);
  const hasAnySelectedAllergen = config.allergens.length > 0;

  const digitalCardHref =
    typeof window !== 'undefined'
      ? buildDigitalCardUrl(config)
      : `/card/#card=${encodeCardState(config)}`;

  const formatDimensions =
    previewFormat === 'wallet'
      ? '85.6 × 54 mm'
      : previewFormat === 'a6'
      ? '105 × 148 mm'
      : '9:16 HD';

  return (
    <section aria-label={ui.nav.builder} className="w-full">
      <div className="visually-hidden" aria-live="polite" aria-atomic="true">
        {liveStatus}
      </div>

      <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
        {/* LEFT COLUMN: Single Unified Clean Sheet */}
        <div className="no-print overflow-hidden rounded-2xl border border-[#e7e5e0] bg-white shadow-xs lg:col-span-7">
          {/* SECTION 1: Language, Severity & Options */}
          <div className="p-5 sm:p-6">
            <h2 className="font-display text-lg font-bold text-[#18181b] sm:text-xl">
              1. {ui.builder.step1Title}
            </h2>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor={`${baseId}-target-lang`}
                  className="mb-1.5 block text-sm font-semibold text-[#57534e]"
                >
                  {ui.builder.targetLangLabel}
                </label>
                <select
                  id={`${baseId}-target-lang`}
                  value={config.targetLang}
                  onChange={(e) =>
                    setConfig((prev) => ({
                      ...prev,
                      targetLang: e.target.value as CardLanguageCode,
                    }))
                  }
                  className="w-full rounded-xl border border-[#e7e5e0] bg-[#faf9f6] px-3.5 py-2.5 text-[15px] font-medium text-[#18181b] focus:border-[#1b4d3e] focus:bg-white"
                >
                  {CARD_LANGUAGES.map((lang) => (
                    <option key={lang.code} value={lang.code}>
                      {lang.nameEn} — {lang.nativeName}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor={`${baseId}-user-name`}
                  className="mb-1.5 block text-sm font-semibold text-[#57534e]"
                >
                  {ui.builder.userNameLabel}
                </label>
                <input
                  id={`${baseId}-user-name`}
                  type="text"
                  autoComplete="given-name"
                  maxLength={60}
                  placeholder={ui.builder.userNamePlaceholder}
                  value={config.userName}
                  onChange={(e) =>
                    setConfig((prev) => ({ ...prev, userName: e.target.value }))
                  }
                  className="w-full rounded-xl border border-[#e7e5e0] bg-[#faf9f6] px-3.5 py-2.5 text-[15px] text-[#18181b] focus:border-[#1b4d3e] focus:bg-white"
                />
              </div>
            </div>

            {/* Segmented Severity Selector */}
            <fieldset className="mt-4">
              <legend className="mb-2 text-sm font-semibold text-[#57534e]">
                {ui.builder.severityLabel}
              </legend>
              <div className="grid grid-cols-3 gap-1 rounded-xl bg-[#f3f1ec] p-1">
                {SEVERITY_LEVELS.map((sev) => {
                  const active = config.severity === sev;
                  const meta = ui.builder.severityNames[sev];
                  return (
                    <label
                      key={sev}
                      className={`cursor-pointer rounded-lg px-2.5 py-2.5 text-center transition ${
                        active
                          ? 'bg-white text-[#18181b] shadow-xs'
                          : 'text-[#57534e] hover:text-[#18181b]'
                      }`}
                    >
                      <input
                        type="radio"
                        name={`${baseId}-severity`}
                        value={sev}
                        checked={active}
                        onChange={() => setConfig((prev) => ({ ...prev, severity: sev }))}
                        className="visually-hidden"
                      />
                      <span className="block text-sm font-bold">{meta.title}</span>
                      <span className="mt-0.5 hidden text-xs text-[#78716c] sm:block">
                        {meta.desc}
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {/* Bilingual & QR Checkmarks */}
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-[#e7e5e0] bg-[#faf9f6]/60 p-3.5">
                <label
                  htmlFor={`${baseId}-bilingual`}
                  className="brand-checkbox-wrap flex cursor-pointer items-start gap-2.5 text-sm font-semibold text-[#18181b]"
                >
                  <input
                    id={`${baseId}-bilingual`}
                    type="checkbox"
                    checked={config.bilingual}
                    onChange={(e) =>
                      setConfig((prev) => ({ ...prev, bilingual: e.target.checked }))
                    }
                    className="fallback-checkbox mt-1 h-4 w-4 shrink-0 rounded"
                  />
                  <span>
                    <span className="inline-flex items-center gap-1.5">
                      <Languages size={15} className="text-[#1b4d3e]" aria-hidden="true" />
                      {ui.builder.bilingualToggleLabel}
                    </span>
                    <span className="mt-0.5 block text-[13px] font-normal leading-snug text-[#57534e]">
                      {ui.builder.bilingualToggleHint}
                    </span>
                  </span>
                </label>

                {config.bilingual && (
                  <div className="mt-2.5 flex items-center gap-2 border-t border-[#e7e5e0] pt-2.5">
                    <label
                      htmlFor={`${baseId}-ref-lang`}
                      className="text-[13px] font-semibold text-[#57534e]"
                    >
                      {ui.builder.referenceLangLabel}:
                    </label>
                    <select
                      id={`${baseId}-ref-lang`}
                      value={config.referenceLang}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          referenceLang: e.target.value as CardLanguageCode,
                        }))
                      }
                      className="flex-1 rounded-lg border border-[#e7e5e0] bg-white px-2.5 py-1.5 text-sm font-semibold text-[#18181b]"
                    >
                      {CARD_LANGUAGES.map((lang) => (
                        <option key={lang.code} value={lang.code}>
                          {lang.nameEn}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              <div className="rounded-xl border border-[#e7e5e0] bg-[#faf9f6]/60 p-3.5">
                <label
                  htmlFor={`${baseId}-include-qr`}
                  className="brand-checkbox-wrap flex cursor-pointer items-start gap-2.5 text-sm font-semibold text-[#18181b]"
                >
                  <input
                    id={`${baseId}-include-qr`}
                    type="checkbox"
                    checked={config.includeQr}
                    onChange={(e) =>
                      setConfig((prev) => ({ ...prev, includeQr: e.target.checked }))
                    }
                    className="fallback-checkbox mt-1 h-4 w-4 shrink-0 rounded"
                  />
                  <span>
                    <span className="inline-flex items-center gap-1.5">
                      <QrCode size={15} className="text-[#1b4d3e]" aria-hidden="true" />
                      {ui.builder.qrToggleLabel}
                    </span>
                    <span className="mt-0.5 block text-[13px] font-normal leading-snug text-[#57534e]">
                      {ui.builder.qrToggleHint}
                    </span>
                  </span>
                </label>
              </div>
            </div>
          </div>

          <hr className="border-[#e7e5e0]" />

          {/* SECTION 2: Top 14 Allergens + On-Demand All 28 & Custom */}
          <div className="p-5 sm:p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex items-center gap-2">
                <h2 className="font-display text-lg font-bold text-[#18181b] sm:text-xl">
                  2. {ui.builder.step2Title}
                </h2>
                {config.allergens.length + config.customTags.length > 0 && (
                  <span
                    className="inline-flex items-center rounded-full bg-[#eef5f2] px-2.5 py-0.5 text-xs font-bold text-[#143b2f] tabular-nums"
                    aria-live="polite"
                  >
                    {config.allergens.length + config.customTags.length}
                  </span>
                )}
              </div>
              <span className="text-sm text-[#57534e]">{ui.builder.step2Desc}</span>
            </div>

            {showAllAllergens && (
              <div className="relative mt-3.5">
                <Search
                  size={16}
                  className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#78716c]"
                  aria-hidden="true"
                />
                <label htmlFor={`${baseId}-allergen-search`} className="visually-hidden">
                  {ui.builder.searchPlaceholder}
                </label>
                <input
                  id={`${baseId}-allergen-search`}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={ui.builder.searchPlaceholder}
                  className="w-full rounded-xl border border-[#e7e5e0] bg-[#faf9f6] py-2.5 pr-3.5 pl-10 text-[15px] text-[#18181b] focus:border-[#1b4d3e] focus:bg-white"
                />
              </div>
            )}

            {/* Allergens Grid (Top 14 by default) */}
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {visibleAllergens.map((meta) => {
                const selected = config.allergens.includes(meta.id);
                const uiName = uiCardLocale.allergens[meta.id]?.name || meta.id;
                const targetName = targetLocale.allergens[meta.id]?.name || uiName;
                return (
                  <button
                    key={meta.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => toggleAllergen(meta.id)}
                    className={`flex items-center gap-2.5 rounded-xl border px-3 py-3 text-left transition ${
                      selected
                        ? 'border-[#1b4d3e] bg-[#eef5f2] text-[#143b2f]'
                        : 'border-[#e7e5e0] bg-[#faf9f6]/60 text-[#18181b] hover:border-[#d6d3cd] hover:bg-white'
                    }`}
                  >
                    <span
                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                        selected
                          ? 'border-[#1b4d3e] bg-[#1b4d3e] text-white'
                          : 'border-[#d6d3cd] bg-white text-transparent'
                      }`}
                      aria-hidden="true"
                    >
                      <Check size={11} strokeWidth={3} />
                    </span>
                    <span className="shrink-0 text-[#57534e]" aria-hidden="true">
                      <AllergenVectorIcon id={meta.id} size={16} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold">{uiName}</span>
                      {config.targetLang !== uiLang && (
                        <span className="block truncate text-xs text-[#78716c]">
                          {targetName}
                        </span>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Expand All 28 & + Add Your Own Controls */}
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setShowAllAllergens((v) => !v);
                  setSearchQuery('');
                }}
                className="rounded-lg border border-[#e7e5e0] bg-[#faf9f6] px-3.5 py-2 text-sm font-semibold text-[#18181b] transition hover:bg-[#f3f1ec]"
              >
                {showAllAllergens ? ui.builder.showTop14OnlyBtn : ui.builder.showAllAllergensBtn}
              </button>

              <button
                type="button"
                onClick={() => setShowCustomInput((v) => !v)}
                className="rounded-lg border border-[#e7e5e0] bg-white px-3.5 py-2 text-sm font-semibold text-[#1b4d3e] transition hover:bg-[#eef5f2]"
              >
                {ui.builder.addOwnAllergenBtn}
              </button>
            </div>

            {/* Inline Custom Allergen Adder */}
            {(showCustomInput || config.customTags.length > 0) && (
              <div className="mt-3.5 rounded-xl border border-[#e7e5e0] bg-[#faf9f6] p-3.5">
                {showCustomInput && (
                  <div>
                    <form onSubmit={handleAddCustomTag} className="flex gap-2">
                      <label htmlFor={`${baseId}-custom-item`} className="visually-hidden">
                        {ui.builder.customItemLabel}
                      </label>
                      <input
                        id={`${baseId}-custom-item`}
                        type="text"
                        maxLength={60}
                        value={customItemInput}
                        onChange={(e) => setCustomItemInput(e.target.value)}
                        onKeyDown={handleCustomKeyDown}
                        placeholder={ui.builder.customItemPlaceholder}
                        className="flex-1 rounded-lg border border-[#e7e5e0] bg-white px-3.5 py-2 text-[15px] text-[#18181b] focus:border-[#1b4d3e]"
                      />
                      <button
                        type="submit"
                        disabled={isTranslatingCustom}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#1b4d3e] px-4 py-2 text-sm font-semibold text-white hover:bg-[#143b2f] disabled:opacity-60"
                      >
                        <Plus size={15} aria-hidden="true" />
                        {isTranslatingCustom ? ui.builder.translatingLabel : ui.builder.addBtn}
                      </button>
                    </form>

                    <label
                      htmlFor={`${baseId}-auto-translate-custom`}
                      className="brand-checkbox-wrap mt-2.5 inline-flex cursor-pointer items-center gap-2 text-[13px] font-medium text-[#57534e]"
                    >
                      <input
                        id={`${baseId}-auto-translate-custom`}
                        type="checkbox"
                        checked={autoTranslate}
                        onChange={(e) => handleToggleAutoTranslate(e.target.checked)}
                        className="fallback-checkbox h-4 w-4 rounded"
                      />
                      <Languages size={14} className="text-[#1b4d3e]" aria-hidden="true" />
                      <span>{ui.builder.autoTranslateLabel}</span>
                    </label>
                    {autoTranslate && (
                      <p className="mt-1.5 text-xs leading-relaxed text-[#78716c]">
                        {ui.builder.autoTranslateLangNote}
                      </p>
                    )}
                  </div>
                )}

                {config.customTags.length > 0 && (
                  <div className={`flex flex-wrap gap-2 ${showCustomInput ? 'mt-3' : ''}`}>
                    {config.customTags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#d6d3cd] bg-white px-3.5 py-1 text-sm font-semibold text-[#18181b]"
                      >
                        {tag}
                        <button
                          type="button"
                          onClick={() =>
                            setConfig((prev) => ({
                              ...prev,
                              customTags: prev.customTags.filter((t) => t !== tag),
                            }))
                          }
                          aria-label={`Remove ${tag}`}
                          className="rounded-full p-0.5 text-[#57534e] hover:bg-[#f3f1ec]"
                        >
                          <X size={13} aria-hidden="true" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Uniform Context-Sensitive Options: 1) Individual species for umbrella allergens, 2) Hidden ingredient examples for all allergens */}
            {hasAnySelectedAllergen && (
              <div className="mt-4 space-y-3 rounded-xl border border-[#e7e5e0] bg-[#faf9f6] p-4">
                {hasTreeNut && (
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label
                        htmlFor={`${baseId}-treenut-details`}
                        className="brand-checkbox-wrap flex cursor-pointer items-center gap-2.5 text-sm font-semibold text-[#18181b]"
                      >
                        <input
                          id={`${baseId}-treenut-details`}
                          type="checkbox"
                          checked={config.showTreeNutDetails}
                          onChange={(e) =>
                            setConfig((prev) => ({
                              ...prev,
                              showTreeNutDetails: e.target.checked,
                            }))
                          }
                          className="fallback-checkbox h-4 w-4 rounded"
                        />
                        <span>{ui.builder.showTreeNutsSeparatelyLabel}</span>
                      </label>

                      {config.showTreeNutDetails && (
                        <button
                          type="button"
                          onClick={toggleAllTreeNuts}
                          className="text-[13px] font-semibold text-[#1b4d3e] hover:underline"
                        >
                          {config.treeNuts.length === TREE_NUT_IDS.length
                            ? ui.builder.deselectAllNuts
                            : ui.builder.selectAllNuts}
                        </button>
                      )}
                    </div>

                    {config.showTreeNutDetails && (
                      <div className="mt-2.5 space-y-3 pl-6">
                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                          {TREE_NUT_IDS.map((nutId) => {
                            const checked = config.treeNuts.includes(nutId);
                            const label = uiCardLocale.treeNuts[nutId] || nutId;
                            return (
                              <label
                                key={nutId}
                                className="brand-checkbox-wrap flex cursor-pointer items-center gap-2 rounded-lg border border-[#e7e5e0] bg-white px-3 py-2 text-[13px] font-medium text-[#18181b]"
                              >
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() => toggleTreeNut(nutId)}
                                  className="fallback-checkbox h-4 w-4 rounded"
                                />
                                <span className="truncate">{label}</span>
                              </label>
                            );
                          })}
                        </div>

                        {/* Add Custom Nut + Auto-Translate Checkbox */}
                        <div className="rounded-lg border border-[#e7e5e0] bg-white p-3">
                          <div className="flex gap-2">
                            <label htmlFor={`${baseId}-custom-nut`} className="visually-hidden">
                              {ui.builder.addCustomNutPlaceholder}
                            </label>
                            <input
                              id={`${baseId}-custom-nut`}
                              type="text"
                              maxLength={60}
                              value={customNutInput}
                              onChange={(e) => setCustomNutInput(e.target.value)}
                              onKeyDown={handleCustomNutKeyDown}
                              placeholder={ui.builder.addCustomNutPlaceholder}
                              className="min-w-0 flex-1 rounded-lg border border-[#e7e5e0] bg-[#faf9f6] px-3 py-1.5 text-sm text-[#18181b] focus:border-[#1b4d3e] focus:bg-white"
                            />
                            <button
                              type="button"
                              disabled={isTranslatingCustom}
                              onClick={() => void handleAddCustomNut()}
                              className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#1b4d3e] px-3.5 py-1.5 text-sm font-semibold text-white transition hover:bg-[#143b2f] disabled:opacity-60"
                            >
                              <Plus size={14} aria-hidden="true" />
                              {isTranslatingCustom ? ui.builder.translatingLabel : ui.builder.addBtn}
                            </button>
                          </div>

                          <label
                            htmlFor={`${baseId}-auto-translate-nut`}
                            className="brand-checkbox-wrap mt-2 inline-flex cursor-pointer items-center gap-2 text-[13px] font-medium text-[#57534e]"
                          >
                            <input
                              id={`${baseId}-auto-translate-nut`}
                              type="checkbox"
                              checked={autoTranslate}
                              onChange={(e) => handleToggleAutoTranslate(e.target.checked)}
                              className="fallback-checkbox h-4 w-4 rounded"
                            />
                            <Languages size={14} className="text-[#1b4d3e]" aria-hidden="true" />
                            <span>{ui.builder.autoTranslateLabel}</span>
                          </label>
                          {autoTranslate && (
                            <p className="mt-1.5 text-xs leading-relaxed text-[#78716c]">
                              {ui.builder.autoTranslateLangNote}
                            </p>
                          )}

                          {config.customNuts.length > 0 && (
                            <div className="mt-2.5 flex flex-wrap gap-1.5">
                              {config.customNuts.map((nut) => (
                                <span
                                  key={nut}
                                  className="inline-flex items-center gap-1.5 rounded-full border border-[#d6d3cd] bg-[#faf9f6] px-3 py-1 text-[13px] font-semibold text-[#18181b]"
                                >
                                  {nut}
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setConfig((prev) => ({
                                        ...prev,
                                        customNuts: prev.customNuts.filter((n) => n !== nut),
                                      }))
                                    }
                                    aria-label={`Remove ${nut}`}
                                    className="rounded-full p-0.5 text-[#57534e] hover:bg-[#e7e5e0]"
                                  >
                                    <X size={12} aria-hidden="true" />
                                  </button>
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {selectedUmbrellaTagAllergens.map((umbrellaId) => {
                  const speciesIndices = UMBRELLA_TAG_ALLERGEN_SPECIES[umbrellaId] as readonly number[];
                  const tags =
                    uiCardLocale.allergens[umbrellaId]?.tags ||
                    enCardLocale.allergens[umbrellaId].tags;
                  const allergenDisplayName =
                    uiCardLocale.allergens[umbrellaId]?.name ||
                    enCardLocale.allergens[umbrellaId].name;
                  const isExpanded = Boolean(config.showUmbrellaDetails[umbrellaId]);
                  const chosenIndices = config.umbrellaItems[umbrellaId]?.length
                    ? config.umbrellaItems[umbrellaId]!
                    : [...speciesIndices];

                  return (
                    <div key={umbrellaId}>
                      <label
                        htmlFor={`${baseId}-umbrella-${umbrellaId}`}
                        className="brand-checkbox-wrap flex cursor-pointer items-center gap-2.5 text-sm font-semibold text-[#18181b]"
                      >
                        <input
                          id={`${baseId}-umbrella-${umbrellaId}`}
                          type="checkbox"
                          checked={isExpanded}
                          onChange={(e) => {
                            const nextChecked = e.target.checked;
                            setConfig((prev) => ({
                              ...prev,
                              showUmbrellaDetails: {
                                ...prev.showUmbrellaDetails,
                                [umbrellaId]: nextChecked,
                              },
                              umbrellaItems: {
                                ...prev.umbrellaItems,
                                [umbrellaId]:
                                  prev.umbrellaItems[umbrellaId]?.length
                                    ? prev.umbrellaItems[umbrellaId]
                                    : [...speciesIndices],
                              },
                            }));
                          }}
                          className="fallback-checkbox h-4 w-4 rounded"
                        />
                        <span>
                          {ui.builder.showSpecificTypesLabel.replace('{allergen}', allergenDisplayName)}
                        </span>
                      </label>

                      {isExpanded && (
                        <div className="mt-2.5 space-y-3 pl-6">
                          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                            {speciesIndices.map((idx) => {
                              const label = tags[idx];
                              if (!label) return null;
                              const checked = chosenIndices.includes(idx);
                              return (
                                <label
                                  key={idx}
                                  className="brand-checkbox-wrap flex cursor-pointer items-center gap-2 rounded-lg border border-[#e7e5e0] bg-white px-3 py-2 text-[13px] font-medium text-[#18181b]"
                                >
                                  <input
                                    type="checkbox"
                                    checked={checked}
                                    onChange={() => toggleUmbrellaItem(umbrellaId, idx)}
                                    className="fallback-checkbox h-4 w-4 rounded"
                                  />
                                  <span className="truncate">{label}</span>
                                </label>
                              );
                            })}
                          </div>

                          {/* Add Custom Type + Auto-Translate Checkbox */}
                          <div className="rounded-lg border border-[#e7e5e0] bg-white p-3">
                            <div className="flex gap-2">
                              <label
                                htmlFor={`${baseId}-custom-${umbrellaId}`}
                                className="visually-hidden"
                              >
                                {ui.builder.addCustomTypePlaceholder}
                              </label>
                              <input
                                id={`${baseId}-custom-${umbrellaId}`}
                                type="text"
                                maxLength={60}
                                value={customUmbrellaInputs[umbrellaId] || ''}
                                onChange={(e) =>
                                  setCustomUmbrellaInputs((prev) => ({
                                    ...prev,
                                    [umbrellaId]: e.target.value,
                                  }))
                                }
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') {
                                    e.preventDefault();
                                    if (e.nativeEvent.isComposing || e.keyCode === 229) return;
                                    void handleAddCustomUmbrellaItem(umbrellaId);
                                  }
                                }}
                                placeholder={ui.builder.addCustomTypePlaceholder}
                                className="min-w-0 flex-1 rounded-lg border border-[#e7e5e0] bg-[#faf9f6] px-3 py-1.5 text-sm text-[#18181b] focus:border-[#1b4d3e] focus:bg-white"
                              />
                              <button
                                type="button"
                                disabled={isTranslatingCustom}
                                onClick={() => void handleAddCustomUmbrellaItem(umbrellaId)}
                                className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#1b4d3e] px-3.5 py-1.5 text-sm font-semibold text-white transition hover:bg-[#143b2f] disabled:opacity-60"
                              >
                                <Plus size={14} aria-hidden="true" />
                                {isTranslatingCustom
                                  ? ui.builder.translatingLabel
                                  : ui.builder.addBtn}
                              </button>
                            </div>

                            <label
                              htmlFor={`${baseId}-auto-translate-${umbrellaId}`}
                              className="brand-checkbox-wrap mt-2 inline-flex cursor-pointer items-center gap-2 text-[13px] font-medium text-[#57534e]"
                            >
                              <input
                                id={`${baseId}-auto-translate-${umbrellaId}`}
                                type="checkbox"
                                checked={autoTranslate}
                                onChange={(e) => handleToggleAutoTranslate(e.target.checked)}
                                className="fallback-checkbox h-4 w-4 rounded"
                              />
                              <Languages size={14} className="text-[#1b4d3e]" aria-hidden="true" />
                              <span>{ui.builder.autoTranslateLabel}</span>
                            </label>
                            {autoTranslate && (
                              <p className="mt-1.5 text-xs leading-relaxed text-[#78716c]">
                                {ui.builder.autoTranslateLangNote}
                              </p>
                            )}

                            {(config.customUmbrellaItems[umbrellaId]?.length || 0) > 0 && (
                              <div className="mt-2.5 flex flex-wrap gap-1.5">
                                {(config.customUmbrellaItems[umbrellaId] || []).map((item) => (
                                  <span
                                    key={item}
                                    className="inline-flex items-center gap-1.5 rounded-full border border-[#d6d3cd] bg-[#faf9f6] px-3 py-1 text-[13px] font-semibold text-[#18181b]"
                                  >
                                    {item}
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setConfig((prev) => ({
                                          ...prev,
                                          customUmbrellaItems: {
                                            ...prev.customUmbrellaItems,
                                            [umbrellaId]: (
                                              prev.customUmbrellaItems[umbrellaId] || []
                                            ).filter((x) => x !== item),
                                          },
                                        }))
                                      }
                                      aria-label={`Remove ${item}`}
                                      className="rounded-full p-0.5 text-[#57534e] hover:bg-[#e7e5e0]"
                                    >
                                      <X size={12} aria-hidden="true" />
                                    </button>
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}

                <label
                  htmlFor={`${baseId}-hidden-sources`}
                  className="brand-checkbox-wrap flex cursor-pointer items-center gap-2.5 text-sm font-medium text-[#57534e]"
                >
                  <input
                    id={`${baseId}-hidden-sources`}
                    type="checkbox"
                    checked={config.showHiddenSources}
                    onChange={(e) =>
                      setConfig((prev) => ({ ...prev, showHiddenSources: e.target.checked }))
                    }
                    className="fallback-checkbox h-4 w-4 rounded"
                  />
                  <span>{ui.builder.showHiddenSourcesLabel}</span>
                </label>
              </div>
            )}

            {config.allergens.length >= 4 && (
              <div className="mt-3.5 flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50/80 px-3.5 py-2.5 text-[13px] font-medium text-amber-900">
                <AlertTriangle size={15} className="shrink-0 text-amber-700" aria-hidden="true" />
                <span>{ui.builder.manyAllergensTip}</span>
              </div>
            )}
          </div>

          <hr className="border-[#e7e5e0]" />

          {/* SECTION 3: Kitchen Safety Rules & Optional Details */}
          <div className="p-5 sm:p-6">
            <h2 className="font-display text-lg font-bold text-[#18181b] sm:text-xl">
              3. {ui.builder.step3Title}
            </h2>

            <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {KITCHEN_RULE_IDS.map((ruleId) => {
                const checked = config.kitchenRules.includes(ruleId);
                return (
                  <button
                    key={ruleId}
                    type="button"
                    aria-pressed={checked}
                    onClick={() => toggleKitchenRule(ruleId)}
                    className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left transition ${
                      checked
                        ? 'border-[#1b4d3e] bg-[#eef5f2]/80 text-[#18181b]'
                        : 'border-[#e7e5e0] bg-[#faf9f6]/60 text-[#57534e] hover:bg-white'
                    }`}
                  >
                    <span
                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                        checked
                          ? 'border-[#1b4d3e] bg-[#1b4d3e] text-white'
                          : 'border-[#d6d3cd] bg-white text-transparent'
                      }`}
                      aria-hidden="true"
                    >
                      <Check size={11} strokeWidth={3} />
                    </span>
                    <span className="shrink-0 text-[#1b4d3e]" aria-hidden="true">
                      <KitchenRuleVectorIcon id={ruleId} size={15} />
                    </span>
                    <span className="text-sm font-medium leading-snug">
                      {uiCardLocale.kitchenRules[ruleId]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Quiet Collapsible Optional Details (NO heading inside <summary>) */}
            <details className="mt-4 rounded-xl border border-[#e7e5e0] bg-[#faf9f6]">
              <summary className="cursor-pointer px-4 py-3 text-sm font-semibold text-[#18181b]">
                {ui.builder.optionalDetailsSummary}
              </summary>
              <div className="space-y-4 rounded-b-xl border-t border-[#e7e5e0] bg-white p-4">
                <div>
                  <label
                    htmlFor={`${baseId}-emergency`}
                    className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-[#57534e]"
                  >
                    <PhoneCall size={14} className="text-[#1b4d3e]" aria-hidden="true" />
                    {ui.builder.emergencyLabel}
                  </label>
                  <input
                    id={`${baseId}-emergency`}
                    type="text"
                    maxLength={emergencyInputMaxLen}
                    value={config.emergencyInfo}
                    onChange={(e) =>
                      setConfig((prev) => {
                        const max = getEmergencyFieldMax('emergencyInfo', prev, combinedEmergencyMax);
                        return { ...prev, emergencyInfo: e.target.value.slice(0, max) };
                      })
                    }
                    placeholder={ui.builder.emergencyPlaceholder}
                    className="w-full rounded-xl border border-[#e7e5e0] bg-[#faf9f6] px-3.5 py-2.5 text-[15px] text-[#18181b] focus:border-[#1b4d3e] focus:bg-white"
                  />
                </div>

                <div>
                  <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                    <label
                      htmlFor={`${baseId}-epipen`}
                      className="flex items-center gap-1.5 text-sm font-semibold text-[#57534e]"
                    >
                      <AlertTriangle size={14} className="text-[#1b4d3e]" aria-hidden="true" />
                      {ui.builder.epipenLabel}
                    </label>
                    <button
                      type="button"
                      disabled={!config.epipenInfo.trim() || translatingField !== null}
                      onClick={() => handleTranslateFieldClick('epipenInfo')}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#e7e5e0] bg-[#faf9f6] px-2.5 py-1 text-xs font-semibold text-[#1b4d3e] transition hover:border-[#1b4d3e] hover:bg-[#eef5f2] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <Languages size={13} aria-hidden="true" />
                      {translatingField === 'epipenInfo'
                        ? ui.builder.translatingLabel
                        : ui.builder.translateFieldBtn}
                    </button>
                  </div>
                  <input
                    id={`${baseId}-epipen`}
                    type="text"
                    maxLength={epipenInputMaxLen}
                    value={config.epipenInfo}
                    onChange={(e) =>
                      setConfig((prev) => {
                        const max = getEmergencyFieldMax('epipenInfo', prev, combinedEmergencyMax);
                        return { ...prev, epipenInfo: e.target.value.slice(0, max) };
                      })
                    }
                    placeholder={ui.builder.epipenPlaceholder}
                    className="w-full rounded-xl border border-[#e7e5e0] bg-[#faf9f6] px-3.5 py-2.5 text-[15px] text-[#18181b] focus:border-[#1b4d3e] focus:bg-white"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor={`${baseId}-longer-text`}
                    className="brand-checkbox-wrap inline-flex cursor-pointer items-center gap-2 text-[13px] font-medium text-[#57534e]"
                  >
                    <input
                      id={`${baseId}-longer-text`}
                      type="checkbox"
                      checked={allowLongerEmergencyText}
                      onChange={(e) => {
                        const next = e.target.checked;
                        setAllowLongerEmergencyText(next);
                        if (!next) {
                          setConfig((prev) => {
                            const limit = 68;
                            const trimmedEmergency = prev.emergencyInfo.slice(0, limit);
                            const sep = trimmedEmergency.length > 0 ? 3 : 0;
                            const remainingForEpipen = Math.max(
                              0,
                              limit - trimmedEmergency.length - sep
                            );
                            return {
                              ...prev,
                              emergencyInfo: trimmedEmergency,
                              epipenInfo: prev.epipenInfo.slice(0, remainingForEpipen),
                            };
                          });
                        }
                      }}
                      className="fallback-checkbox h-4 w-4 rounded"
                    />
                    <span>{ui.builder.allowLongerTextLabel}</span>
                  </label>
                  <span
                    className={`text-xs font-semibold tabular-nums ${
                      combinedEmergencyLen >= combinedEmergencyMax
                        ? 'text-amber-700'
                        : 'text-[#78716c]'
                    }`}
                  >
                    {combinedEmergencyLen}/{combinedEmergencyMax}
                  </span>
                </div>

                {autoTranslate && (
                  <p className="text-xs leading-relaxed text-[#78716c]">
                    {ui.builder.autoTranslateLangNote}
                  </p>
                )}
              </div>
            </details>
          </div>
        </div>

        {/* RIGHT COLUMN: Grouped Format Tabs + Separate Front/Back Flip Toggle */}
        <div className="no-print lg:sticky lg:top-20 lg:col-span-5">
          <div className="rounded-2xl border border-[#e7e5e0] bg-white p-4 shadow-xs sm:p-5">
            {/* Level 1: Card Format Tabs */}
            <div className="mb-3 grid grid-cols-3 gap-1 rounded-xl bg-[#f3f1ec] p-1">
              {(
                [
                  ['wallet', ui.builder.previewFormats.wallet],
                  ['a6', ui.builder.previewFormats.a6],
                  ['phone', ui.builder.previewFormats.phone],
                ] as const
              ).map(([fmtKey, fmtLabel]) => (
                <button
                  key={fmtKey}
                  type="button"
                  onClick={() => setPreviewFormat(fmtKey)}
                  className={`rounded-lg py-2 text-sm font-semibold transition ${
                    previewFormat === fmtKey
                      ? 'bg-white text-[#18181b] shadow-xs'
                      : 'text-[#57534e] hover:text-[#18181b]'
                  }`}
                >
                  {fmtLabel}
                </button>
              ))}
            </div>

            {/* Warm Stone Preview Stage with Level 2 Side Toggle */}
            <div className="rounded-xl bg-[#f3f1ec] p-4">
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="text-[13px] font-semibold tracking-wide text-[#57534e]">
                  {formatDimensions}
                </span>

                <div className="flex items-center gap-1.5">
                  {previewFormat !== 'phone' && (
                    <div className="inline-flex items-center gap-0.5 rounded-lg border border-[#e7e5e0] bg-white p-0.5">
                      <button
                        type="button"
                        onClick={() => setPreviewSide('front')}
                        className={`rounded-md px-3 py-1 text-[13px] font-semibold transition ${
                          previewSide === 'front'
                            ? 'bg-[#1b4d3e] text-white'
                            : 'text-[#57534e] hover:text-[#18181b]'
                        }`}
                      >
                        {ui.builder.previewSides.front}
                      </button>
                      <button
                        type="button"
                        onClick={() => setPreviewSide('back')}
                        className={`inline-flex items-center gap-1 rounded-md px-3 py-1 text-[13px] font-semibold transition ${
                          previewSide === 'back'
                            ? 'bg-[#1b4d3e] text-white'
                            : 'text-[#57534e] hover:text-[#18181b]'
                        }`}
                      >
                        <RotateCw size={11} aria-hidden="true" />
                        {ui.builder.previewSides.back}
                      </button>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setIsFullscreenPreviewOpen(true)}
                    aria-label={ui.builder.previewFullscreenBtn}
                    title={ui.builder.previewFullscreenBtn}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#e7e5e0] bg-white text-[#57534e] transition hover:border-[#1b4d3e] hover:text-[#18181b]"
                  >
                    <Maximize2 size={14} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsFullscreenPreviewOpen(true)}
                aria-label={ui.builder.previewFullscreenBtn}
                className="group block w-full cursor-zoom-in rounded-xl text-left transition hover:opacity-95 focus-visible:outline-offset-4"
              >
                {previewFormat === 'wallet' && (
                  <ScaledCardFrame cardWidth={514} cardHeight={324}>
                    <CardRenderer
                      config={config}
                      targetLocale={targetLocale}
                      refLocale={refLocale}
                      variant="wallet"
                      side={previewSide}
                      brandName={brandName}
                    />
                  </ScaledCardFrame>
                )}

                {previewFormat === 'a6' && (
                  <ScaledCardFrame cardWidth={525} cardHeight={740}>
                    <CardRenderer
                      config={config}
                      targetLocale={targetLocale}
                      refLocale={refLocale}
                      variant="a6"
                      side={previewSide}
                      brandName={brandName}
                    />
                  </ScaledCardFrame>
                )}

                {previewFormat === 'phone' && (
                  <ScaledCardFrame cardWidth={450} cardHeight={800}>
                    <CardRenderer
                      config={config}
                      targetLocale={targetLocale}
                      refLocale={refLocale}
                      variant="phone"
                      side="front"
                      brandName={brandName}
                    />
                  </ScaledCardFrame>
                )}
              </button>
            </div>

            {/* Mandatory Liability & Translation Acknowledgment */}
            <div
              className={`mt-4 rounded-xl border p-3.5 transition ${
                disclaimerError
                  ? 'border-red-400 bg-red-50/80'
                  : 'border-[#e7e5e0] bg-[#faf9f6]'
              }`}
            >
              <div className="flex items-start gap-2.5">
                <input
                  id={`${baseId}-disclaimer`}
                  ref={disclaimerCheckboxRef}
                  type="checkbox"
                  name="liability_disclaimer"
                  required
                  checked={disclaimerAccepted}
                  aria-invalid={disclaimerError ? 'true' : 'false'}
                  aria-describedby={disclaimerError ? `${baseId}-disclaimer-error` : undefined}
                  onChange={(e) => {
                    setDisclaimerAccepted(e.target.checked);
                    if (e.target.checked) setDisclaimerError(false);
                  }}
                  className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded"
                />
                <div className="min-w-0 flex-1">
                  <label
                    htmlFor={`${baseId}-disclaimer`}
                    className="block cursor-pointer text-[13px] leading-snug text-[#44403c]"
                  >
                    {ui.builder.disclaimerCheckboxText}
                  </label>
                  <a
                    href="/disclaimer/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-xs font-semibold text-[#1b4d3e] underline hover:text-[#143b2f]"
                  >
                    {ui.builder.disclaimerLinkLabel}
                  </a>
                </div>
              </div>

              {disclaimerError && (
                <p
                  id={`${baseId}-disclaimer-error`}
                  className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-red-800"
                >
                  <AlertTriangle size={14} className="shrink-0" aria-hidden="true" />
                  <span>{ui.builder.disclaimerRequiredError}</span>
                </p>
              )}
            </div>

            {/* Primary Download CTA */}
            <button
              type="button"
              onClick={() => {
                if (requireDisclaimerAccepted()) setIsExportOpen(true);
              }}
              className="mt-3 w-full rounded-xl bg-[#1b4d3e] px-4 py-3 text-base font-semibold text-white transition hover:bg-[#143b2f]"
            >
              {ui.builder.exportBtn}
            </button>

            {/* Quiet Utility Actions */}
            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-sm font-medium text-[#57534e]">
              <button
                type="button"
                onClick={() => setShowSavedDrawer((v) => !v)}
                className="inline-flex items-center gap-1.5 hover:text-[#18181b]"
              >
                <Bookmark size={14} aria-hidden="true" />
                {ui.builder.savedCardsToggle} ({savedCards.length})
              </button>

              <button
                type="button"
                onClick={handleCopyShareLink}
                className="inline-flex items-center gap-1.5 hover:text-[#18181b]"
              >
                <Copy size={14} aria-hidden="true" />
                {ui.builder.copyLinkBtn}
              </button>

              <a
                href={digitalCardHref}
                onClick={(e) => {
                  if (!requireDisclaimerAccepted()) {
                    e.preventDefault();
                  }
                }}
                className="inline-flex items-center gap-1.5 font-semibold text-[#1b4d3e] hover:underline"
              >
                <ExternalLink size={14} aria-hidden="true" />
                {ui.builder.openDigitalBtn}
              </a>
            </div>

            {/* Expandable Saved Presets Drawer */}
            {showSavedDrawer && (
              <div className="mt-3.5 rounded-xl border border-[#e7e5e0] bg-[#faf9f6] p-3.5">
                <form onSubmit={handleSavePreset} className="flex gap-2">
                  <label htmlFor={`${baseId}-preset-name`} className="visually-hidden">
                    {ui.builder.saveNamePlaceholder}
                  </label>
                  <input
                    id={`${baseId}-preset-name`}
                    type="text"
                    maxLength={48}
                    value={presetName}
                    onChange={(e) => setPresetName(e.target.value)}
                    placeholder={ui.builder.saveNamePlaceholder}
                    className="min-w-0 flex-1 rounded-lg border border-[#e7e5e0] bg-white px-3 py-2 text-sm text-[#18181b]"
                  />
                  <button
                    type="submit"
                    className="rounded-lg bg-[#18181b] px-3.5 py-2 text-sm font-semibold text-white hover:bg-zinc-800"
                  >
                    {ui.builder.saveCardBtn}
                  </button>
                </form>

                {savedCards.length === 0 ? (
                  <p className="mt-2.5 text-[13px] text-[#78716c]">{ui.builder.noSavedCards}</p>
                ) : (
                  <ul className="mt-2.5 divide-y divide-[#e7e5e0] rounded-lg border border-[#e7e5e0] bg-white">
                    {savedCards.map((item) => (
                      <li
                        key={item.id}
                        className="flex items-center justify-between gap-2 px-3 py-2.5"
                      >
                        <div className="min-w-0">
                          <span className="block truncate text-sm font-semibold text-[#18181b]">
                            {item.name}
                          </span>
                          <span className="text-xs text-[#78716c]">
                            {item.config.targetLang.toUpperCase()} • {item.config.allergens.length}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              setConfig(item.config);
                              announce(`Loaded ${item.name}`);
                            }}
                            className="inline-flex items-center gap-1 rounded-md border border-[#e7e5e0] px-2.5 py-1 text-xs font-semibold text-[#18181b] hover:bg-[#faf9f6]"
                          >
                            <FolderOpen size={13} aria-hidden="true" />
                            {ui.builder.loadBtn}
                          </button>
                          <button
                            type="button"
                            onClick={() => setSavedCards(deleteCardPreset(item.id))}
                            aria-label={`${ui.builder.deleteBtn} ${item.name}`}
                            className="rounded-md p-1.5 text-red-700 hover:bg-red-50"
                          >
                            <Trash2 size={14} aria-hidden="true" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* OFFSCREEN EXPORT STAGE */}
      {isExportOpen && (
        <div className="export-stage" aria-hidden="true">
          <div ref={walletFrontRef}>
            <CardRenderer
              config={config}
              targetLocale={targetLocale}
              refLocale={refLocale}
              variant="wallet"
              side="front"
              brandName={brandName}
            />
          </div>
          <div ref={walletBackRef}>
            <CardRenderer
              config={config}
              targetLocale={targetLocale}
              refLocale={refLocale}
              variant="wallet"
              side="back"
              brandName={brandName}
            />
          </div>
          <div ref={a6FrontRef}>
            <CardRenderer
              config={config}
              targetLocale={targetLocale}
              refLocale={refLocale}
              variant="a6"
              side="front"
              brandName={brandName}
            />
          </div>
          <div ref={a6BackRef}>
            <CardRenderer
              config={config}
              targetLocale={targetLocale}
              refLocale={refLocale}
              variant="a6"
              side="back"
              brandName={brandName}
            />
          </div>
          <div ref={phoneRef}>
            <CardRenderer
              config={config}
              targetLocale={targetLocale}
              refLocale={refLocale}
              variant="phone"
              side="front"
              brandName={brandName}
            />
          </div>
        </div>
      )}

      {/* DEDICATED BROWSER PRINT SHEET */}
      <div id="direct-print-sheet" className="direct-print-sheet">
        <p style={{ fontSize: '11pt', fontWeight: 700, marginBottom: '2mm' }}>
          {brandName}.app — Wallet Allergy Card (85.6 × 54 mm)
        </p>
        <div className="print-cut-pair">
          <div className="print-wallet-scale">
            <div className="print-wallet-inner">
              <CardRenderer
                config={config}
                targetLocale={targetLocale}
                refLocale={refLocale}
                variant="wallet"
                side="front"
                brandName={brandName}
              />
            </div>
          </div>
          <div className="print-fold-seam" />
          <div className="print-wallet-scale">
            <div className="print-wallet-inner">
              <CardRenderer
                config={config}
                targetLocale={targetLocale}
                refLocale={refLocale}
                variant="wallet"
                side="back"
                brandName={brandName}
              />
            </div>
          </div>
        </div>
        <div className="print-cut-pair">
          <div className="print-wallet-scale">
            <div className="print-wallet-inner">
              <CardRenderer
                config={config}
                targetLocale={targetLocale}
                refLocale={refLocale}
                variant="wallet"
                side="front"
                brandName={brandName}
              />
            </div>
          </div>
          <div className="print-fold-seam" />
          <div className="print-wallet-scale">
            <div className="print-wallet-inner">
              <CardRenderer
                config={config}
                targetLocale={targetLocale}
                refLocale={refLocale}
                variant="wallet"
                side="back"
                brandName={brandName}
              />
            </div>
          </div>
        </div>
      </div>

      {/* FULL-SCREEN CARD PREVIEW DIALOG */}
      <CardPreviewDialog
        open={isFullscreenPreviewOpen}
        onClose={() => setIsFullscreenPreviewOpen(false)}
        ui={ui}
        config={config}
        targetLocale={targetLocale}
        refLocale={refLocale}
        variant={previewFormat}
        side={previewSide}
        onSideChange={setPreviewSide}
        formatLabel={ui.builder.previewFormats[previewFormat]}
        dimensions={formatDimensions}
        brandName={brandName}
      />

      {/* AUTO-TRANSLATE WARNING DIALOG */}
      <AutoTranslateWarningDialog
        open={isAutoTranslateWarningOpen}
        onCancel={() => {
          setPendingTranslateField(null);
          setIsAutoTranslateWarningOpen(false);
        }}
        onConfirm={() => {
          setAutoTranslate(true);
          setIsAutoTranslateWarningOpen(false);
          if (pendingTranslateField) {
            const fieldToRun = pendingTranslateField;
            setPendingTranslateField(null);
            void runFieldTranslation(fieldToRun);
          }
        }}
        ui={ui}
      />

      {/* EXPORT MODAL DIALOG */}
      <ExportDialog
        open={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        ui={ui}
        onExportAction={handleExportAction}
      />
    </section>
  );
}
