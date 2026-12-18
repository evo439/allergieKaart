import {
  ALLERGEN_IDS,
  KITCHEN_RULE_IDS,
  SEVERITY_LEVELS,
  TREE_NUT_IDS,
  UMBRELLA_TAG_ALLERGEN_SPECIES,
  type AllergenId,
  type KitchenRuleId,
  type SeverityLevel,
  type TreeNutId,
  type UmbrellaTagAllergenId,
} from '../data/allergen-meta';
import { CARD_LANGUAGE_CODES, type CardLanguageCode } from '../data/languages';

export const DEFAULT_PEANUT_ITEM_INDICES = [0, 1, 2, 3, 4] as const;

export interface CardConfig {
  targetLang: CardLanguageCode;
  bilingual: boolean;
  referenceLang: CardLanguageCode;
  includeQr: boolean;
  userName: string;
  severity: SeverityLevel;
  allergens: AllergenId[];
  treeNuts: TreeNutId[];
  customNuts: string[];
  showTreeNutDetails: boolean;
  showUmbrellaDetails: Partial<Record<UmbrellaTagAllergenId, boolean>>;
  umbrellaItems: Partial<Record<UmbrellaTagAllergenId, number[]>>;
  customUmbrellaItems: Partial<Record<UmbrellaTagAllergenId, string[]>>;
  peanutItems: number[];
  showPeanutDetails: boolean;
  showHiddenSources: boolean;
  kitchenRules: KitchenRuleId[];
  customTags: string[];
  emergencyInfo: string;
  epipenInfo: string;
  personalNote: string;
}

export interface SavedCardPreset {
  id: string;
  name: string;
  updatedAt: number;
  config: CardConfig;
}

const STORAGE_KEY = 'myallergycard_saved_cards_v1';

export function createDefaultCardConfig(overrides?: Partial<CardConfig>): CardConfig {
  return {
    targetLang: 'ja',
    bilingual: false,
    referenceLang: 'en',
    includeQr: false,
    userName: '',
    severity: 'anaphylaxis',
    allergens: [],
    treeNuts: [...TREE_NUT_IDS],
    customNuts: [],
    showTreeNutDetails: false,
    showUmbrellaDetails: {},
    umbrellaItems: {},
    customUmbrellaItems: {},
    peanutItems: [...DEFAULT_PEANUT_ITEM_INDICES],
    showPeanutDetails: false,
    showHiddenSources: false,
    kitchenRules: ['clean_surfaces', 'separate_utensils', 'separate_oil', 'check_sauces'],
    customTags: [],
    emergencyInfo: '',
    epipenInfo: '',
    personalNote: '',
    ...overrides,
  };
}

function toBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) {
    bin += String.fromCharCode(bytes[i]);
  }
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(b64: string): string {
  const normalized = b64.replace(/-/g, '+').replace(/_/g, '/');
  const pad = normalized.length % 4 === 0 ? '' : '='.repeat(4 - (normalized.length % 4));
  const bin = atob(normalized + pad);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

/**
 * Encodes card state into a compact URL-safe token using short keys so QR codes stay crisp.
 */
export function encodeCardState(config: CardConfig): string {
  const compact = {
    t: config.targetLang,
    b: config.bilingual ? 1 : 0,
    r: config.referenceLang,
    q: config.includeQr ? 1 : 0,
    u: config.userName || undefined,
    s: config.severity,
    a: config.allergens,
    n: config.allergens.includes('treenut') ? config.treeNuts : undefined,
    cn: config.allergens.includes('treenut') && config.customNuts.length ? config.customNuts : undefined,
    nt: config.showTreeNutDetails ? 1 : undefined,
    ud:
      Object.keys(config.showUmbrellaDetails || {}).some(
        (k) => config.showUmbrellaDetails[k as UmbrellaTagAllergenId]
      )
        ? Object.fromEntries(
            Object.entries(config.showUmbrellaDetails).filter(
              ([k, v]) => v && config.allergens.includes(k as AllergenId)
            )
          )
        : undefined,
    ui:
      Object.keys(config.showUmbrellaDetails || {}).some(
        (k) => config.showUmbrellaDetails[k as UmbrellaTagAllergenId]
      )
        ? Object.fromEntries(
            Object.entries(config.umbrellaItems).filter(
              ([k]) =>
                config.showUmbrellaDetails[k as UmbrellaTagAllergenId] &&
                config.allergens.includes(k as AllergenId)
            )
          )
        : undefined,
    cu:
      Object.entries(config.customUmbrellaItems || {}).some(
        ([k, list]) =>
          config.showUmbrellaDetails[k as UmbrellaTagAllergenId] &&
          config.allergens.includes(k as AllergenId) &&
          Array.isArray(list) &&
          list.length > 0
      )
        ? Object.fromEntries(
            Object.entries(config.customUmbrellaItems).filter(
              ([k, list]) =>
                config.showUmbrellaDetails[k as UmbrellaTagAllergenId] &&
                config.allergens.includes(k as AllergenId) &&
                Array.isArray(list) &&
                list.length > 0
            )
          )
        : undefined,
    pt: config.showPeanutDetails ? 1 : undefined,
    pi: config.showPeanutDetails ? config.peanutItems : undefined,
    hs: config.showHiddenSources ? 1 : undefined,
    k: config.kitchenRules,
    c: config.customTags.length ? config.customTags : undefined,
    e: config.emergencyInfo || undefined,
    ep: config.epipenInfo || undefined,
    p: config.personalNote || undefined,
  };
  return toBase64Url(JSON.stringify(compact));
}

export function decodeCardState(input: string): CardConfig | null {
  try {
    let token = input.trim();
    if (!token) return null;
    if (token.startsWith('#')) token = token.slice(1);
    if (token.startsWith('card=')) token = token.slice(5);
    const parsed = JSON.parse(fromBase64Url(token));
    if (!parsed || typeof parsed !== 'object') return null;

    const validLang = (c: unknown): CardLanguageCode =>
      typeof c === 'string' && (CARD_LANGUAGE_CODES as readonly string[]).includes(c)
        ? (c as CardLanguageCode)
        : 'en';

    const validSev: SeverityLevel =
      typeof parsed.s === 'string' && (SEVERITY_LEVELS as readonly string[]).includes(parsed.s)
        ? (parsed.s as SeverityLevel)
        : 'severe';

    const allergens: AllergenId[] = Array.isArray(parsed.a)
      ? parsed.a.filter((x: unknown): x is AllergenId =>
          typeof x === 'string' && (ALLERGEN_IDS as readonly string[]).includes(x)
        )
      : ['peanut'];

    const treeNuts: TreeNutId[] = Array.isArray(parsed.n)
      ? parsed.n.filter((x: unknown): x is TreeNutId =>
          typeof x === 'string' && (TREE_NUT_IDS as readonly string[]).includes(x)
        )
      : [...TREE_NUT_IDS];

    const peanutItems: number[] = Array.isArray(parsed.pi)
      ? parsed.pi.filter((x: unknown): x is number => typeof x === 'number' && x >= 0 && x < 5)
      : [...DEFAULT_PEANUT_ITEM_INDICES];

    const kitchenRules: KitchenRuleId[] = Array.isArray(parsed.k)
      ? parsed.k.filter((x: unknown): x is KitchenRuleId =>
          typeof x === 'string' && (KITCHEN_RULE_IDS as readonly string[]).includes(x)
        )
      : ['clean_surfaces', 'separate_utensils', 'separate_oil', 'check_sauces'];

    const customNuts: string[] = Array.isArray(parsed.cn)
      ? parsed.cn.filter((x: unknown): x is string => typeof x === 'string' && x.trim().length > 0).slice(0, 12)
      : [];

    const customTags: string[] = Array.isArray(parsed.c)
      ? parsed.c.filter((x: unknown): x is string => typeof x === 'string' && x.trim().length > 0).slice(0, 16)
      : [];

    const showUmbrellaDetails: Partial<Record<UmbrellaTagAllergenId, boolean>> = {};
    const umbrellaItems: Partial<Record<UmbrellaTagAllergenId, number[]>> = {};
    const customUmbrellaItems: Partial<Record<UmbrellaTagAllergenId, string[]>> = {};
    if (parsed.ud && typeof parsed.ud === 'object') {
      for (const id of Object.keys(UMBRELLA_TAG_ALLERGEN_SPECIES) as UmbrellaTagAllergenId[]) {
        if (parsed.ud[id] === true || parsed.ud[id] === 1) {
          showUmbrellaDetails[id] = true;
          const allowed = UMBRELLA_TAG_ALLERGEN_SPECIES[id] as readonly number[];
          const rawList = parsed.ui?.[id];
          const valid = Array.isArray(rawList)
            ? rawList.filter((x: unknown): x is number => typeof x === 'number' && allowed.includes(x))
            : [];
          umbrellaItems[id] = valid.length ? valid : [...allowed];
          const rawCustom = parsed.cu?.[id];
          if (Array.isArray(rawCustom)) {
            const validCustom = rawCustom
              .filter((x: unknown): x is string => typeof x === 'string' && x.trim().length > 0)
              .slice(0, 12);
            if (validCustom.length) customUmbrellaItems[id] = validCustom;
          }
        }
      }
    }

    return {
      targetLang: validLang(parsed.t),
      bilingual: parsed.b === 1 || parsed.b === true,
      referenceLang: validLang(parsed.r),
      includeQr: parsed.q === 1 || parsed.q === true,
      userName: typeof parsed.u === 'string' ? parsed.u.slice(0, 60) : '',
      severity: validSev,
      allergens,
      treeNuts: treeNuts.length ? treeNuts : ['walnut'],
      customNuts,
      showTreeNutDetails: parsed.nt === 1 || parsed.nt === true,
      showUmbrellaDetails,
      umbrellaItems,
      customUmbrellaItems,
      peanutItems: peanutItems.length ? peanutItems : [0],
      showPeanutDetails: parsed.pt === 1 || parsed.pt === true,
      showHiddenSources: parsed.hs === 1 || parsed.hs === true,
      kitchenRules,
      customTags,
      emergencyInfo: typeof parsed.e === 'string' ? parsed.e.slice(0, 140) : '',
      epipenInfo: typeof parsed.ep === 'string' ? parsed.ep.slice(0, 140) : '',
      personalNote: typeof parsed.p === 'string' ? parsed.p.slice(0, 260) : '',
    };
  } catch {
    return null;
  }
}

export function buildDigitalCardUrl(config: CardConfig, origin?: string): string {
  const base =
    origin || (typeof window !== 'undefined' ? window.location.origin : 'https://myallergycard.app');
  return `${base}/card/#card=${encodeCardState(config)}`;
}

/**
 * Extracts a callable telephone number from freeform emergency info text.
 */
export function extractPhoneNumber(text: string): string | null {
  if (!text) return null;
  const match = text.match(/(?:\+?\d[\d\s().-]{6,}\d)/);
  if (!match) return null;
  const raw = match[0].trim();
  const cleaned = raw.replace(/[^\d+]/g, '');
  return cleaned.length >= 7 ? cleaned : null;
}

export function loadSavedCards(): SavedCardPreset[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCardPreset(name: string, config: CardConfig): SavedCardPreset[] {
  const existing = loadSavedCards();
  const preset: SavedCardPreset = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name: name.trim().slice(0, 48) || 'My Allergy Card',
    updatedAt: Date.now(),
    config,
  };
  const updated = [preset, ...existing].slice(0, 15);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors
  }
  return updated;
}

export function deleteCardPreset(id: string): SavedCardPreset[] {
  const updated = loadSavedCards().filter((item) => item.id !== id);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors
  }
  return updated;
}
