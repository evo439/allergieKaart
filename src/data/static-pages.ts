import type { UiLocaleCode } from './languages';

export interface StaticPageSection {
  heading: string;
  paragraphs: string[];
}

export interface StaticPageCard {
  title: string;
  desc: string;
}

export interface StaticPageCopy {
  guidesUi: {
    hubMetaTitle: string;
    hubMetaDesc: string;
    hubTitle: string;
    hubSubtitle: string;
    readGuide: string;
    readCompleteGuide: string;
    viewAllGuides: string;
    homeSectionTitle: string;
    homeSectionSubtitle: string;
    hubCtaTitle: string;
    hubCtaDesc: string;
    hubCtaBtn: string;
    breadcrumbGuides: string;
    minRead: string;
    updatedLabel: string;
    keyTakeawaysTitle: string;
    practicalTipPrefix: string;
    articleCtaTitle: string;
    articleCtaDesc: string;
    articleCtaBtn: string;
    medicalDisclaimer: string;
    moreGuidesTitle: string;
  };
  about: {
    metaTitle: string;
    metaDesc: string;
    title: string;
    lead: string;
    sections: StaticPageSection[];
    safetyHeading: string;
    safetyText: string;
    disclaimerLinkText: string;
    ctaBuilder: string;
    ctaGuides: string;
    ctaContact: string;
  };
  contact: {
    metaTitle: string;
    metaDesc: string;
    title: string;
    lead: string;
    directEmailTitle: string;
    directEmailDesc: string;
    responseNote: string;
    cards: StaticPageCard[];
    emergencyLabel: string;
    emergencyText: string;
  };
}

