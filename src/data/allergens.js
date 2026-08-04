export const TREE_NUTS_LIST = [
  { id: "walnut", name: { nl: "Walnoten", en: "Walnuts", de: "Walnüsse", fr: "Noix", es: "las nueces / Nuez de nogal", it: "Noci" } },
  { id: "brazil_nut", name: { nl: "Paranoten", en: "Brazil nuts", de: "Paranüsse", fr: "Noix du Brésil", es: "Nueces de Brasil", it: "Noci del Brasile" } },
  { id: "pistachio", name: { nl: "Pistachenoten", en: "Pistachios", de: "Pistazien", fr: "Pistaches", es: "Pistachos", it: "Pistacchi" } },
  { id: "almond", name: { nl: "Amandelen", en: "Almonds", de: "Mandeln", fr: "Amandes", es: "Almendras", it: "Mandorle" } },
  { id: "hazelnut", name: { nl: "Hazelnoten", en: "Hazelnuts", de: "Haselnüsse", fr: "Noisettes", es: "Avellanas", it: "Nocciole" } },
  { id: "cashew", name: { nl: "Cashewnoten", en: "Cashews", de: "Cashews", fr: "Noix de cajou", es: "Anacardos / Marañón", it: "Anacardi" } },
  { id: "pecan", name: { nl: "Pecannoten", en: "Pecans", de: "Pekannüsse", fr: "Noix de pécan", es: "Nuez pecana", it: "Noci pecan" } },
  { id: "macadamia", name: { nl: "Macadamianoten", en: "Macadamia nuts", de: "Macadamianüsse", fr: "Noix de macadamia", es: "Nueces de macadamia", it: "Noci macadamia" } },
  { id: "Nuts_general", name: { nl: "en alle noten in het algemeen", en: "and all tree nuts in general", de: "und alle Schalenfrüchte im Allgemeinen", fr: "et tous les fruits à coque en général", es: "y a todos los frutos de cáscara en general.", it: "e tutta la frutta a guscio in generale" } }
];

