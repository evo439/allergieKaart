import type { UiLocaleCode } from './languages';
import type { GuideArticle } from './guides-types';
import { GUIDES_EN } from './guides-en';
import { GUIDES_NL } from './guides-nl';
import { GUIDES_DE } from './guides-de';
import { GUIDES_FR } from './guides-fr';
import { GUIDES_ES } from './guides-es';
import { GUIDES_IT } from './guides-it';

const GUIDES_BY_LOCALE: Record<UiLocaleCode, GuideArticle[]> = {
  en: GUIDES_EN,
  nl: GUIDES_NL,
  de: GUIDES_DE,
  fr: GUIDES_FR,
  es: GUIDES_ES,
  it: GUIDES_IT,
};

export function getGuides(lang: UiLocaleCode): GuideArticle[] {
  return GUIDES_BY_LOCALE[lang] || GUIDES_EN;
}

export function getGuidesHubPath(lang: UiLocaleCode): string {
  return lang === 'en' ? '/guides/' : `/${lang}/guides/`;
}