export const STATIC_PAGES: Record<UiLocaleCode, StaticPageCopy> = {
  en: {
    guidesUi: {
      hubMetaTitle: 'Food Allergy Travel & Dining Guides — MyAllergyCard',
      hubMetaDesc:
        'Practical, research-backed guides on dining abroad with severe food allergies, hidden allergens in world cuisines, flying with EpiPens, kitchen cross-contamination, and international labeling laws.',
      hubTitle: 'Food Allergy Travel & Dining Guides',
      hubSubtitle:
        'In-depth practical guides to help travelers with food allergies, celiac disease, and intolerances navigate restaurants, airlines, and international kitchens safely.',
      readGuide: 'Read guide',
      readCompleteGuide: 'Read complete guide',
      viewAllGuides: 'View all 6 guides',
      homeSectionTitle: 'Practical Food Allergy Travel & Dining Guides',
      homeSectionSubtitle:
        'In-depth guides covering hidden allergens across world cuisines, flying with EpiPens, and kitchen cross-contact.',
      hubCtaTitle: 'Ready to prepare your trip?',
      hubCtaDesc:
        'Pair these guides with a printable Wallet PDF, A6 Chef Card, or 28-language QR digital card tailored to your exact allergies.',
      hubCtaBtn: 'Open Free Allergy Card Builder',
      breadcrumbGuides: 'Guides',
      minRead: 'min read',
      updatedLabel: 'Updated:',
      keyTakeawaysTitle: 'Key Takeaways',
      practicalTipPrefix: 'Practical tip:',
      articleCtaTitle: 'Create your free food allergy card in 28 languages',
      articleCtaDesc:
        'Select your allergens, choose your destination language, and download a printable Wallet PDF, A6 Chef Card, or Phone PNG with a 28-language QR backup.',
      articleCtaBtn: 'Open the Allergy Card Builder',
      medicalDisclaimer:
        'Medical disclaimer: This guide is provided for general travel and communication information only and does not replace medical advice from your doctor or allergist. Always confirm ingredients and preparation methods verbally with restaurant staff.',
      moreGuidesTitle: 'More Food Allergy Travel Guides',
    },
    about: {
      metaTitle: 'About MyAllergyCard — Mission, Translations & Privacy',
      metaDesc:
        'Learn how MyAllergyCard builds free, privacy-first food allergy cards in 28 languages and practical travel dining guides for people with food allergies and celiac disease.',
      title: 'About MyAllergyCard',
      lead: 'Built so travelers with food allergies, celiac disease, and food intolerances can communicate clearly with restaurant kitchens anywhere in the world — without paywalls, accounts, or watermarks.',
      sections: [
        {
          heading: 'Why we keep it 100% free forever',
          paragraphs: [
            'When you travel abroad with a severe food allergy, a single misunderstood ingredient — fish stock in a vegetable soup, peanut oil in a shared wok, or almond flour in a pastry — can turn a meal into a medical emergency. Yet many multi-language allergy cards charge per language, lock downloads behind subscriptions, or place large watermarks over printable PDFs.',
            'We believe basic safety communication tools should be accessible to everyone. MyAllergyCard is built as an ultra-fast static web application that runs directly in your browser. Hosting and maintenance are kept lightweight so we can sustain the project through non-intrusive, consent-respecting advertising placed strictly outside your cards.',
          ],
        },
        {
          heading: 'How our 28-language card system works',
          paragraphs: [
            'Our built-in library covers all 14 EU major food allergens, celiac disease, lactose intolerance, individual tree nuts (almond, walnut, hazelnut, cashew, pistachio, pecan, Brazil nut, macadamia, and pine nut), and 12 additional common triggers across 28 languages — including non-Latin scripts such as Japanese, Simplified and Traditional Chinese, Korean, Thai, Hindi, Arabic, Hebrew, Greek, and Bulgarian.',
            'Every built-in card uses structured culinary terminology rather than vague word-for-word machine output, pairs allergens with clear visual icons, and includes explicit kitchen cross-contact rules on the back of the card. You can also turn on bilingual mode so you can verify your card in your own language alongside the local language, and generate a scannable QR code that opens the same card in all 28 languages offline-friendly on any phone.',
            'If you ever spot a phrasing improvement or regional culinary nuance in any of our 28 languages, please let us know via our Contact page — community feedback helps us continuously refine translations for real-world kitchens.',
          ],
        },
        {
          heading: 'Privacy by design',
          paragraphs: [
            'Your health details belong to you. MyAllergyCard has no user accounts and no central database of medical profiles. Your selected allergens, emergency contact, EpiPen note, and saved presets stay locally in your own browser storage.',
            'When you create a QR code or shareable link, the entire card configuration is encoded directly into the URL fragment (#card=...), which web browsers never transmit to our server. Your allergies remain strictly between you and the kitchen staff you choose to show your card to.',
          ],
        },
      ],
      safetyHeading: 'Important safety reminder',
      safetyText:
        'MyAllergyCard is a communication aid only and does not provide medical advice or certified translation services. Always confirm ingredients and cross-contamination precautions verbally with restaurant staff, verify custom translations before traveling, and carry your prescribed emergency medication (such as epinephrine auto-injectors) according to your doctor’s action plan.',
      disclaimerLinkText: 'Read our full Medical Disclaimer',
      ctaBuilder: 'Create Your Free Allergy Card',
      ctaGuides: 'Browse Travel Dining Guides',
      ctaContact: 'Contact Us',
    },
    contact: {
      metaTitle: 'Contact Us — MyAllergyCard',
      metaDesc:
        'Contact MyAllergyCard for translation improvements, new language or allergen requests, bug reports, or privacy inquiries.',
      title: 'Contact MyAllergyCard',
      lead: 'Have a native-speaker translation correction, a suggestion for a new language or allergen, or a technical issue? We read every message and appreciate feedback from travelers, chefs, and dietitians.',
      directEmailTitle: 'Direct Email',
      directEmailDesc: 'Reach our team directly at:',
      responseNote: 'Typical response time: 1–3 business days.',
      cards: [
        {
          title: 'Translation Corrections',
          desc: 'If you are a native speaker or chef and notice a clearer culinary phrasing in any of our 28 card languages, include the language, the current phrase, and your suggested improvement.',
        },
        {
          title: 'Feature & Language Requests',
          desc: 'Traveling somewhere not yet covered in our 28 languages or missing a specific allergen? Tell us what you need so we can prioritize upcoming updates.',
        },
        {
          title: 'Bug Reports',
          desc: 'If a PDF export, PNG download, or card layout looks off on your device, mention your browser, operating system, and selected language so we can reproduce and fix it quickly.',
        },
        {
          title: 'Privacy & Legal Inquiries',
          desc: 'Questions regarding GDPR, cookies, or our Privacy Policy can be sent to the same email address and will be handled promptly.',
        },
      ],
      emergencyLabel: 'Not for medical emergencies:',
      emergencyText:
        'Do not email us for urgent medical questions or allergic reactions. In an emergency, use your prescribed emergency medication and call your local emergency number immediately (112 in Europe, 911 in the US/Canada, 999 in the UK, 119 in Japan).',
    },
  },

  nl: {
    guidesUi: {
      hubMetaTitle: 'Reis- & Restaurantgidsen voor Voedselallergie — MyAllergyCard',
      hubMetaDesc:
        'Praktische, goed onderbouwde gidsen over veilig uit eten in het buitenland met voedselallergie, verborgen allergenen in wereldkeukens, vliegen met een EpiPen en kruisbesmetting.',
      hubTitle: 'Reis- & Restaurantgidsen voor Voedselallergie',
      hubSubtitle:
        'Uitgebreide praktische gidsen waarmee reizigers met voedselallergieën, coeliakie en intoleranties veilig restaurants, luchtvaartmaatschappijen en buitenlandse keukens navigeren.',
      readGuide: 'Lees gids',
      readCompleteGuide: 'Lees volledige gids',
      viewAllGuides: 'Bekijk alle 6 gidsen',
      homeSectionTitle: 'Praktische gidsen voor veilig reizen & uit eten',
      homeSectionSubtitle:
        'Uitgebreide informatie over verborgen allergenen, vliegen met een EpiPen en kruisbesmetting.',
      hubCtaTitle: 'Klaar om je reis voor te bereiden?',
      hubCtaDesc:
        'Combineer deze gidsen met een printbare Pasjes-PDF, A6-Keukenkaart of digitale QR-kaart in 28 talen, precies afgestemd op jouw allergieën.',
      hubCtaBtn: 'Open de gratis allergiekaart-maker',
      breadcrumbGuides: 'Gidsen',
      minRead: 'min leestijd',
      updatedLabel: 'Bijgewerkt:',
      keyTakeawaysTitle: 'Belangrijkste punten in het kort',
      practicalTipPrefix: 'Praktische tip:',
      articleCtaTitle: 'Maak gratis je persoonlijke allergiekaart in 28 talen',
      articleCtaDesc:
        'Selecteer je allergenen, kies de taal van je bestemming en download direct een printbare pasjes-PDF, A6-keukenkaart of telefoonscherm met QR-code.',
      articleCtaBtn: 'Open de allergiekaart-maker',
      medicalDisclaimer:
        'Medische disclaimer: Deze gids is uitsluitend bedoeld als praktische reisinformatie en vervangt geen medisch advies van je arts of allergoloog. Bevestig ingrediënten en bereidingswijzen altijd mondeling met het restaurantpersoneel.',
      moreGuidesTitle: 'Meer gidsen over reizen met voedselallergie',
    },
    about: {
      metaTitle: 'Over MyAllergyCard — Missie, Vertalingen & Privacy',
      metaDesc:
        'Ontdek hoe MyAllergyCard gratis, privacyvriendelijke allergiekaarten in 28 talen en praktische reisgidsen maakt voor mensen met voedselallergie en coeliakie.',
      title: 'Over MyAllergyCard',
      lead: 'Gebouwd zodat reizigers met voedselallergieën, coeliakie en intoleranties overal ter wereld helder kunnen communiceren met de keuken — zonder betaalmuur, account of watermerk.',
      sections: [
        {
          heading: 'Waarom we altijd 100% gratis blijven',
          paragraphs: [
            'Als je op reis bent met een ernstige voedselallergie kan één verkeerd begrepen ingrediënt — vissaus in een groentegerecht, pindaolie in een gedeelde wok of amandelmeel in een dessert — een maaltijd veranderen in een noodsituatie. Toch vragen veel meertalige allergiekaarten geld per taal, een betaald abonnement voor downloads of plaatsen ze storende watermerken op PDF’s.',
            'Wij vinden dat basiscommunicatie voor voedselveiligheid voor iedereen toegankelijk moet zijn. MyAllergyCard draait als razendsnelle webapplicatie volledig in je eigen browser. Omdat we de techniek licht en overzichtelijk houden, kunnen we de site kostendekkend houden met bescheiden advertenties buiten de kaarten zelf.',
          ],
        },
        {
          heading: 'Zo werkt ons kaartensysteem in 28 talen',
          paragraphs: [
            'Onze ingebouwde bibliotheek dekt alle 14 Europese hoofdallergenen, coeliakie, lactose-intolerantie, afzonderlijke notensoorten (amandel, walnoot, hazelnoot, cashew, pistache, pecan, paranoot, macadamia en pijnboompit) en 12 extra veelvoorkomende triggers in 28 talen — waaronder niet-Latijnse schriften zoals Japans, Vereenvoudigd en Traditioneel Chinees, Koreaans, Thais, Hindi, Arabisch, Hebreeuws, Grieks en Bulgaars.',
            'Elke kaart gebruikt zorgvuldig opgebouwde culinaire termen in plaats van letterlijke machinevertalingen, combineert allergenen met duidelijke pictogrammen en toont op de achterkant concrete keukenregels tegen kruisbesmetting. Met de tweetalige modus controleer je eenvoudig je eigen taal naast de lokale vertaling, en de QR-code op de achterkant opent dezelfde kaart direct op elke telefoon.',
            'Zie je ergens in onze 28 talen een betere culinaire formulering of regionale nuance? Laat het ons gerust weten via de contactpagina — feedback van reizigers en chefs helpt ons de vertalingen continu te verbeteren.',
          ],
        },
        {
          heading: 'Privacy vanaf de basis',
          paragraphs: [
            'Jouw gezondheidsgegevens zijn van jou alleen. MyAllergyCard werkt zonder gebruikersaccounts en zonder centrale database met medische profielen. Je gekozen allergenen, noodcontact, EpiPen-opmerking en opgeslagen kaarten blijven uitsluitend lokaal in je eigen browseropslag.',
            'Wanneer je een QR-code of deellink aanmaakt, worden alle kaartgegevens rechtstreeks gecodeerd in het URL-fragment (#card=...). Browsers sturen dit gedeelte nooit mee naar onze webserver, zodat jouw allergiegegevens privé blijven op je eigen apparaat.',
          ],
        },
      ],
      safetyHeading: 'Belangrijke veiligheidsherinnering',
      safetyText:
        'MyAllergyCard is uitsluitend een communicatiehulpmiddel en biedt geen medisch advies of beëdigde vertalingen. Controleer ingrediënten en risico’s op kruisbesmetting altijd mondeling met het restaurantpersoneel, check zelf toegevoegde vertalingen vóór vertrek en draag altijd je voorgeschreven noodmedicatie (zoals een EpiPen) bij je volgens het behandelplan van je arts.',
      disclaimerLinkText: 'Lees de volledige medische disclaimer',
      ctaBuilder: 'Maak je gratis allergiekaart',
      ctaGuides: 'Bekijk reis- & eetgidsen',
      ctaContact: 'Neem contact op',
    },
    contact: {
      metaTitle: 'Contact — MyAllergyCard',
      metaDesc:
        'Neem contact op met MyAllergyCard voor vertaalverbeteringen, verzoeken voor nieuwe talen of allergenen, bugmeldingen of privacyvragen.',
      title: 'Contact met MyAllergyCard',
      lead: 'Heb je als moedertaalspreker of kok een verbetering voor een vertaling, een verzoek voor een nieuwe taal of allergeen, of loop je tegen een technisch probleem aan? We lezen elk bericht en waarderen feedback van reizigers, chefs en diëtisten.',
      directEmailTitle: 'Direct e-mailen',
      directEmailDesc: 'Bereik ons team rechtstreeks via:',
      responseNote: 'Gebruikelijke reactietijd: 1–3 werkdagen.',
      cards: [
        {
          title: 'Vertaalverbeteringen',
          desc: 'Ben je moedertaalspreker of werk je in de horeca en zie je een duidelijkere culinaire formulering in een van onze 28 talen? Geef de taal, de huidige tekst en je suggestie door.',
        },
        {
          title: 'Nieuwe Talen & Functies',
          desc: 'Reis je naar een land dat nog niet tussen onze 28 talen staat of mis je een specifiek allergeen? Laat weten wat je nodig hebt zodat we updates kunnen prioriteren.',
        },
        {
          title: 'Foutmeldingen (Bugs)',
          desc: 'Ziet een PDF-export, PNG-download of kaartweergave er vreemd uit op jouw toestel? Vermeld je browser, besturingssysteem en gekozen taal zodat we het snel kunnen oplossen.',
        },
        {
          title: 'Privacy & Juridische Vragen',
          desc: 'Vragen over de AVG/GDPR, cookies of ons privacybeleid kun je naar hetzelfde e-mailadres sturen; we behandelen ze met voorrang.',
        },
      ],
      emergencyLabel: 'Niet voor medische noodgevallen:',
      emergencyText:
        'Mail ons nooit bij acute allergische reacties of dringende medische vragen. Gebruik in een noodgeval direct je voorgeschreven noodmedicatie en bel meteen het lokale alarmnummer (112 in Europa, 911 in de VS/Canada, 999 in het VK, 119 in Japan).',
    },
  },

  de: {
    guidesUi: {
      hubMetaTitle: 'Reise- & Restaurantratgeber für Lebensmittelallergien — MyAllergyCard',
      hubMetaDesc:
        'Praxisnahe, fundierte Ratgeber für sicheres Essen im Ausland mit schweren Lebensmittelallergien, versteckten Allergenen in Landesküchen, Flügen mit EpiPen und Kreuzkontamination.',
      hubTitle: 'Reise- & Restaurantratgeber für Allergiker',
      hubSubtitle:
        'Ausführliche Praxistipps, damit Reisende mit Lebensmittelallergien, Zöliakie und Unverträglichkeiten sicher Restaurants, Flüge und internationale Küchen meistern.',
      readGuide: 'Ratgeber lesen',
      readCompleteGuide: 'Vollständigen Ratgeber lesen',
      viewAllGuides: 'Alle 6 Ratgeber ansehen',
      homeSectionTitle: 'Praktische Ratgeber für sicheres Reisen & Essen',
      homeSectionSubtitle:
        'Fundierte Tipps zu versteckten Allergenen in Weltküchen, Fliegen mit EpiPen und Hygiene in der Küche.',
      hubCtaTitle: 'Bereit für Ihre nächste Reise?',
      hubCtaDesc:
        'Kombinieren Sie diese Ratgeber mit einem druckfertigen Scheckkarten-PDF, einer A6-Küchenkarte oder einer digitalen QR-Karte in 28 Sprachen.',
      hubCtaBtn: 'Kostenlosen Allergiekarten-Generator öffnen',
      breadcrumbGuides: 'Ratgeber',
      minRead: 'Min. Lesezeit',
      updatedLabel: 'Aktualisiert:',
      keyTakeawaysTitle: 'Das Wichtigste in Kürze',
      practicalTipPrefix: 'Praxistipp:',
      articleCtaTitle: 'Erstellen Sie kostenlos Ihre Allergiekarte in 28 Sprachen',
      articleCtaDesc:
        'Wählen Sie Ihre Allergene sowie die Sprache Ihres Reiseziels und laden Sie sofort ein Scheckkarten-PDF, eine A6-Küchenkarte oder ein Handy-PNG mit 28-Sprachen-QR-Code herunter.',
      articleCtaBtn: 'Allergiekarte jetzt erstellen',
      medicalDisclaimer:
        'Medizinischer Hinweis: Dieser Ratgeber dient ausschließlich der allgemeinen Reise- und Kommunikationshilfe und ersetzt keine ärztliche Beratung. Bestätigen Sie Zutaten und Zubereitungsarten immer zusätzlich mündlich beim Restaurantpersonal.',
      moreGuidesTitle: 'Weitere Ratgeber zum Reisen mit Allergien',
    },
    about: {
      metaTitle: 'Über MyAllergyCard — Mission, Übersetzungen & Datenschutz',
      metaDesc:
        'Erfahren Sie, wie MyAllergyCard kostenlose, datenschutzfreundliche Allergiekarten in 28 Sprachen und praxisnahe Reiseratgeber für Allergiker und Menschen mit Zöliakie bereitstellt.',
      title: 'Über MyAllergyCard',
      lead: 'Entwickelt, damit Reisende mit Lebensmittelallergien, Zöliakie und Unverträglichkeiten weltweit klar mit Restaurantküchen kommunizieren können — ohne Bezahlschranke, Benutzerkonto oder Wasserzeichen.',
      sections: [
        {
          heading: 'Warum unser Angebot dauerhaft 100% kostenlos bleibt',
          paragraphs: [
            'Bei einer schweren Lebensmittelallergie auf Reisen kann eine einzige missverstandene Zutat — Fischbrühe in einer Gemüsesuppe, Erdnussöl im Wok oder Mandelmehl im Gebäck — eine Mahlzeit in einen medizinischen Notfall verwandeln. Dennoch verlangen viele Anbieter Gebühren pro Sprache, Abonnements für Downloads oder platzieren Wasserzeichen auf Ausdrucken.',
            'Wir sind überzeugt, dass grundlegende Sicherheitswerkzeuge für alle frei zugänglich sein sollten. MyAllergyCard läuft als schlanke statische Webanwendung direkt in Ihrem Browser. Dank geringer Betriebskosten finanzieren wir das Projekt über dezente, einwilligungsbasierte Werbung strikt außerhalb Ihrer Karten.',
          ],
        },
        {
          heading: 'So funktioniert unser Kartensystem in 28 Sprachen',
          paragraphs: [
            'Unsere integrierte Bibliothek umfasst alle 14 EU-Hauptallergene, Zöliakie, Laktoseintoleranz, einzelne Schalenfrüchte (Mandel, Walnuss, Haselnuss, Cashew, Pistazie, Pekannuss, Paranuss, Macadamia und Pinienkern) sowie 12 weitere häufige Auslöser in 28 Sprachen — darunter auch nicht-lateinische Schriften wie Japanisch, Chinesisch (vereinfacht & traditionell), Koreanisch, Thai, Hindi, Arabisch, Hebräisch, Griechisch und Bulgarisch.',
            'Jede Karte setzt auf präzise Küchensprache statt unscharfer Wort-für-Wort-Übersetzungen, kombiniert Allergene mit klaren Symbolen und zeigt auf der Rückseite eindeutige Regeln zur Vermeidung von Kreuzkontamination. Im zweisprachigen Modus prüfen Sie Ihre Angaben jederzeit in Ihrer Muttersprache, und der QR-Code öffnet dieselbe Karte offline-freundlich in allen 28 Sprachen.',
            'Falls Ihnen in einer unserer 28 Sprachen eine noch treffendere kulinarische Formulierung auffällt, schreiben Sie uns gerne über die Kontaktseite — Rückmeldungen aus der Praxis helfen uns, die Karten stetig zu verbessern.',
          ],
        },
        {
          heading: 'Datenschutz durch Technikgestaltung',
          paragraphs: [
            'Ihre Gesundheitsdaten gehören allein Ihnen. MyAllergyCard verzichtet vollständig auf Benutzerkonten und zentrale Datenbanken. Ihre ausgewählten Allergene, Ihr Notfallkontakt, EpiPen-Hinweise und gespeicherten Vorlagen bleiben lokal in Ihrem Browser gespeichert.',
            'Beim Erstellen eines QR-Codes oder Teil-Links wird die Kartenkonfiguration direkt im URL-Fragment (#card=...) kodiert. Browser übertragen diesen Teil niemals an unseren Server, sodass Ihre sensiblen Angaben Ihr Gerät nur dann verlassen, wenn Sie die Karte vorzeigen.',
          ],
        },
      ],
      safetyHeading: 'Wichtiger Sicherheitshinweis',
      safetyText:
        'MyAllergyCard ist ausschließlich eine Kommunikationshilfe und bietet weder medizinische Beratung noch beglaubigte Fachübersetzungen. Besprechen Sie Zutaten und Zubereitung stets mündlich mit dem Küchenteam, prüfen Sie eigene Übersetzungen vor der Reise und führen Sie Ihre verordneten Notfallmedikamente (z. B. Adrenalin-Autoinjektor) gemäß ärztlichem Notfallplan mit sich.',
      disclaimerLinkText: 'Vollständigen medizinischen Hinweis lesen',
      ctaBuilder: 'Kostenlose Allergiekarte erstellen',
      ctaGuides: 'Reiseratgeber entdecken',
      ctaContact: 'Kontakt aufnehmen',
    },
    contact: {
      metaTitle: 'Kontakt — MyAllergyCard',
      metaDesc:
        'Kontaktieren Sie MyAllergyCard für Übersetzungskorrekturen, Wünsche zu neuen Sprachen oder Allergenen, Fehlerberichte oder Datenschutzanfragen.',
      title: 'Kontakt zu MyAllergyCard',
      lead: 'Haben Sie als Muttersprachler oder Koch einen Verbesserungsvorschlag für eine Übersetzung, wünschen Sie sich eine weitere Sprache oder möchten Sie einen Fehler melden? Wir lesen jede Nachricht und schätzen Feedback von Reisenden, Köchen und Ernährungsfachkräften.',
      directEmailTitle: 'Direkte E-Mail',
      directEmailDesc: 'Sie erreichen unser Team direkt unter:',
      responseNote: 'Übliche Antwortzeit: 1–3 Werktage.',
      cards: [
        {
          title: 'Übersetzungskorrekturen',
          desc: 'Wenn Sie Muttersprachler oder Gastronom sind und eine klarere Formulierung in einer unserer 28 Sprachen kennen, nennen Sie uns bitte die Sprache, den bisherigen Wortlaut und Ihren Vorschlag.',
        },
        {
          title: 'Sprach- & Funktionswünsche',
          desc: 'Sie reisen in ein Land außerhalb unserer 28 Sprachen oder vermissen ein bestimmtes Allergen? Schreiben Sie uns, was Sie benötigen, damit wir künftige Updates planen können.',
        },
        {
          title: 'Fehlerberichte',
          desc: 'Sollte ein PDF-Export, PNG-Download oder Kartenlayout auf Ihrem Gerät fehlerhaft aussehen, nennen Sie bitte Browser, Betriebssystem und gewählte Sprache für eine schnelle Lösung.',
        },
        {
          title: 'Datenschutz & Rechtliches',
          desc: 'Fragen zur DSGVO, zu Cookies oder zu unserer Datenschutzerklärung richten Sie einfach an dieselbe E-Mail-Adresse.',
        },
      ],
      emergencyLabel: 'Nicht für medizinische Notfälle:',
      emergencyText:
        'Schreiben Sie bei akuten allergischen Reaktionen oder dringenden medizinischen Fragen keine E-Mail. Wenden Sie im Notfall sofort Ihre verordneten Notfallmedikamente an und wählen Sie den örtlichen Notruf (112 in Europa, 911 in den USA/Kanada, 999 in Großbritannien, 119 in Japan).',
    },
  },

  fr: {
    guidesUi: {
      hubMetaTitle: 'Guides Voyage & Restaurant Allergies Alimentaires — MyAllergyCard',
      hubMetaDesc:
        'Guides pratiques et documentés pour manger à l’étranger avec des allergies alimentaires sévères : allergènes cachés, vol avec EpiPen, contamination croisée et lois d’étiquetage.',
      hubTitle: 'Guides Voyage & Restaurant Allergies',
      hubSubtitle:
        'Des guides pratiques complets pour aider les voyageurs allergiques, cœliaques ou intolérants à gérer sereinement restaurants, vols et cuisines du monde.',
      readGuide: 'Lire le guide',
      readCompleteGuide: 'Lire le guide complet',
      viewAllGuides: 'Voir les 6 guides',
      homeSectionTitle: 'Guides pratiques pour voyager et manger en sécurité',
      homeSectionSubtitle:
        'Conseils détaillés sur les allergènes cachés dans les cuisines du monde, les voyages en avion avec EpiPen et les risques de contamination croisée.',
      hubCtaTitle: 'Prêt à préparer votre voyage ?',
      hubCtaDesc:
        'Associez ces guides à un PDF Portefeuille imprimable, une fiche Cuisine A6 ou une carte numérique QR en 28 langues adaptée à vos allergies.',
      hubCtaBtn: 'Créer ma carte d’allergie gratuite',
      breadcrumbGuides: 'Guides',
      minRead: 'min de lecture',
      updatedLabel: 'Mis à jour :',
      keyTakeawaysTitle: 'Points clés à retenir',
      practicalTipPrefix: 'Astuce pratique :',
      articleCtaTitle: 'Créez gratuitement votre carte d’allergie en 28 langues',
      articleCtaDesc:
        'Sélectionnez vos allergènes, choisissez la langue de destination et téléchargez un PDF Portefeuille, une fiche Cuisine A6 ou une image mobile PNG avec QR code en 28 langues.',
      articleCtaBtn: 'Ouvrir le générateur de carte',
      medicalDisclaimer:
        'Avertissement médical : Ce guide est fourni uniquement à titre d’information pratique pour le voyage et ne remplace pas l’avis de votre médecin ou allergologue. Confirmez toujours les ingrédients et méthodes de préparation oralement avec le restaurant.',
      moreGuidesTitle: 'Autres guides voyage & allergies alimentaires',
    },
    about: {
      metaTitle: 'À propos de MyAllergyCard — Mission, Traductions & Confidentialité',
      metaDesc:
        'Découvrez comment MyAllergyCard conçoit des cartes d’allergie gratuites et respectueuses de la vie privée en 28 langues ainsi que des guides pratiques pour voyager serein.',
      title: 'À propos de MyAllergyCard',
      lead: 'Conçu pour permettre aux voyageurs souffrant d’allergies alimentaires, de maladie cœliaque ou d’intolérances de communiquer clairement avec les cuisines du monde entier — sans abonnement, ni compte, ni filigrane.',
      sections: [
        {
          heading: 'Pourquoi notre outil reste 100% gratuit à vie',
          paragraphs: [
            'Lorsqu’on voyage à l’étranger avec une allergie alimentaire grave, un seul ingrédient mal compris — bouillon de poisson dans une soupe de légumes, huile d’arachide dans un wok partagé ou poudre d’amande dans une pâtisserie — peut transformer un repas en urgence médicale. Pourtant, de nombreux services facturent chaque langue, imposent un abonnement ou ajoutent un filigrane sur les PDF.',
            'Nous pensons que les outils essentiels de sécurité alimentaire doivent rester accessibles à tous. MyAllergyCard fonctionne comme une application web statique ultra-rapide directement dans votre navigateur. Nos coûts réduits nous permettent de financer le service par une publicité discrète, respectueuse de votre consentement et toujours placée en dehors des cartes.',
          ],
        },
        {
          heading: 'Comment fonctionne notre système en 28 langues',
          paragraphs: [
            'Notre bibliothèque intégrée couvre les 14 allergènes majeurs européens, la maladie cœliaque, l’intolérance au lactose, chaque fruit à coque séparément (amande, noix, noisette, cajou, pistache, pécan, noix du Brésil, macadamia et pignon de pin) ainsi que 12 autres déclencheurs courants en 28 langues — incluant les écritures japonaise, chinoise simplifiée et traditionnelle, coréenne, thaïe, hindi, arabe, hébraïque, grecque et bulgare.',
            'Chaque carte privilégie une terminologie culinaire structurée plutôt qu’une traduction automatique littérale, associe des icônes visuelles claires et détaille au verso les règles contre le contact croisé en cuisine. Le mode bilingue permet de vérifier votre texte dans votre propre langue, tandis que le QR code ouvre la carte dans les 28 langues sur n’importe quel smartphone.',
            'Si vous repérez une formulation plus naturelle ou une nuance culinaire locale dans l’une de nos 28 langues, contactez-nous via la page Contact : vos retours nous aident à perfectionner continuellement les cartes pour les restaurateurs.',
          ],
        },
        {
          heading: 'Confidentialité dès la conception',
          paragraphs: [
            'Vos données de santé vous appartiennent. MyAllergyCard n’utilise ni comptes utilisateurs ni base de données centrale de profils médicaux. Vos allergènes, contacts d’urgence, informations EpiPen et profils enregistrés restent uniquement dans le stockage local de votre navigateur.',
            'Lorsque vous générez un QR code ou un lien de partage, l’intégralité de la configuration est encodée dans le fragment d’URL (#card=...), une partie que les navigateurs ne transmettent jamais à notre serveur.',
          ],
        },
      ],
      safetyHeading: 'Rappel de sécurité important',
      safetyText:
        'MyAllergyCard est uniquement une aide à la communication et ne fournit ni avis médical ni traduction certifiée. Confirmez toujours les ingrédients et précautions contre la contamination croisée oralement avec le personnel, vérifiez vos traductions personnalisées avant le départ et gardez toujours votre traitement d’urgence prescrit (auto-injecteur d’adrénaline) à portée de main selon le protocole de votre médecin.',
      disclaimerLinkText: 'Lire l’avertissement médical complet',
      ctaBuilder: 'Créer ma carte d’allergie gratuite',
      ctaGuides: 'Parcourir les guides voyage',
      ctaContact: 'Nous contacter',
    },
    contact: {
      metaTitle: 'Contact — MyAllergyCard',
      metaDesc:
        'Contactez MyAllergyCard pour proposer une correction de traduction, demander une nouvelle langue ou un allergène, signaler un bug ou poser une question sur la confidentialité.',
      title: 'Contacter MyAllergyCard',
      lead: 'Vous êtes locuteur natif ou chef et souhaitez corriger une traduction, suggérer une langue ou un allergène, ou signaler un souci technique ? Nous lisons chaque message et apprécions l’aide des voyageurs, restaurateurs et diététiciens.',
      directEmailTitle: 'E-mail direct',
      directEmailDesc: 'Écrivez directement à notre équipe à l’adresse :',
      responseNote: 'Délai de réponse habituel : 1 à 3 jours ouvrés.',
      cards: [
        {
          title: 'Corrections de Traduction',
          desc: 'Si vous êtes locuteur natif ou professionnel de la restauration et voyez une formulation culinaire plus précise dans l’une des 28 langues, indiquez la langue, la phrase actuelle et votre suggestion.',
        },
        {
          title: 'Demandes de Langues & Fonctions',
          desc: 'Vous voyagez vers une destination absente de nos 28 langues ou il vous manque un allergène précis ? Dites-le-nous pour orienter nos prochaines mises à jour.',
        },
        {
          title: 'Signalement de Bugs',
          desc: 'Si un export PDF, un téléchargement PNG ou la mise en page pose problème sur votre appareil, précisez votre navigateur, système et langue sélectionnée.',
        },
        {
          title: 'Confidentialité & Questions Légales',
          desc: 'Toute question relative au RGPD, aux cookies ou à notre politique de confidentialité peut être envoyée à cette même adresse e-mail.',
        },
      ],
      emergencyLabel: 'Pas pour les urgences médicales :',
      emergencyText:
        'N’envoyez jamais d’e-mail en cas de réaction allergique ou de question médicale urgente. En cas d’urgence, administrez votre traitement prescrit et appelez immédiatement les secours locaux (112 en Europe, 911 aux États-Unis/Canada, 999 au Royaume-Uni, 119 au Japon).',
    },
  },

  es: {
    guidesUi: {
      hubMetaTitle: 'Guías de Viaje y Restaurantes con Alergias Alimentarias — MyAllergyCard',
      hubMetaDesc:
        'Guías prácticas y documentadas para comer en el extranjero con alergias alimentarias graves, alérgenos ocultos en cocinas del mundo, volar con EpiPen y evitar la contaminación cruzada.',
      hubTitle: 'Guías de Viaje y Restaurantes con Alergias',
      hubSubtitle:
        'Guías prácticas en profundidad para ayudar a viajeros con alergias alimentarias, celiaquía e intolerancias a comer con seguridad en restaurantes y aerolíneas de todo el mundo.',
      readGuide: 'Leer guía',
      readCompleteGuide: 'Leer guía completa',
      viewAllGuides: 'Ver las 6 guías',
      homeSectionTitle: 'Guías prácticas para viajar y comer sin riesgos',
      homeSectionSubtitle:
        'Información detallada sobre alérgenos ocultos en distintas gastronomías, volar con EpiPen y evitar el contacto cruzado en cocina.',
      hubCtaTitle: '¿Listo para preparar tu viaje?',
      hubCtaDesc:
        'Combina estas guías con tu PDF tamaño cartera, tarjeta de cocina A6 o tarjeta digital QR en 28 idiomas adaptada a tus alergias.',
      hubCtaBtn: 'Abrir el creador de tarjetas gratis',
      breadcrumbGuides: 'Guías',
      minRead: 'min de lectura',
      updatedLabel: 'Actualizado:',
      keyTakeawaysTitle: 'Puntos clave',
      practicalTipPrefix: 'Consejo práctico:',
      articleCtaTitle: 'Crea gratis tu tarjeta de alergia en 28 idiomas',
      articleCtaDesc:
        'Marca tus alérgenos, elige el idioma de destino y descarga al instante tu PDF Cartera, tarjeta Cocina A6 o imagen PNG para móvil con respaldo QR en 28 idiomas.',
      articleCtaBtn: 'Abrir creador de tarjetas',
      medicalDisclaimer:
        'Aviso médico: Esta guía se ofrece únicamente como información práctica de viaje y comunicación y no sustituye el consejo de tu médico o alergólogo. Confirma siempre los ingredientes y la preparación verbalmente con el restaurante.',
      moreGuidesTitle: 'Más guías para viajar con alergias alimentarias',
    },
    about: {
      metaTitle: 'Sobre MyAllergyCard — Misión, Traducciones y Privacidad',
      metaDesc:
        'Descubre cómo MyAllergyCard crea tarjetas de alergia alimentaria gratuitas y privadas en 28 idiomas junto con guías prácticas de viaje para personas con alergias y celiaquía.',
      title: 'Sobre MyAllergyCard',
      lead: 'Creado para que las personas con alergias alimentarias, celiaquía e intolerancias puedan comunicarse con claridad en cualquier cocina del mundo — sin pagos, cuentas ni marcas de agua.',
      sections: [
        {
          heading: 'Por qué somos 100% gratuitos para siempre',
          paragraphs: [
            'Cuando viajas al extranjero con una alergia alimentaria grave, un solo ingrediente mal interpretado — caldo de pescado en una sopa vegetal, aceite de cacahuete en un wok compartido o harina de almendra en un dulce — puede convertir una comida en una emergencia médica. Sin embargo, muchas tarjetas cobran por idioma, exigen suscripciones o añaden marcas de agua en los PDF.',
            'Creemos que las herramientas básicas de seguridad deben estar al alcance de todos. MyAllergyCard funciona como una aplicación web estática ultrarrápida directamente en tu navegador. Al mantener unos costes mínimos, sostenemos el proyecto mediante publicidad discreta y respetuosa con tu consentimiento, situada siempre fuera de tus tarjetas.',
          ],
        },
        {
          heading: 'Cómo funciona nuestro sistema en 28 idiomas',
          paragraphs: [
            'Nuestra biblioteca integrada cubre los 14 alérgenos principales de la UE, la enfermedad celíaca, la intolerancia a la lactosa, cada fruto de cáscara por separado (almendra, nuez, avellana, anacardo, pistacho, pacana, nuez de Brasil, macadamia y piñón) y otros 12 desencadenantes frecuentes en 28 idiomas, incluidos alfabetos no latinos como japonés, chino simplificado y tradicional, coreano, tailandés, hindi, árabe, hebreo, griego y búlgaro.',
            'Cada tarjeta utiliza terminología culinaria clara en lugar de traducciones literales imprecisas, acompaña los alérgenos con iconos reconocibles e incluye en el reverso normas explícitas contra la contaminación cruzada. Con el modo bilingüe puedes comprobar tu tarjeta en tu idioma junto al idioma local, y el código QR abre la misma tarjeta sin complicaciones en cualquier teléfono.',
            'Si detectas una expresión más natural o un matiz culinario regional en cualquiera de nuestros 28 idiomas, escríbenos desde la página de Contacto: los aportes de viajeros y cocineros nos ayudan a mejorar cada día.',
          ],
        },
        {
          heading: 'Privacidad desde el diseño',
          paragraphs: [
            'Tus datos de salud son solo tuyos. MyAllergyCard no tiene cuentas de usuario ni bases de datos centrales con historiales médicos. Tus alérgenos seleccionados, contacto de emergencia, nota sobre EpiPen y perfiles guardados permanecen exclusivamente en el almacenamiento local de tu navegador.',
            'Al generar un código QR o un enlace para compartir, toda la configuración se codifica directamente en el fragmento de la URL (#card=...), una parte que los navegadores nunca envían a nuestro servidor.',
          ],
        },
      ],
      safetyHeading: 'Recordatorio importante de seguridad',
      safetyText:
        'MyAllergyCard es únicamente una ayuda de comunicación y no ofrece asesoramiento médico ni traducciones juradas. Confirma siempre los ingredientes y las medidas frente al contacto cruzado verbalmente con el personal del restaurante, revisa tus textos personalizados antes de viajar y lleva siempre tu medicación de emergencia recetada (como autoinyectores de adrenalina) siguiendo las indicaciones de tu médico.',
      disclaimerLinkText: 'Leer el aviso médico completo',
      ctaBuilder: 'Crear mi tarjeta de alergia gratis',
      ctaGuides: 'Explorar guías de viaje',
      ctaContact: 'Contactar',
    },
    contact: {
      metaTitle: 'Contacto — MyAllergyCard',
      metaDesc:
        'Contacta con MyAllergyCard para corregir traducciones, solicitar nuevos idiomas o alérgenos, reportar errores o realizar consultas de privacidad.',
      title: 'Contactar con MyAllergyCard',
      lead: '¿Eres hablante nativo o chef y tienes una mejora de traducción, una sugerencia de idioma o alérgeno, o has encontrado un fallo técnico? Leemos cada mensaje y agradecemos los comentarios de viajeros, cocineros y dietistas.',
      directEmailTitle: 'Correo electrónico directo',
      directEmailDesc: 'Escribe directamente a nuestro equipo a:',
      responseNote: 'Tiempo de respuesta habitual: 1–3 días laborables.',
      cards: [
        {
          title: 'Correcciones de Traducción',
          desc: 'Si eres hablante nativo o cocinero y ves una expresión culinaria más precisa en cualquiera de los 28 idiomas, indícanos el idioma, el texto actual y tu propuesta.',
        },
        {
          title: 'Nuevos Idiomas y Funciones',
          desc: '¿Viajas a un destino aún no incluido en nuestros 28 idiomas o echas en falta algún alérgeno concreto? Cuéntanoslo para priorizar futuras actualizaciones.',
        },
        {
          title: 'Reporte de Errores',
          desc: 'Si una exportación PDF, descarga PNG o el diseño de la tarjeta no se ve bien en tu dispositivo, indica tu navegador, sistema operativo e idioma seleccionado.',
        },
        {
          title: 'Privacidad y Consultas Legales',
          desc: 'Las consultas sobre el RGPD, las cookies o nuestra Política de Privacidad pueden enviarse a la misma dirección de correo.',
        },
      ],
      emergencyLabel: 'No apto para emergencias médicas:',
      emergencyText:
        'No nos escribas por correo ante reacciones alérgicas ni consultas médicas urgentes. En caso de emergencia, usa tu medicación prescrita y llama de inmediato al teléfono de emergencias local (112 en Europa, 911 en EE. UU./Canadá, 999 en Reino Unido, 119 en Japón).',
    },
  },

  it: {
    guidesUi: {
      hubMetaTitle: 'Guide di Viaggio e Ristoranti per Allergie Alimentari — MyAllergyCard',
      hubMetaDesc:
        'Guide pratiche e approfondite per mangiare all’estero con allergie alimentari gravi, allergeni nascosti nelle cucine del mondo, volare con EpiPen e prevenire la contaminazione crociata.',
      hubTitle: 'Guide di Viaggio e Ristoranti per Allergie',
      hubSubtitle:
        'Guide pratiche dettagliate per aiutare chi viaggia con allergie alimentari, celiachia e intolleranze a gestire in sicurezza ristoranti, compagnie aeree e cucine internazionali.',
      readGuide: 'Leggi guida',
      readCompleteGuide: 'Leggi la guida completa',
      viewAllGuides: 'Vedi tutte le 6 guide',
      homeSectionTitle: 'Guide pratiche per viaggiare e mangiare in sicurezza',
      homeSectionSubtitle:
        'Approfondimenti su allergeni nascosti nelle cucine internazionali, viaggi in aereo con EpiPen e prevenzione della contaminazione crociata.',
      hubCtaTitle: 'Pronto a preparare il tuo viaggio?',
      hubCtaDesc:
        'Abbina queste guide a un PDF formato tessera, una scheda Cucina A6 o una scheda digitale QR in 28 lingue su misura per le tue allergie.',
      hubCtaBtn: 'Apri il creatore gratuito di schede',
      breadcrumbGuides: 'Guide',
      minRead: 'min di lettura',
      updatedLabel: 'Aggiornato:',
      keyTakeawaysTitle: 'Punti chiave in breve',
      practicalTipPrefix: 'Consiglio pratico:',
      articleCtaTitle: 'Crea gratis la tua scheda allergie in 28 lingue',
      articleCtaDesc:
        'Seleziona i tuoi allergeni, scegli la lingua di destinazione e scarica subito un PDF Tessera, una scheda Cucina A6 o un’immagine PNG per smartphone con backup QR in 28 lingue.',
      articleCtaBtn: 'Apri il creatore di schede',
      medicalDisclaimer:
        'Avviso medico: Questa guida fornisce esclusivamente informazioni pratiche per il viaggio e la comunicazione e non sostituisce il parere del medico o dell’allergologo. Conferma sempre ingredienti e modalità di preparazione a voce con il personale del ristorante.',
      moreGuidesTitle: 'Altre guide per viaggiare con allergie alimentari',
    },
    about: {
      metaTitle: 'Chi Siamo — MyAllergyCard: Missione, Traduzioni e Privacy',
      metaDesc:
        'Scopri come MyAllergyCard realizza schede gratuite e rispettose della privacy in 28 lingue e guide pratiche di viaggio per persone con allergie alimentari e celiachia.',
      title: 'Chi Siamo — MyAllergyCard',
      lead: 'Creato per permettere a chi viaggia con allergie alimentari, celiachia e intolleranze di comunicare con chiarezza nelle cucine di tutto il mondo — senza abbonamenti, account né filigrane.',
      sections: [
        {
          heading: 'Perché restiamo gratis al 100% per sempre',
          paragraphs: [
            'Quando viaggi all’estero con un’allergia alimentare grave, un solo ingrediente frainteso — brodo di pesce in una zuppa di verdure, olio di arachidi in un wok condiviso o farina di mandorle in un dolce — può trasformare un pasto in un’emergenza medica. Eppure molti servizi fanno pagare ogni lingua, richiedono abbonamenti per il download o applicano filigrane sui PDF.',
            'Crediamo che gli strumenti essenziali per la sicurezza alimentare debbano essere accessibili a tutti. MyAllergyCard funziona come un’applicazione web statica velocissima direttamente nel tuo browser. I costi contenuti ci permettono di sostenere il progetto con pubblicità discreta e rispettosa del consenso, sempre al di fuori delle schede.',
          ],
        },
        {
          heading: 'Come funziona il nostro sistema in 28 lingue',
          paragraphs: [
            'La nostra libreria integrata copre tutti i 14 principali allergeni UE, la celiachia, l’intolleranza al lattosio, i singoli tipi di frutta a guscio (mandorla, noce, nocciola, anacardio, pistacchio, noce pecan, noce del Brasile, macadamia e pinolo) e altri 12 allergeni comuni in 28 lingue — inclusi alfabeti non latini come giapponese, cinese semplificato e tradizionale, coreano, thailandese, hindi, arabo, ebraico, greco e bulgaro.',
            'Ogni scheda usa una terminologia culinaria strutturata anziché traduzioni letterali automatiche, abbina gli allergeni a icone chiare e riporta sul retro regole esplicite contro la contaminazione crociata. Puoi attivare la modalità bilingue per controllare la tua lingua accanto a quella locale e generare un codice QR che apre la scheda in tutte le 28 lingue su qualsiasi telefono.',
            'Se noti un’espressione più naturale o una sfumatura culinaria regionale in una delle 28 lingue, segnalacelo tramite la pagina Contatti: il contributo di viaggiatori e chef ci aiuta a migliorare costantemente le traduzioni.',
          ],
        },
        {
          heading: 'Privacy fin dalla progettazione',
          paragraphs: [
            'I tuoi dati sanitari appartengono solo a te. MyAllergyCard non prevede account utente né database centrali con profili medici. Gli allergeni selezionati, il contatto di emergenza, le note sull’EpiPen e i profili salvati restano esclusivamente nella memoria locale del tuo browser.',
            'Quando crei un codice QR o un link condivisibile, l’intera configurazione viene codificata direttamente nel frammento dell’URL (#card=...), una parte che i browser non inviano mai al nostro server.',
          ],
        },
      ],
      safetyHeading: 'Importante promemoria di sicurezza',
      safetyText:
        'MyAllergyCard è esclusivamente uno strumento di supporto alla comunicazione e non fornisce consulenza medica né traduzioni giurate. Conferma sempre a voce ingredienti e precauzioni contro la contaminazione crociata con il personale di sala e cucina, verifica le traduzioni personalizzate prima di partire e porta sempre con te i farmaci d’emergenza prescritti (come gli autoiniettori di adrenalina) secondo il piano del tuo medico.',
      disclaimerLinkText: 'Leggi il disclaimer medico completo',
      ctaBuilder: 'Crea la tua scheda allergie gratis',
      ctaGuides: 'Esplora le guide di viaggio',
      ctaContact: 'Contattaci',
    },
    contact: {
      metaTitle: 'Contatti — MyAllergyCard',
      metaDesc:
        'Contatta MyAllergyCard per correzioni di traduzione, richieste di nuove lingue o allergeni, segnalazioni di bug o domande sulla privacy.',
      title: 'Contatta MyAllergyCard',
      lead: 'Sei madrelingua o lavori in cucina e vuoi suggerire una traduzione più accurata, proporre una nuova lingua o un allergene o segnalare un problema tecnico? Leggiamo ogni messaggio e apprezziamo il feedback di viaggiatori, chef e dietisti.',
      directEmailTitle: 'Email diretta',
      directEmailDesc: 'Scrivi direttamente al nostro team all’indirizzo:',
      responseNote: 'Tempo di risposta abituale: 1–3 giorni lavorativi.',
      cards: [
        {
          title: 'Correzioni di Traduzione',
          desc: 'Se sei madrelingua o chef e noti una formulazione culinaria più chiara in una delle nostre 28 lingue, indica la lingua, la frase attuale e il miglioramento suggerito.',
        },
        {
          title: 'Richieste di Lingue e Funzioni',
          desc: 'Viaggi verso una destinazione non ancora inclusa nelle nostre 28 lingue o manca un allergene specifico? Faccelo sapere per orientare i prossimi aggiornamenti.',
        },
        {
          title: 'Segnalazione Bug',
          desc: 'Se un’esportazione PDF, un download PNG o il layout della scheda presenta problemi sul tuo dispositivo, indica browser, sistema operativo e lingua selezionata.',
        },
        {
          title: 'Privacy e Richieste Legali',
          desc: 'Le domande relative a GDPR, cookie o alla nostra Privacy Policy possono essere inviate allo stesso indirizzo email.',
        },
      ],
      emergencyLabel: 'Non per emergenze mediche:',
      emergencyText:
        'Non inviarci email per reazioni allergiche o richieste mediche urgenti. In caso di emergenza, usa subito i farmaci prescritti e chiama immediatamente il numero locale di emergenza (112 in Europa, 911 negli USA/Canada, 999 nel Regno Unito, 119 in Giappone).',
    },
  },
};
