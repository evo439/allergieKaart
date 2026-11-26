export const UI_LOCALES = ['en', 'nl', 'de', 'fr', 'es', 'it'] as const;
export type UiLocaleCode = (typeof UI_LOCALES)[number];

export interface CardLanguage {
  code: CardLanguageCode;
  slug: string;
  nameEn: string;
  nativeName: string;
  countryCode: string;
  dir: 'ltr' | 'rtl';
  popular?: boolean;
  fontSpec?: {
    family: string;
    googleParam: string;
    scriptClass: string;
  };
}

export const CARD_LANGUAGE_CODES = [
  'en',
  'nl',
  'de',
  'fr',
  'es',
  'it',
  'pt',
  'pl',
  'tr',
  'el',
  'ja',
  'zh',
  'zh-TW',
  'ko',
  'th',
  'vi',
  'id',
  'hi',
  'ar',
  'he',
  'sv',
  'da',
  'no',
  'cs',
  'hu',
  'ro',
  'hr',
  'bg',
] as const;

export type CardLanguageCode = (typeof CARD_LANGUAGE_CODES)[number];

export const CARD_LANGUAGES: CardLanguage[] = [
  { code: 'en', slug: 'english-allergy-card', nameEn: 'English', nativeName: 'English', countryCode: 'GB', dir: 'ltr', popular: true },
  { code: 'nl', slug: 'dutch-allergy-card', nameEn: 'Dutch', nativeName: 'Nederlands', countryCode: 'NL', dir: 'ltr', popular: true },
  { code: 'de', slug: 'german-allergy-card', nameEn: 'German', nativeName: 'Deutsch', countryCode: 'DE', dir: 'ltr', popular: true },
  { code: 'fr', slug: 'french-allergy-card', nameEn: 'French', nativeName: 'Français', countryCode: 'FR', dir: 'ltr', popular: true },
  { code: 'es', slug: 'spanish-allergy-card', nameEn: 'Spanish', nativeName: 'Español', countryCode: 'ES', dir: 'ltr', popular: true },
  { code: 'it', slug: 'italian-allergy-card', nameEn: 'Italian', nativeName: 'Italiano', countryCode: 'IT', dir: 'ltr', popular: true },
  { code: 'pt', slug: 'portuguese-allergy-card', nameEn: 'Portuguese', nativeName: 'Português', countryCode: 'PT', dir: 'ltr', popular: true },
  { code: 'pl', slug: 'polish-allergy-card', nameEn: 'Polish', nativeName: 'Polski', countryCode: 'PL', dir: 'ltr' },
  { code: 'tr', slug: 'turkish-allergy-card', nameEn: 'Turkish', nativeName: 'Türkçe', countryCode: 'TR', dir: 'ltr', popular: true },
  { code: 'el', slug: 'greek-allergy-card', nameEn: 'Greek', nativeName: 'Ελληνικά', countryCode: 'GR', dir: 'ltr', popular: true },
  {
    code: 'ja',
    slug: 'japanese-allergy-card',
    nameEn: 'Japanese',
    nativeName: '日本語',
    countryCode: 'JP',
    dir: 'ltr',
    popular: true,
    fontSpec: { family: 'Noto Sans JP', googleParam: 'Noto+Sans+JP:wght@400;600;700;800', scriptClass: 'card-script-ja' },
  },
  {
    code: 'zh',
    slug: 'chinese-simplified-allergy-card',
    nameEn: 'Chinese (Simplified)',
    nativeName: '简体中文',
    countryCode: 'CN',
    dir: 'ltr',
    fontSpec: { family: 'Noto Sans SC', googleParam: 'Noto+Sans+SC:wght@400;600;700;800', scriptClass: 'card-script-zh' },
  },
  {
    code: 'zh-TW',
    slug: 'chinese-traditional-allergy-card',
    nameEn: 'Chinese (Traditional)',
    nativeName: '繁體中文',
    countryCode: 'TW',
    dir: 'ltr',
    fontSpec: { family: 'Noto Sans TC', googleParam: 'Noto+Sans+TC:wght@400;600;700;800', scriptClass: 'card-script-zh-TW' },
  },
  {
    code: 'ko',
    slug: 'korean-allergy-card',
    nameEn: 'Korean',
    nativeName: '한국어',
    countryCode: 'KR',
    dir: 'ltr',
    fontSpec: { family: 'Noto Sans KR', googleParam: 'Noto+Sans+KR:wght@400;600;700;800', scriptClass: 'card-script-ko' },
  },
  {
    code: 'th',
    slug: 'thai-allergy-card',
    nameEn: 'Thai',
    nativeName: 'ไทย',
    countryCode: 'TH',
    dir: 'ltr',
    popular: true,
    fontSpec: { family: 'Noto Sans Thai', googleParam: 'Noto+Sans+Thai:wght@400;600;700;800', scriptClass: 'card-script-th' },
  },
  { code: 'vi', slug: 'vietnamese-allergy-card', nameEn: 'Vietnamese', nativeName: 'Tiếng Việt', countryCode: 'VN', dir: 'ltr' },
  { code: 'id', slug: 'indonesian-allergy-card', nameEn: 'Indonesian', nativeName: 'Bahasa Indonesia', countryCode: 'ID', dir: 'ltr' },
  {
    code: 'hi',
    slug: 'hindi-allergy-card',
    nameEn: 'Hindi',
    nativeName: 'हिन्दी',
    countryCode: 'IN',
    dir: 'ltr',
    fontSpec: { family: 'Noto Sans Devanagari', googleParam: 'Noto+Sans+Devanagari:wght@400;600;700;800', scriptClass: 'card-script-hi' },
  },
  {
    code: 'ar',
    slug: 'arabic-allergy-card',
    nameEn: 'Arabic',
    nativeName: 'العربية',
    countryCode: 'SA',
    dir: 'rtl',
    popular: true,
    fontSpec: { family: 'Noto Sans Arabic', googleParam: 'Noto+Sans+Arabic:wght@400;600;700;800', scriptClass: 'card-script-ar' },
  },
  {
    code: 'he',
    slug: 'hebrew-allergy-card',
    nameEn: 'Hebrew',
    nativeName: 'עברית',
    countryCode: 'IL',
    dir: 'rtl',
    fontSpec: { family: 'Noto Sans Hebrew', googleParam: 'Noto+Sans+Hebrew:wght@400;600;700;800', scriptClass: 'card-script-he' },
  },
  { code: 'sv', slug: 'swedish-allergy-card', nameEn: 'Swedish', nativeName: 'Svenska', countryCode: 'SE', dir: 'ltr' },
  { code: 'da', slug: 'danish-allergy-card', nameEn: 'Danish', nativeName: 'Dansk', countryCode: 'DK', dir: 'ltr' },
  { code: 'no', slug: 'norwegian-allergy-card', nameEn: 'Norwegian', nativeName: 'Norsk', countryCode: 'NO', dir: 'ltr' },
  { code: 'cs', slug: 'czech-allergy-card', nameEn: 'Czech', nativeName: 'Čeština', countryCode: 'CZ', dir: 'ltr' },
  { code: 'hu', slug: 'hungarian-allergy-card', nameEn: 'Hungarian', nativeName: 'Magyar', countryCode: 'HU', dir: 'ltr' },
  { code: 'ro', slug: 'romanian-allergy-card', nameEn: 'Romanian', nativeName: 'Română', countryCode: 'RO', dir: 'ltr' },
  { code: 'hr', slug: 'croatian-allergy-card', nameEn: 'Croatian', nativeName: 'Hrvatski', countryCode: 'HR', dir: 'ltr' },
  { code: 'bg', slug: 'bulgarian-allergy-card', nameEn: 'Bulgarian', nativeName: 'Български', countryCode: 'BG', dir: 'ltr' },
];

export const TOP_TRAVEL_LANGUAGE_SLUGS = CARD_LANGUAGES.filter((l) => l.popular).map((l) => l.slug);

export function getCardLanguage(code: string): CardLanguage {
  return CARD_LANGUAGES.find((l) => l.code === code) || CARD_LANGUAGES[0];
}

export function getCardLanguageBySlug(slug: string): CardLanguage | undefined {
  return CARD_LANGUAGES.find((l) => l.slug === slug);
}

export function isUiLocale(code: string): code is UiLocaleCode {
  return (UI_LOCALES as readonly string[]).includes(code);
}