export const ALLERGENS = [
  {
    id: "peanut",
    name: { nl: "Pinda", en: "Peanut", de: "Erdnuss", fr: "Arachide", es: "Cacahuete", it: "Arachide", th: "ถั่วลิงสง", jp: "落花生 (ピーナッツ)", cn: "花生" },
    icon: "Wheat",
    type: "peanut",
    defaultTags: {
      nl: ["Pinda's", "Pinda-olie", "Sporen van pinda"],
      en: ["Peanuts", "Peanut Oil", "Traces"],
      de: ["Erdnüsse", "Erdnussöl", "Spuren"],
      fr: ["Arachides", "Huile d'arachide", "Traces"],
      es: ["Cacahuetes", "Aceite de cacahuete", "Las trazas de cacahuete"],
      it: ["Arachidi", "Olio di arachidi", "Tracce"]
    }
  },
  {
    id: "gluten",
    name: { nl: "Gluten", en: "Gluten / Wheat", de: "Gluten / Weizen", fr: "Gluten / Blé", es: "Gluten / Trigo", it: "Glutine / Frumento", th: "กลูเตน / ข้าวสาลี", jp: "小麦 (グルテン)", cn: "麸质 / 小麦" },
    icon: "Wheat",
    type: "gluten",
    defaultTags: {
      nl: ["Tarwe", "Rogge", "Gerst", "Haver", "Brood & Pasta", "Paneermeel / Beslag"],
      en: ["Wheat", "Rye", "Barley", "Oats", "Bread & Pasta", "Breadcrumbs / Batter"],
      de: ["Weizen", "Roggen", "Gerste", "Hafer", "Brot & Nudeln", "Paniermehl / Teig"],
      fr: ["Blé", "Seigle", "Orge", "Avoine", "Pain & Pâtes", "Chapelure / Pâte"],
      es: ["Trigo", "Centeno", "Cebada", "Avena", "Pan y Pasta", "Pan rallado / Masa"],
      it: ["Frumento", "Segale", "Orzo", "Avena", "Pane e Pasta", "Panatura / Pastella"]
    }
  },
  {
    id: "treenut",
    name: { nl: "Noten", en: "Tree Nuts", de: "Schalenfrüchte / Nüsse", fr: "Fruits à coque", es: "Todos los Frutos de cáscara", it: "Frutta a guscio", th: "ถั่วเปลือกแข็ง", jp: "ナッツ類", cn: "坚果" },
    icon: "Nut",
    type: "treenut",
    defaultTags: {
      nl: TREE_NUTS_LIST.map(n => n.name.nl),
      en: TREE_NUTS_LIST.map(n => n.name.en || n.name.nl),
      de: TREE_NUTS_LIST.map(n => n.name.de || n.name.en || n.name.nl),
      fr: TREE_NUTS_LIST.map(n => n.name.fr || n.name.en || n.name.nl),
      es: TREE_NUTS_LIST.map(n => n.name.es || n.name.en || n.name.nl),
      it: TREE_NUTS_LIST.map(n => n.name.it || n.name.en || n.name.nl)
    }
  },
  {
    id: "milk",
    name: { nl: "Melk / Lactose", en: "Milk / Dairy", de: "Milch / Laktose", fr: "Lait / Lactose", es: "Leche / Lactosa", it: "Latte / Lattosio", th: "นม / แล็คโตส", jp: "乳製品 (ミルク)", cn: "牛奶 / 乳糖" },
    icon: "Milk",
    type: "milk",
    defaultTags: {
      nl: ["Boter", "Kaas", "Room / Slagroom", "Yoghurt", "Melkpoeder", "Ghee / Wei"],
      en: ["Butter", "Cheese", "Cream / Sour Cream", "Yogurt", "Milk Powder", "Ghee / Whey"],
      de: ["Butter", "Käse", "Sahne / Rahm", "Joghurt", "Milchpulver", "Molke / Ghee"],
      fr: ["Beurre", "Fromage", "Crème", "Yaourt", "Lait en poudre", "Lactosérum"],
      es: ["Mantequilla", "Queso", "Nata / Crema", "Yogur", "Leche en polvo", "Suero de leche"],
      it: ["Burro", "Formaggio", "Panna", "Yogurt", "Latte in polvere", "Siero di latte"]
    }
  },
  {
    id: "egg",
    name: { nl: "Ei", en: "Egg", de: "Ei", fr: "Œuf", es: "Huevo", it: "Uovo", th: "ไข่", jp: "卵", cn: "鸡蛋" },
    icon: "Egg",
    type: "egg",
    defaultTags: {
      nl: ["Eigeel / Eiwit", "Mayonaise", "Eierpasta", "Schuim / Merengue", "Gebak / Beslag", "Sauzen"],
      en: ["Egg Yolk / White", "Mayonnaise", "Egg Pasta", "Meringue", "Pastry / Batter", "Sauces"],
      de: ["Eigelb / Eiweiß", "Mayonnaise", "Eiernudeln", "Baiser", "Gebäck / Teig", "Soßen"],
      fr: ["Jaune / Blanc d'œuf", "Mayonnaise", "Pâtes aux œufs", "Meringue", "Pâtisserie", "Sauces"],
      es: ["Yema / Clara", "Mayonesa", "Pasta al huevo", "Merengue", "Repostería", "Salsas"],
      it: ["Tuorlo / Albume", "Maionese", "Pasta all'uovo", "Meringa", "Pasticceria", "Salse"]
    }
  },
  {
    id: "fish",
    name: { nl: "Vis", en: "Fish", de: "Fisch", fr: "Poisson", es: "Pescado", it: "Pesce", th: "ปลา", jp: "魚類", cn: "鱼类" },
    icon: "Fish",
    type: "fish",
    defaultTags: {
      nl: ["Visolie", "Vissaus", "Anchovis", "Bouillon", "Gelatine (vis)", "Surimi"],
      en: ["Fish Oil", "Fish Sauce", "Anchovies", "Fish Stock", "Fish Gelatin", "Surimi"],
      de: ["Fischöl", "Fischsoße", "Sardellen", "Fischfond", "Fischgelatine", "Surimi"],
      fr: ["Huile de poisson", "Sauce poisson", "Anchois", "Fumet de poisson", "Gélatine", "Surimi"],
      es: ["Aceite de pescado", "Salsa de pescado", "Anchoas", "Caldo de pescado", "Gelatina", "Surimi"],
      it: ["Olio di pesce", "Salsa di pesce", "Acciughe", "Brodo di pesce", "Gelatina", "Surimi"]
    }
  },
  {
    id: "shellfish",
    name: { nl: "Schaaldieren", en: "Crustaceans / Shellfish", de: "Krebstiere", fr: "Crustacés", es: "Crustáceos", it: "Crostacei", th: "สัตว์น้ำมีเปลือก (กุ้ง/ปู)", jp: "甲殻類 (エビ・カニ)", cn: "甲壳类 (虾/蟹)" },
    icon: "Shrimp",
    type: "shellfish",
    defaultTags: {
      nl: ["Garnalen", "Kreeft", "Krab", "Scampi", "Kroepoek", "Garnalenpasta"],
      en: ["Shrimp / Prawns", "Lobster", "Crab", "Scampi", "Shrimp Crackers", "Shrimp Paste"],
      de: ["Garnelen / Krabben", "Hummer", "Krabben", "Scampi", "Krabbenchips", "Garnelenpaste"],
      fr: ["Crevettes", "Homard", "Crabe", "Scampis", "Chips de crevettes", "Pâte de crevette"],
      es: ["Gambas / Camarones", "Langosta", "Cangrejo", "Escampi", "Pan de gambas", "Pasta de camarón"],
      it: ["Gamberi / Gamberetti", "Aragosta", "Granchio", "Scampi", "Nuvole di drago", "Pasta di gamberi"]
    }
  },
  {
    id: "soy",
    name: { nl: "Soja", en: "Soy / Soybeans", de: "Soja", fr: "Soja", es: "Soja", it: "Soia", th: "ถั่วเหลือง", jp: "大豆 (ソイ)", cn: "大豆 / 黄豆" },
    icon: "Bean",
    type: "soy",
    defaultTags: {
      nl: ["Sojasaus", "Tofu / Tempeh", "Sojalecithine", "Edamame", "Sojamelk", "Miso"],
      en: ["Soy Sauce", "Tofu / Tempeh", "Soy Lecithin", "Edamame", "Soy Milk", "Miso"],
      de: ["Sojasoße", "Tofu / Tempeh", "Sojalecithin", "Edamame", "Sojamilch", "Miso"],
      fr: ["Sauce soja", "Tofu / Tempeh", "Lécithine de soja", "Edamame", "Lait de soja", "Miso"],
      es: ["Salsa de soja", "Tofu / Tempeh", "Lecitina de soja", "Edamame", "Leche de soja", "Miso"],
      it: ["Salsa di soia", "Tofu / Tempeh", "Lecitina di soia", "Edamame", "Latte di soia", "Miso"]
    }
  },
  {
    id: "sesame",
    name: { nl: "Sesam", en: "Sesame", de: "Sesam", fr: "Sésame", es: "Sésamo", it: "Sesamo", th: "งา", jp: "ごま (セサミ)", cn: "芝麻" },
    icon: "Wheat",
    type: "sesame",
    defaultTags: {
      nl: ["Sesamzaad", "Sesamolie", "Tahin", "Hummus", "Sesambrood", "Gomasio"],
      en: ["Sesame Seeds", "Sesame Oil", "Tahini", "Hummus", "Sesame Buns", "Gomasio"],
      de: ["Sesamsamen", "Sesamöl", "Tahini", "Hummus", "Sesamgebäck", "Gomasio"],
      fr: ["Graines de sésame", "Huile de sésame", "Tahin", "Houmous", "Pain au sésame", "Gomasio"],
      es: ["Semillas de sésamo", "Aceite de sésamo", "Tahini", "Hummus", "Pan de sésamo", "Gomasio"],
      it: ["Semi di sesamo", "Olio di sesamo", "Tahina", "Hummus", "Pane al sesamo", "Gomasio"]
    }
  },
  {
    id: "mustard",
    name: { nl: "Mosterd", en: "Mustard", de: "Senf", fr: "Moutarde", es: "Mostaza", it: "Senape", th: "มัสตาร์ด", jp: "マスタード (からし)", cn: "芥末 / 黄芥末" },
    icon: "Flame",
    type: "mustard",
    defaultTags: {
      nl: ["Mosterdzaad", "Mosterdsaus", "Dressings", "Marinades", "Pickles", "Worst / Vleeswaren"],
      en: ["Mustard Seeds", "Prepared Mustard", "Dressings", "Marinades", "Pickles", "Sausages"],
      de: ["Senfkörner", "Senf", "Dressings", "Marinaden", "Essiggurken", "Wurstwaren"],
      fr: ["Graines de moutarde", "Moutarde préparée", "Vinaigrettes", "Marinades", "Cornichons", "Saucisses"],
      es: ["Semillas de mostaza", "Mostaza", "Aliños / Aderezos", "Marinadas", "Pepinillos", "Embutidos"],
      it: ["Semi di senape", "Senape", "Condimenti", "Marinate", "Sottaceti", "Insaccati"]
    }
  },
  {
    id: "celery",
    name: { nl: "Selderij", en: "Celery", de: "Sellerie", fr: "Céleri", es: "Apio", it: "Sedano", th: "ขึ้นไช่", jp: "セロリ", cn: "芹菜" },
    icon: "Leaf",
    type: "celery",
    defaultTags: {
      nl: ["St Bleekselderij", "Knolselderij", "Selderijzout", "Bouillonblokjes", "Soepen & Sauzen", "Kruidenmensen"],
      en: ["Celery Stalks", "Celeriac", "Celery Salt", "Stock Cubes", "Soups & Sauces", "Spice Mixes"],
      de: ["Stangensellerie", "Knollensellerie", "Selleriesalz", "Brühwürfel", "Suppen & Soßen", "Gewürze"],
      fr: ["Céleri-branche", "Céleri-rave", "Sel de céleri", "Bouillons", "Soupes & Sauces", "Épices"],
      es: ["Apio en rama", "Apionabo", "Sal de apio", "Pastillas de caldo", "Sopas y Salsas", "Especias"],
      it: ["Sedano", "Sedano rapa", "Sale di sedano", "Dadi da brodo", "Zuppe e Salse", "Spezie"]
    }
  },
  {
    id: "sulphite",
    name: { nl: "Sulfieten", en: "Sulphites / Sulfur Dioxide", de: "Sulfite", fr: "Sulfites", es: "Sulfitos", it: "Solfiti", th: "ซัลไฟต์", jp: "亜硫酸塩 (スルフィド)", cn: "亚硫酸盐" },
    icon: "AlertTriangle",
    type: "sulphite",
    defaultTags: {
      nl: ["Wijn & Cider", "Gedroogd Fruit", "Azijn", "Aardappelpureepoeder", "Geconserveerde Groenten", "Bier"],
      en: ["Wine & Cider", "Dried Fruit", "Vinegar", "Instant Potatoes", "Preserved Veggies", "Beer"],
      de: ["Wein & Cider", "Trockenobst", "Essig", "Kartoffelpüreepulver", "Konserven", "Bier"],
      fr: ["Vin & Cidre", "Fruits secs", "Vinaigre", "Purée en poudre", "Conserves", "Bière"],
      es: ["Vino y Sidra", "Frutas desecadas", "Vinagre", "Puré de patatas", "Conservas", "Cerveza"],
      it: ["Vino e Cidro", "Frutta essiccata", "Aceto", "Purè in polvere", "Conserve", "Birra"]
    }
  },
  {
    id: "lupin",
    name: { nl: "Lupine", en: "Lupin", de: "Lupine", fr: "Lupin", es: "Altramuces", it: "Lupini", th: "ลูปิน", jp: "ルーピン (ルピナス)", cn: "羽扇豆" },
    icon: "Flower",
    type: "lupin",
    defaultTags: {
      nl: ["Lupinemeel", "Glutenvrij Brood", "Vegetarische Burgers", "Pasta met Lupine", "Gebak", "Snacks"],
      en: ["Lupin Flour", "Gluten-Free Bread", "Veggie Burgers", "Lupin Pasta", "Pastries", "Snacks"],
      de: ["Lupinenmehl", "Glutenfreies Brot", "Veggie-Burger", "Lupinen-Nudeln", "Gebäck", "Snacks"],
      fr: ["Farine de lupin", "Pain sans gluten", "Burgers végétariens", "Pâtes au lupin", "Pâtisserie", "Snacks"],
      es: ["Harina de altramuz", "Pan sin gluten", "Hamburguesas vegetarianas", "Pasta de altramuz", "Repostería", "Aperitivos"],
      it: ["Farina di lupini", "Pane senza glutine", "Burger vegetali", "Pasta ai lupini", "Dolci", "Snack"]
    }
  },
  {
    id: "mollusc",
    name: { nl: "Weekdieren", en: "Molluscs", de: "Weichtiere", fr: "Mollusques", es: "Moluscos", it: "Molluschi", th: "หอย / หมึก", jp: "软体动物 (イカ・タコ・贝类)", cn: "软体动物 (贝类/鱿鱼)" },
    icon: "Shell",
    type: "mollusc",
    defaultTags: {
      nl: ["Mosselen", "Oesters", "Inktvis / Calamari", "Slakken", "Oestersaus", "Sepia / Inkt"],
      en: ["Mussels", "Oysters", "Squid / Calamari", "Snails", "Oyster Sauce", "Cuttlefish Ink"],
      de: ["Muscheln", "Austern", "Tintenfisch / Calamari", "Schnecken", "Austernsoße", "Sepia-Tinte"],
      fr: ["Moules", "Huîtres", "Calamar / Pieuvre", "Escargots", "Sauce d'huître", "Encre de seiche"],
      es: ["Mejillones", "Ostras", "Calamares / Pulpo", "Caracoles", "Salsa de ostra", "Tinta de sepia"],
      it: ["Cozze", "Ostriche", "Calamari / Polpo", "Chiocciole", "Salsa d'ostrica", "Nero di seppia"]
    }
  }
];

export const getIconForTag = (tagName) => {
  const lower = tagName.toLowerCase();
  if (lower.includes("oil") || lower.includes("olie") || lower.includes("huile") || lower.includes("aceite") || lower.includes("olio")) return "Droplet";
  if (lower.includes("butter") || lower.includes("boter") || lower.includes("beurre") || lower.includes("mantequilla") || lower.includes("burro") || lower.includes("ghee")) return "Cookie";
  if (lower.includes("sauce") || lower.includes("saus") || lower.includes("soße") || lower.includes("salsa") || lower.includes("dip")) return "Soup";
  if (lower.includes("trace") || lower.includes("sporen") || lower.includes("spuren") || lower.includes("tracce") || lower.includes("trazas")) return "AlertTriangle";
  if (lower.includes("powder") || lower.includes("poeder") || lower.includes("pulver") || lower.includes("farine") || lower.includes("harina")) return "Sparkles";
  if (lower.includes("bread") || lower.includes("brood") || lower.includes("brot") || lower.includes("pain") || lower.includes("pan") || lower.includes("pane")) return "Wheat";
  return "Ban";
};
