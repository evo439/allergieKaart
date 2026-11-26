import type { UiLocaleCode } from '../languages';
import type { UiLocale } from './types';
import { en } from './en';
import { nl } from './nl';
import { de } from './de';
import { fr } from './fr';
import { es } from './es';
import { it } from './it';

export const UI_DICTIONARIES: Record<UiLocaleCode, UiLocale> = {
  en,
  nl,
  de,
  fr,
  es,
  it,
};

export function getUiLocale(code: string): UiLocale {
  return UI_DICTIONARIES[(code as UiLocaleCode)] || en;
}

export type { UiLocale };
