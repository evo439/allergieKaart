import { getCardLanguage } from '../data/languages';

const loadedFontParams = new Set<string>();

/**
 * Loads non-Latin Google Fonts on demand when a script such as Arabic, Hebrew,
 * Japanese, Chinese, Korean, Thai, or Hindi is selected for the card.
 */
export async function ensureCardFontsReady(langCodes: string[]): Promise<void> {
  if (typeof document === 'undefined') return;

  const promises: Promise<void>[] = [];

  for (const code of langCodes) {
    const lang = getCardLanguage(code);
    const spec = lang.fontSpec;
    if (!spec) continue;

    if (!loadedFontParams.has(spec.googleParam)) {
      loadedFontParams.add(spec.googleParam);
      const href = `https://fonts.googleapis.com/css2?family=${spec.googleParam}&display=swap`;
      const existing = document.querySelector(`link[href="${href}"]`);
      if (!existing) {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = href;
        link.crossOrigin = 'anonymous';
        const loadPromise = new Promise<void>((resolve) => {
          link.addEventListener('load', () => resolve(), { once: true });
          link.addEventListener('error', () => resolve(), { once: true });
          setTimeout(resolve, 2500);
        });
        promises.push(loadPromise);
        document.head.appendChild(link);
      }
    }
  }

  if (promises.length > 0) {
    await Promise.all(promises);
  }

  if ('fonts' in document) {
    try {
      await Promise.race([
        document.fonts.ready,
        new Promise((resolve) => setTimeout(resolve, 1500)),
      ]);
    } catch {
      // Proceed gracefully
    }
  }
}
