export const LANGUAGES = [
  { code: 'nl', name: 'Nederlands', flag: '🇳🇱', country: 'NL', title: 'Nederlands' },
  { code: 'en', name: 'English', flag: '🇬🇧', country: 'GB', title: 'English' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪', country: 'DE', title: 'Deutsch' },
  { code: 'fr', name: 'Français', flag: '🇫🇷', country: 'FR', title: 'Français' },
  { code: 'es', name: 'Español', flag: '🇪🇸', country: 'ES', title: 'Español' },
  { code: 'it', name: 'Italiano', flag: '🇮🇹', country: 'IT', title: 'Italiano' },
  { code: 'th', name: 'Thai', flag: '🇹🇭', country: 'TH', title: 'ไทย' },
  { code: 'jp', name: 'Japanese', flag: '🇯🇵', country: 'JP', title: '日本語' },
  { code: 'cn', name: 'Chinese', flag: '🇨🇳', country: 'CN', title: '中文' },
  { code: 'pt', name: 'Português', flag: '🇵🇹', country: 'PT', title: 'Português' },
  { code: 'el', name: 'Greek', flag: '🇬🇷', country: 'GR', title: 'Ελληνικά' },
  { code: 'tr', name: 'Türkçe', flag: '🇹🇷', country: 'TR', title: 'Türkçe' },
  { code: 'pl', name: 'Polski', flag: '🇵🇱', country: 'PL', title: 'Polski' },
  { code: 'hr', name: 'Hrvatski', flag: '🇭🇷', country: 'HR', title: 'Hrvatski' },
  { code: 'cs', name: 'Čeština', flag: '🇨🇿', country: 'CZ', title: 'Čeština' },
  { code: 'hu', name: 'Magyar', flag: '🇭🇺', country: 'HU', title: 'Magyar' },
  { code: 'ar', name: 'Arabic', flag: '🇸🇦', country: 'SA', title: 'العربية' },
  { code: 'bg', name: 'Bulgarian', flag: '🇧🇬', country: 'BG', title: 'Български' },
  { code: 'ro', name: 'Romanian', flag: '🇷🇴', country: 'RO', title: 'Română' },
  { code: 'vi', name: 'Vietnamese', flag: '🇻🇳', country: 'VN', title: 'Tiếng Việt' },
  { code: 'id', name: 'Indonesian', flag: '🇮🇩', country: 'ID', title: 'Bahasa Indonesia' },
  { code: 'hi', name: 'Hindi', flag: '🇮🇳', country: 'IN', title: 'हिन्दी' },
  { code: 'sr', name: 'Serbian', flag: '🇷🇸', country: 'RS', title: 'Srpski' },
  { code: 'sq', name: 'Albanian', flag: '🇦🇱', country: 'AL', title: 'Shqip' }
];

export const getLanguageByCode = (code) => {
  return LANGUAGES.find(l => l.code === code) || LANGUAGES[0];
};
