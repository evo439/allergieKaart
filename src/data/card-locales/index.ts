import type { CardLanguageCode } from '../languages';
import type { CardLocale } from './types';
import { en } from './en';

const loaders: Record<CardLanguageCode, () => Promise<CardLocale>> = {
  en: async () => en,
  nl: () => import('./nl').then((m) => m.nl),
  de: () => import('./de').then((m) => m.de),
  fr: () => import('./fr').then((m) => m.fr),
  es: () => import('./es').then((m) => m.es),
  it: () => import('./it').then((m) => m.it),
  pt: () => import('./pt').then((m) => m.pt),
  pl: () => import('./pl').then((m) => m.pl),
  tr: () => import('./tr').then((m) => m.tr),
  el: () => import('./el').then((m) => m.el),
  ja: () => import('./ja').then((m) => m.ja),
  zh: () => import('./zh').then((m) => m.zh),
  'zh-TW': () => import('./zh-TW').then((m) => m.zhTW),
  ko: () => import('./ko').then((m) => m.ko),
  th: () => import('./th').then((m) => m.th),
  vi: () => import('./vi').then((m) => m.vi),
  id: () => import('./id').then((m) => m.id),
  hi: () => import('./hi').then((m) => m.hi),
  ar: () => import('./ar').then((m) => m.ar),
  he: () => import('./he').then((m) => m.he),
  sv: () => import('./sv').then((m) => m.sv),
  da: () => import('./da').then((m) => m.da),
  no: () => import('./no').then((m) => m.no),
  cs: () => import('./cs').then((m) => m.cs),
  hu: () => import('./hu').then((m) => m.hu),
  ro: () => import('./ro').then((m) => m.ro),
  hr: () => import('./hr').then((m) => m.hr),
  bg: () => import('./bg').then((m) => m.bg),
};

const cache = new Map<CardLanguageCode, CardLocale>([['en', en]]);

export function seedCardLocale(code: CardLanguageCode, locale: CardLocale): void {
  if (!cache.has(code)) {
    cache.set(code, locale);
  }
}

export async function loadCardLocale(code: CardLanguageCode): Promise<CardLocale> {
  const cached = cache.get(code);
  if (cached) return cached;
  const loader = loaders[code] || loaders.en;
  const locale = await loader();
  cache.set(code, locale);
  return locale;
}

export { en };
export type { CardLocale };
