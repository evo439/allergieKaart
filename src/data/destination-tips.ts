import type { CardLanguageCode } from './languages';

export interface DestinationTips {
  regionSummary: string;
  hiddenAllergens: string[];
  diningTip: string;
  labelingNote: string;
}

export const DESTINATION_TIPS: Record<CardLanguageCode, DestinationTips> = {
  en: {
    regionSummary:
      'Across English-speaking destinations, restaurant staff are generally familiar with major food allergies, especially in chains and urban neighborhoods. However, fast-casual kitchens and pubs frequently rely on shared fryers, compound sauces, and pre-seasoned proteins that introduce hidden risks.',
    hiddenAllergens: [
      'Unrefined peanut oil used as the default fryer oil for plain fries and crispy chicken at select chains',
      'Worcestershire sauce (containing anchovies) in burgers, steaks, Bloody Marys, and Caesar dressings',
      'Sesame flour added into plain, unseeded burger buns and sliced bakery breads',
      'Clarified butter or milk glazes brushed onto plain grilled steaks, vegetables, and buns at the pass',
      'Barley malt vinegar, beer reductions, and wheat-thickened chili or pub soup bases',
    ],
    diningTip:
      'Ask your server to check directly with the kitchen manager rather than relying on memory, and confirm whether fries share oil with breaded items. State clearly if trace cross-contact from grills, toasters, or prep boards can trigger a reaction.',
    labelingNote:
      'The UK, Ireland, Australia, and New Zealand enforce strict allergen laws covering both packaged and restaurant foods, while the US and Canada mandate clear labeling of top priority allergens (9 in the US including sesame; 11 in Canada) on packaged products.',
  },
  nl: {
    regionSummary:
      'In the Netherlands and Flanders, culinary awareness of food allergies is relatively high in restaurants, cafés, and supermarkets. Still, traditional snack bars, bakeries, and casual lunchrooms frequently use shared frying oil, pre-mixed spice blends, and hidden thickeners.',
    hiddenAllergens: [
      'Unrefined peanut oil (arachideolie) used in snack-bar French fries and plain wok vegetables',
      'Lupin flour hidden in artisan bakery rolls, pancake mixes, and vegetarian meat substitutes',
      'Celery salt and bouillon cubes in traditional soups, stews, and mashed stamppot',
      'Soy and wheat inside ketjap marinades, shoarma spice blends, and dark meat gravies',
      'Mustard and milk-derived whey powder in vinaigrettes, deli meats, and classic meat sauces',
    ],
    diningTip:
      'Ask specifically whether separate frying oil and a clean griddle or pan can be used for your meal. When ordering soups, stews, or sauces, request that the chef verify the stock cubes and spice mixes in the kitchen.',
    labelingNote:
      'EU Regulation 1169/2011 requires Dutch and Belgian restaurants, bakeries, and caterers to provide allergen information for all 14 major EU allergens, though cross-contact precautions vary in smaller snack bars.',
  },
  de: {
    regionSummary:
      'Dining across Germany, Austria, and Switzerland benefits from well-documented allergen menus, particularly in city restaurants and hotels. Nevertheless, traditional beer gardens, bakeries, and Alpine kitchens heavily feature hidden celery, dairy bindings, sulphites, and tree nuts.',
    hiddenAllergens: [
      'Ground hazelnuts or almond marzipan concealed in dark pastry glazes and savory game-meat sauces',
      'Celeriac (celery root) simmered into roast gravies, vegetable stocks, and sausage spice blends',
      'Sulphites in wines, vinegars, dried fruits, and pre-prepared potato dishes like Rösti',
      'Dairy (whey, lactose, or butter) and egg binding inside potato Knödel, Spätzle, and boiled sausages',
      'Mustard seeds and paste hidden in potato salads, bratwurst marinades, and dressings',
    ],
    diningTip:
      'Ask your server for the printed allergen guide (Allergenkarte) and request that they double-check soup bases and gravies with the chef. Always confirm that plain meats or fries are not cooked in the same oil or pan as breaded items.',
    labelingNote:
      'Germany and Austria enforce EU 14-allergen disclosure—commonly shown via numbered footnote codes on menus—while Switzerland mandates comparable declarations for the 14 major allergens under federal food law.',
  },
  fr: {
    regionSummary:
      'French cuisine places immense pride in classical techniques built around butter emulsions, mirepoix stocks, almond flour, and shellfish reductions. While fine dining chefs understand ingredients deeply, neighborhood bistros and patisseries often treat dairy, celery, and wheat as invisible basics.',
    hiddenAllergens: [
      'Cold butter swirled into warm pan juices (monter au beurre) for plain grilled fish and vegetables',
      'Almond flour (poudre d’amande) concealed beneath fruit tarts as frangipane and in financiers',
      'Anchovies and Dijon mustard blended invisibly into tapenade, vinaigrettes, and Caesar dressings',
      'Celery-heavy mirepoix and crustacean shells simmered into clear consommés and braising jus',
      'Lupin flour and wheat roux used in artisan breads, crêpe batters, and savory gratin bases',
    ],
    diningTip:
      'Specify clearly if cooking butter is off-limits and ask for your meat or fish to be cooked in pure olive oil in a freshly cleaned pan. In bakeries, ask specifically about hidden frangipane fillings and lupin flour in breads.',
    labelingNote:
      'Under EU Regulation 1169/2011, French restaurants, cafés, and bakeries must keep written allergen details for all 14 major allergens available for customers upon request.',
  },
  es: {
    regionSummary:
      'Across Spain and Latin America, vibrant tapas culture, rice dishes, and regional sauces frequently blend nuts, seafood stocks, soaked bread, and sulphites. Urban restaurants in Spain are increasingly allergen-conscious, whereas small family-run bars and Latin American eateries often rely on verbal checks.',
    hiddenAllergens: [
      'Ground almonds and hazelnuts pounded into romesco sauce and picada to thicken stews and fish dishes',
      'Fish or shellfish stock (caldo) used as the base for vegetable or chicken paella and fideuà',
      'Soaked wheat bread blended into cold gazpacho and salmorejo, plus egg or milk in modern alioli',
      'Wheat flour dusting (harina) on plain-looking grilled fish or squid before pan-searing',
      'Ground peanuts, sesame, and tree nuts hidden in savory Mexican mole sauces and Latin stews',
    ],
    diningTip:
      'Always confirm the base stock of rice dishes and ask the kitchen to cook your meal in a separate clean pan away from the shared plancha grill. Present your Spanish card early so the server can consult the chef before you order tapas.',
    labelingNote:
      'Spain strictly enforces EU 14-allergen rules, with most restaurants using visual allergen icon charts on menus; across Latin America, packaged food labeling is improving in countries like Mexico, Chile, and Argentina, though restaurant rules remain informal.',
  },
  it: {
    regionSummary:
      'Italian kitchens rely on subtle foundational techniques—such as flour-dusted proteins, hidden anchovies, nut-based pestos, and butter or cheese finishes—that rarely appear on menus. Italy has some of the strongest gluten and celiac awareness in Europe, and trattorias gladly adapt dishes when alerted early.',
    hiddenAllergens: [
      'Undeclared cashews or walnuts substituted for pine nuts in commercial pesto and Sicilian caponata',
      'Butter or grated cheese stirred off-menu into risotto (mantecatura), soups, and tomato sauces',
      'Egg yolk and milk solids hidden in potato gnocchi, polenta bakes, and fruit sorbetti stabilizers',
      'Light wheat flour dusting (infarinatura) on plain grilled fish fillets and veal scaloppine',
      'Anchovies melted invisibly into puttanesca sauce, bagna càuda, and cold vitello tonnato',
    ],
    diningTip:
      'Ask for pasta cooked in a separate pot of fresh boiling water and explicitly request no final butter swirl or grated cheese. If you have celiac disease or a wheat allergy, look for AIC-certified venues or ask for sealed gluten-free pasta.',
    labelingNote:
      'Italy enforces EU 14-allergen disclosure across all restaurants and gelaterias, and boasts widespread national training for celiac-safe preparation backed by the Italian Celiac Association (AIC).',
  },
  pt: {
    regionSummary:
      'In Portugal and Brazil, regional stews, savory snacks, and convent sweets frequently combine shellfish stocks, dried shrimp, peanuts, condensed milk, and ground nuts. Coastal restaurants are accustomed to dietary questions, though traditional kitchens share fryers and stockpots.',
    hiddenAllergens: [
      'Fish or shellfish stock bases inside vegetable-looking rice dishes (arroz malandrinho) and bean stews',
      'Dried shrimp, palm oil, and crushed peanuts blended into Bahian vatapá, caruru, and moqueca',
      'Ground almonds, pine nuts, and egg yolks hidden in Portuguese convent sweets and bread puddings',
      'Wheat flour, soybean oil, and milk thickeners in Brazilian farofa blends and savory salgados',
      'Condensed milk and whey glazes used invisibly in Brazilian corn cakes, breads, and fruit desserts',
    ],
    diningTip:
      'Ask the waiter to verify the broth base used in rice dishes and confirm whether sweets contain hidden almond meal or condensed milk. At grill restaurants, request a clean section of the grill away from marinated fish or shellfish.',
    labelingNote:
      'Portugal enforces EU 14-allergen disclosure for foodservice and packaged goods; Brazil’s ANVISA mandates bold warnings for major allergens on packaged labels, though restaurant menus seldom list them automatically.',
  },
  pl: {
    regionSummary:
      'Polish home-style cooking and milk bars (bar mleczny) rely heavily on sour cream thickeners, buttered breadcrumbs, and celeriac-rich broths. While modern restaurants in major cities accommodate allergies well, seemingly simple soups and boiled vegetables often hide multiple allergens.',
    hiddenAllergens: [
      'Sour cream and milk stirred into clear-looking tomato, pickle, or beetroot soups (zabielane)',
      'Celeriac (celery root) simmered into almost every meat broth and vegetable stock (włoszczyzna)',
      'Buttered wheat breadcrumbs (bułka tarta) poured over plain boiled cauliflower or green beans',
      'Ground walnuts and almond extract inside poppy seed fillings (makowiec) and sweet pastries',
      'Mustard seeds and sulphites in pickled cucumbers (ogórki), jar salads, and cured sausages',
    ],
    diningTip:
      'Ask the server to confirm the exact ingredients of soup stocks and vegetable toppings directly with the cook before ordering. If avoiding dairy or wheat, specify plain steamed vegetables without bułka tarta or butter.',
    labelingNote:
      'Poland enforces EU Regulation 1169/2011, and many restaurants print allergen numbers directly beside menu items, though traditional neighborhood eateries may require verbal clarification.',
  },
  tr: {
    regionSummary:
      'Turkish cuisine layers rich flavors through yogurt marinades, clarified butter, sesame tahini, pine nuts, and flour-thickened soups. Hospitality is warm and generous, yet street vendors, meze bars, and dessert shops rarely isolate nut- or sesame-containing dishes.',
    hiddenAllergens: [
      'Tahini (sesame paste) blended into eggplant dips, molasses spreads, and savory kebab sauces',
      'Crushed walnuts and pine nuts concealed inside stuffed meatballs (içli köfte), pilafs, and muhammara',
      'Yogurt marinades and brushed clarified butter (sadeyağ) on seemingly plain grilled lamb skewers',
      'Wheat flour and egg whisked into yogurt-based soup liaisons (terbiye) for lentil and chicken soups',
      'Pine nuts and pistachios mixed into stuffed vegetables (dolma) and ground-meat pide fillings',
    ],
    diningTip:
      'Always ask whether meat marinades or grill glazes contain yogurt or butter, and confirm that the grill surface is cleaned before cooking your skewers. Avoid dessert display cases if you have a severe nut allergy due to ubiquitous pistachio crumbs.',
    labelingNote:
      'Turkey’s Food Codex aligns with the 14 major allergens on packaged food labels and formal hospitality venues, but local lokantas, kebab houses, and street stalls seldom maintain written allergen charts.',
  },
  el: {
    regionSummary:
      'Greek and Cypriot tavernas emphasize fresh olive oil, grilled meats, seafood, sesame tahini, and lemon-egg broths. Chefs are welcoming and happy to prepare simple grilled dishes, though shared frying oil and shared prep surfaces are common.',
    hiddenAllergens: [
      'Tahini (sesame paste) blended into fasting-menu dips, Lenten vegetable stews, and dressings',
      'Crushed walnuts and pine nuts tucked inside stuffed vegetables (gemista), pilafs, and meat fillings',
      'Cured fish roe and soaked wheat bread emulsified into creamy taramasalata dip',
      'Wheat flour, orzo, or fermented wheat-yogurt (trahana) inside avgolemono and rustic soups',
      'Butter and grated sheep/goat cheese melted off-menu into roasted vegetables and plain rice',
    ],
    diningTip:
      'Request a clean pan or separate foil on the grill for plain meat or vegetables, and confirm that French fries are not fried alongside breaded zucchini or squid. Show your Greek card at the start so the kitchen can prepare a fresh salad without cheese or nuts.',
    labelingNote:
      'Greece and Cyprus enforce EU Regulation 1169/2011 requiring food businesses to provide information on the 14 major allergens, though family-run tavernas typically communicate details verbally.',
  },
  ja: {
    regionSummary:
      'Japanese cuisine relies deeply on subtle foundational liquids—especially soy sauce (containing both soy and wheat), fish-based dashi stock, barley tea, and sesame oil. Kitchens maintain high cleanliness, yet traditional dishes often cannot be modified once broths are pre-made.',
    hiddenAllergens: [
      'Bonito fish flakes (katsuobushi) and dried sardines in dashi for miso soup, agedashi tofu, and vegetables',
      'Wheat brewed into regular shoyu (soy sauce), mirin glazes, and yakitori tare sauces',
      'Roasted barley (gluten) in mugicha tea poured automatically as complimentary table water',
      'Egg bound into ramen noodles, tempura batter, and fish cakes (kamaboko)',
      'Buckwheat (soba) noodles boiled in the same water vats used for wheat udon noodles',
    ],
    diningTip:
      'Present your Japanese card before ordering and clarify whether dashi stock and soy sauce must be excluded completely. When dining at casual eateries, simple salt-grilled yakitori (shio) or plain white rice may be safer than simmered dishes.',
    labelingNote:
      'Japan’s Food Labeling Act mandates labeling for 8 primary allergens (shrimp, crab, walnut, wheat, buckwheat, egg, milk, peanut) and recommends 20 more on packaged foods; independent restaurants rarely publish allergen charts, though major chains often do.',
  },
  zh: {
    regionSummary:
      'Across mainland China, plain-looking stir-fries, hot pots, and braised dishes rely heavily on unrefined peanut oil, oyster sauce, Shaoxing cooking wine, and egg-white velveting. Food allergy awareness is still developing in local eateries, so clear written communication is essential.',
    hiddenAllergens: [
      'Unrefined peanut oil used as the default wok frying oil even for plain stir-fried greens',
      'Oyster sauce (molluscs plus wheat thickener) glazed over steamed broccoli, gai lan, and bok choy',
      'Wheat and soy inside dark soy sauce, fermented bean pastes, and wheat-starter Shaoxing wine',
      'Egg white mixed into starch marinades (velveting) to tenderize plain stir-fried pork, beef, or chicken',
      'Sesame oil drizzled off-menu on cold salads and walnut or almond pastes in sweet Cantonese tong sui',
    ],
    diningTip:
      'Specify clearly which cooking oil is safe for you and ask for your dish to be cooked in a freshly washed wok without oyster sauce, velveting, or bouillon powder. Stick to plain steamed rice and freshly stir-fried whole ingredients you can verify.',
    labelingNote:
      'China’s GB 7718 national standard mandates packaged food labeling for 8 major allergen groups (gluten, crustaceans, fish, eggs, peanuts, soy, milk, tree nuts), but restaurants are not legally required to provide allergen menus.',
  },
  'zh-TW': {
    regionSummary:
      'Taiwanese cuisine blends lively night-market street food with braised rice dishes, seafood broths, and tea-shop beverages. Because sauces and stocks simmer in large batches, peanuts, soy, wheat, sesame, dairy caseinates, and dried shrimp are widely present.',
    hiddenAllergens: [
      'Ground peanut powder and sesame paste hidden inside gua bao, dipping sauces, and rice rolls',
      'Soy sauce (wheat and soy) and oyster sauce in braised pork, tofu, and vegetable dishes',
      'Black sesame oil and mah-jiang sesame paste in ginger soups, cold noodles, and appetizers',
      'Milk-derived sodium caseinate inside non-dairy creamers used in seemingly dairy-free tea drinks',
      'Dried shrimp and bonito flakes embedded in turnip cakes (luo bo gao), broths, and stir-fries',
    ],
    diningTip:
      'Ask stall vendors and restaurant staff specifically whether soup bases or sauces contain dried shrimp, oyster sauce, or peanut paste. At drink shops, confirm zero non-dairy creamer powder and check for cross-contact in shared shakers.',
    labelingNote:
      'Taiwan’s FDA requires packaged foods to display warnings for 11 major allergen categories (including peanuts, tree nuts, sesame, shellfish, fish, soy, gluten, milk, eggs, mangoes, and sulphites), while night market stalls rely on verbal queries.',
  },
  ko: {
    regionSummary:
      'Korean meals center around fermented pastes (gochujang, doenjang), soy sauce, sesame oil, and seafood-infused broths, accompanied by shared side dishes (banchan). While major chains in Seoul offer allergen guides, traditional eateries often assume anchovy or shrimp bases are standard.',
    hiddenAllergens: [
      'Wheat and soy inside fermented pastes like gochujang, doenjang, ssamjang, and soy sauce',
      'Fermented shrimp (saeujeot) and anchovy stock inside kimchi and vegetarian-looking stews',
      'Sesame oil and toasted sesame seeds brushed onto almost every banchan vegetable side dish',
      'Buckwheat or wheat flour in cold noodles (naengmyeon) and savory pancakes (jeon)',
      'Ground pine nuts and walnuts blended into savory rice porridge (juk), ssamjang, and cold broths',
    ],
    diningTip:
      'Always ask whether kimchi, braised vegetables, or soups were prepared with anchovy stock or fermented shrimp paste. At Korean BBQ restaurants, request unmarinated meats grilled on a clean, fresh grate without shared dipping sauces.',
    labelingNote:
      'South Korea mandates packaged foods and large franchise chains to declare 22 allergens (including standard allergens plus buckwheat, pine nut, tomato, peach, and pork), though independent restaurants rarely maintain written allergen lists.',
  },
  th: {
    regionSummary:
      'Thai cooking balances sweet, sour, salty, and spicy notes using fish sauce, fermented shrimp paste, oyster sauce, and shared stone mortars at high wok heat. Even dishes translated as vegetarian frequently contain shrimp paste or oyster sauce in the base.',
    hiddenAllergens: [
      'Fermented shrimp paste (kapi) pounded into seemingly herbal or "vegetarian" curry pastes',
      'Fish sauce (nam pla) used instead of salt in plain vegetable fried rice and stir-fried morning glory',
      'Peanut and dried shrimp residue inside unwashed wooden mortars (krok) used for som tam papaya salad',
      'Oyster sauce (molluscs) and wheat soy sauces in green vegetable stir-fries and noodle seasonings',
      'Egg stirred invisibly into yellow curry stir-fries (pad pong karee), clear suki broths, and fried rice',
    ],
    diningTip:
      'Confirm that your meal is cooked in a freshly scrubbed wok with pure vegetable oil, and explicitly ask to omit fish sauce, oyster sauce, shrimp paste, and mortar-pounded dressings. Point to the Thai phrases on your card so the cook understands the medical risk.',
    labelingNote:
      'Thailand requires packaged food labels to declare major allergens including peanuts, tree nuts, milk, eggs, fish, crustaceans, soy, gluten, and sulphites, while street carts and local kitchens rarely isolate cooking equipment.',
  },
  vi: {
    regionSummary:
      'Vietnamese dishes rely on fresh herbs, rice noodles, and clear broths seasoned with fish sauce (nước mắm), fermented shrimp paste, and hoisin-peanut dips. While rice noodles are naturally gluten-free, cross-contact with soy sauce, wheat, and seafood is common.',
    hiddenAllergens: [
      'Fish sauce (nước mắm) simmered into pho broths, salads, marinades, and clear dipping sauces',
      'Crushed peanuts and sesame oil hidden inside spring roll dipping sauces and grilled meat marinades',
      'Fermented shrimp or crab paste (mắm tôm) dissolved into noodle soups such as bún riêu',
      'Wheat and soy inside hoisin sauces, mock-meat vegetarian dishes, and pork glazes',
      'Egg yolk whipped into Vietnamese egg coffee (cà phê trứng) and condensed milk in iced drinks',
    ],
    diningTip:
      'Ask for plain steamed rice or unseasoned grilled meats prepared without fish sauce marinades or peanut-hoisin dips. Verify the broth of noodle soups before ordering, as fish sauce and dried shrimp are often simmered in from the start.',
    labelingNote:
      'Vietnam’s food labeling rules mandate ingredient lists on packaged products, but standardized restaurant allergen charts are rare outside international hotels and upscale city venues.',
  },
  id: {
    regionSummary:
      'Indonesian and Balinese cuisine features complex spice pastes (bumbu) frequently ground with candlenuts, peanuts, and fermented shrimp paste. Tourist hubs in Bali are increasingly allergy-aware, whereas local warungs cook in shared woks with pre-ground pastes.',
    hiddenAllergens: [
      'Candlenuts (kemiri, tree nut family) ground invisibly into non-nutty rendang, soto, and sambals',
      'Ground peanuts blended into spicy sambal pecel, nasi goreng garnishes, and crispy rempeyek crackers',
      'Fermented shrimp paste (terasi) pounded into chili sambals, fried rice, and stir-fried greens',
      'Sweet soy sauce (kecap manis) containing both soy and wheat in marinades and glazes',
      'Prawn or fish crackers (kerupuk) and shrimp-flour batters on crispy fried tempeh',
    ],
    diningTip:
      'Ask specifically about kemiri (candlenut) and terasi (shrimp paste) inside pre-made spice pastes, not just whole nuts on top. In local eateries, plain grilled fish or steamed rice with freshly sautéed vegetables in clean oil is easiest to customize.',
    labelingNote:
      'Indonesia’s BPOM requires allergen declarations on packaged foods for triggers such as peanuts, tree nuts, milk, eggs, fish, crustaceans, soy, and wheat, though warungs and street stalls operate informally.',
  },
  hi: {
    regionSummary:
      'Indian cooking varies widely by region, yet ghee (clarified butter), pureed cashew or almond pastes, wheat-compounded asafoetida, and mustard oil appear throughout restaurant menus. Vegetarian kitchens are easy to find, though nut-thickened gravies and hidden dairy require careful checking.',
    hiddenAllergens: [
      'Soaked, pureed cashew or almond paste thickening tomato curries like korma and tikka masala invisibly',
      'Ghee (clarified butter) used to temper spices in vegan-looking dals, biryanis, and plain rotis',
      'Asafoetida (hing) compounded with wheat flour as an anti-caking carrier in lentil and vegetable tempers',
      'Mustard seeds and pungent mustard oil in North and East Indian tadka tempering and pickles',
      'Ground peanuts and sesame seeds blended into South Indian coconut chutneys and sambar powders',
    ],
    diningTip:
      'Ask whether a curry gravy is thickened with cashew paste or cream, and request cooking in plain sunflower or vegetable oil instead of ghee. For wheat allergies, confirm pure hing-free tempering and opt for steamed basmati rice or 100% rice-flour dosa.',
    labelingNote:
      'India’s FSSAI requires packaged food labels to declare major allergens (gluten, crustaceans, eggs, fish, peanuts, soy, milk, tree nuts, and sulphites), while restaurant staff rely on direct kitchen communication.',
  },
  ar: {
    regionSummary:
      'Middle Eastern and North African hospitality centers on generous shared mezze platters, slow-cooked stews, and fragrant rice dishes rich in sesame tahini, pine nuts, bulgur wheat, and clarified butter (samneh). Major hotels in Gulf cities are highly trained, while neighborhood restaurants vary.',
    hiddenAllergens: [
      'Tahini (ground sesame paste) forming the base of hummus, baba ghanoush, falafel sauces, and halva',
      'Pine nuts and walnuts tucked inside spiced rice pilafs, kibbeh meat shells, and muhammara dip',
      'Samneh (clarified butter) and yogurt marinades brushed onto grilled meats, rice, and flatbreads',
      'Wheat bulgur and semolina disguised inside parsley-rich tabbouleh salad, kibbeh, and couscous',
      'Ground almonds, sesame glazes, and chickpeas/fava beans hidden inside savory pies and soups',
    ],
    diningTip:
      'Show your Arabic card directly to the chef or manager and ask whether rice platters or salads are topped with toasted nuts or drizzled with tahini. Plain grilled skewers with olive-oil-dressed salads (no bulgur) are generally easiest to prepare safely.',
    labelingNote:
      'Gulf Cooperation Council (GSO) rules mandate strict allergen labeling on packaged foods in countries such as the UAE and Saudi Arabia, while international resorts typically follow structured kitchen allergen protocols.',
  },
  he: {
    regionSummary:
      'Israeli and Mediterranean kitchens feature fresh salads, hummus, grilled meats, and pastries where sesame tahini, pine nuts, and bulgur wheat appear frequently. Kosher dining rules divide kitchens into meat, dairy, or pareve, which helps narrow down—but not eliminate—allergen risks.',
    hiddenAllergens: [
      'Sesame and tahini drizzled over salads, roasted vegetables, shawarma plates, and hummus',
      'Pine nuts, walnuts, and almonds hidden inside parsley tabbouleh, stuffed vegetables, and pilafs',
      'Wheat bulgur and semolina disguised inside tabbouleh, couscous, and savory burekas',
      'Soy milk or almond milk substitutes inside pareve (non-dairy) desserts at kosher meat restaurants',
      'Anchovies, tuna, and mustard inside pareve Caesar-style dressings and sandwich spreads',
    ],
    diningTip:
      'Use kosher certifications wisely: kosher meat restaurants are strictly dairy-free and shellfish-free, whereas kosher dairy venues avoid meat and shellfish—still show your Hebrew card for soy, nuts, sesame, and gluten. Ask restaurants to leave tahini off salads.',
    labelingNote:
      'Israel’s Ministry of Health mandates bold allergen declarations on packaged foods, and many cafés and restaurants in Tel Aviv, Jerusalem, and Haifa maintain allergen binders for customers.',
  },
  sv: {
    regionSummary:
      'Sweden is widely regarded as one of Europe’s easiest destinations for food allergies and celiac disease, with thoughtful kitchen protocols even in small cafés. Traditional dishes still feature hidden butter, wheat-thickened sauces, mustard, and almond paste.',
    hiddenAllergens: [
      'Milk, cream, and butter blended invisibly into mashed potatoes, Swedish meatballs, and dark brown sauces',
      'Mustard in pickled herring marinades, dressings, and smörgås sandwich spreads',
      'Wheat flour and breadcrumbs hidden inside Swedish meatballs, brown gravies, and thick soups',
      'Almond paste (mandelmassa) piped inside plain-looking semlor buns, princess cakes, and fika fillings',
      'Egg washes and whey or milk powder glazed onto pearl-sugar buns and savory crisp breads',
    ],
    diningTip:
      'Let your server know about your allergies as soon as you are seated, as Swedish kitchens regularly keep detailed ingredient binders and gluten-free or dairy-free substitutes ready. Double-check fika bakery items for hidden mandelmassa fillings.',
    labelingNote:
      'Sweden rigorously enforces EU Regulation 1169/2011 for all 14 major allergens across restaurants, school canteens, and supermarkets, with staff trained to treat cross-contact seriously.',
  },
  da: {
    regionSummary:
      'Danish dining ranges from traditional open-faced smørrebrød sandwiches to modern Nordic restaurants, where barley malt, rye, butter, egg-based remoulade, and celeriac appear often. Allergen awareness in Copenhagen and regional towns is consistently strong.',
    hiddenAllergens: [
      'Barley malt, rye, and wheat flour hidden in dark gravies, frikadeller meatballs, and crispy fried onions',
      'Egg yolk and mustard inside Danish remoulade, tartar sauce, and seafood dressings',
      'Butter and heavy cream whipped into mashed root vegetables, braised cabbage glazes, and pan sauces',
      'Celeriac and sulphites in pickled garnishes, clear soups, and braised stocks',
      'Almond marzipan (remonce) baked secretly inside laminated Danish pastries (wienerbrød)',
    ],
    diningTip:
      'Ask about wheat-dusted crispy onion toppings, remoulade ingredients, and soup thickeners before placing your order. Presentation of your Danish card makes it easy for servers to verify kitchen sauces quickly.',
    labelingNote:
      'Denmark implements EU Regulation 1169/2011 with strict oversight by the Danish Veterinary and Food Administration, requiring clear allergen disclosure upon customer request.',
  },
  no: {
    regionSummary:
      'Norwegian cuisine highlights coastal seafood, whey-based brown cheese, and hearty game gravies, supported by high culinary safety standards. Restaurants across cities and fjord towns take allergen requests seriously and adapt dishes smoothly.',
    hiddenAllergens: [
      'Shellfish stock reductions and anchovy seasoning inside creamy coastal sauces and salads',
      'Brown whey cheese (brunost) and cream melted into dark game gravies, stews, and waffles',
      'Wheat flour and sour cream binding classic kjøttkaker (meatcakes), sauces, and rømmegrøt porridge',
      'Ground almonds in gluten-free-looking kransekake rings and almond/walnut fillings in cakes',
      'Mustard and egg yolk emulsified into shrimp salads and coastal dressings',
    ],
    diningTip:
      'Ask for separate pans or grill foil if you have a fish or shellfish allergy at coastal seafood restaurants. Confirm whether dark brown sauces or stews contain melted brown whey cheese (brunost) if you avoid milk.',
    labelingNote:
      'Although outside the EU, Norway enforces identical EEA/EU 14-allergen rules requiring restaurants and food businesses to clearly communicate allergen information to diners.',
  },
  cs: {
    regionSummary:
      'Czech cuisine is hearty and comforting, relying extensively on wheat flour roux (jíška), cream liaisons, eggs, and celeriac in soup bases. Fortunately, Czechia has one of the clearest numbered menu-coding systems in Central Europe.',
    hiddenAllergens: [
      'Wheat flour roux (jíška) thickening traditional clear-looking soups and classic svíčková sauces',
      'Milk, butter, and egg bound inside sliced bread or potato dumplings (knedlíky) and purees',
      'Celeriac (celer) simmered into nearly every Czech meat broth and vegetable stock',
      'Mustard, sulphites, and celery salt inside pickled sausages (utopenci), tartare, and marinades',
      'Wheat-dusted roasted meats and butter-basted braised cabbage side dishes',
    ],
    diningTip:
      'Check the numerical allergen codes printed beside each dish on Czech menus, and still confirm with your server that fried potatoes or plain meats are not cooked in shared fryer oil. Ask directly whether sauces are thickened with jíška or contain celeriac.',
    labelingNote:
      'Czechia enforces EU Regulation 1169/2011, and nearly all Czech restaurants print standardized allergen numbers (1–14) directly next to every menu item alongside a legend.',
  },
  hu: {
    regionSummary:
      'Hungarian gastronomy is built on rich paprika stews, sour cream (tejföl), wheat-flour roux, and walnut-filled desserts. Restaurants in Budapest are well-versed in allergens, while rural taverns follow classic recipes closely.',
    hiddenAllergens: [
      'Sour cream (tejföl) stirred into vegetable stews (főzelék), paprika gravies, and bean soups',
      'Wheat flour in roux thickeners (rántás) for vegetable dishes and pinched nokedli dumplings',
      'Ground walnuts tucked inside strudels, layered sponge desserts (somlói galuska), and dumplings',
      'Celeriac and mustard seeds in goulash stocks, clear soups, and pickled side dishes',
      'Egg and butter-toasted breadcrumbs coating sweet fruit dumplings (gombóc) and vegetables',
    ],
    diningTip:
      'Ask explicitly whether stews, soups, or vegetable dishes were thickened with sour cream or a wheat-flour roux (rántás) before ordering. Show your Hungarian card so the kitchen knows to prepare grilled meats in clean oil without seasoned breading.',
    labelingNote:
      'Hungary enforces EU 14-allergen disclosure, and most menus in cities display numerical allergen codes or offer an allergen table on request.',
  },
  ro: {
    regionSummary:
      'Romanian traditional cuisine features sour soups (ciorbă), grilled meats, polenta, and walnut pastries, with frequent use of sour cream liaisons, eggs, wheat, and celeriac. Urban restaurants increasingly list allergens on menus, though country inns follow set recipes.',
    hiddenAllergens: [
      'Sour cream and raw egg yolk liaison whisked into traditional clear-looking ciorbă soups',
      'Ground walnuts hidden inside cozonac bread swirls, mucenici pastries, and sweet fillings',
      'Celeriac (țelină) simmered routinely into soup bases, stews, and meat stocks',
      'Soaked wheat bread and egg binding traditional meatballs (chiftele) and stuffed cabbage mixes',
      'Brined sheep or cow cheese (telemea) and butter layered inside plain-looking mămăligă (polenta)',
    ],
    diningTip:
      'Always verify soup stocks for celeriac and egg-cream thickeners, and check whether grilled meats share a fryer or grill with breaded items. Plain polenta (mămăligă) is naturally gluten-free, provided no butter or cheese is folded in.',
    labelingNote:
      'Romania enforces EU Regulation 1169/2011, and national consumer protection rules require restaurants to list allergens and additives directly on menus or in accessible annexes.',
  },
  hr: {
    regionSummary:
      'Croatian cuisine splits between Mediterranean coastal dishes rich in olive oil, fish, and molluscs, and continental specialties featuring dairy, handmade pasta, eggs, and walnuts. Hospitality staff in tourist areas speak good English and handle dietary requests smoothly.',
    hiddenAllergens: [
      'Fish, squid, and shellfish cross-contact on shared coastal konoba charcoal grills',
      'Ground walnuts and almonds hidden in Dalmatian carob cakes, strudels, and pašticada sauces',
      'Wheat-flour thickening and anchovies or shellfish stock inside black risotto and brudet stews',
      'Fresh cheese and cream baked inside flaky continental dishes such as Zagorski štrukli',
      'Breadcrumbs and garlic-parsley mixes used to coat roasted fish, mussels, and meats',
    ],
    diningTip:
      'At coastal restaurants, ask the kitchen to cook meat or vegetables in a clean pan separate from grilled fish, squid, and mussels. Check dark meat sauces and dessert fillings carefully for ground walnuts or almonds before ordering.',
    labelingNote:
      'Croatia enforces EU Regulation 1169/2011 across restaurants, bakeries, and konobas, requiring clear allergen disclosure on menus or upon request.',
  },
  bg: {
    regionSummary:
      'Bulgarian cooking showcases yogurt, white brined cheese (sirene), crushed walnuts, and wheat-roux stews in traditional taverns (mehanas). Dishes that appear purely vegetable- or cucumber-based often conceal dairy, walnuts, or egg liaisons.',
    hiddenAllergens: [
      'Yogurt and crushed walnuts blended together inside cold tarator cucumber soup',
      'White brined cow or sheep cheese (sirene) folded inside stuffed peppers and baked vegetables',
      'Wheat flour roux (zaprazhka) thickening bean soups (bob chorba), kavarma stews, and vegetable dishes',
      'Sesame tahini (tahan) and sunflower oil blends inside savory dips, halva, and sweet spreads',
      'Egg and yogurt liaison (zastroika) whisked invisibly into traditional lamb, tripe, and lentil soups',
    ],
    diningTip:
      'Note that traditional tarator cold soup contains both yogurt and crushed walnuts, so show your Bulgarian card before ordering starters. Ask for Shopska salad without grated sirene cheese if you avoid dairy.',
    labelingNote:
      'Bulgaria enforces EU 14-allergen disclosure rules requiring foodservice venues to provide allergen information on request, though verbal confirmation with the kitchen remains essential in traditional taverns.',
  },
};
