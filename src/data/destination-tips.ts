import type { CardLanguageCode } from './languages';

export interface DestinationTips {
  regionSummary: string;
  hiddenAllergens: string[];
  diningTip: string;
}

export const DESTINATION_TIPS: Record<CardLanguageCode, DestinationTips> = {
  en: {
    regionSummary: 'In English-speaking countries, allergen labeling is widely regulated, yet shared fryers, bakery cross-contact, and compound sauces remain frequent hazards.',
    hiddenAllergens: ['Peanut or nut oils in gourmet fries and desserts', 'Worcestershire sauce (fish/anchovies) in dressings and burgers', 'Milk or butter finishes on grilled steaks and vegetables', 'Sesame flour and seeds in burger buns and hummus'],
    diningTip: 'Ask your server to confirm with the kitchen manager directly and check whether fries share oil with breaded items.',
  },
  nl: {
    regionSummary: 'In Nederland en Vlaanderen geldt de EU-14 allergenenwetgeving, maar snackbars, bakkerijen en Aziatische restaurants werken vaak met gedeelde olie en sauzen.',
    hiddenAllergens: ['Pindaolie of arachideolie in friet en wokgerechten', 'Lupinemeel in broodjes, pannenkoeken en vegetarische snacks', 'Selderijzout en bouillonblokjes in soepen en stamppot', 'Melk of ei in paneermeel van kroketten en bitterballen'],
    diningTip: 'Vraag specifiek of er aparte frituurolie en een schone bakplaat gebruikt kunnen worden.',
  },
  de: {
    regionSummary: 'In Deutschland, Österreich und der Schweiz sind die 14 Hauptallergene kennzeichnungspflichtig, aber Bäckereien und Biergärten bergen versteckte Risiken.',
    hiddenAllergens: ['Haselnüsse und Mandeln in Kuchen, Schokolade und Müsli', 'Sellerie in Bratensoßen, Suppen und Würzmischungen', 'Sulfite in Wein, Essig, Trockenfrüchten und Kartoffelprodukten', 'Milch oder Ei in Spätzle, Knödeln und Panade'],
    diningTip: 'Bitten Sie die Bedienung, die Allergenkarte vorzulegen und direkt mit dem Küchenchef Rücksprache zu halten.',
  },
  fr: {
    regionSummary: 'La cuisine française utilise abondamment le beurre, la crème, les fruits à coque en pâtisserie, ainsi que les sulfites et les crustacés dans les sauces.',
    hiddenAllergens: ['Beurre et crème fraîche dans presque toutes les sauces chaudes', 'Poudre d’amande et noisette dans les pâtisseries et macarons', 'Œuf et moutarde dans les vinaigrettes et mayonnaises maison', 'Poisson ou crustacés dans les fumets, bisques et soupes'],
    diningTip: 'Précisez bien si le beurre de cuisson est interdit et demandez une cuisson à l’huile d’olive dans une poêle propre.',
  },
  es: {
    regionSummary: 'En España y Latinoamérica, las tapas, paellas y salsas tradicionales suelen mezclar frutos secos, mariscos y harina de trigo.',
    hiddenAllergens: ['Almendras y avellanas molidas en salsas romesco, picadas y turrones', 'Caldo de pescado o marisco en arroces y paellas de verduras', 'Huevo y leche en rebozados, croquetas y alioli tradicional', 'Sulfito y ajo en embutidos y adobos'],
    diningTip: 'Confirme siempre la base del caldo y pida que preparen su plato aparte para evitar contaminación cruzada en la plancha.',
  },
  it: {
    regionSummary: 'In Italia il glutine, i latticini e la frutta a guscio sono presenti in molti piatti classici, ma i ristoranti italiani sono molto attenti alle allergie se avvisati per tempo.',
    hiddenAllergens: ['Pinoli, noci e mandorle nel pesto, dolci e insalate', 'Formaggio grattugiato (latte) aggiunto prima di servire', 'Uovo nella pasta fresca e nei ripieni', 'Farina di grano usata per infarinare carne e pesce'],
    diningTip: 'Chiedete pasta cotta in acqua pulita e in una pentola separata, senza aggiunta finale di formaggio o burro.',
  },
  pt: {
    regionSummary: 'Em Portugal e no Brasil, o marisco, o peixe (bacalhau), o amendoim e o leite condensado aparecem em muitos pratos e sobremesas regionais.',
    hiddenAllergens: ['Farinha de trigo e ovo em pastéis, salgados e panados', 'Camarão seco, azeite de dendê e amendoim na cozinha brasileira', 'Amêndoas e pinhões em doces conventuais portugueses', 'Caldos de peixe ou marisco em arrozes e cataplanas'],
    diningTip: 'Peça para verificar o caldo de base dos arrozes e confirme se há frutos secos nas sobremesas.',
  },
  pl: {
    regionSummary: 'W Polsce tradycyjne zupy, sosy i wypieki często zawierają śmietanę, mąkę pszenną, seler oraz jajka.',
    hiddenAllergens: ['Śmietana (mleko) zabielająca zupy i sosy', 'Seler korzeniowy w wywarach i bulionach warzywnych', 'Bułka tarta i jajko w kotletach oraz pierogach', 'Orzechy laskowe i włoskie w ciastach i makowcach'],
    diningTip: 'Poproś kelnera o potwierdzenie składu bulionu i sosów bezpośrednio u kucharza.',
  },
  tr: {
    regionSummary: 'Türk mutfağında yoğurt, tereyağı, susam (tahin), antep fıstığı ve ceviz hem ana yemeklerde hem de tatlılarda yaygın olarak kullanılır.',
    hiddenAllergens: ['Tahin (susam) ve susam yağı mezelerde ve simitte', 'Antep fıstığı ve ceviz baklava, kebap ve içli köftede', 'Tereyağı ve yoğurt soslarda, pidelerde ve et yemeklerinde', 'Buğday unu çorbalarda (terbiye) ve köfte harcında'],
    diningTip: 'Sosların tereyağı veya yoğurt içerip içermediğini ve ızgaranın temizliğini mutlaka sorun.',
  },
  el: {
    regionSummary: 'Στην ελληνική κουζίνα χρησιμοποιούνται συχνά σουσάμι (ταχίνι), ξηροί καρποί σε γλυκά, τυρί φέτα και σκόρδο.',
    hiddenAllergens: ['Σουσάμι και ταχίνι σε ψωμιά, χαλβά και ντιπ', 'Καρύδια, αμύγδαλα και φιστίκια σε μπακλαβά και σαλάτες', 'Γαλακτοκομικά (φέτα, γιαούρτι) σε σάλτσες και πίτες', 'Σιτάρι και κριθαράκι σε σούπες και γιουβέτσι'],
    diningTip: 'Ζητήστε ξεχωριστό καθαρό τηγάνι για τα ψητά και επιβεβαιώστε ότι δεν χρησιμοποιήθηκε κοινό λάδι τηγανίσματος.',
  },
  ja: {
    regionSummary: 'Japanese cuisine relies heavily on soy sauce (which contains both soy and wheat), dashi fish stock, sesame oil, and shellfish.',
    hiddenAllergens: ['Wheat & soy inside regular shoyu (soy sauce), mirin, and teriyaki glazes', 'Bonito fish (katsuobushi) and kelp in dashi broths for soups and vegetables', 'Sesame oil and toasted sesame seeds in dressings, ramen, and stir-fries', 'Egg in tempura batter, mayonnaise, and ramen noodles'],
    diningTip: 'Show your Japanese card before ordering and clarify that dashi stock and soy sauce cannot be used if you have fish, soy, or wheat allergies.',
  },
  zh: {
    regionSummary: 'In mainland China, peanut oil, soy sauce (soy & wheat), sesame paste, oyster sauce, and MSG are staples in stir-fries and broths.',
    hiddenAllergens: ['Peanut oil or soybean oil used as the default cooking oil', 'Oyster sauce (molluscs) and dried shrimp in vegetable dishes', 'Wheat and soy in dark/light soy sauces and thickeners', 'Sesame oil drizzled before serving and walnut/peanut garnishes'],
    diningTip: 'Specify which cooking oil is safe for you and ask for freshly washed woks without oyster sauce or chicken bouillon.',
  },
  'zh-TW': {
    regionSummary: 'In Taiwan, night markets and restaurants frequently use peanut powder, sesame oil, soy sauce, dried shrimp, and wheat noodles.',
    hiddenAllergens: ['Crushed peanuts in street snacks, sauces, and desserts', 'Soy sauce (wheat + soy) and oyster sauce in braised dishes', 'Sesame oil in soups and cold appetizers', 'Milk or condensed milk in teas and shaved ice'],
    diningTip: 'Confirm whether broth bases or sauces contain dried shrimp, oyster sauce, or peanut paste.',
  },
  ko: {
    regionSummary: 'Korean dishes commonly combine fermented soy/wheat pastes (gochujang, doenjang), sesame oil, garlic, and shellfish-based broths.',
    hiddenAllergens: ['Wheat and soy inside soy sauce, gochujang, and doenjang', 'Shrimp paste (saeujeot) and anchovy stock in kimchi and stews', 'Sesame oil and toasted sesame seeds on almost every side dish (banchan)', 'Buckwheat or wheat flour in noodles and savory pancakes'],
    diningTip: 'Ask whether kimchi or vegetable soups were made with anchovy broth or fermented shrimp.',
  },
  th: {
    regionSummary: 'Thai kitchens frequently use fish sauce, shrimp paste, crushed peanuts, coconut milk, and shared woks at high heat.',
    hiddenAllergens: ['Crushed peanuts and peanut oil in Pad Thai, curries, and salads', 'Fish sauce (nam pla) and fermented shrimp paste (kapi) in nearly all curries', 'Oyster sauce (molluscs) in vegetable stir-fries', 'Soybean sauce and wheat in stir-fry seasonings'],
    diningTip: 'Confirm that your dish is cooked in a freshly washed wok with pure vegetable oil and no fish sauce, shrimp paste, or peanut garnish.',
  },
  vi: {
    regionSummary: 'Vietnamese dishes often rely on fish sauce (nước mắm), shrimp paste, crushed peanuts, and soy/oyster sauces.',
    hiddenAllergens: ['Fish sauce in dipping sauces, marinades, and pho broths', 'Crushed peanuts on vermicelli bowls, spring rolls, and salads', 'Shrimp or crab paste in noodle soups like bún riêu', 'Wheat and soy in hoisin and soy sauces'],
    diningTip: 'Ask for plain steamed rice or unseasoned grilled meats prepared without fish sauce marinade or peanut toppings.',
  },
  id: {
    regionSummary: 'Indonesian and Balinese cuisine frequently uses peanut sauce (bumbu kacang), shrimp paste (terasi), candlenuts (kemiri), and coconut milk.',
    hiddenAllergens: ['Peanuts in satay, gado-gado, and sambal variations', 'Candlenuts (tree nut family) ground into curry and spice pastes', 'Shrimp paste (terasi) in sambal and fried rice (nasi goreng)', 'Sweet soy sauce (kecap manis) containing soy and wheat'],
    diningTip: 'Ask specifically about kemiri (candlenut) and terasi (shrimp paste) in spice pastes (bumbu).',
  },
  hi: {
    regionSummary: 'Indian cuisine frequently uses ghee (clarified butter), yogurt, cream, cashew or almond paste for thickening curries, and mustard oil.',
    hiddenAllergens: ['Cashew and almond paste in creamy curries (korma, butter masala)', 'Ghee (milk fat), paneer, and yogurt in breads and curries', 'Mustard seeds and mustard oil in tempering (tadka)', 'Chickpea flour (besan) and wheat in batters and rotis'],
    diningTip: 'Ask whether curries are thickened with cashew paste or cream, and request cooking in plain sunflower/vegetable oil instead of ghee.',
  },
  ar: {
    regionSummary: 'Middle Eastern and North African kitchens frequently use sesame tahini, pine nuts, pistachios, almonds, yogurt, and ghee (samneh).',
    hiddenAllergens: ['Sesame and tahini in hummus, baba ganoush, dressings, and halva', 'Pine nuts, walnuts, and pistachios in rice, kibbeh, and baklava', 'Yogurt and samneh (clarified butter) in marinades and pastries', 'Wheat bulgur and semolina in tabbouleh and kibbeh'],
    diningTip: 'Show your Arabic card directly to the chef and check whether rice dishes or salads are topped with nuts or tahini.',
  },
  he: {
    regionSummary: 'Israeli and Mediterranean cuisine commonly includes sesame tahini, pine nuts, chickpeas, and dairy or pareve substitutions depending on kosher rules.',
    hiddenAllergens: ['Sesame and tahini in salads, hummus, and halva', 'Pine nuts, walnuts, and almonds in salads and pastries', 'Wheat and bulgur in tabbouleh, couscous, and burekas', 'Mustard and garlic in dressings and marinades'],
    diningTip: 'Kosher dairy restaurants strictly avoid meat/shellfish, while kosher meat restaurants are naturally dairy-free—use this to your advantage alongside your card.',
  },
  sv: {
    regionSummary: 'Swedish restaurants are generally very allergy-aware, though cream, butter, wheat, and mustard appear in traditional dishes and sauces.',
    hiddenAllergens: ['Dairy and butter in mashed potatoes, meatballs, and sauces', 'Mustard in herring marinades and dressings', 'Wheat flour in gravies and breaded fish', 'Almonds and hazelnuts in fika pastries and marzipan'],
    diningTip: 'Most Swedish kitchens keep clear allergen lists—present your card when seated for fast confirmation.',
  },
  da: {
    regionSummary: 'Danish smørrebrød and classic dishes often include rye/wheat bread, dairy butter, egg-based remoulade, mustard, and fish.',
    hiddenAllergens: ['Rye and wheat in traditional open-faced sandwiches', 'Egg and mustard in remoulade and mayonnaise', 'Butter and cream in sauces and baked goods', 'Celery and sulphites in pickled garnishes and stocks'],
    diningTip: 'Ask about breading, remoulade ingredients, and soup bases before ordering.',
  },
  no: {
    regionSummary: 'Norwegian cuisine emphasizes seafood, dairy, and whole grains; allergen labeling is strict across restaurants.',
    hiddenAllergens: ['Fish and shellfish stocks in coastal soups and sauces', 'Milk, cream, and brown cheese (brunost) in sauces and waffles', 'Wheat and rye in flatbreads and gravies', 'Almonds and hazelnuts in traditional cakes'],
    diningTip: 'Ask for separate preparation surfaces if dining at seafood-heavy restaurants.',
  },
  cs: {
    regionSummary: 'Czech cuisine relies heavily on wheat flour thickeners (jíška), cream sauces, eggs, and celery root in broths.',
    hiddenAllergens: ['Wheat flour roux in soups and classic sauces like svíčková', 'Cream and butter in sauces and dumplings', 'Celery root (celer) in almost all stocks and marinades', 'Egg and breadcrumbs in fried cheese and schnitzel'],
    diningTip: 'Confirm whether sauces are thickened with wheat flour and whether broth contains celery.',
  },
  hu: {
    regionSummary: 'Hungarian dishes frequently include sour cream (tejföl), wheat flour, lard/butter, and walnut or poppy seed fillings in desserts.',
    hiddenAllergens: ['Sour cream and milk in paprikash and vegetable stews', 'Wheat flour in roux (rántás) and nokedli dumplings', 'Walnuts and hazelnuts in pastries like bejgli and somlói galuska', 'Celery and mustard in soups and pickles'],
    diningTip: 'Ask whether stews or soups were thickened with sour cream or wheat flour.',
  },
  ro: {
    regionSummary: 'Romanian traditional soups (ciorbă), stews, and desserts commonly contain sour cream, egg, wheat, celery, and walnuts.',
    hiddenAllergens: ['Sour cream and egg yolk liaison in ciorbă soups', 'Walnuts in cozonac, papanasi toppings, and pastries', 'Celery root in soup bases and stocks', 'Wheat flour in mititei/meatballs and sauces'],
    diningTip: 'Check soup bases for celery and dairy, and confirm shared fryer usage.',
  },
  hr: {
    regionSummary: 'Croatian coastal cuisine features olive oil, seafood, and molluscs, while inland dishes use dairy, wheat, walnuts, and eggs.',
    hiddenAllergens: ['Fish and shellfish cross-contact on coastal grills', 'Walnuts and almonds in Dalmatian cakes and strudels', 'Wheat and egg in pasta (fuži, pljukanci) and breaded meats', 'Cheese and cream in baked dishes like štrukli'],
    diningTip: 'Ask coastal restaurants to grill meat or vegetables on a clean pan separate from fish and shellfish.',
  },
  bg: {
    regionSummary: 'Bulgarian cuisine commonly uses yogurt, white brined cheese (sirene), walnuts, sunflower oil, and wheat pastries.',
    hiddenAllergens: ['Yogurt and cow/sheep cheese in banitsa, tarator, and salads', 'Walnuts in tarator soup, stuffed peppers, and desserts', 'Wheat flour in pastries and thickeners', 'Sesame and sunflower seeds on breads'],
    diningTip: 'Note that traditional tarator cold soup contains both yogurt and crushed walnuts—show your card clearly.',
  },
};
