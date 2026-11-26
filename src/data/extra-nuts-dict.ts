import type { CardLanguageCode } from './languages';

interface ExtraTermEntry {
  aliases: string[];
  translations: Record<CardLanguageCode, string>;
}

/**
 * Verified instant offline dictionary for common extra nuts and custom food items
 * across all 28 supported card languages. Checked before calling any translation proxy.
 */
const EXTRA_NUTS_DICT: ExtraTermEntry[] = [
  {
    aliases: ['chestnut', 'chestnuts', 'kastanje', 'tamme kastanje', 'kastanjes', 'maronen', 'esskastanie', 'châtaigne', 'marron', 'castaña', 'castagna'],
    translations: {
      en: 'Chestnut', nl: 'Kastanje', de: 'Esskastanie (Marone)', fr: 'Châtaigne', es: 'Castaña', it: 'Castagna',
      pt: 'Castanha', pl: 'Kasztan jadalny', tr: 'Kestane', el: 'Κάστανο', ja: '栗 (クリ)', zh: '板栗',
      'zh-TW': '板栗', ko: '밤', th: 'เกาลัด', vi: 'Hạt dẻ', id: 'Kastanye', hi: 'चेस्टनट',
      ar: 'كستناء', he: 'ערמונים', sv: 'Kastanj', da: 'Kastanje', no: 'Kastanje', cs: 'Jedlý kaštan',
      hu: 'Gesztenye', ro: 'Castană', hr: 'Kesten', bg: 'Кестен',
    },
  },
  {
    aliases: ['shea nut', 'shea', 'sheanoot', 'karite', 'karité', 'nuez de karité', 'noce di karité'],
    translations: {
      en: 'Shea nut', nl: 'Sheanoot', de: 'Sheanuss', fr: 'Noix de karité', es: 'Nuez de karité', it: 'Noce di karité',
      pt: 'Noz de karité', pl: 'Orzech shea', tr: 'Shea cevizi', el: 'Καρύδι καριτέ', ja: 'シアナッツ', zh: '乳木果',
      'zh-TW': '乳木果', ko: '시어넛', th: 'เชียนัท', vi: 'Hạt mỡ (Shea)', id: 'Kacang shea', hi: 'शिया नट',
      ar: 'جوز الشيا', he: 'אגוז שיאה', sv: 'Sheanöt', da: 'Sheanød', no: 'Sheanøtt', cs: 'Bambucký ořech',
      hu: 'Shea dió', ro: 'Nucă de shea', hr: 'Shea orah', bg: 'Ядка ший',
    },
  },
  {
    aliases: ['kola nut', 'cola nut', 'kolanoot', 'kolanuss', 'noix de kola', 'nuez de cola', 'noce di cola'],
    translations: {
      en: 'Kola nut', nl: 'Kolanoot', de: 'Kolanuss', fr: 'Noix de kola', es: 'Nuez de cola', it: 'Noce di cola',
      pt: 'Noz de cola', pl: 'Orzech kola', tr: 'Kola cevizi', el: 'Καρύδι κόλα', ja: 'コーラナッツ', zh: '可乐果',
      'zh-TW': '可樂果', ko: '콜라넛', th: 'โคล่านัท', vi: 'Hạt cô-la', id: 'Kacang kola', hi: 'कोला नट',
      ar: 'جوز الكولا', he: 'אגוז קולה', sv: 'Kolanöt', da: 'Kolanød', no: 'Kolanøtt', cs: 'Kolový ořech',
      hu: 'Kóladió', ro: 'Nucă de cola', hr: 'Kola orah', bg: 'Ядка кола',
    },
  },
  {
    aliases: ['pili nut', 'pilinoot', 'pilinuss', 'noix de pili', 'nuez de pili', 'noce di pili'],
    translations: {
      en: 'Pili nut', nl: 'Pilinoot', de: 'Pilinuss', fr: 'Noix de pili', es: 'Nuez de pili', it: 'Noce di pili',
      pt: 'Noz de pili', pl: 'Orzech pili', tr: 'Pili cevizi', el: 'Καρύδι πίλι', ja: 'ピリナッツ', zh: '霹雳果',
      'zh-TW': '霹靂果', ko: '필리넛', th: 'พิลินัท', vi: 'Hạt pili', id: 'Kacang pili', hi: 'पिली नट',
      ar: 'جوز البيلي', he: 'אגוז פילי', sv: 'Pilinöt', da: 'Pilinød', no: 'Pilinøtt', cs: 'Pili ořech',
      hu: 'Pili dió', ro: 'Nucă pili', hr: 'Pili orah', bg: 'Ядка пили',
    },
  },
  {
    aliases: ['ginkgo nut', 'ginkgo', 'ginkgonoot', 'ginkgonuss', 'noix de ginkgo', 'nuez de ginkgo', 'ginkgo biloba'],
    translations: {
      en: 'Ginkgo nut', nl: 'Ginkgonoot', de: 'Ginkgonuss', fr: 'Noix de ginkgo', es: 'Nuez de ginkgo', it: 'Noce di ginkgo',
      pt: 'Noz de ginkgo', pl: 'Orzech miłorzębu', tr: 'Ginkgo cevizi', el: 'Καρύδι γκίνγκο', ja: '銀杏 (ぎんなん)', zh: '白果 (银杏)',
      'zh-TW': '白果 (銀杏)', ko: '은행', th: 'แปะก๊วย', vi: 'Hạt bạch quả', id: 'Kacang ginkgo', hi: 'जिन्कगो नट',
      ar: 'جوز الجنكة', he: 'אגוז גינקגו', sv: 'Ginkgonöt', da: 'Ginkgonød', no: 'Ginkgonøtt', cs: 'Ořech jinanu',
      hu: 'Ginkgo dió', ro: 'Nucă de ginkgo', hr: 'Ginkgo orah', bg: 'Ядка гинко',
    },
  },
  {
    aliases: ['tiger nut', 'tigernut', 'aardamandel', 'tijgernoot', 'erdmandel', 'souchet', 'chufa', 'zigolo dolce'],
    translations: {
      en: 'Tiger nut', nl: 'Aardamandel (Tijgernoot)', de: 'Erdmandel', fr: 'Souchet', es: 'Chufa', it: 'Zigolo dolce (Chufa)',
      pt: 'Chufa', pl: 'Migdał ziemny', tr: 'Yer bademi', el: 'Κύπερος (Τσούφα)', ja: 'タイガーナッツ', zh: '油莎豆',
      'zh-TW': '油莎豆', ko: '타이거넛', th: 'ไทเกอร์นัท', vi: 'Hạt hổ', id: 'Kacang macan', hi: 'टाइगर नट',
      ar: 'حب العزيز', he: 'אגוז נמר', sv: 'Jordmandel', da: 'Jordmandel', no: 'Jordmandel', cs: 'Šáchor (Tygří ořech)',
      hu: 'Földimandula', ro: 'Migdală de pământ', hr: 'Tigrasti orah', bg: 'Тигров орех',
    },
  },
  {
    aliases: ['nutmeg', 'nootmuskaat', 'muskatnuss', 'noix de muscade', 'muscade', 'nuez moscada', 'noce moscata'],
    translations: {
      en: 'Nutmeg', nl: 'Nootmuskaat', de: 'Muskatnuss', fr: 'Noix de muscade', es: 'Nuez moscada', it: 'Noce moscata',
      pt: 'Noz-moscada', pl: 'Gałka muszkatołowa', tr: 'Muskat', el: 'Μοσχοκάρυδο', ja: 'ナツメグ', zh: '肉豆蔻',
      'zh-TW': '肉豆蔻', ko: '육두구', th: 'ลูกจันทน์เทศ', vi: 'Nhục đậu khấu', id: 'Pala', hi: 'जायफल',
      ar: 'جوزة الطيب', he: 'אגוז מוסקט', sv: 'Muskotnöt', da: 'Muskatnød', no: 'Muskatnøtt', cs: 'Muškátový oříšek',
      hu: 'Szerecsendió', ro: 'Nucșoară', hr: 'Muškatni oraščić', bg: 'Индийско орехче',
    },
  },
  {
    aliases: ['beechnut', 'beech nut', 'beukennoot', 'beukennootje', 'buchecker', 'faîne', 'hayuco', 'faggiola'],
    translations: {
      en: 'Beechnut', nl: 'Beukennootje', de: 'Buchecker', fr: 'Faîne', es: 'Hayuco', it: 'Faggiola',
      pt: 'Fruto de faia', pl: 'Bukiew', tr: 'Kayın yemişi', el: 'Καρπός οξιάς', ja: 'ブナの実', zh: '山毛榉坚果',
      'zh-TW': '山毛櫸堅果', ko: '너도밤나무 열매', th: 'ลูกบีช', vi: 'Hạt sồi', id: 'Kacang beech', hi: 'बीच नट',
      ar: 'جوز الزان', he: 'אגוז אשור', sv: 'Bokollon', da: 'Bog', no: 'Bøkenøtt', cs: 'Bukvice',
      hu: 'Bükkmakk', ro: 'Jir', hr: 'Bukvica', bg: 'Буков жълъд',
    },
  },
  {
    aliases: ['hickory nut', 'hickory', 'hickorynoot', 'hickorynuss', 'noix de caryer', 'nuez de nogal americano'],
    translations: {
      en: 'Hickory nut', nl: 'Hickorynoot', de: 'Hickorynuss', fr: 'Noix de caryer', es: 'Nuez de hickory', it: 'Noce di hickory',
      pt: 'Noz de nogueira', pl: 'Orzech hikory', tr: 'Hikori cevizi', el: 'Καρύδι χίκορι', ja: 'ヒッコリーナッツ', zh: '山核桃',
      'zh-TW': '山核桃', ko: '히코리넛', th: 'ฮิคโครี่นัท', vi: 'Hạt hickory', id: 'Kacang hickory', hi: 'हिकरी नट',
      ar: 'جوز الهيكوري', he: 'אגוז היקורי', sv: 'Hickorynöt', da: 'Hickorynød', no: 'Hickorynøtt', cs: 'Ořech ořechovce',
      hu: 'Hikori dió', ro: 'Nucă hickory', hr: 'Hikori orah', bg: 'Ядка хикори',
    },
  },
];

export function lookupExtraTerm(
  input: string,
  targetLang: CardLanguageCode
): string | null {
  const normalized = input.trim().toLowerCase();
  if (!normalized) return null;
  for (const entry of EXTRA_NUTS_DICT) {
    if (
      entry.aliases.includes(normalized) ||
      Object.values(entry.translations).some((v) => v.toLowerCase() === normalized)
    ) {
      return entry.translations[targetLang] || null;
    }
  }
  return null;
}
