import type { GuideArticle } from './guides-types';

export const GUIDES_IT: GuideArticle[] = [
  {
    slug: 'dining-abroad-with-food-allergies',
    image: '/images/guides/dining-abroad-with-food-allergies.webp',
    imageAlt: 'Viaggiatore con allergie alimentari che mostra una scheda tradotta per le allergie in un ristorante all estero',
    title: 'Guida completa per mangiare all’estero con allergie alimentari gravi',
    metaTitle: 'Mangiare all’estero con allergie alimentari: guida pratica | AllergyCard',
    description:
      'Un metodo pratico passo dopo passo per mangiare in sicurezza nei ristoranti all’estero: selezione preventiva, orari tranquilli, dialogo con la cucina e numeri di emergenza.',
    category: 'Viaggi e ristoranti',
    readingTimeMin: 6,
    updatedAt: '2026-12-12',
    intro:
      'Scoprire la cucina locale è uno dei piaceri più autentici di un viaggio, ma è anche il momento in cui barriere linguistiche, abitudini di cucina e ingredienti nascosti possono trasformarsi in un rischio concreto. Mangiare fuori in sicurezza non significa accontentarsi di cracker comprati al supermercato per tutta la vacanza. Serve piuttosto un metodo replicabile: scegliere i locali prima di partire, evitare le ore di punta, comunicare direttamente con chi cucina e tenere sempre pronto il proprio piano di emergenza.',
    keyTakeaways: [
      'Seleziona in anticipo ristoranti che cucinano al momento da ingredienti freschi ed evita locali che rigenerano salse o fondi industriali.',
      'Arriva all’apertura del pranzo o della cena, quando il personale ha il tempo reale per controllare etichette e usare superfici pulite.',
      'Non fidarti mai soltanto dei simboli sul menu o di un rapido «nessun problema»: fai leggere la scheda tradotta direttamente allo chef.',
      'Tieni sempre con te due autoiniettori di adrenalina validi, l’indirizzo dell’alloggio scritto nella lingua locale e il numero di emergenza del Paese.',
    ],
    sections: [
      {
        heading: '1. Prima di uscire: selezionare i locali e contattarli in anticipo',
        paragraphs: [
          'Entrare all’improvviso in un ristorante affollato di una zona turistica lascia pochissimo margine per verificare gli ingredienti con attenzione. Prima di lasciare l’hotel o l’appartamento, prepara una breve lista di due o tre locali adatti per ogni pasto. Dai la precedenza a cucine indipendenti che lavorano materie prime fresche su ordinazione, evitando catene o locali che ricevono salse pronte, brodi concentrati o piatti semilavorati da laboratori centralizzati.',
          'Scrivere un’email il giorno prima — oppure chiedere alla reception dell’hotel di telefonare nella lingua del posto — elimina metà dello stress prima ancora di sedersi. Poni due domande precise: se possono preparare un piatto privo del tuo allergene e se possono utilizzare pentole pulite, utensili dedicati e olio fresco. Se per email o telefono rispondono in modo vago o sbrigativo, scarta subito quel ristorante.',
        ],
        bullets: [
          'Salva offline indirizzo, numero di telefono e note sui tuoi allergeni nella lingua locale nel caso mancasse connessione dati.',
          'Preferisci menu essenziali e cotture semplici in padella o alla griglia rispetto a buffet, chioschi con wok condivisi o menu degustazione fissi.',
          'Tieni sempre un’alternativa di riserva nelle vicinanze o alimenti sicuri acquistati in precedenza, così la fame non ti spingerà mai a compromessi rischiosi.',
        ],
      },
      {
        heading: '2. Scegliere l’orario giusto fuori dalle ore di punta',
        paragraphs: [
          'Un cameriere che può entrare con calma in cucina e confrontarsi con il cuoco offre molte più garanzie di chi sta gestendo dieci tavoli contemporaneamente il venerdì alle nove di sera. Presentarsi subito all’apertura del servizio significa trovare piani di lavoro appena sanificati, olio pulito nelle friggitrici e la disponibilità necessaria per leggere le confezioni di brodi, spezie o condimenti.',
          'Cenare presto funziona anche come margine di sicurezza pratico. Se arrivi alle 13:00 o all’apertura serale e scopri che ogni fondo di cottura contiene crostacei oppure che le patatine condividono la friggitrice con pesce impanato, avrai tutto il tempo per ringraziare, uscire serenamente e raggiungere la tua seconda scelta.',
        ],
        tip: 'Nei Paesi con cene tardive — come Spagna, Italia o Argentina — l’inizio del servizio di pranzo o i primi trenta minuti dall’apertura serale rappresentano quasi sempre la finestra più calma per parlare con la cucina.',
      },
      {
        heading: '3. Procedura passo dopo passo al tavolo',
        paragraphs: [
          'Affronta ogni pasto al ristorante come una sequenza ordinata anziché limitarti a una domanda veloce al momento dell’ordine. La maggior parte degli errori nasce quando l’avviso si ferma all’ingresso o viene riferito a memoria dal cameriere.',
        ],
        bullets: [
          'Prima di sederti: mostra la scheda allergie nella lingua locale al personale di sala e chiedi se la cucina può gestire in sicurezza il tuo livello di gravità.',
          'Prima di ordinare: scegli piatti semplici con pochi intingoli e chiedi che la scheda fisica venga portata direttamente allo chef o al responsabile di cucina.',
          'Verifica a voce: al ritorno del cameriere, chiedi esattamente quale modifica verrà applicata (ad esempio cottura in padella pulita con olio d’oliva invece del burro).',
          'All’arrivo del piatto: fatti confermare ad alta voce che si tratta della porzione preparata per la tua allergia, soprattutto se altri commensali hanno ordinato piatti simili.',
          'Prima di assaggiare: controlla visivamente che non vi siano guarnizioni impreviste, semi di sesamo, frutta a guscio tritata o lucidature al burro.',
        ],
      },
      {
        heading: '4. Leggere i menu locali senza tirare a indovinare',
        paragraphs: [
          'Anche quando il locale propone un menu tradotto in italiano o in inglese, le traduzioni turistiche tralasciano spesso gli ingredienti di base. Una voce che recita «curry di verdure» o «insalata della casa» difficilmente segnala la pasta di gamberi fermentati nel fondo del curry, la salsa di pesce nel condimento o i pinoli mescolati sotto le foglie.',
          'Impara i nomi locali dei tuoi allergeni e dei derivati culinari più insidiosi — come dadi da brodo, roux di farina, burro chiarificato o oli non raffinati — e diffida dei traduttori automatici sui nomi regionali dei piatti. Usa una scheda allergie redatta da madrelingua affiancata al menu invece di tradurre parola per parola al tavolo.',
        ],
      },
      {
        heading: '5. Preparazione alle emergenze e numeri medici nel mondo',
        paragraphs: [
          'Prima di toccare cibo, assicurati che entrambi gli autoiniettori di adrenalina siano a portata di mano — mai nella cassaforte in camera né in una valigia lontana — e controllane la data di scadenza. Tieni scritto su carta l’indirizzo esatto del tuo alloggio nei caratteri locali così da poterlo mostrare o leggere ai soccorsi senza esitazioni.',
          'Salva sul telefono il numero di emergenza sanitaria di ogni Paese dell’itinerario e annota come dire «anafilassi» o «reazione allergica grave, difficoltà respiratoria» nella lingua del posto. Segui sempre il piano terapeutico scritto dal tuo allergologo: usa l’adrenalina tempestivamente ai primi sintomi sistemici, sdraiati con le gambe sollevate in caso di capogiro (oppure resta seduto se fatichi a respirare) e recati in pronto soccorso anche se i sintomi sembrano migliorare.',
        ],
        table: {
          caption: 'Numeri di emergenza sanitaria per destinazione',
          headers: ['Paese o area', 'Numero di emergenza', 'Indicazioni utili per chi viaggia'],
          rows: [
            ['Unione Europea e SEE', '112', 'Gratuito in tutti gli Stati membri; di norma è disponibile assistenza in inglese.'],
            ['Regno Unito', '999 o 112', 'Entrambi collegano con ambulanza, polizia e vigili del fuoco.'],
            ['Stati Uniti e Canada', '911', 'Numero unico per emergenza sanitaria, polizia e vigili del fuoco.'],
            ['Giappone', '119', 'Ambulanza e vigili del fuoco (110 è la polizia). Molte città offrono interpreti telefonici.'],
            ['Thailandia', '1669', 'Servizio medico di emergenza nazionale (1155 per la Polizia Turistica).'],
            ['Australia', '000', 'Numero principale di emergenza (da cellulare funziona anche il 112).'],
            ['Nuova Zelanda', '111', 'Numero unico per ambulanza, polizia e vigili del fuoco.'],
            ['Corea del Sud', '119', 'Ambulanza e vigili del fuoco; il 1330 offre traduzione turistica 24 ore su 24.'],
            ['Cina continentale', '120', 'Ambulanza medica (110 è la polizia). Tieni l’indirizzo scritto in caratteri cinesi.'],
            ['Singapore', '995', 'Ambulanza di emergenza e vigili del fuoco (SCDF).'],
            ['Indonesia', '118 o 119', 'Servizi di ambulanza (il 112 è attivo a Giacarta, Bali e nei centri principali).'],
            ['Turchia', '112', 'Centrale unica di emergenza su tutto il territorio nazionale.'],
          ],
        },
      },
    ],
    relatedLinks: [
      { label: 'Crea gratis la tua scheda allergie', href: '/it/' },
      { label: 'Scheda allergie in giapponese', href: '/cards/japanese-allergy-card/' },
      { label: 'Scheda allergie in thailandese', href: '/cards/thai-allergy-card/' },
      { label: 'Tutte le guide su allergie e viaggi', href: '/it/guides/' },
    ],
  },
  {
    slug: 'hidden-allergens-world-cuisines',
    image: '/images/guides/hidden-allergens-world-cuisines.webp',
    imageAlt: 'Ingredienti delle cucine internazionali dove si nascondono allergeni in brodi, paste aromatiche e salse',
    title: 'Allergeni nascosti nelle cucine del mondo: ciò che i menu non dicono',
    metaTitle: 'Allergeni nascosti nelle cucine del mondo: giapponese, thai, indiana e oltre | AllergyCard',
    description:
      'Scopri dove si nascondono pesce, crostacei, grano, latticini, sesamo e frutta a guscio in brodi, paste, oli e salse delle tradizioni culinarie più diffuse.',
    category: 'Rischi in cucina',
    readingTimeMin: 7,
    updatedAt: '2026-12-12',
    intro:
      'Gran parte delle reazioni allergiche in viaggio non deriva da ingredienti evidenti ignorati per distrazione, ma da basi aromatiche che i cuochi usano esattamente come sale e pepe. Una zuppa di verdure dal brodo limpido preparata con scaglie di tonnetto essiccato, una verdura saltata lucidata con salsa d’ostriche o uno spezzatino legato con mandorle tritate raramente insospettiscono su un menu tradotto. Sapere dove si celano questi ingredienti ti permette di porre domande mirate prima che il piatto arrivi in padella.',
    keyTakeaways: [
      'Brodi di base, paste aromatiche e lucidature finali rappresentano il rischio più subdolo perché quasi mai compaiono sul menu.',
      'Il grano è presente nella salsa di soia classica (shoyu), nella soia dolce (kecap manis) e in molte salse d’ostriche, rendendo insicuri piatti di riso apparentemente innocui.',
      'Frutta a guscio e semi frullati — come pasta di anacardi, noci di kemiri, romesco o tahina — addensano curry e salse senza lasciare pezzi visibili.',
      'Chiedi sempre informazioni su olio di cottura, base del brodo e finiture aggiunte all’ultimo secondo al pass.',
    ],
    sections: [
      {
        heading: '1. Asia orientale: fondi liquidi e oli nelle cucine giapponese e cinese',
        paragraphs: [
          'Nella cucina giapponese il principale trabocchetto per chi è allergico a pesce e grano sta nei fondi liquidi invisibili. Il brodo dashi tradizionale si ottiene lasciando in infusione alga kombu con katsuobushi (fiocchi di tonnetto essiccato) o niboshi (sardine essiccate): di conseguenza zuppa di miso, tofu agedashi, brodo per udon e perfino verdure stufate contengono proteine di pesce pur sembrando piatti vegetali. Inoltre lo shoyu (salsa di soia) fermenta da soia e grano, e sia il mirin condito sia le glasse teriyaki contengono normalmente salsa di soia.',
          'Nei ristoranti cinesi ricorrono due insidie frequenti: salse legate con soia o grano e oli da wok. La salsa d’ostriche — ricavata da estratto di molluschi e spesso addensata con amidi di grano — condisce contorni semplici come i broccoli cinesi al vapore. Le salse hoisin e ai fagioli neri uniscono soia, sesamo e spesso grano. Nella cucina cantonese e tradizionale si impiega inoltre olio di arachidi tostato o non raffinato per saltare ad alta temperatura.',
        ],
      },
      {
        heading: '2. Sud-est asiatico: paste fermentate in Thailandia e noci di kemiri in Indonesia',
        paragraphs: [
          'La cucina thailandese utilizza nam pla (salsa di pesce) e kapi (pasta fermentata di gamberetti) in quasi tutte le ricette salate, dall’insalata di papaya verde fino alle paste di curry dall’aspetto puramente erbaceo. Il mortaio tradizionale (krok) usato per pestare curry e som tam trattiene spesso residui di gamberetti essiccati e arachidi anche dopo un rapido risciacquo con acqua.',
          'Le tradizioni indonesiana e malese presentano un rischio spesso sconosciuto ai viaggiatori europei: il kemiri (noce delle Molucche o candlenut), un frutto a guscio che viene macinato per dare corposità cremosa a rendang, soto e curry vegetali. A questo si aggiungono il terasi (pasta di crostacei fermentati usata nei sambal e nel riso fritto nasi goreng) e il kecap manis (salsa di soia dolce con soia e grano usata in marinature e glasse).',
        ],
      },
      {
        heading: '3. Subcontinente indiano: ghee, pasta di anacardi e olio di senape',
        paragraphs: [
          'Molti curry indiani a base di pomodoro e cipolla sembrano privi di latticini, ma in cucina le spezie vengono soffritte nel ghee (burro chiarificato) oppure piatti come dal makhani e tikka masala vengono mantecati alla fine con burro e panna. Anche se la chiarificazione elimina gran parte del siero, possono restare tracce di proteine del latte sufficienti a scatenare una reazione.',
          'Salse vellutate come il korma o lo shahi paneer vengono spesso addensate frullando anacardi o mandorle ammollate fino a ottenere una crema liscia priva di frammenti riconoscibili. Nelle cucine regionali dell’India settentrionale e orientale l’olio di senape è un grasso di cottura quotidiano, mentre la farina di ceci (besan) riveste le pakora e lega le polpette vegetali kofta.',
        ],
      },
      {
        heading: '4. Classici europei: Francia, Italia e Spagna sotto osservazione',
        paragraphs: [
          'Nella ristorazione francese la tecnica del «monter au beurre» — incorporare burro freddo nel fondo di cottura di carne o pesce subito prima di impiattare — avviene per riflesso automatico sulla linea calda. Le pasticcerie francesi lavorano costantemente con farina di mandorle (financier, frangipane, macaron) e pralinato di nocciole, generando polveri sottili e contaminazione diffusa sui banchi.',
          'Nelle cucine italiane, oltre alla farina di grano e ai latticini grattugiati sul pass, va sorvegliato il pesto alla genovese: accanto ai pinoli e ai formaggi stagionati, alcune varianti commerciali impiegano anacardi o noci non sempre evidenti, mentre l’acqua di bollitura della pasta viene riutilizzata per tutto il servizio. In Spagna le salse romesco e la picada legano pesci, stufati e verdure grigliate con mandorle e nocciole tostate, e alcune paella di verdure vengono cotte con brodo di pesce o crostacei.',
        ],
      },
      {
        heading: '5. Grecia e Medio Oriente: sesamo nascosto, latticini e frutta a guscio',
        paragraphs: [
          'Dalla Grecia alla Turchia fino al Levante, il sesamo compare ben oltre i panini con i semi in superficie. La tahina (crema di sesamo macinato) costituisce la base di hummus, baba ghanoush, halva e numerose salse per kebab e insalate, mentre l’olio di sesamo aromatizza impasti e contorni. Pinoli, pistacchi e noci compaiono all’interno di foglie di vite ripiene (dolma), riso pilaf, polpette speziate e dolci sciropposi come il baklava.',
          'Nelle taverne mediterranee può capitare che salse allo yogurt colato, formaggi sbriciolati o focacce spennellate di burro vengano considerati dettagli secondari: dichiara quindi in modo esplicito allergie a latte, sesamo e frutta a guscio prima che arrivino gli antipasti.',
        ],
        table: {
          caption: 'Riferimento rapido: cucina, ingrediente nascosto e allergene probabile',
          headers: ['Cucina', 'Ingrediente o piatto insidioso', 'Allergeni probabili'],
          rows: [
            ['Giapponese', 'Brodo dashi, shoyu, tofu agedashi, glassa teriyaki', 'Pesce (tonnetto/sardina), soia, grano'],
            ['Thailandese', 'Nam pla, kapi, insalata som tam, paste di curry', 'Pesce, crostacei, arachidi'],
            ['Indonesiana', 'Kemiri (candlenut), terasi, kecap manis', 'Frutta a guscio, crostacei, soia, grano'],
            ['Cinese', 'Salsa d’ostriche, hoisin, olio da wok, sfoglie dim sum', 'Molluschi, soia, grano, sesamo, arachidi'],
            ['Indiana', 'Ghee, salse per korma, olio di senape, pastella besan', 'Latte, anacardo/mandorla, senape, legumi'],
            ['Francese', 'Salse montate al burro, bisque, macaron, brioche', 'Latte, uovo, crostacei, mandorla/nocciola, grano'],
            ['Italiana', 'Pesto (talora con noci/anacardi), acqua di pasta, gelato', 'Pinoli/noci/anacardi, latte, uovo, grano'],
            ['Spagnola', 'Salsa romesco, picada, brodo della paella, croquetas', 'Mandorla/nocciola, pesce, crostacei, grano, latte, uovo'],
            ['Greca e mediorientale', 'Tahina, hummus, baklava, ripieni di dolma e pilaf', 'Sesamo, pistacchio/noce/pinolo, latte, grano'],
          ],
        },
      },
    ],
    relatedLinks: [
      { label: 'Scheda per allergia alle arachidi', href: '/allergens/peanut-allergy-card/' },
      { label: 'Scheda allergie in thailandese', href: '/cards/thai-allergy-card/' },
      { label: 'Scheda allergie in giapponese', href: '/cards/japanese-allergy-card/' },
      { label: 'Scheda per celiachia e senza glutine', href: '/allergens/celiac-disease-gluten-free-card/' },
    ],
  },
  {
    slug: 'flying-with-food-allergies-epipen',
    image: '/images/guides/flying-with-food-allergies-epipen.webp',
    imageAlt: 'Bagaglio a mano con autoiniettori di adrenalina, salviette detergenti, certificato medico e spuntini sicuri per il volo',
    title: 'Volare con allergie alimentari e autoiniettori di adrenalina',
    metaTitle: 'Volare con allergie alimentari e EpiPen / Jext: guida pratica | AllergyCard',
    description:
      'Regole fondamentali per viaggiare in aereo con allergie gravi: farmaci in cabina, controlli di sicurezza, pulizia del posto, pasti sicuri e limiti delle compagnie aeree.',
    category: 'Viaggi in aereo',
    readingTimeMin: 6,
    updatedAt: '2026-12-12',
    intro:
      'Un volo a lungo raggio concentra diverse preoccupazioni in uno spazio ridotto: regole aeroportuali per i farmaci, file strette in cui i vicini aprono snack a pochi centimetri e pasti preparati lontano da casa. Non potendo controllare tutto ciò che portano a bordo gli altri passeggeri, volare in sicurezza significa gestire con rigore ciò che dipende da te: tenere i farmaci in cabina, pulire l’area del sedile, portare il proprio cibo e sapere cosa aspettarti davvero dalla compagnia aerea.',
    keyTakeaways: [
      'Porta sempre almeno due autoiniettori di adrenalina validi nel bagaglio sotto il sedile anteriore: mai nel bagaglio da stiva.',
      'Conserva le confezioni originali con etichetta della farmacia a tuo nome e porta un certificato medico datato per i controlli di sicurezza.',
      'Pulisci tavolino, braccioli, fibbia e schermo con salviette umidificate detergenti: il gel idroalcolico NON elimina le proteine alimentari.',
      'Avvisa la compagnia aerea alla prenotazione, ma ricorda che nessun vettore può garantire una cabina completamente priva di allergeni.',
    ],
    sections: [
      {
        heading: '1. Autoiniettori sempre in cabina, mai in stiva',
        paragraphs: [
          'Le stive degli aerei subiscono sbalzi termici estremi e i bagagli registrati vengono smarriti o consegnati in ritardo ogni giorno. Gli autoiniettori di adrenalina (come EpiPen, Jext o Fastjekt) devono viaggiare con te in cabina — preferibilmente nella borsa personale riposta sotto il sedile davanti, così da poterli afferrare all’istante anche se le cappelliere restano chiuse per turbolenza.',
          'Porta almeno due dispositivi non scaduti, perché una singola dose non sempre basta a risolvere un’anafilassi e in volo non è possibile chiamare un’ambulanza. Tienili lontani sia dalle bocchette dell’aria calda sia dalle pareti gelide vicino al finestrino, e verifica dalla finestrella trasparente prima dell’imbarco che la soluzione sia limpida. Per soggiorni lunghi o mete remote, valuta con il tuo medico se portare una confezione doppia di scorta.',
        ],
      },
      {
        heading: '2. Controlli di sicurezza, etichette e certificato medico',
        paragraphs: [
          'Le autorità di sicurezza aeroportuale — tra cui le norme europee e la TSA statunitense — consentono il trasporto in cabina di farmaci liquidi necessari e autoiniettori anche oltre il limite standard dei 100 ml o in presenza di aghi protetti. Tuttavia, superare i controlli senza intoppi dipende dalla chiarezza dei documenti.',
          'Lascia gli autoiniettori nelle scatole originali della farmacia con l’etichetta della prescrizione abbinata al nome sul passaporto. Porta un breve certificato medico datato (in inglese e, se utile, nella lingua di destinazione) che attesti diagnosi, necessità di tenere con te adrenalina e antistaminici e piano d’emergenza. Riponi tutto in una custodia vivace e visibile per non dimenticare mai un dispositivo nelle vaschette dello scanner.',
        ],
        tip: 'Controlla le scadenze almeno tre settimane prima della partenza per avere il tempo di rinnovare la ricetta, e verifica le eventuali regole dei Paesi di transito.',
      },
      {
        heading: '3. Imbarco prioritario, pulizia del posto e realtà a bordo',
        paragraphs: [
          'I passeggeri dei voli precedenti lasciano briciole, aloni appiccicosi e residui di cibo su tavolini, braccioli, schermi e cinture di sicurezza. Diverse compagnie consentono a chi soffre di allergie gravi di richiedere l’imbarco anticipato al gate, guadagnando due minuti tranquilli per pulire la propria postazione prima che il corridoio si riempia.',
          'Passa con cura salviette umidificate con tensioattivi o sapone neutro: i comuni gel igienizzanti a base alcolica NON rimuovono le proteine di arachidi o latte dalle superfici, mentre l’azione meccanica della salvietta umida le asporta fisicamente dalla plastica. Appoggia un tovagliolo pulito sul tavolino prima di posare oggetti, ispeziona la tasca del sedile davanti per verificare che non vi siano carte di snack dimenticate e lavati le mani con acqua e sapone prima di mangiare.',
        ],
      },
      {
        heading: '4. Cosa garantiscono davvero le compagnie aeree e cosa no',
        paragraphs: [
          'Contatta il servizio di assistenza speciale della compagnia subito dopo l’acquisto del biglietto e conferma nuovamente al check-in e al gate. A seconda del vettore, l’equipaggio può evitare di distribuire bustine di arachidi sul volo, creare una fascia cuscinetto intorno alla tua fila o diffondere un cortese annuncio ai vicini chiedendo di non aprire snack con quel determinato allergene.',
          'Anche quando la compagnia collabora, considera queste misure come protezioni aggiuntive e mai come garanzia assoluta. Nessun vettore controlla tutti gli alimenti acquistati dai passeggeri al terminal e non esiste un aereo clinicamente esente da allergeni. Se reagisci ai vapori di pesce o crostacei, chiedi un posto lontano dalle cucine di bordo (galley), verifica se la cassetta medica contenga fiale di adrenalina (ricordando che non sempre gli assistenti di volo possono somministrarle) e tieni presente che i pasti speciali di bordo riportano quasi sempre avvertenze su possibili contaminazioni.',
        ],
      },
      {
        heading: '5. Cibo sicuro da portare con sé e checklist pre-partenza',
        paragraphs: [
          'Per qualsiasi tratta superiore a un breve spostamento, porta nello zaino pasti solidi e confezionati a lunga conservazione sufficienti per l’intero viaggio più un margine di sei ore per eventuali ritardi. Alimenti solidi come panini chiusi, cracker, frutta intera, barrette sigillate o pasta secca in bicchiere superano i controlli senza restrizioni sui liquidi, mentre creme spalmabili, yogurt e zuppe oltre 100 ml possono essere bloccati in assenza di esenzione medica.',
          'Avere cibo affidabile nello zaino ti evita di dover scegliere tra il digiuno e un vassoio di bordo incerto a diecimila metri di quota. Controlla la tabella e la lista qui sotto prima di partire.',
        ],
        table: {
          caption: 'Preparazione ai controlli di sicurezza e gestione in cabina',
          headers: ['Aspetto pratico', 'Cosa preparare prima del volo', 'Attenzione chiave in aeroporto o a bordo'],
          rows: [
            ['Farmaci salvavita', 'Almeno 2 autoiniettori validi in scatola originale con ricetta', 'Sempre sotto il sedile anteriore in cabina, mai nel bagaglio in stiva'],
            ['Documentazione', 'Lettera medica firmata e piano d’azione per anafilassi', 'Dichiarare il kit ai controlli se richiesto dal personale'],
            ['Pulizia della seduta', 'Salviette umidificate detergenti e tovagliolo o telo pulito', 'Non sostituire la pulizia umida con gel idroalcolico'],
            ['Scorte alimentari', 'Cibo solido sigillato per volo, scali e margine di 6 ore', 'Evitare salse o creme >100 ml senza esenzione medica'],
            ['Assistenza compagnia', 'Segnalazione anticipata e promemoria al gate', 'Considerare gli annunci di cortesia un supporto, non una garanzia totale'],
          ],
        },
        bullets: [
          'Due autoiniettori di adrenalina non scaduti con etichetta farmaceutica nominativa.',
          'Certificato medico bilingue più antistaminici ed eventuale broncodilatatore prescritto.',
          'Salviette umidificate detergenti per tavolino, braccioli, fibbia e schermo.',
          'Schede allergie tradotte sia per gli aeroporti di scalo sia per la meta finale.',
          'Scorta sufficiente di snack e pasti solidi sigillati per volo ed eventuali ritardi.',
          'Assicurazione sanitaria di viaggio con copertura esplicita per emergenze allergiche.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Crea la tua scheda allergie da viaggio', href: '/it/' },
      { label: 'Scheda per allergia alle arachidi', href: '/allergens/peanut-allergy-card/' },
      { label: 'Tutte le guide su allergie e viaggi', href: '/it/guides/' },
    ],
  },
  {
    slug: 'kitchen-cross-contamination-guide',
    image: '/images/guides/kitchen-cross-contamination-guide.webp',
    imageAlt: 'Postazione di cucina professionale che mostra i punti critici della contaminazione crociata come friggitrici e piastre',
    title: 'Contaminazione crociata nei ristoranti: dove nascono davvero gli errori',
    metaTitle: 'Contaminazione crociata in cucina al ristorante: guida pratica | AllergyCard',
    description:
      'Scopri dove si trasferiscono gli allergeni nelle cucine professionali — friggitrici condivise, piastre, acqua di cottura, affettatrici, frullatori e pass — e quali alternative chiedere.',
    category: 'Sicurezza in cucina',
    readingTimeMin: 6,
    updatedAt: '2026-12-12',
    intro:
      'Capita più spesso di quanto si pensi: chiedi se un piatto contiene frutta a guscio, latte o grano, ti rispondono di no, e venti minuti dopo compaiono i sintomi. Spesso la ricetta di per sé era sicura, ma le proteine allergeniche sono finite nel piatto per contatto crociato sulla linea di preparazione. Le cucine dei ristoranti sono progettate per lavorare velocemente in spazi ristretti, non in condizioni sterili. Conoscere i punti esatti in cui avviene il trasferimento ti aiuta a chiedere soluzioni concrete e realistiche.',
    keyTakeaways: [
      'Friggitrici condivise, piastre continue e cuocipasta trasferiscono rapidamente proteine tra preparazioni che sembrano del tutto separate.',
      'Il calore della cottura NON distrugge gli allergeni alimentari: raschiare la piastra o riutilizzare l’olio non rende sicura la preparazione.',
      'Affettatrici, frullatori da bar, tostapane e taglieri in legno sono punti critici spesso trascurati durante il servizio veloce.',
      'Chiedi accorgimenti pratici — padella appena lavata, foglio di alluminio pulito o rinuncia ai fritti — seguendo le indicazioni del tuo medico sulla tua soglia di sensibilità.',
    ],
    sections: [
      {
        heading: '1. Friggitrici condivise e vasche di bollitura',
        paragraphs: [
          'Patatine fritte, tortilla chips e verdure fritte figurano tra gli alimenti più ingannevoli del menu. Pur non contenendo glutine, latte né molluschi all’origine, vengono quasi sempre immerse nella stessa vasca d’olio in cui poco prima sono stati fritti calamari infarinati, mozzarelline panate o cotolette.',
          'Poiché le temperature di frittura non denaturano gli allergeni alimentari, le proteine si accumulano nell’olio per tutto il servizio. Lo stesso meccanismo riguarda i cuocipasta industriali e le pentole per tagliolini asiatici: in molte cucine italiane e orientali si sbollentano nello stesso cestello e nella medesima acqua porzioni di pasta di grano, tagliatelle all’uovo e ravioli di gamberi.',
        ],
      },
      {
        heading: '2. Piastre continue, wok e padelle riutilizzate',
        paragraphs: [
          'Sulle piastre in acciaio (plancha) cuociono fianco a fianco bistecche, panini imburrati, formaggio fuso, filetti di pesce e uova. Una raschiata veloce con la spatola sposta i residui bruciati visibili, ma lascia sulla superficie una pellicola invisibile di burro fuso e proteine.',
          'Nelle postazioni wok molto rapide, il cuoco versa un mestolo d’acqua sul wok rovente, spazzola per due secondi con bambù, svuota e salta immediatamente l’ordine successivo. Questo basta a non mescolare i sapori, non certo a proteggere da allergie gravi a crostacei, sesamo o arachidi. Chiedere che il proprio piatto venga cotto in una padella in acciaio appena lavata — oppure su un foglio pulito di alluminio spesso — è molto più sicuro.',
        ],
      },
      {
        heading: '3. Affettatrici, frullatori, tostapane e taglieri',
        paragraphs: [
          'Anche la zona fredda e il banco bar nascondono insidie silenziose. Le affettatrici per salumi e formaggi trattengono residui di proteine casearie sotto il coprilama e nelle fessure meccaniche: passare un panno umido sulla lama esterna non pulisce gli interstizi interni.',
          'I frullatori del bar alternano frappè al latte vaccino, bevande alla mandorla e preparazioni con burro d’arachidi dopo un rapido getto d’acqua. Tostapane e piastre per toast rilasciano briciole di grano sul pane senza glutine, mentre i taglieri di legno assorbono oli di frutta a guscio e succhi di pesce nei solchi lasciati dai coltelli.',
        ],
      },
      {
        heading: '4. Vapore in cucina aperta ed errori dell’ultimo secondo al pass',
        paragraphs: [
          'Chi ha una sensibilità molto elevata a pesce, crostacei o arachidi può reagire non solo ingerendo tracce, ma anche inalando vapori e aerosol vicino a bolliture aperte di frutti di mare, griglie teppanyaki o lance vapore delle macchine da caffè usate sia con latte vaccino sia con bevande vegetali alla frutta a guscio.',
          'Perfino quando il cuoco esegue perfettamente la ricetta, l’incidente può accadere al pass, il banco caldo dove i camerieri ritirano i piatti. Qualcuno può pulire il bordo con uno strofinaccio venuto a contatto con formaggio grattugiato, aggiungere prezzemolo da una ciotola vicina alle noci tritate o posare un ricciolo di burro alle erbe per pura abitudine. Specificare «nessuna guarnizione finale, niente burro a crudo e nessuna pulizia del bordo con panni di servizio» previene gli errori dell’ultimo istante.',
        ],
      },
      {
        heading: '5. Buffet, insalatone self-service e soluzioni pratiche per la cucina',
        paragraphs: [
          'Buffet alberghieri, colazioni self-service e salad bar concentrano tutti i rischi nello stesso spazio: gli ospiti scambiano le pinze tra pasta fredda e insalata verde, fanno cadere crostini nelle salse o schizzano latte vicino ai cereali. Per allergie gravi, chiedi al personale di impiattare una porzione direttamente dalle scorte integre in cucina prima che vengano esposte al pubblico.',
          'Consulta la tabella seguente per individuare subito le attrezzature critiche e richiedere alternative concretamente gestibili durante il servizio.',
        ],
        table: {
          caption: 'Attrezzature a rischio e alternative pratiche da richiedere in cucina',
          headers: ['Attrezzatura o zona', 'Perché avviene il contatto crociato', 'Alternativa sicura e realistica'],
          rows: [
            ['Friggitrice condivisa', 'Pastelle di grano, latticini e pesce contaminano l’olio.', 'Evitare i fritti; chiedere patate lesse, al forno o in padella pulita.'],
            ['Piastra / plancha', 'Burro, panini, pesce e crostacei cuociono sulla stessa lastra.', 'Chiedere padella appena lavata o cottura su foglio di alluminio pulito.'],
            ['Cuocipasta / bollitore', 'L’acqua accumula amido di grano, uovo e residui di ripieni.', 'Richiedere pentola pulita con acqua fresca e scolapasta dedicato.'],
            ['Affettatrice e taglieri in legno', 'Residui nascosti sotto il coprilama e nei tagli del legno.', 'Chiedere taglio a mano con coltello pulito su tagliere sintetico sanificato.'],
            ['Frullatore da bar', 'Latte, soia e frutta a guscio condividono la caraffa con sciacqui rapidi.', 'Chiedere caraffa lavata a fondo o scegliere bevande sigillate non frullate.'],
            ['Tostapane e piastra toast', 'Briciole di grano e formaggio fuso restano tra le resistenze.', 'Richiedere pane non tostato o scaldato in forno su carta pulita.'],
            ['Buffet e salad bar', 'Pinze scambiate, briciole cadute e schizzi tra vassoi.', 'Chiedere una porzione servita direttamente dalle scorte chiuse in cucina.'],
          ],
        },
        bullets: [
          'Chiedi sempre se l’olio delle patatine viene usato esclusivamente per patate.',
          'Verifica che carne o pesce alla griglia non vengano spennellati con burro o salse a fine cottura.',
          'Fai rimuovere ogni guarnizione aggiunta a mano sul pass (prezzemolo, sesamo, crostini, granella).',
          'Negli hotel, richiedi pane, affettati e frutta tagliati a parte in cucina prima dell’apertura del buffet.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Scheda per celiachia e senza glutine', href: '/allergens/celiac-disease-gluten-free-card/' },
      { label: 'Scheda per allergia alle arachidi', href: '/allergens/peanut-allergy-card/' },
      { label: 'Crea gratis la tua scheda allergie', href: '/it/' },
    ],
  },
  {
    slug: 'global-allergen-labeling-laws',
    image: '/images/guides/global-allergen-labeling-laws.webp',
    imageAlt: 'Etichette alimentari internazionali a confronto con differenti regole legali sugli allergeni',
    title: 'Leggi sull’etichettatura degli allergeni nel mondo a confronto',
    metaTitle: 'Leggi sugli allergeni nel mondo: UE, Regno Unito, USA, Giappone e oltre | AllergyCard',
    description:
      'Confronta le normative sugli allergeni in UE-14, Regno Unito (Legge di Natasha), USA (Top 9), Giappone, Canada e Australia/NZ per evitare zone d’ombra in viaggio.',
    category: 'Normativa alimentare',
    readingTimeMin: 6,
    updatedAt: '2026-12-12',
    intro:
      'Un allergene che in Italia compare evidenziato in grassetto su qualsiasi confezione del supermercato può essere nascosto in modo del tutto legale sotto diciture come «aromi naturali» o «spezie» appena si varca una frontiera. Le normative internazionali differiscono profondamente su tre punti: quali alimenti rientrano tra gli allergeni obbligatori, se i ristoranti debbano informare per legge e come vengano gestite le avvertenze sulle tracce. Conoscere le regole del Paese di destinazione evita errori di lettura davanti agli scaffali.',
    keyTakeaways: [
      'Non esiste un elenco mondiale unico: senape e sedano sono obbligatori in UE e Regno Unito, facoltativi negli USA e assenti in Australia e Nuova Zelanda.',
      'La lista statunitense (Top 9) esclude i molluschi (vongole, cozze, ostriche) e non impone di segnalare orzo e segale come accade in Europa.',
      'Il Giappone rende obbligatori 8 allergeni sui prodotti confezionati (inclusi grano saraceno e noce), mentre mandorla, anacardo e sesamo sono solo «raccomandati».',
      'Fuori dall’Europa la ristorazione ha obblighi molto meno rigidi rispetto ai prodotti confezionati: verifica sempre a voce al ristorante.',
    ],
    sections: [
      {
        heading: '1. Unione Europea (UE-14) e Legge di Natasha nel Regno Unito',
        paragraphs: [
          'In tutta l’Unione Europea e nello SEE, il Regolamento (UE) n. 1169/2011 impone di dichiarare 14 allergeni sia sugli alimenti preimballati sia su quelli sfusi serviti in ristoranti, panifici e gastronomie. L’elenco comprende cereali contenenti glutine (grano, segale, orzo, avena), crostacei, uova, pesce, arachidi, soia, latte, otto tipi specifici di frutta a guscio, sedano, senape, sesamo, anidride solforosa/solfiti oltre 10 mg/kg, lupini e molluschi.',
          'Il Regno Unito mantiene gli stessi 14 allergeni e dall’ottobre 2021 ha rafforzato la tutela sui cibi pronti con la Legge di Natasha. Qualsiasi alimento confezionato sul luogo per vendita diretta (PPDS) — come panini, wrap o dolci imbustati prima che il cliente li scelga — deve riportare sull’etichetta l’elenco completo degli ingredienti con i 14 allergeni ben evidenziati.',
        ],
        tip: 'Zona d’ombra europea: noce di cocco e pinoli non rientrano di norma nella definizione legale di frutta a guscio dell’elenco UE-14, e le diciture «può contenere» restano volontarie.',
      },
      {
        heading: '2. Stati Uniti: i 9 allergeni FALCPA e il FASTER Act',
        paragraphs: [
          'Negli Stati Uniti la legge federale FALCPA disciplina gli alimenti confezionati sotto controllo FDA e il FASTER Act ha aggiunto il sesamo come nono allergene principale dal 1° gennaio 2023. I Top 9 statunitensi coprono quindi latte, uova, pesce, crostacei, frutta a guscio, arachidi, grano, soia e sesamo.',
          'I viaggiatori europei incontrano negli USA quattro lacune rilevanti: primo, i molluschi (vongole, ostriche, cozze, capesante) NON rientrano nella regola sui crostacei; secondo, orzo e segale NON sono allergeni a dichiarazione obbligatoria (lo è solo il grano, mentre «gluten-free» è un’indicazione volontaria); terzo, senape, sedano e lupini possono celarsi sotto «spices» o «natural flavors»; quarto, la legge FALCPA riguarda i prodotti confezionati e non i menu dei ristoranti.',
        ],
      },
      {
        heading: '3. Giappone: 8 allergeni obbligatori contro 20 raccomandati',
        paragraphs: [
          'La legge giapponese sull’etichettatura alimentare suddivide gli allergeni dei prodotti confezionati in due fasce. Otto «materie prime specificate» sono rigorosamente obbligatorie per frequenza o gravità delle reazioni: gambero/mazzancolla, granchio, noce (resa obbligatoria nel 2023 con piena applicazione dal marzo 2025), grano, grano saraceno (soba), uovo, latte e arachide.',
          'Un secondo gruppo di 20 allergeni — tra cui mandorla, anacardo, noce di macadamia, sesamo, soia, salmone, sgombro, calamaro, abalone, kiwi e gelatina — è soltanto fortemente raccomandato e non imposto per legge. Chi è allergico ad anacardi, nocciole, pistacchi o sesamo deve leggere l’intera lista ingredienti e ricordare che in Giappone i menu dei ristoranti non sono soggetti all’etichettatura obbligatoria.',
        ],
      },
      {
        heading: '4. Canada e Australia / Nuova Zelanda (PEAL)',
        paragraphs: [
          'Il Canada adotta regole più ampie degli Stati Uniti su punti decisivi: le etichette canadesi devono indicare obbligatoriamente senape, molluschi oltre ai crostacei, solfiti e tutte le fonti di glutine (grano, orzo, segale, avena e triticale), oltre a uova, latte, arachidi, sesamo, soia, frutta a guscio e pesce.',
          'Australia e Nuova Zelanda hanno introdotto il sistema PEAL (Plain English Allergen Labelling) tramite FSANZ, completando la transizione commerciale nel febbraio 2026. Impone termini chiari in inglese corrente e un riepilogo «Contains» per latte, uova, pesce, crostacei, molluschi, arachidi, sesamo, soia, lupini, solfiti aggiunti, grano, glutine e singole varietà di frutta a guscio, escludendo però sedano e senape.',
        ],
      },
      {
        heading: '5. Tabella comparativa e accorgimenti per la spesa all’estero',
        paragraphs: [
          'Quasi ovunque nel mondo le avvertenze precauzionali del tipo «può contenere tracce» (PAL) rimangono volontarie e prive di soglie uniformi. Di conseguenza, due confezioni apparentemente identiche in Paesi diversi possono riportare diciture differenti per scelta aziendale anziché per un diverso rischio reale in stabilimento. Leggi sempre l’elenco completo degli ingredienti senza affidarti soltanto ai claim sul fronte.',
        ],
        table: {
          caption: 'Confronto tra le principali leggi mondiali sugli allergeni alimentari',
          headers: ['Giurisdizione', 'Allergeni coperti', 'Obbligo nei ristoranti', 'Principale zona d’ombra per chi viaggia'],
          rows: [
            [
              'UE e SEE (UE-14)',
              '14: cereali con glutine, crostacei, uova, pesce, arachidi, soia, latte, 8 tipi di frutta a guscio, sedano, senape, sesamo, solfiti, lupini, molluschi',
              'Obbligatorio (modalità scritta o orale variabili per Paese)',
              'Cocco e pinoli fuori dalla lista base di frutta a guscio; avvertenze tracce volontarie.',
            ],
            [
              'Regno Unito',
              'Stessi 14 allergeni + etichetta completa sugli alimenti preincartati sul posto (PPDS)',
              'Obbligatorio per sfusi e prodotti PPDS',
              'Stesse esclusioni dell’UE-14 su legumi e frutti fuori lista.',
            ],
            [
              'Stati Uniti (Top 9)',
              '9: latte, uova, pesce, crostacei, frutta a guscio, arachidi, grano, soia, sesamo',
              'Non coperti dalla norma federale FALCPA sui confezionati',
              'Esclude molluschi, orzo/segale, senape, sedano e lupini; oli altamente raffinati esenti.',
            ],
            [
              'Giappone',
              '8 obbligatori (gambero, granchio, noce, grano, soba, uovo, latte, arachide) + 20 raccomandati',
              'Nessun obbligo legale generale sui menu',
              'Mandorla, anacardo, macadamia, sesamo e soia sono raccomandati, non obbligatori.',
            ],
            [
              'Canada',
              'Latte, uova, arachidi, frutta a guscio, sesamo, soia, grano/triticale + glutine, pesce, crostacei e molluschi, senape, solfiti',
              'Variabile; norme federali sui prodotti confezionati',
              'Sedano e lupini non rientrano nell’elenco prioritario canadese.',
            ],
            [
              'Australia e Nuova Zelanda (PEAL)',
              'Inglese chiaro: latte, uova, pesce, crostacei, molluschi, arachidi, sesamo, soia, lupini, solfiti, grano, glutine, frutta a guscio nominata',
              'Informazioni obbligatorie su richiesta o esposizione',
              'Senape e sedano non sono richiesti nelle dichiarazioni obbligatorie.',
            ],
          ],
        },
        bullets: [
          'Verifica prima della partenza se il tuo allergene specifico è soggetto a dichiarazione obbligatoria nella destinazione scelta.',
          'Non interpretare l’assenza di grassetti come garanzia di sicurezza nei Paesi con elenchi ridotti.',
          'Presta attenzione a «natural flavors» o «spices» fuori dall’Europa se sei allergico a sedano, senape o molluschi.',
          'Affianca sempre alla lettura delle etichette una scheda allergie tradotta quando mangi fuori casa.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Scheda per celiachia e senza glutine', href: '/allergens/celiac-disease-gluten-free-card/' },
      { label: 'Scheda allergie in giapponese', href: '/cards/japanese-allergy-card/' },
      { label: 'Tutte le guide su allergie e viaggi', href: '/it/guides/' },
    ],
  },
  {
    slug: 'how-to-use-allergy-card-effectively',
    image: '/images/guides/how-to-use-allergy-card-effectively.webp',
    imageAlt: 'Scheda allergie plastificata in formato A6 e tessera da portafoglio accanto a uno smartphone con codice QR',
    title: 'Come usare una scheda per allergie alimentari in modo efficace al ristorante',
    metaTitle: 'Come usare una scheda allergie al ristorante in modo efficace | AllergyCard',
    description:
      'Ottieni il massimo dalla tua scheda allergie: formato portafoglio rispetto alla scheda A6 da cucina, tempismo ideale, passaggio diretto allo chef ed errori da evitare.',
    category: 'Uso delle schede',
    readingTimeMin: 5,
    updatedAt: '2026-12-12',
    intro:
      'Una scheda allergie ben scritta abbatte la barriera linguistica in pochi secondi, ma mostrarla non crea automaticamente uno scudo infallibile. La sua efficacia reale dipende dal formato scelto, dal momento in cui la consegni, dal fatto che arrivi davvero tra le mani di chi cucina e da come controlli il piatto al tavolo. Usata con metodo, trasforma una conversazione incerta in una consegna tecnica chiara per la brigata di cucina.',
    keyTakeaways: [
      'Scegli il formato adatto al contesto: la scheda A6 plastificata resiste ai ritmi della cucina, mentre la tessera da portafoglio e il QR offrono copertura immediata.',
      'Mostra la scheda prima di sederti o ordinare da bere: mai dopo che la cucina ha già avviato la preparazione.',
      'Lascia che il cameriere porti la scheda fisica in cucina affinché il cuoco la legga di persona senza riassunti a memoria.',
      'Conferma sempre a voce le modifiche concordate, controlla il piatto all’arrivo e tieni pronto il tuo piano medico d’emergenza.',
    ],
    sections: [
      {
        heading: '1. Scegliere il formato: tessera da portafoglio, scheda A6 da cucina o telefono con QR',
        paragraphs: [
          'Situazioni diverse richiedono supporti diversi. Una tessera formato carta di credito entra senza ingombro nel portafoglio ed evita di ritrovarsi scoperti in un bar improvvisato o in pasticceria, anche se i caratteri ridotti risultano più faticosi da leggere sotto le luci forti o il vapore dei fornelli.',
          'Per i ristoranti con servizio al tavolo lo strumento più affidabile è una scheda A6 plastificata o stampata su cartoncino rigido. Lo spazio ampio consente caratteri grandi, avviso immediato di gravità e istruzioni operative per la cucina — padelle pulite, olio separato, controllo di brodi e salse — così da poterla agganciare vicino alla comanda. Tieni comunque sullo smartphone uno screenshot nitido e un codice QR come riserva nel caso la copia cartacea si macchi o vada smarrita.',
        ],
        table: {
          caption: 'Confronto tra i formati di scheda allergie per viaggi e ristoranti',
          headers: ['Formato', 'Ideale per', 'Vantaggio principale', 'Limite da considerare'],
          rows: [
            ['Tessera da portafoglio (formato ID)', 'Bar, forni, soste rapide e imprevisti', 'Sempre con te nel portafoglio senza alcun ingombro extra', 'Testo piccolo in caso di allergie multiple o note dettagliate'],
            ['Scheda A6 da cucina (plastificata)', 'Ristoranti al tavolo e allergie gravi o multiple', 'Leggibilità immediata per il cuoco e facile da pulire dopo l’uso', 'Va riposta in borsa, tasca ampia o custodia da viaggio'],
            ['Schermo telefono + QR', 'Voli, scali e copia di sicurezza se perdi il cartaceo', 'Zero ingombro e accesso rapido anche offline', 'Consegnare un telefono sbloccato in una cucina calda e umida è poco pratico'],
          ],
        },
      },
      {
        heading: '2. Tempismo: mostra la scheda prima di impegnarti con il tavolo',
        paragraphs: [
          'Il momento migliore per presentare la tua scheda è subito all’accoglienza o prima ancora di ordinare l’acqua, non dopo aver studiato il menu per venti minuti e men che meno quando una portata sospetta è già stata appoggiata davanti a te. Muoverti in anticipo permette al personale di valutare con onestà se la propria cucina è attrezzata per il tuo livello di rischio.',
          'Se un piccolo bistrot dispone di una sola friggitrice condivisa e prepara già al mattino tutte le basi marinate, scoprirlo prima dell’ordine risparmia imbarazzo a tutti e ti permette di scegliere un altro locale in tutta serenità. Consegnare la scheda presto dà inoltre tempo al responsabile di controllare le etichette originali di salse, dadi o pane.',
        ],
        tip: 'Porta sempre due copie identiche stampate: se una viene trattenuta in cucina insieme alla comanda, l’altra resta con te al tavolo.',
      },
      {
        heading: '3. Fai arrivare fisicamente la scheda nelle mani dello chef',
        paragraphs: [
          'Il vantaggio decisivo della copia fisica rispetto allo schermo del cellulare è poterla affidare al personale senza timori. Nessun cameriere porta volentieri lo smartphone sbloccato di un cliente tra lavelli, fiamme e nuvole di farina; per questo una scheda mostrata sul telefono finisce quasi sempre parafrasata a memoria dal cameriere al cuoco.',
          'Consegna invece la scheda plastificata chiedendo cortesemente che venga letta direttamente da chi cucina e restituita alla conferma dell’ordine o insieme al piatto. Quando il cuoco legge le indicazioni nella propria lingua e vede i richiami alla contaminazione crociata, il margine di equivoco si riduce drasticamente.',
        ],
      },
      {
        heading: '4. Impostazione bilingue e doppia verifica all’arrivo del piatto',
        paragraphs: [
          'In viaggio scegli sempre una scheda bilingue che affianchi la lingua locale per la brigata di cucina alla tua lingua o all’inglese. Così sai sempre con certezza quale scheda stai consegnando, eviti errori se viaggi in compagnia e consenti a un responsabile che parla inglese di verificare ogni punto con cuochi che leggono solo i caratteri del posto.',
          'Considera la scheda come l’inizio del confronto, mai come un sostituto del dialogo. Quando il cameriere torna dalla cucina, chiedi conferma verbale delle modifiche adottate; quando arriva il piatto, verifica ad alta voce che sia quello destinato a te e ispeziona salse, panature e decorazioni prima di assaggiare. Tieni sempre a portata di mano i farmaci prescritti e il piano d’emergenza del medico.',
        ],
      },
      {
        heading: '5. Cinque errori comuni che riducono l’efficacia della scheda',
        paragraphs: [
          'Anche viaggiatori esperti nella gestione delle allergie cadono talvolta in abitudini che indeboliscono la chiarezza del messaggio in cucina. Fai attenzione a questi cinque errori ricorrenti:',
        ],
        bullets: [
          'Mostrare solo lo smartphone invece di consegnare una copia fisica: i cuochi non possono agganciare un telefono alla barra delle comande.',
          'Mescolare gusti personali e allergie mediche: scrivere «non gradisco il coriandolo» insieme a un rischio di anafilassi fa prendere meno sul serio l’intero avviso.',
          'Usare categorie vaghe senza dettagli: indicare soltanto «frutta secca» o «pesce/frutti di mare» crea confusione; distingui sempre arachidi, singola frutta a guscio, pesce, crostacei e molluschi.',
          'Dimenticare le regole di preparazione: elencare l’allergene senza citare friggitrici condivise, padelle pulite, burro finale e brodi lascia spazio al contatto crociato.',
          'Tenere la scheda in tasca per stanchezza o timidezza: gli arrivi serali tardivi e le cene di gruppo sono il terreno classico delle supposizioni pericolose; usala ogni singola volta.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Crea la tua scheda bilingue personalizzata', href: '/it/' },
      { label: 'Scheda allergie in giapponese', href: '/cards/japanese-allergy-card/' },
      { label: 'Scheda per celiachia e senza glutine', href: '/allergens/celiac-disease-gluten-free-card/' },
      { label: 'Tutte le guide su allergie e viaggi', href: '/it/guides/' },
    ],
  },
];
