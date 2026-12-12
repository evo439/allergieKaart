import type { AllergenId } from './allergen-meta';

export type FeaturedAllergenId = Extract<
  AllergenId,
  | 'peanut'
  | 'treenut'
  | 'milk'
  | 'egg'
  | 'gluten'
  | 'fish'
  | 'crustacean'
  | 'mollusc'
  | 'soy'
  | 'sesame'
  | 'mustard'
  | 'celery'
  | 'lupin'
  | 'sulphite'
  | 'celiac'
  | 'lactose'
>;

export interface AllergenGuideContent {
  overview: string;
  crossContactRisks: string[];
  labelChecklist: string[];
  safeOrderTip: string;
}

export const ALLERGEN_GUIDES: Record<
  FeaturedAllergenId,
  { en: AllergenGuideContent; nl: AllergenGuideContent }
> = {
  peanut: {
    en: {
      overview:
        'Peanuts (groundnuts) are legumes that frequently appear far beyond nut bowls—inside cooking oils, savory sauces, chili bases, and dessert fillings. When traveling across Asia, West Africa, and Europe, unrefined peanut oil and crushed peanut garnishes make dining out especially tricky because even trace amounts can trigger severe anaphylaxis.',
      crossContactRisks: [
        'Shared woks and deep fryers used for satay, spring rolls, or peanut-oil fries',
        'Shared ice cream scoops, pastry tongs, and bakery display trays',
        'Mortar-and-pestle spice grinders used to crush peanuts for salads or curries',
        'Chili oils, mole sauces, and dressings thickened with ground nuts',
      ],
      labelChecklist: [
        'Arachis hypogaea / arachis oil',
        'Groundnut / monkey nut / earthnut',
        'Hydrolyzed peanut protein',
        'Peanut flour & peanut meal',
        'Satay sauce / mandelona (peanut-flavored nuts)',
      ],
      safeOrderTip:
        'Ask the server to confirm both the cooking oil used in the fryer or wok and every ingredient in marinades and sauces. Request that your dish be prepared in a freshly washed pan with verified sunflower, canola, or olive oil.',
    },
    nl: {
      overview:
        'Pinda’s (aardnoten) zijn peulvruchten die ongemerkt opduiken in frituurolie, hartige sauzen, currypasta’s en gebak. Tijdens reizen door Azië, Afrika en Europa vormen ongeraffineerde arachideolie en gehakte pindagarnering een groot risico, omdat zelfs microscopische sporen een hevige allergische reactie kunnen uitlokken.',
      crossContactRisks: [
        'Gedeelde woks en frituurpannen waarin saté, loempia’s of friet in pindaolie worden bereid',
        'Gedeelde ijsscheppen, bakkerijtangen en vitrines voor gebak',
        'Vijzels en keukenmachines waarin pinda’s voor salades of curry’s worden fijngemalen',
        'Chili-olie, satesaus en dressings die met noten- of pindapasta zijn gebonden',
      ],
      labelChecklist: [
        'Arachideolie / aardnootolie',
        'Aardnoten / apennoten / grondnoten',
        'Gehydrolyseerd pinda-eiwit',
        'Pindameel en pindapasta',
        'Satésaus / geroosterde notenmixen',
      ],
      safeOrderTip:
        'Vraag altijd specifiek welke olie in de frituurpan of wok wordt gebruikt en laat de kok alle sauzen en marinades controleren. Vraag om bereiding in een schoongewassen pan met zonnebloem-, koolzaad- of olijfolie.',
    },
  },
  treenut: {
    en: {
      overview:
        'Tree nuts—such as almonds, walnuts, hazelnuts, cashews, pistachios, pecans, Brazil nuts, macadamias, and pine nuts—hide in pestos, creamy curries, charcuterie, and European pastries. Because kitchens often store multiple nut varieties side by side, even dishes containing one "safe" nut carry a high risk of cross-contact with others.',
      crossContactRisks: [
        'Blenders and food processors used for pesto, nut butters, or cashew-thickened curries',
        'Bakery ovens, rolling pins, and pastry counters dusted with almond or hazelnut flour',
        'Shared salad stations and dessert toppings with loose chopped nuts',
        'Cold-pressed walnut, hazelnut, or almond oils drizzled over grilled dishes',
      ],
      labelChecklist: [
        'Marzipan, frangipane & praline',
        'Gianduja & nougat',
        'Nut oils (walnut, almond, hazelnut oil)',
        'Candlenut (kemiri) & pine nut (pignoli)',
        'Artificial nut extracts & nut meal',
      ],
      safeOrderTip:
        'Specify clearly which tree nuts you must avoid—or state that all tree nuts are strictly off-limits—and ask about hidden nut pastes in sauces and dressings. Confirm that blenders and cutting boards are washed thoroughly before preparing your plate.',
    },
    nl: {
      overview:
        'Noten (boomnoten) zoals amandelen, walnoten, hazelnoten, cashewnoten, pistachenoten, pecannoten, paranoten, macadamia’s en pijnboompitten zitten vaak verstopt in pesto, romige curry’s, vleeswaren en patisserie. Doordat keukens verschillende notensoorten naast elkaar bewaren, is het risico op onderlinge kruisbesmetting erg groot.',
      crossContactRisks: [
        'Blenders en keukenmachines voor pesto, notenpasta’s of met cashewnoten gebonden curry’s',
        'Bakkerijovens, deegrollers en werkbanken waarop amandel- of hazelnootmeel wordt gebruikt',
        'Gedeelde saladebars en dessertstations met losse gehakte noten',
        'Koudgeperste walnoot-, hazelnoot- of amandelolie als afwerking over gerechten',
      ],
      labelChecklist: [
        'Marsepein, frangipane en praliné',
        'Gianduja en noga',
        'Notenoliën (walnoot-, amandel-, hazelnootolie)',
        'Kemirinoot en pijnboompitten (pignoli)',
        'Notenmeel en notenextracten',
      ],
      safeOrderTip:
        'Geef precies aan welke notensoorten verboden zijn—of dat alle noten volledig vermeden moeten worden—en vraag naar notenpasta in sauzen en dressings. Controleer of blenders en snijplanken grondig zijn gereinigd voor uw gerecht.',
    },
  },
  milk: {
    en: {
      overview:
        'Cow’s milk allergy (distinct from lactose intolerance) reacts to milk proteins—casein and whey—found in butter, cheese, cream, yogurt, and ghee. When dining out, dairy is routinely brushed onto burger buns, folded into pan sauces, or used to baste steaks and vegetables without appearing on the menu.',
      crossContactRisks: [
        'Shared flat-top grills and griddles coated with clarified butter or ghee',
        'Espresso steam wands and milk frothers at coffee shops',
        'Deli meat slicers shared between cheeses and cold cuts',
        'Pan sauces finished with a knob of cold butter right before plating',
      ],
      labelChecklist: [
        'Casein / sodium caseinate',
        'Whey / whey powder / lactalbumin',
        'Ghee / clarified butter / butterfat',
        'Skim milk powder & milk solids',
        'Lactoferrin & hydrolyzed milk protein',
      ],
      safeOrderTip:
        'Tell your server that you cannot have any dairy protein—including butter, ghee, cream, or cheese—even for cooking or garnishing. Ask for grilled meats or vegetables to be cooked in pure olive or vegetable oil in a clean pan.',
    },
    nl: {
      overview:
        'Een koemelkeiwitallergie (niet te verwarren met lactose-intolerantie) wordt veroorzaakt door melkeiwitten zoals caseïne en wei in boter, kaas, room, yoghurt en ghee. In restaurants wordt zuivel vaak ongemerkt gebruikt om broodjes te bestrijken, sauzen te binden of vlees en groenten in te bakken.',
      crossContactRisks: [
        'Gedeelde bakplaten en grillroosters die met boter of ghee zijn ingevet',
        'Stoompijpjes van espressomachines en melkopschuimers in cafés',
        'Snijmachines in broodjeszaken die zowel voor kaas als vleeswaren worden gebruikt',
        'Warme sauzen en groenten die vlak voor het serveren worden afgewerkt met een klontje roomboter',
      ],
      labelChecklist: [
        'Caseïne / natriumcaseïnaat',
        'Wei / weipoeder / lactalbumine',
        'Ghee / geklaarde boter / boterolie',
        'Magere melkpoeder en melkbestanddelen',
        'Lactoferrine en gehydrolyseerd melkeiwit',
      ],
      safeOrderTip:
        'Leg duidelijk uit dat u helemaal geen melkeiwit mag hebben—dus ook geen roomboter, ghee, room of kaas bij de bereiding of garnering. Vraag om bereiding in een schone pan met uitsluitend olijf- of zonnebloemolie.',
    },
  },
  egg: {
    en: {
      overview:
        'Eggs are one of the most versatile binding, leavening, and glazing agents in global cooking, appearing in fresh pasta, mayonnaise, meatballs, fried rice, and baked goods. Even clear broths and cocktails can hide egg white used for clarifying consommé or creating foam.',
      crossContactRisks: [
        'Shared griddles where breakfast eggs, pancakes, and burgers are cooked side by side',
        'Shared frying oil used for egg-washed battered fish, schnitzel, or tempura',
        'Bakery brushes and pastry glazes spreading egg wash onto adjacent breads',
        'Pasta water reused across fresh egg-containing tagliatelle and dried pasta',
      ],
      labelChecklist: [
        'Albumin / ovalbumin / ovomucoid',
        'Lysozyme (E1105, often in aged cheeses)',
        'Egg lecithin (E322, check source)',
        'Mayonnaise, aioli & hollandaise',
        'Meringue, marzipan & egg wash',
      ],
      safeOrderTip:
        'Ask whether breads, burger buns, or pastries have an egg wash glaze, and verify whether fresh pasta, dressings, and meat bindings contain egg. Request freshly boiled water for pasta and clean oil or a clean pan for pan-fried items.',
    },
    nl: {
      overview:
        'Eieren worden wereldwijd gebruikt als bindmiddel, rijsmiddel en glanslaag in verse pasta, mayonaise, gehaktballen, gebakken rijst en gebak. Zelfs heldere bouillons en cocktails kunnen eiwit bevatten dat wordt gebruikt om soep te klaren of schuim te maken.',
      crossContactRisks: [
        'Gedeelde bakplaten waarop spiegeleieren, pannenkoeken en burgers naast elkaar bakken',
        'Gedeeld frituurvet waarin gepaneerde schnitzels, kroketten of tempura met ei zijn gebakken',
        'Bakkwastjes en bakplaten die eiglazuur overbrengen op andere broodjes',
        'Kookwater voor pasta dat opnieuw wordt gebruikt voor zowel eierpasta als eivrije pasta',
      ],
      labelChecklist: [
        'Albumine / ovalbumine / ovomucoïde',
        'Lysozym (E1105, soms in gerijpte kaas)',
        'Eilecithine (E322, controleer herkomst)',
        'Mayonaise, aioli en hollandaisesaus',
        'Schuim (meringue) en eiglazuur',
      ],
      safeOrderTip:
        'Vraag altijd na of broodjes of gebak met ei zijn bestreken en of verse pasta, dressings en gehaktmengsels ei bevatten. Verzoek om vers kookwater voor pasta en een schone pan of aparte frituurolie.',
    },
  },
  gluten: {
    en: {
      overview:
        'Gluten-containing grains—wheat, rye, barley, spelt, kamut, and contaminated oats—are ubiquitous in restaurant kitchens as breading, soup thickeners, and soy sauce. Traveling with a wheat or gluten allergy requires extra vigilance because flour dust lingers in the air and on prep surfaces.',
      crossContactRisks: [
        'Shared deep fryers used for fries alongside battered fish, onion rings, or nuggets',
        'Shared toasters, pasta pots, and pizza ovens dusted with wheat flour',
        'Wheat flour roux (butter-flour paste) or malt vinegar in sauces and gravies',
        'Regular soy sauce and teriyaki glazes (traditionally brewed with wheat)',
      ],
      labelChecklist: [
        'Wheat, rye, barley, spelt & kamut',
        'Malt, malt extract & brewer’s yeast',
        'Seitan, couscous, bulgur & semolina',
        'Modified wheat starch & hydrolyzed wheat protein',
        'Regular soy sauce (shoyu) & wheat glucose syrup',
      ],
      safeOrderTip:
        'Ask whether soups, sauces, and gravies are thickened with wheat flour or seasoned with regular soy sauce. Confirm that fries or grilled meats are cooked in dedicated oil and on a clean surface free of breadcrumbs.',
    },
    nl: {
      overview:
        'Glutenbevattende granen—tarwe, rogge, gerst, spelt, kamut en niet-gecertificeerde haver—zitten overal in de horeca: van paneermeel en bindmiddelen tot gewone sojasaus. Reizen met een tarwe- of glutenallergie vraagt extra alertheid, omdat stuifmeel van bloem en broodkruimels gemakkelijk op werkbladen achterblijven.',
      crossContactRisks: [
        'Gedeelde frituurpannen waarin friet samen met gepaneerde snacks wordt gebakken',
        'Gedeelde broodroosters, pastapannen en pizzaovens met tarwebloem',
        'Bindmiddelen zoals roux (bloem en boter) of moutazijn in sauzen en jus',
        'Gewone sojasaus en teriyakisaus die traditioneel met tarwe zijn gebrouwen',
      ],
      labelChecklist: [
        'Tarwe, rogge, gerst, spelt en kamut',
        'Mout, moutextract en biergist',
        'Seitan, couscous, bulgur en griesmeel (semolina)',
        'Gemodificeerd tarwezetmeel en gehydrolyseerd tarwe-eiwit',
        'Gewone sojasaus (shoyu) en tarweglucose',
      ],
      safeOrderTip:
        'Vraag of soepen, sauzen en jus met tarwebloem zijn gebonden of gewone sojasaus bevatten. Controleer ook of friet en gegrild vlees in aparte olie en op een kruimelvrij oppervlak worden bereid.',
    },
  },
  fish: {
    en: {
      overview:
        'Finfish allergy can be triggered by tiny amounts of fish protein hidden in condiments, broths, and dressings even when no fish fillet is visible on the plate. Across East Asia, Southeast Asia, and Europe, fish sauce, bonito dashi, and anchovy pastes are everyday pantry staples.',
      crossContactRisks: [
        'Shared deep fryers used for battered fish and French fries or chicken',
        'Shared flat-top grills and tongs handling fish fillets alongside steaks or vegetables',
        'Steam and aerosolized proteins from boiling fish stocks or sizzling seafood pans',
        'Anchovy-based sauces (Caesar dressing, Worcestershire, puttanesca) in non-fish dishes',
      ],
      labelChecklist: [
        'Anchovies & anchovy paste',
        'Fish sauce (nam pla, nuoc mam) & dashi / bonito',
        'Worcestershire sauce & Caesar dressing',
        'Surimi / imitation crab & fish gelatin',
        'Omega-3 fish oil & isinglass (clarifying agent)',
      ],
      safeOrderTip:
        'Ask the server to check dressings, stir-fry sauces, and soup stocks for anchovies, fish sauce, or bonito flakes. Request that non-fish proteins and vegetables be cooked in a clean pan with fresh oil away from the seafood grill.',
    },
    nl: {
      overview:
        'Een visallergie kan al opspelen bij minieme hoeveelheden viseiwit in smaakmakers, bouillons en dressings, zelfs wanneer er geen stukje vis op het bord ligt. In zowel de Aziatische als de Europese keuken worden vissaus, dashi (bonito) en ansjovispasta veelvuldig als basisingrediënt gebruikt.',
      crossContactRisks: [
        'Gedeelde frituurpannen voor kibbeling of lekkerbekjes samen met friet en snacks',
        'Gedeelde grillplaten en tangen voor visfilets naast vlees of groenten',
        'Stoom en opspattende sappen bij het koken van visbouillon of bakken van vis',
        'Sauzen met ansjovis (zoals caesardressing, worcestersaus en puttanesca) in niet-visgerechten',
      ],
      labelChecklist: [
        'Ansjovis en ansjovispasta',
        'Vissaus (nam pla, nuoc mam) en dashi / bonito',
        'Worcestersaus en caesardressing',
        'Surimi / krabsticks en visgelatine',
        'Omega-3 visolie en vislijm (isinglass)',
      ],
      safeOrderTip:
        'Vraag de bediening om dressings, woksauzen en soepbouillons te controleren op ansjovis, vissaus of bonitovlokken. Verzoek om vlees of groenten in een aparte schone pan te bereiden, ver weg van de visgrill.',
    },
  },
  crustacean: {
    en: {
      overview:
        'Crustacean shellfish—including shrimp, prawns, crab, lobster, crayfish, and langoustines—is one of the most frequent causes of severe adult-onset food anaphylaxis. In Asian and coastal cuisines, dried shrimp and fermented shrimp pastes are often pulverized invisibly into curries, kimchi, and stir-fries.',
      crossContactRisks: [
        'Shared woks, paella pans, and seafood grills cooking shrimp alongside other dishes',
        'Shared fryer oil used for breaded scampi, prawn crackers, or spring rolls',
        'Shellfish stocks and bisques ladled with shared spoons',
        'Pantry pastes such as Thai kapi, Indonesian terasi, or Korean saeujeot',
      ],
      labelChecklist: [
        'Shrimp, prawn, crab, lobster & langoustine',
        'Shrimp paste (kapi, terasi, belacan, saeujeot)',
        'Glucosamine (often derived from shellfish shells)',
        'Shellfish stock, bisque & bouillabaisse',
        'Prawn crackers (kerupuk) & dried shrimp (haebi)',
      ],
      safeOrderTip:
        'Inform the kitchen immediately if you have a severe crustacean allergy and verify whether curries, kimchi, or fried rice use shrimp paste or dried shrimp. Ask for a clean pan and separate utensils away from seafood prep stations.',
    },
    nl: {
      overview:
        'Schaaldieren—waaronder garnalen, krab, kreeft, rivierkreeftjes en langoustines—zijn wereldwijd een veelvoorkomende oorzaak van ernstige anafylaxie bij volwassenen. In Aziatische en kustkeukens worden gedroogde garnalen en gefermenteerde garnalenpasta vaak onzichtbaar verwerkt in curry’s, kimchi en roerbakgerechten.',
      crossContactRisks: [
        'Gedeelde woks, paellapannen en grillplaten waarop garnalen naast andere gerechten bakken',
        'Gedeeld frituurvet voor gepaneerde garnalen, kroepoek of loempia’s',
        'Schaaldierenbouillons en bisques die met gedeelde opscheplepels worden gebruikt',
        'Oosterse kruidenpasta’s zoals Thaise kapi, Indonesische trassi of Koreaanse saeujeot',
      ],
      labelChecklist: [
        'Garnaal, gamba, krab, kreeft en langoustine',
        'Garnalenpasta (trassi, kapi, belacan, saeujeot)',
        'Glucosamine (vaak gewonnen uit schaaldierschalen)',
        'Schaaldierenbouillon, bisque en bouillabaisse',
        'Kroepoek en gedroogde garnalen',
      ],
      safeOrderTip:
        'Meld een ernstige schaaldierenallergie direct en laat controleren of curry’s, kimchi of nasi garnalenpasta of gedroogde garnalen bevatten. Vraag om een schone pan en schoon keukengerei uit de buurt van de vis- en schaaldierenhoek.',
    },
  },
  mollusc: {
    en: {
      overview:
        'Molluscs encompass bivalves (mussels, oysters, clams, scallops), cephalopods (squid/calamari, octopus, cuttlefish), and gastropods (snails/escargot). While easy to spot when served whole, molluscs hide very commonly in oyster sauce used across Chinese, Thai, and Vietnamese stir-fries.',
      crossContactRisks: [
        'Shared fryers used for calamari rings alongside fries or vegetable tempura',
        'Oyster sauce bottles and ladles shared across vegetable and meat woks',
        'Coastal grills where octopus, mussels, and clams release juices onto shared grates',
        'Paella, cioppino, and seafood risottos using mixed shellfish broths',
      ],
      labelChecklist: [
        'Oyster sauce & abalone sauce',
        'Mussels, clams, scallops & oysters',
        'Squid (calamari), octopus & cuttlefish',
        'Cuttlefish ink (nero di seppia) in black pasta',
        'Snails (escargot) & dried scallop (conpoy)',
      ],
      safeOrderTip:
        'When eating Asian or Mediterranean cuisine, specifically ask about oyster sauce, squid ink, and clam juice in sauces and vegetable dishes. Confirm that fries and grilled items do not share oil or grill space with calamari.',
    },
    nl: {
      overview:
        'Weekdieren (mollusken) omvatten tweekleppigen (mosselen, oesters, kokkels, coquilles), inktvissen (calamares, octopus, sepia) en slakken (escargots). Hoewel hele weekdieren makkelijk te herkennen zijn, schuilt het grootste gevaar in oestersaus, die zeer vaak in Aziatische roerbakgerechten wordt gebruikt.',
      crossContactRisks: [
        'Gedeelde frituurpannen waarin calamaresringen samen met friet of groenten worden gefrituurd',
        'Flessen en lepels met oestersaus bij groente- en vleeswoks',
        'Grillplaten in kustrestaurants waarop inktvis en schelpdieren sappen achterlaten',
        'Paella en visrisotto’s op basis van gemengde schelpdierenbouillons',
      ],
      labelChecklist: [
        'Oestersaus en abalonesaus',
        'Mosselen, kokkels, coquilles en oesters',
        'Inktvis (calamares), octopus en sepia',
        'Inktvisinkt (nero di seppia) in zwarte pasta of rijst',
        'Slakken (escargots) en gedroogde coquilles',
      ],
      safeOrderTip:
        'Vraag in Aziatische en mediterrane keukens specifiek naar oestersaus, inktvisinkt en mosselvocht in sauzen en groentegerechten. Controleer ook of friet en gegrild vlees gescheiden blijven van calamares.',
    },
  },
  soy: {
    en: {
      overview:
        'Soybeans are one of the most pervasive ingredients in modern food manufacturing and restaurant kitchens, appearing as soy sauce, tofu, miso, soybean oil, and soy lecithin. Because refined vegetable oil in restaurants is frequently soybean oil, travelers must ask what oil is in the fryer and salad dressings.',
      crossContactRisks: [
        'Shared woks and grills seasoned with soy sauce, teriyaki, or tamari',
        'Commercial fryers filled with unlabeled "vegetable oil" made from soybeans',
        'Bakery breads and buns made with soy flour or soy lecithin release sprays',
        'Deli meats, burgers, and vegetarian patties extended with textured soy protein',
      ],
      labelChecklist: [
        'Soy sauce, tamari, shoyu & miso',
        'Tofu, tempeh, edamame & natto',
        'Textured vegetable protein (TVP) & soy protein isolate',
        'Soy lecithin (E322) & soybean oil',
        'Hydrolyzed soy protein & vegetable broth (check source)',
      ],
      safeOrderTip:
        'Ask the kitchen to verify the exact composition of their "vegetable oil" and avoid all soy-based marinades, glazes, and bouillons. Clarify whether your allergy also extends to soy lecithin and highly refined soybean oil, as tolerance varies by individual.',
    },
    nl: {
      overview:
        'Soja is een van de meest wijdverspreide ingrediënten in zowel verpakte voeding als restaurantkeukens, onder meer in sojasaus, tofu, miso, sojaolie en sojalecithine. Omdat anonieme "plantaardige olie" in de horeca vaak sojaolie is, blijft doorvragen naar de exacte oliesoort onmisbaar.',
      crossContactRisks: [
        'Gedeelde woks en bakplaten die met sojasaus, teriyaki of ketjap worden ingebrand of geblust',
        'Frituurpannen gevuld met algemene plantaardige olie op basis van soja',
        'Brood en broodjes uit de bakkerij met sojameel of bakvormsprays met sojalecithine',
        'Vleeswaren, hamburgers en vegetarische vervangers aangelengd met soja-eiwit',
      ],
      labelChecklist: [
        'Sojasaus, tamari, shoyu, ketjap en miso',
        'Tofu, tempé, edamame en natto',
        'Getextureerd plantaardig eiwit (TVP) en soja-isolaat',
        'Sojalecithine (E322) en sojaolie',
        'Gehydrolyseerd soja-eiwit en groentebouillon',
      ],
      safeOrderTip:
        'Laat de keuken precies nagaan waar hun "plantaardige olie" uit bestaat en vermijd alle marinades, glazuurlagen en bouillons met soja. Geef ook aan of u sojalecithine en geraffineerde sojaolie wel of niet verdraagt.',
    },
  },
  sesame: {
    en: {
      overview:
        'Sesame seeds and sesame oil are staples across Middle Eastern, East Asian, Mediterranean, and bakery cuisines. Tiny sesame seeds cling stubbornly to cutting boards, conveyor toasters, and bread trays, while tahini and toasted sesame oil pack high concentrations of allergen protein.',
      crossContactRisks: [
        'Shared bakery racks, conveyor ovens, and bread slicers handling sesame-topped buns',
        'Grill surfaces and woks drizzled with toasted sesame oil as a finishing flavor',
        'Shared hummus and mezze prep stations where tahini splashes onto salads',
        'Deli knives and cutting boards holding loose seeds from seeded rolls',
      ],
      labelChecklist: [
        'Tahini / tehina & sesame paste',
        'Sesame oil (toasted or cold-pressed)',
        'Halva, gomasio & dukkah spice blends',
        'Sesamol, sesamolin & benné seeds',
        'Hummus & baba ganoush (usually contain tahini)',
      ],
      safeOrderTip:
        'Look beyond visible seeds on burger buns and ask explicitly about sesame oil in dressings, marinades, and Asian stir-fries, as well as tahini in dips. Request an unseeded roll kept separate from sesame-covered breads.',
    },
    nl: {
      overview:
        'Sesamzaad en sesamolie zijn basisingrediënten in de Midden-Oosterse, Oost-Aziatische en mediterrane keuken en in veel bakkerijen. De kleine zaadjes blijven hardnekkig kleven aan snijplanken, broodroosters en bakplaten, terwijl tahin en geroosterde sesamolie zeer geconcentreerde eiwitten bevatten.',
      crossContactRisks: [
        'Gedeelde bakkersrekken, ovens en broodsnijmachines voor sesambroodjes',
        'Woks en grillplaten waarop geroosterde sesamolie als smaakmaker wordt gebruikt',
        'Gedeelde mezze- en saladewerkbanken waar tahin op andere gerechten kan spatten',
        'Broodmessen en snijplanken waarop losse sesamzaadjes achterblijven',
      ],
      labelChecklist: [
        'Tahin / tahini en sesampasta',
        'Sesamolie (geroosterd of koudgeperst)',
        'Halva, gomasio en dukkah-kruidenmixen',
        'Sesamol, sesamoline en benné-zaad',
        'Hummus en baba ganoush (bevatten vrijwel altijd tahin)',
      ],
      safeOrderTip:
        'Let niet alleen op zichtbare sesamzaadjes op broodjes, maar vraag ook naar sesamolie in dressings, marinades en wokgerechten en naar tahin in dips. Vraag om een sesamvrij broodje dat apart is verpakt of gesneden.',
    },
  },
  mustard: {
    en: {
      overview:
        'Mustard is a mandatory EU-14 allergen that hides far beyond the yellow condiment jar—in vinaigrettes, mayonnaise, curry powders, barbecue rubs, and pickled vegetables. Because mustard seeds and flour act as natural emulsifiers, chefs routinely whisk a spoonful into pan sauces without mentioning it.',
      crossContactRisks: [
        'Shared salad dressing bottles, whisks, and squeeze bottles in prep stations',
        'Spice grinders and curry powder mixes containing ground mustard seeds',
        'Deli counters slicing mustard-coated roast beef or ham on shared slicers',
        'Marinade tubs used to tenderize meats prior to grilling',
      ],
      labelChecklist: [
        'Mustard seeds (yellow, brown, black) & mustard flour',
        'Prepared mustard (Dijon, wholegrain, English)',
        'Curry powder, garam masala & pickling spice',
        'Mayonnaise, remoulade & vinaigrette dressings',
        'Sinapis alba / Brassica juncea (botanical names)',
      ],
      safeOrderTip:
        'Ask the server to check all salad dressings, marinades, meat rubs, and cold sauces for mustard powder or prepared mustard. Request plain olive oil and lemon juice or pure vinegar on the side for salads.',
    },
    nl: {
      overview:
        'Mosterd is een wettelijk erkend EU-14 allergeen dat zich vaak buiten het mosterdpotje verschuilt: in vinaigrettes, mayonaise, kerriepoeder, barbecuerubs en ingelegde groenten. Omdat mosterdmeel een natuurlijke emulgator is, kloppen koks het regelmatig ongemerkt door dressings en vleessauzen.',
      crossContactRisks: [
        'Gedeelde gardes, mengkommen en knijpflessen bij het bereiden van saladedressings',
        'Kruidenmolens en kerriemixen waarin gemalen mosterdzaad is verwerkt',
        'Vleeswarensnijmachines voor rollade of ham met een mosterdkorst',
        'Gedeelde bakken voor vleesmarinades vóór het grillen',
      ],
      labelChecklist: [
        'Mosterdzaad (geel, bruin, zwart) en mosterdmeel',
        'Tafelmosterd (Dijon, grove mosterd, Zaanse)',
        'Kerriepoeder en inmaakkruiden',
        'Mayonaise, remoulade en sladressings',
        'Sinapis alba / Brassica juncea (Latijnse namen)',
      ],
      safeOrderTip:
        'Vraag de bediening om alle dressings, marinades, kruidenrubs en koude sauzen te controleren op mosterdpoeder of bereide mosterd. Bestel voor salades bij voorkeur losse olijfolie met citroensap of pure azijn.',
    },
  },
  celery: {
    en: {
      overview:
        'Celery—including celery stalks, leafy celery, celeriac (celery root), and celery seeds—is one of the most pervasive hidden allergens in European soups, stews, and spice blends. Stock cubes, bouillon pastes, and Bloody Mary mixes rely heavily on celery salt for savory umami depth.',
      crossContactRisks: [
        'Large stockpots simmering mirepoix (onion, carrot, celery) used across multiple menu items',
        'Shared soup ladles and blender pitchers at soup-and-salad counters',
        'Pre-mixed seasoning salts and meat rubs stored near spice bins',
        'Deli salads (potato salad, tuna salad, coleslaw) mixed with celery salt or chopped stalks',
      ],
      labelChecklist: [
        'Celeriac (celery root) & lovage (maggi plant, related)',
        'Celery salt, celery seed & celery powder',
        'Bouillon cubes, stock pastes & mirepoix',
        'Herb salts, poultry seasoning & Old Bay-style blends',
        'Apium graveolens (botanical name)',
      ],
      safeOrderTip:
        'Never assume a soup, gravy, or risotto is safe without checking the stock base—celeriac and celery salt are standard in almost all commercial bouillons. Ask the chef to prepare your protein or vegetables with plain salt, pepper, and fresh single herbs instead of mixed seasonings.',
    },
    nl: {
      overview:
        'Selderij—zowel bleekselderij en bladselderij als knolselderij en selderijzaad—is een van de lastigste verborgen allergenen in Europese soepen, stoofschotels en kruidenmixen. Bouillonblokjes, juspoeders en hartige smaakmakers leunen vrijwel altijd op selderij voor een volle smaak.',
      crossContactRisks: [
        'Grote pannen met basisbouillon (ui, wortel, selderij) die in meerdere sauzen en soepen terugkomen',
        'Gedeelde soeplepels en blenders in lunchrooms en buffetrestaurants',
        'Voorgemengde kruidenzouten en vleesrubs in de kruidenlade',
        'Kant-en-klare salades (aardappel-, tonijn- of eiersalade) met selderijzout of fijngehakte stengels',
      ],
      labelChecklist: [
        'Knolselderij, bleekselderij en bladselderij',
        'Selderijzout, selderijzaad en selderijpoeder',
        'Bouillonblokjes, fond en soepgroenten',
        'Aromat, maggi-kruidenmixen en vleeskruiden',
        'Lavas (maggikruid, nauw verwant) en Apium graveolens',
      ],
      safeOrderTip:
        'Ga er nooit zomaar van uit dat een soep, jus of risotto vrij van selderij is; bijna alle bouillons bevatten knolselderij of selderijzout. Vraag de kok om uw vlees of groenten uitsluitend op smaak te brengen met los zout, peper en verse enkele kruiden.',
    },
  },
  lupin: {
    en: {
      overview:
        'Lupin is a legume closely related to peanuts, increasingly used as lupin flour in European bakeries, gluten-free breads, pasta, and plant-based meat alternatives. Because people with severe peanut allergies can cross-react to lupin—and because it looks identical to wheat flour—labeling vigilance is critical.',
      crossContactRisks: [
        'Artisan and gluten-free bakeries using lupin flour on shared dough mixers and workbenches',
        'Shared pasta boiling pots cooking lupin-enriched gluten-free pasta',
        'Pizzerias blending lupin flour into specialty pizza crusts for crispness',
        'Shared grills cooking plant-based burgers containing lupin protein',
      ],
      labelChecklist: [
        'Lupin flour, lupin seeds & lupin bran',
        'Lupin protein concentrate / isolate',
        'Lupinus albus / sweet lupin',
        'Gluten-free bakery mixes (check flour blend)',
        'Pickled lupini beans (mediterranean bar snack)',
      ],
      safeOrderTip:
        'When ordering gluten-free bread, pizza crusts, pastries, or vegetarian burgers in Europe, ask the kitchen to check the ingredient list specifically for lupin flour. Avoid Mediterranean bar snacks resembling large yellow beans (lupini) unless confirmed safe.',
    },
    nl: {
      overview:
        'Lupine is een peulvrucht die nauw verwant is aan pinda’s en in Europa steeds vaker als lupinemeel wordt verwerkt in brood, banket, glutenvrije producten, pasta en vleesvervangers. Omdat mensen met een pinda-allergie kunnen kruisreageren op lupine en het meel onzichtbaar mengt met tarwemeel, is scherp opletten noodzakelijk.',
      crossContactRisks: [
        'Bakkerijen en glutenvrije bakkers die lupinemeel gebruiken in gedeelde deegkneders en op werkbanken',
        'Gedeelde pastapannen waarin met lupine verrijkte glutenvrije pasta wordt gekookt',
        'Pizzeria’s die lupinemeel door speciale pizzabodems mengen voor extra stevigheid',
        'Gedeelde grillplaten waarop vegetarische burgers met lupine-eiwit worden gebakken',
      ],
      labelChecklist: [
        'Lupinemeel, lupinezaad en lupinevezels',
        'Lupine-eiwitconcentraat en -isolaat',
        'Lupinus albus / zoete lupine',
        'Glutenvrije bakmixen en afbakbroodjes (controleer meelsoort)',
        'Ingelegde lupinebonen (lupini, vaak bij de borrel)',
      ],
      safeOrderTip:
        'Vraag bij het bestellen van glutenvrij brood, pizzabodems, pannenkoeken of vegetarische burgers in Europa altijd om de ingrediëntenlijst op lupinemeel te controleren. Laat gele borrelbonen (lupini) staan tenzij de herkomst zeker is.',
    },
  },
  sulphite: {
    en: {
      overview:
        'Sulphites (sulfur dioxide and related salts, E220–E228) are preservatives and antioxidants used widely in wine, beer, cider, vinegar, dried fruits, and peeled commercial potatoes. In sensitive individuals—especially those with asthma—restaurant salads, wine sauces, and pre-cut fries can provoke rapid respiratory or skin reactions.',
      crossContactRisks: [
        'Pre-peeled, vacuum-packed restaurant potatoes and fries treated with sulphite anti-browning washes',
        'Wine, balsamic vinegar, and lemon juice concentrates used to deglaze shared pans',
        'Raw crustaceans (shrimp and scampi) dusted with sulphites on fishing boats to prevent blackening',
        'Salad bars and dried fruit garnishes drizzled with sulphite-preserved dressings',
      ],
      labelChecklist: [
        'Sulfur dioxide (E220)',
        'Sodium / potassium sulphite & bisulphite (E221–E228)',
        'Potassium metabisulphite (E224)',
        'Wine, cider, beer & balsamic/wine vinegar',
        'Dried apricots, raisins & commercial lemon/lime juice',
      ],
      safeOrderTip:
        'Ask whether fries or mashed potatoes are made from fresh house-peeled potatoes rather than commercial pre-cut bags, and request meals cooked without wine or bottled vinegar reductions. Choose freshly squeezed lemon wedges instead of bottled juice.',
    },
    nl: {
      overview:
        'Sulfieten (zwaveldioxide en verwante zouten, E220–E228) zijn conserveermiddelen die veel worden toegepast in wijn, bier, cider, azijn, gedroogd fruit en voorgeschilde horeca-aardappelen. Vooral bij mensen met astma of een sulfietovergevoeligheid kunnen wijnsauzen, saladedressings en voorgesneden friet snel klachten veroorzaken.',
      crossContactRisks: [
        'Voorgeschilde, vacuümverpakte aardappelen en friet behandeld met sulfiet tegen verkleuring',
        'Wijn, balsamicoazijn en citroensap uit fles gebruikt om gedeelde pannen af te blussen',
        'Rauwe schaaldieren (zoals gamba’s en scampi’s) die op vissersschepen met sulfiet worden behandeld',
        'Saladebars en gedroogde vruchten met sulfietbevattende dressings of garneringen',
      ],
      labelChecklist: [
        'Zwaveldioxide (E220)',
        'Natrium- en kaliumsulfieten / -bisulfieten (E221–E228)',
        'Kaliummetabisulfiet (E224)',
        'Wijn, cider, bier en wijn-/balsamicoazijn',
        'Gedroogde abrikozen, rozijnen en citroensap uit fles',
      ],
      safeOrderTip:
        'Vraag na of friet en aardappelgerechten van vers geschilde aardappelen worden gemaakt in plaats van voorverpakte zakken, en vraag om bereiding zonder wijn of azijnreducties. Gebruik liever een vers partje citroen dan citroensap uit een flesje.',
    },
  },
  celiac: {
    en: {
      overview:
        'Celiac disease is a strict autoimmune condition where even microscopic crumbs of wheat, barley, or rye (below 20 ppm) damage the small intestine. Unlike mild sensitivities, dining out with celiac disease requires dedicated preparation spaces, clean oil, and separate utensils to prevent invisible cross-contact.',
      crossContactRisks: [
        'Shared deep fryers where French fries absorb gluten from breaded chicken or fish',
        'Shared pasta water, colanders, toasters, and wood-fired pizza ovens',
        'Airborne wheat flour dust settling on salads and prep counters in pizzerias and bakeries',
        'Butter dishes, jam jars, and condiment knives contaminated by regular bread crumbs',
      ],
      labelChecklist: [
        'Wheat, rye, barley, spelt, triticale & kamut',
        'Unlabeled oats (must state certified gluten-free)',
        'Malt vinegar, barley malt & malt flavoring',
        'Regular soy sauce (use tamari) & wheat glucose (check origin)',
        'Modified food starch (verify source outside EU)',
      ],
      safeOrderTip:
        'Clearly explain that you have celiac disease and require strict zero-crumb preparation—separate boiling water for pasta, a dedicated clean pan or foil, and fresh frying oil. Always verify that sauces and broths contain zero flour thickeners or regular soy sauce.',
    },
    nl: {
      overview:
        'Coeliakie is een chronische auto-immuunziekte waarbij zelfs een minuscuul kruimeltje tarwe, gerst of rogge (boven 20 ppm) het darmslijmvlies beschadigt. Uit eten gaan met coeliakie vraagt om strikte scheiding in de keuken: schoon kookwater, aparte frituurolie en schoon keukengerei zonder onzichtbare broodkruimels.',
      crossContactRisks: [
        'Gedeelde frituurpannen waarin friet kruimels en gluten opneemt van gepaneerde snacks',
        'Gedeeld pastawater, vergieten, broodroosters en steenovens voor pizza’s',
        'Zwevend tarwemeel dat in pizzeria’s en bakkerijen op salades en werkbladen neerdaalt',
        'Botervlootjes, jampotjes en messen die door gewoon brood besmet zijn geraakt',
      ],
      labelChecklist: [
        'Tarwe, rogge, gerst, spelt, triticale en kamut',
        'Gewone haver (alleen gecertificeerd glutenvrije haver is veilig)',
        'Moutazijn, gerstemout en moutextract',
        'Gewone sojasaus (kies tamari) en tarwezetmeel',
        'Tarwebloem en bindmiddelen in sauzen en soepen',
      ],
      safeOrderTip:
        'Leg uit dat u coeliakie heeft en dat er strikt kruimelvrij gewerkt moet worden: vers kookwater voor pasta, een schone pan of bakpapier en aparte frituurolie. Controleer altijd of sauzen, soepen en bouillons vrij zijn van bloem en gewone sojasaus.',
    },
  },
  lactose: {
    en: {
      overview:
        'Lactose intolerance occurs when the body lacks enough lactase enzyme to digest milk sugar (lactose), commonly triggering bloating, cramps, and digestive distress while traveling. While many people tolerate hard aged cheeses and trace butter, hidden cream, milk powder, and whey in restaurant sauces can easily overwhelm your threshold.',
      crossContactRisks: [
        'Cream, milk, or evaporated milk whisked into restaurant soups, curries, and mashed potatoes',
        'Milk powder and whey added to deli meats, seasoned crisps, and spice rubs',
        'Coffee bar espresso machines steaming cow’s milk before plant-based milk',
        'Creamy sauces and béchamel hidden inside baked pasta or gratins',
      ],
      labelChecklist: [
        'Lactose & milk sugar',
        'Milk, cream, buttermilk & condensed milk',
        'Whey, whey powder & skim milk powder',
        'Fresh soft cheeses (ricotta, mozzarella, cream cheese)',
        'Yogurt, sour cream (crème fraîche) & ice cream',
      ],
      safeOrderTip:
        'Ask whether soups, sauces, and mashed potatoes contain cream, milk, or milk powder, and request dairy-free oil instead of cream finishes when possible. Let your server know if aged hard cheeses or trace butter are acceptable, or if you need a completely lactose-free meal.',
    },
    nl: {
      overview:
        'Lactose-intolerantie ontstaat wanneer het lichaam te weinig lactase aanmaakt om melksuiker (lactose) te verteren, wat tijdens het reizen vervelende buikkrampen en darmklachten geeft. Hoewel harde gerijpte kazen vaak weinig lactose bevatten, zorgen verborgen room, melkpoeder en weipoeder in sauzen en soepen snel voor klachten.',
      crossContactRisks: [
        'Room, melk of kookroom die door restaurantsoepen, curry’s en aardappelpuree worden geklopt',
        'Melkpoeder en weipoeder in vleeswaren, gekruide snacks en kruidenmixen',
        'Stoompijpjes van koffiemachines waar plantaardige melk na koemelk wordt opgeschuimd',
        'Verborgen bechamelsaus of roomlagen in ovenschotels en gegratineerde gerechten',
      ],
      labelChecklist: [
        'Lactose en melksuiker',
        'Melk, room, karnemelk en gecondenseerde melk',
        'Wei, weipoeder en magere melkpoeder',
        'Verse zachte kazen (ricotta, roomkaas, jonge kaas)',
        'Yoghurt, zure room (crème fraîche) en roomijs',
      ],
      safeOrderTip:
        'Vraag of soepen, sauzen en puree bereid zijn met room, melk of melkpoeder en kies waar mogelijk voor olijfolie in plaats van een roomsaus. Geef duidelijk aan of een beetje boter of oude kaas voor u wel gaat, of dat u volledig lactosevrij moet eten.',
    },
  },
};
