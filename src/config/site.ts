export const siteConfig = {
  brandName: 'MyAllergyCard',
  tagline: 'Free Multi-Language Food Allergy Cards for Safe Travel & Dining',
  domain: (import.meta.env.PUBLIC_SITE_URL as string | undefined) || 'https://myallergycard.app',
  contactEmail: 'hello@myallergycard.app',
  defaultOgImage: '/og-default.svg',
  translationProxyUrl: (import.meta.env.PUBLIC_TRANSLATE_API_URL as string | undefined) || '',
  monetization: {
    adsensePublisherId: (import.meta.env.PUBLIC_ADSENSE_ID as string | undefined) || '',
    ga4MeasurementId: (import.meta.env.PUBLIC_GA4_ID as string | undefined) || '',
    showAdPlaceholders:
      (import.meta.env.PUBLIC_SHOW_AD_PLACEHOLDERS as string | undefined) !== 'false',
    slots: {
      leaderboard: (import.meta.env.PUBLIC_AD_SLOT_LEADERBOARD as string | undefined) || '',
      rectangle: (import.meta.env.PUBLIC_AD_SLOT_RECTANGLE as string | undefined) || '',
      inArticle: (import.meta.env.PUBLIC_AD_SLOT_IN_ARTICLE as string | undefined) || '',
    },
  },
} as const;
