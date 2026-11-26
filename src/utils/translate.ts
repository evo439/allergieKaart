import { siteConfig } from '../config/site';
import { lookupExtraTerm } from '../data/extra-nuts-dict';
import type { CardLanguageCode } from '../data/languages';

export interface TranslationResult {
  text: string;
  source: 'dictionary' | 'proxy' | 'original';
}

const memoryCache = new Map<string, string>();

/**
 * Translates a custom nut or allergen term into the target card language:
 * 1. Instant verified built-in dictionary lookup (works 100% offline).
 * 2. Optional Cloudflare Worker proxy (DeepL Free) when PUBLIC_TRANSLATE_API_URL is configured.
 * 3. Safe fallback returning the user's original text if offline or proxy not configured.
 */
export async function translateCustomTerm(
  rawText: string,
  sourceLang: CardLanguageCode,
  targetLang: CardLanguageCode
): Promise<TranslationResult> {
  const cleaned = rawText.trim();
  if (!cleaned) {
    return { text: cleaned, source: 'original' };
  }

  // 1. Verified built-in dictionary first
  const dictHit = lookupExtraTerm(cleaned, targetLang);
  if (dictHit) {
    return { text: dictHit, source: 'dictionary' };
  }

  // 2. Check in-memory session cache
  const cacheKey = `${sourceLang}:${targetLang}:${cleaned.toLowerCase()}`;
  const cached = memoryCache.get(cacheKey);
  if (cached) {
    return { text: cached, source: 'proxy' };
  }

  // 3. Call configured Cloudflare Worker proxy (Option B)
  const endpoint = siteConfig.translationProxyUrl;
  if (!endpoint) {
    return { text: cleaned, source: 'original' };
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text: cleaned.slice(0, 260),
        sourceLang,
        targetLang,
      }),
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (!res.ok) {
      return { text: cleaned, source: 'original' };
    }
    const data = (await res.json()) as { translatedText?: string };
    const translated = typeof data.translatedText === 'string' ? data.translatedText.trim() : '';
    if (translated) {
      memoryCache.set(cacheKey, translated);
      return { text: translated, source: 'proxy' };
    }
  } catch {
    // Network offline, aborted, or proxy unavailable — keep original text safely
  }

  return { text: cleaned, source: 'original' };
}
