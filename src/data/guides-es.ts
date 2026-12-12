import type { GuideArticle } from './guides-types';

export const GUIDES_ES: GuideArticle[] = [
  {
    slug: 'dining-abroad-with-food-allergies',
    image: '/images/guides/dining-abroad-with-food-allergies.webp',
    imageAlt: 'Viajero con alergias alimentarias mostrando una tarjeta de alergias traducida en un restaurante en el extranjero',
    title: 'Guía completa para comer en el extranjero con alergias alimentarias graves',
    metaTitle: 'Comer en el extranjero con alergias alimentarias: guía práctica | AllergyCard',
    description:
      'Método paso a paso para comer con seguridad fuera de tu país: selección previa de restaurantes, horarios sin aglomeraciones, comunicación en cocina y teléfonos de emergencia.',
    category: 'Viajes y restaurantes',
    readingTimeMin: 6,
    updatedAt: '2026-12-12',
    intro:
      'Probar la gastronomía local es uno de los grandes placeres de viajar, pero también el momento en que la barrera idiomática, las costumbres culinarias y los ingredientes ocultos pueden desencadenar una reacción grave. Comer fuera con seguridad no significa sobrevivir a base de galletas de supermercado durante dos semanas. La clave está en aplicar una rutina reproducible: investigar locales con antelación, evitar las horas punta, comunicarte directamente con la cocina mediante una tarjeta clara y llevar siempre a mano tu plan de emergencia.',
    keyTakeaways: [
      'Selecciona restaurantes con antelación que cocinen al momento a partir de ingredientes frescos y evita locales con bases preelaboradas.',
      'Acude al inicio del servicio de comidas o cenas para que el personal de sala y cocina pueda revisar etiquetas sin prisas.',
      'No te fíes solo de los iconos de la carta ni de un «sin problema» verbal: pide que el cocinero lea tu tarjeta traducida y confirme la preparación.',
      'Lleva siempre dos autoinyectores de adrenalina vigentes, la dirección de tu alojamiento escrita en el idioma local y el número de emergencias del país.',
    ],
    sections: [
      {
        heading: '1. Antes de salir: filtrar restaurantes y contactar por adelantado',
        paragraphs: [
          'Entrar sin planificar en un local abarrotado de una zona turística deja muy poco margen para verificar ingredientes con calma. Antes de salir del alojamiento, prepara una lista corta con dos o tres restaurantes viables por comida. Da prioridad a cocinas independientes que trabajen con producto fresco y cocinen bajo pedido, frente a cadenas que reciben salsas industriales, fondos concentrados o platos regenerados desde una cocina central.',
          'Escribir un correo electrónico el día anterior, o pedir en la recepción del hotel que llamen en el idioma local, resuelve buena parte de la incertidumbre antes incluso de sentarte. Plantea dos preguntas concretas: si pueden preparar un plato sin tu alérgeno y si disponen de sartenes limpias, utensilios dedicados y aceite sin reutilizar para evitar el contacto cruzado. Si la respuesta es vaga o minimizan el riesgo, descarta ese local sin dudarlo.',
        ],
        bullets: [
          'Guarda sin conexión la dirección, el teléfono y las notas sobre tus alérgenos en el idioma del destino.',
          'Prefiere cartas sencillas y carnes, pescados o verduras a la plancha frente a bufés libres, puestos callejeros con wok compartido o menús degustación cerrados.',
          'Ten siempre un plan B cercano (otro restaurante verificado o básicos seguros de supermercado) para que el hambre nunca te empuje a asumir riesgos innecesarios.',
        ],
      },
      {
        heading: '2. Elegir el horario adecuado fuera de las horas punta',
        paragraphs: [
          'Un camarero que puede entrar en cocina y hablar con tranquilidad con el jefe de partida ofrece muchas más garantías que alguien atendiendo diez mesas un viernes a las nueve de la noche. Llegar justo cuando el restaurante abre sus puertas te asegura encimeras recién limpiadas, aceite nuevo en las freidoras y tiempo real para que revisen las etiquetas de caldos, panes o condimentos.',
          'Comer temprano también actúa como red de seguridad logística. Si llegas a las 13:00 o en la apertura del turno de noche y descubres que todos los fondos llevan marisco o que las guarniciones comparten freidora con rebozados de trigo, todavía tendrás margen de sobra para marcharte con calma y acudir a tu segunda opción.',
        ],
        tip: 'En países con cenas tardías —como España, Italia o Argentina—, el primer turno de almuerzo o los primeros treinta minutos tras la apertura nocturna suelen ser la franja más tranquila para hablar con cocina.',
      },
      {
        heading: '3. Protocolo paso a paso en la mesa',
        paragraphs: [
          'Convierte cada visita a un restaurante en una secuencia ordenada y no en una pregunta suelta al pedir. La mayoría de los fallos ocurren cuando la advertencia se queda en la puerta o cuando el camarero resume de memoria tus alergias al pasar la comanda.',
        ],
        bullets: [
          'Antes de sentarte: muestra tu tarjeta de alergias en el idioma local y pregunta si la cocina puede adaptar platos para tu nivel de gravedad ese día.',
          'Al elegir el plato: opta por preparaciones simples con pocos aderezos y pide expresamente que el cocinero lea la tarjeta física.',
          'Al recibir respuesta: solicita que te detallen qué cambio harán en cocina (por ejemplo, sartén limpia con aceite de oliva en lugar de mantequilla).',
          'Cuando llegue el plato: confirma en voz alta con quien lo sirve que esa es la ración preparada sin tu alérgeno, sobre todo si hay platos parecidos en la mesa.',
          'Antes del primer bocado: inspecciona visualmente en busca de brotes, semillas de sésamo, frutos secos picados, brillos de mantequilla o salsas no acordadas.',
        ],
      },
      {
        heading: '4. Interpretar cartas locales sin adivinar ingredientes',
        paragraphs: [
          'Incluso cuando el restaurante ofrece menú en tu idioma o en inglés, las traducciones turísticas suelen omitir los ingredientes de fondo. Una línea que dice «curry de verduras» o «ensalada de la casa» rara vez menciona la pasta de gambas fermentadas del curry, las anchoas de la vinagreta o los piñones ocultos bajo las hojas.',
          'Ten presentes los nombres locales de tus alérgenos y de sus derivados culinarios habituales —como pastillas de caldo, roux de harina, mantequilla clarificada o aceites sin refinar— y desconfía de las aplicaciones de traducción automática con nombres regionales de platos. Lleva la tarjeta redactada por nativos junto al menú en lugar de improvisar traducciones palabra por palabra.',
        ],
      },
      {
        heading: '5. Preparación ante emergencias y números médicos globales',
        paragraphs: [
          'Antes de probar bocado, comprueba que tus dos autoinyectores de adrenalina están al alcance de la mano —nunca en la caja fuerte del hotel ni en una mochila apartada— y que no están caducados. Lleva anotada la dirección exacta de tu alojamiento en la escritura local para poder leerla o mostrarla a los servicios de urgencias sin bloquearte.',
          'Memoriza o guarda en marcación rápida el teléfono de emergencias médicas de cada país de tu ruta y aprende cómo decir «anafilaxia» o «reacción alérgica grave, dificultad para respirar» en el idioma local. Sigue siempre el plan de acción por escrito de tu alergólogo: administra la adrenalina sin demora ante los primeros síntomas sistémicos, túmbate con las piernas elevadas si sientes mareo (o incorpórate si te cuesta respirar) y acude al hospital aunque notes mejoría.',
        ],
        table: {
          caption: 'Teléfonos de emergencias médicas por destino',
          headers: ['País o región', 'Teléfono', 'Detalles útiles para viajeros'],
          rows: [
            ['Unión Europea y EEE', '112', 'Gratuito en todos los Estados miembros; suele haber atención en inglés.'],
            ['Reino Unido', '999 o 112', 'Ambos conectan con ambulancia, policía y bomberos.'],
            ['Estados Unidos y Canadá', '911', 'Número único para emergencias médicas, policía y bomberos.'],
            ['Japón', '119', 'Ambulancia y bomberos (110 es policía). Muchas ciudades ofrecen intérpretes telefónicos.'],
            ['Tailandia', '1669', 'Servicio nacional de urgencias médicas (1155 conecta con la Policía Turística).'],
            ['Australia', '000', 'Número principal de emergencias (112 también funciona desde teléfonos móviles).'],
            ['Nueva Zelanda', '111', 'Número unificado para ambulancia, policía y bomberos.'],
            ['Corea del Sur', '119', 'Ambulancia y bomberos; el 1330 ofrece traducción turística las 24 horas.'],
            ['China continental', '120', 'Ambulancia médica (110 es policía). Lleva tu dirección escrita en caracteres chinos.'],
            ['Singapur', '995', 'Ambulancia de urgencias y bomberos (SCDF).'],
            ['Indonesia', '118 o 119', 'Servicios de ambulancia (el 112 funciona en Yakarta, Bali y grandes núcleos).'],
            ['Turquía', '112', 'Central única de emergencias en todo el país.'],
          ],
        },
      },
    ],
    relatedLinks: [
      { label: 'Crea tu tarjeta de alergias gratuita', href: '/es/' },
      { label: 'Tarjeta de alergias en japonés', href: '/cards/japanese-allergy-card/' },
      { label: 'Tarjeta de alergias en tailandés', href: '/cards/thai-allergy-card/' },
      { label: 'Todas las guías de viaje y alergias', href: '/es/guides/' },
    ],
  },
  {
    slug: 'hidden-allergens-world-cuisines',
    image: '/images/guides/hidden-allergens-world-cuisines.webp',
    imageAlt: 'Ingredientes culinarios internacionales donde suelen ocultarse alérgenos en salsas, caldos y pastas',
    title: 'Alérgenos ocultos en cocinas del mundo: lo que casi nunca figura en la carta',
    metaTitle: 'Alérgenos ocultos en cocinas del mundo: japonesa, tailandesa, india y más | AllergyCard',
    description:
      'Descubre dónde se esconden pescado, crustáceos, trigo, lácteos, sésamo y frutos de cáscara en caldos, pastas, aceites y salsas de las cocinas más populares.',
    category: 'Riesgos culinarios',
    readingTimeMin: 7,
    updatedAt: '2026-12-12',
    intro:
      'La mayoría de las reacciones alérgicas durante un viaje no ocurren por ignorar un ingrediente evidente, sino por componentes base que los cocineros emplean casi como sal y pimienta. Una sopa clara de verduras elaborada con caldo de bonito seco, unas verduras salteadas con salsa de ostras o un guiso ligado con almendra molida rara vez despiertan sospechas en una carta traducida. Conocer dónde se esconden estos ingredientes en cada tradición culinaria te permite hacer las preguntas precisas antes de pedir.',
    keyTakeaways: [
      'Los fondos, pastas aromáticas y glaseados finales concentran el mayor riesgo porque rara vez aparecen desglosados en el menú.',
      'El trigo se oculta en la salsa de soja tradicional (shoyu), la soja dulce (kecap manis) y muchas salsas de ostras, comprometiendo platos de arroz aparentemente seguros.',
      'Los frutos secos y semillas molidos —como pasta de anacardo, nuez de la India/kemiri, romesco o tahini— espesan salsas y curris sin dejar trozos visibles.',
      'Pregunta siempre por el aceite de fritura, la base del caldo y los acabados de última hora en el pase.',
    ],
    sections: [
      {
        heading: '1. Asia Oriental: bases líquidas y aceites en Japón y China',
        paragraphs: [
          'En la cocina japonesa, el gran peligro para alérgicos al pescado y al trigo reside en que el sabor arranca en bases líquidas invisibles. El caldo dashi tradicional se prepara infusionando alga kombu con katsuobushi (copos de bonito seco) o niboshi (sardinas secas), lo que introduce proteína de pescado en la sopa de miso, el tofu agedashi, el caldo de udon e incluso verduras estofadas que parecen cien por cien vegetales. Además, el shoyu (salsa de soja) se fermenta con soja y trigo, y tanto el mirin aderezado como los glaseados teriyaki suelen incorporar salsa de soja.',
          'En los restaurantes chinos hay dos trampas frecuentes: las salsas ligadas con almidón o soja y el aceite del wok. La salsa de ostras —elaborada con extracto de molusco y a menudo espesada con trigo— adereza platos sencillos como brócoli o verduras chinas al vapor. Las salsas hoisin y de judía negra combinan soja, sésamo y con frecuencia trigo. Asimismo, en la cocina cantonesa y tradicional se emplea aceite de cacahuete tostado o sin refinar para saltear a alta temperatura.',
        ],
      },
      {
        heading: '2. Sudeste Asiático: pastas fermentadas y nuez de kemiri',
        paragraphs: [
          'La gastronomía tailandesa utiliza nam pla (salsa de pescado) y kapi (pasta fermentada de gamba) en casi cualquier preparación salada, desde ensaladas de papaya verde hasta pastas de curry que parecen exclusivamente herbales. El mortero tradicional (krok) empleado para machacar pastas de curry y som tam suele conservar restos de gamba seca y cacahuete incluso tras un aclarado rápido con agua.',
          'Las cocinas indonesia y malasia añaden un riesgo poco conocido para el viajero occidental: el kemiri (nuez de la India o nuez de candil), un fruto de cáscara que se muele para dar cuerpo cremoso a platos como el rendang, el soto o distintos curris vegetales. A ello se suman el terasi (pasta fermentada de crustáceos presente en sambals y arroz frito nasi goreng) y el kecap manis (salsa de soja dulce con soja y trigo en marinados y glaseados).',
        ],
      },
      {
        heading: '3. Subcontinente Indio: ghee, pasta de anacardo y aceite de mostaza',
        paragraphs: [
          'Muchos curris indios con base de tomate y cebolla aparentan no llevar lácteos, pero en cocina es habitual sofreír las especias en ghee (mantequilla clarificada) o terminar platos como el dal makhani o el tikka masala con mantequilla y nata. Aunque el clarificado elimina buena parte del suero, pueden permanecer proteínas lácteas suficientes para desencadenar una reacción.',
          'Por otro lado, salsas untuosas como el korma o el shahi paneer se espesan triturando anacardos o almendras remojadas hasta lograr una crema lisa sin ningún fragmento detectable a simple vista. En las cocinas del norte y este de la India también es frecuente cocinar con aceite de mostaza de sabor intenso, y la harina de garbanzo (besan) sirve para rebozar pakoras y ligar albóndigas vegetales.',
        ],
      },
      {
        heading: '4. Clásicos europeos: Francia, Italia y España bajo la lupa',
        paragraphs: [
          'En Francia, la técnica de «monter au beurre» —batir mantequilla fría en la salsa de una carne o pescado justo antes de emplatar— se realiza de forma automática en la partida caliente. Las pastelerías francesas trabajan intensamente con harina de almendra (financiers, frangipane, macarons) y praliné de avellana, generando polvo en suspensión y contacto cruzado constante en vitrinas y obradores.',
          'En Italia, el pesto alla genovese combina piñones y quesos curados, pero muchas versiones comerciales sustituyen parte de los piñones por anacardos o nueces; además, el agua de cocción de la pasta suele reutilizarse durante todo el servicio. En España, las salsas romesco y la picada tradicional ligan guisos de pescado y verduras a la brasa con almendra y avellana tostadas, mientras que algunas paellas de verduras se cuecen con caldo de pescado o marisco para potenciar el sabor.',
        ],
      },
      {
        heading: '5. Mediterráneo Oriental y Oriente Medio: sésamo oculto y frutos secos',
        paragraphs: [
          'Desde Grecia y Turquía hasta Líbano, el sésamo va mucho más allá del pan con semillas. El tahini (pasta de sésamo molido) forma la base del hummus, del baba ghanoush, del halva y de numerosas salsas para kebab y ensaladas, mientras que el aceite de sésamo perfuma masas y guarniciones. Los piñones, pistachos y nueces aparecen integrados dentro de hojas de parra rellenas (dolmas), arroces pilaf, albóndigas especiadas y dulces como el baklava.',
          'En tabernas y restaurantes de mezze, el personal a veces pasa por alto salsas de yogur escurrido, queso desmenuzado o panes pincelados con mantequilla al considerarlos acompañamientos menores, por lo que conviene declarar explícitamente alergias a lácteos, sésamo y frutos secos antes de que empiecen a servir.',
        ],
        table: {
          caption: 'Referencia rápida: cocina, ingrediente oculto y alérgeno asociado',
          headers: ['Cocina', 'Ingrediente o plato trampa', 'Alérgenos probables'],
          rows: [
            ['Japonesa', 'Caldo dashi, shoyu, tofu agedashi, glaseado teriyaki', 'Pescado (bonito/sardina), soja, trigo'],
            ['Tailandesa', 'Nam pla, kapi, ensalada som tam, pastas de curry', 'Pescado, crustáceos, cacahuete'],
            ['Indonesia', 'Kemiri (nuez de candil), terasi, kecap manis', 'Frutos de cáscara, crustáceos, soja, trigo'],
            ['China', 'Salsa de ostras, hoisin, aceite de wok, obleas dim sum', 'Moluscos, soja, trigo, sésamo, cacahuete'],
            ['India', 'Ghee, salsas de korma, aceite de mostaza, rebozado besan', 'Leche, anacardo/almendra, mostaza, legumbres'],
            ['Francesa', 'Salsas montadas con mantequilla, bisques, macarons', 'Leche, huevo, crustáceos, almendra/avellana, trigo'],
            ['Italiana', 'Pesto (a veces con anacardo/nuez), agua de pasta, gelato', 'Piñón/nuez/anacardo, leche, huevo, trigo'],
            ['Española', 'Salsa romesco, picada, caldo de paella, croquetas', 'Almendra/avellana, pescado, marisco, trigo, leche, huevo'],
            ['Griega y Oriente Medio', 'Tahini, hummus, baklava, rellenos de dolmas y pilaf', 'Sésamo, pistacho/nuez/piñón, leche, trigo'],
          ],
        },
      },
    ],
    relatedLinks: [
      { label: 'Tarjeta para alergia al cacahuete', href: '/allergens/peanut-allergy-card/' },
      { label: 'Tarjeta de alergias en tailandés', href: '/cards/thai-allergy-card/' },
      { label: 'Tarjeta de alergias en japonés', href: '/cards/japanese-allergy-card/' },
      { label: 'Tarjeta para celiaquía y sin gluten', href: '/allergens/celiac-disease-gluten-free-card/' },
    ],
  },
  {
    slug: 'flying-with-food-allergies-epipen',
    image: '/images/guides/flying-with-food-allergies-epipen.webp',
    imageAlt: 'Kit de viaje aéreo con autoinyectores de adrenalina, toallitas limpiadoras, informe médico y comida segura en cabina',
    title: 'Volar con alergias alimentarias y autoinyectores de adrenalina',
    metaTitle: 'Volar con alergias alimentarias y EpiPen / Jext: guía de viaje | AllergyCard',
    description:
      'Reglas esenciales para viajar en avión con alergias graves: medicación en cabina, control de seguridad, limpieza del asiento, comida segura y límites reales de las aerolíneas.',
    category: 'Viajes en avión',
    readingTimeMin: 6,
    updatedAt: '2026-12-12',
    intro:
      'Un vuelo internacional concentra muchas preocupaciones en muy pocos metros cuadrados: normas de seguridad aeroportuaria para medicamentos, asientos estrechos donde otros pasajeros abren aperitivos junto a ti y bandejas de comida preparadas lejos del control habitual. Como no puedes controlar lo que lleva el resto del pasaje, viajar seguro en avión consiste en blindar lo que sí depende de ti: llevar tu medicación en cabina, limpiar tu entorno inmediato, transportar tu propia comida y entender qué puede ofrecer realmente la aerolínea.',
    keyTakeaways: [
      'Lleva siempre al menos dos autoinyectores de adrenalina vigentes bajo el asiento delantero en cabina; jamás los factures en la bodega.',
      'Conserva las cajas originales con etiqueta de farmacia a tu nombre y lleva un informe médico fechado para los controles de seguridad.',
      'Limpia mesa plegable, reposabrazos, hebilla y pantalla con toallitas húmedas jabonosas o limpiadoras: el gel hidroalcohólico no elimina proteínas alimentarias.',
      'Avisa a la aerolínea al reservar, pero ten presente que ninguna compañía puede garantizar una cabina totalmente libre de alérgenos.',
    ],
    sections: [
      {
        heading: '1. Los autoinyectores siempre en cabina, nunca facturados',
        paragraphs: [
          'Las bodegas de carga sufren cambios bruscos de temperatura y las maletas facturadas se extravían o retrasan con frecuencia. Tus autoinyectores de adrenalina (como EpiPen, Jext o Anapen) deben viajar contigo dentro del bolso o mochila personal colocado bajo el asiento delantero, de modo que puedas acceder a ellos al instante incluso si las turbulencias impiden abrir los compartimentos superiores.',
          'Transporta como mínimo dos dispositivos sin caducar, ya que una sola dosis puede no bastar para frenar una anafilaxia y en pleno vuelo no hay ambulancia posible. Protégelos tanto del frío de las ventanillas como de las salidas de aire caliente y comprueba por la mirilla antes de embarcar que el líquido está transparente y sin partículas. Si vas a pasar varias semanas en destinos remotos, consulta con tu médico la conveniencia de llevar un estuche doble de repuesto.',
        ],
      },
      {
        heading: '2. Controles de seguridad, etiquetado e informe médico',
        paragraphs: [
          'Las autoridades de seguridad aérea —como la TSA estadounidense y las agencias europeas— permiten llevar medicamentos líquidos esenciales y autoinyectores en el equipaje de mano aunque superen el límite estándar de 100 ml o contengan agujas ocultas. Aun así, un paso ágil por el arco de seguridad depende de llevar la documentación en orden.',
          'Mantén los autoinyectores en su envase farmacéutico original con la etiqueta impresa coincidiendo con el nombre de tu pasaporte. Adjunta un certificado médico reciente en inglés (y si es posible en el idioma de destino) que detalle tu diagnóstico, la necesidad de portar adrenalina y antihistamínicos encima y tu pauta de actuación. Coloca todo el botiquín dentro de una funda visible de color vivo para evitar que un inyector quede olvidado en las bandejas del escáner.',
        ],
        tip: 'Revisa las fechas de caducidad al menos tres semanas antes del vuelo para renovar la receta con margen, y verifica si algún país de escala exige autorización adicional para medicamentos.',
      },
      {
        heading: '3. Preembarque, limpieza del asiento y realidad de la cabina',
        paragraphs: [
          'Los vuelos anteriores suelen dejar migas, restos pegajosos y trazas de grasa en las mesas abatibles, los reposabrazos, las pantallas táctiles y las fundas de los asientos. Muchas aerolíneas permiten solicitar preembarque en puerta por motivo médico para disponer de dos minutos tranquilos antes de que suba el resto del pasaje.',
          'Utiliza toallitas húmedas con detergente suave o toallitas limpiadoras sin alcohol: el gel hidroalcohólico habitual NO destruye ni retira las proteínas de cacahuete o leche, mientras que el arrastre mecánico con toallita húmeda sí las elimina de las superficies plásticas. Cubre la mesa con una servilleta limpia antes de apoyar alimentos, revisa el bolsillo delantero por si hubiera envoltorios olvidados y lávate las manos con agua y jabón antes de comer.',
        ],
      },
      {
        heading: '4. Qué garantizan las aerolíneas y qué no pueden prometer',
        paragraphs: [
          'Comunica tus alergias al departamento de asistencia especial en cuanto compres el billete y recuérdalo al facturar y en la puerta de embarque. Según la política de cada compañía, la tripulación puede evitar servir bolsitas de frutos secos en tu vuelo, establecer una zona de cortesía alrededor de tu fila o emitir un aviso por megafonía pidiendo a los pasajeros cercanos que no abran aperitivos con ese ingrediente.',
          'Aun cuando la compañía acceda a estas medidas, tómalas como capas adicionales de prudencia y nunca como garantía absoluta. El personal no registra las bolsas de comida que otros viajeros suben desde la terminal y no existe el avión médicamente libre de alérgenos. Si reaccionas al vapor de pescado o marisco, solicita asiento alejado de las cocinas del avión (galley), pregunta si el botiquín de a bordo incluye adrenalina (y ten en cuenta que la tripulación no siempre está autorizada a administrarla) y recuerda que las comidas especiales de aerolínea suelen incluir descargos de contaminación cruzada.',
        ],
      },
      {
        heading: '5. Comida segura en el equipaje y lista de verificación previa',
        paragraphs: [
          'Para cualquier trayecto medio o largo, lleva comida sólida y no perecedera suficiente para todo el vuelo más un margen de seis horas ante posibles retrasos. Bocadillos cerrados, fruta entera, tortitas, barritas selladas o pasta seca en vaso pasan sin problemas por el control de líquidos, mientras que cremas, yogures o sopas de más de 100 ml requieren justificación médica o pueden quedar retenidos.',
          'Contar con alimento seguro en tu mochila elimina la tentación de jugártela con una bandeja de dudosa composición a diez mil metros de altura. Revisa la tabla y la lista de abajo antes de cerrar el equipaje de mano.',
        ],
        table: {
          caption: 'Lo que sí pasa el control de seguridad vs. medidas en cabina',
          headers: ['Aspecto del viaje', 'Qué preparar antes de volar', 'Precaución clave en aeropuerto o avión'],
          rows: [
            ['Medicación de rescate', '2 o más autoinyectores vigentes en caja original con receta', 'Llevar siempre bajo el asiento delantero, nunca en maleta facturada'],
            ['Documentación', 'Informe médico firmado y plan de acción de anafilaxia', 'Declarar el kit médico antes del escáner si se requiere inspección'],
            ['Higiene del asiento', 'Toallitas húmedas limpiadoras y paño o mantel individual', 'No usar gel hidroalcohólico como sustituto para retirar proteínas'],
            ['Alimentación propia', 'Comida sólida sellada para vuelo y escalas (+6 h margen)', 'Evitar cremas o salsas >100 ml sin exención médica expresa'],
            ['Política aérea', 'Aviso previo a asistencia especial y confirmación en puerta', 'Tratar los avisos de cortesía como refuerzo, no como cabina estéril'],
          ],
        },
        bullets: [
          'Dos autoinyectores de adrenalina en fecha y con etiqueta de farmacia a tu nombre.',
          'Informe médico en inglés y en el idioma de destino más antihistamínicos pautados.',
          'Paquete de toallitas húmedas limpiadoras para mesa, hebilla, pantalla y reposabrazos.',
          'Tarjetas de alergias impresas para aeropuertos de escala y destino final.',
          'Raciones seguras sólidas y selladas para cubrir vuelo, escalas y demoras.',
          'Póliza de seguro médico internacional con cobertura explícita de urgencias alérgicas.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Crea tu tarjeta de viaje multilingüe', href: '/es/' },
      { label: 'Tarjeta para alergia al cacahuete', href: '/allergens/peanut-allergy-card/' },
      { label: 'Todas las guías de viaje y alergias', href: '/es/guides/' },
    ],
  },
  {
    slug: 'kitchen-cross-contamination-guide',
    image: '/images/guides/kitchen-cross-contamination-guide.webp',
    imageAlt: 'Zona de cocina comercial ilustrando puntos críticos de contaminación cruzada como freidoras, planchas y tablas',
    title: 'Contaminación cruzada en restaurantes: dónde ocurren realmente los fallos',
    metaTitle: 'Contaminación cruzada en cocinas de restaurantes: guía práctica | AllergyCard',
    description:
      'Identifica los puntos exactos donde se transfieren alérgenos en cocina —freidoras, planchas, agua de cocción, cortadoras, batidoras y el pase— y qué alternativas seguras pedir.',
    category: 'Seguridad en cocina',
    readingTimeMin: 6,
    updatedAt: '2026-12-12',
    intro:
      'Es una situación clásica: preguntas si un plato lleva frutos secos, leche o gluten, te confirman que no, y veinte minutos después aparecen los síntomas. Muchas veces la receta original era segura, pero la proteína llegó al plato por contacto cruzado en la línea de cocina. Una cocina profesional está diseñada para sacar comandas a toda velocidad en poco espacio, no para trabajar en condiciones estériles. Saber exactamente qué equipos transfieren alérgenos te permite pedir soluciones viables para el cocinero.',
    keyTakeaways: [
      'Las freidoras compartidas, las planchas continuas y las marmitas de pasta transfieren proteínas alérgicas entre platos sin relación aparente.',
      'El calor de la fritura o de la plancha NO destruye las proteínas alimentarias: rascar una superficie o reutilizar aceite no elimina el riesgo.',
      'Cortadoras de fiambre, batidoras de barra, tostadoras y tablas de madera son puntos ciegos habituales entre comandas rápidas.',
      'Pide alternativas concretas y asumibles —sartén recién fregada, papel de aluminio limpio o evitar fritos— según la sensibilidad indicada por tu médico.',
    ],
    sections: [
      {
        heading: '1. Freidoras compartidas y agua de cocción reutilizada',
        paragraphs: [
          'Las patatas fritas, los totopos de maíz y las verduras en tempura suelen ser los platos más engañosos de una carta. Aunque la patata no contiene gluten, leche ni marisco, en la mayoría de cocinas cae en la misma cubeta de aceite donde minutos antes se frieron calamares rebozados, croquetas de leche o tiras de pollo empanadas.',
          'Dado que las temperaturas de cocción no degradan los alérgenos alimentarios, las proteínas se acumulan en el aceite durante toda la jornada. Exactamente lo mismo sucede con los cocedores industriales de pasta y fideos: muchas cocinas italianas y asiáticas escaldan cientos de raciones de pasta de trigo, fideos al huevo o raviolis de marisco en la misma cesta y el mismo agua hirviendo turno tras turno.',
        ],
      },
      {
        heading: '2. Planchas continuas, woks y sartenes de servicio',
        paragraphs: [
          'Sobre una plancha metálica conviven al mismo tiempo filetes, bollos untados con mantequilla, queso fundido, lomos de pescado y huevos. Pasar la espátula metálica arrastra los restos carbonizados visibles, pero deja intacta una película microscópica de grasa láctea y proteínas adherida al acero.',
          'En estaciones de wok muy rápidas, el cocinero suele añadir un cazo de agua al wok ardiente, frotar dos segundos con un cepillo de bambú, vaciar y saltear inmediatamente el siguiente pedido. Eso basta para separar sabores, pero resulta insuficiente ante alergias graves a crustáceos, sésamo o cacahuete. Pedir que preparen tu ración en una sartén limpia recién lavada —o sobre papel de aluminio grueso limpio en la plancha— es mucho más eficaz.',
        ],
      },
      {
        heading: '3. Cortadoras, batidoras, tostadoras y tablas de corte',
        paragraphs: [
          'Las zonas frías y de barra esconden focos de contacto cruzado en los que casi nadie repara. Las cortadoras mecánicas de embutidos y quesos acumulan restos bajo el protector de la cuchilla; pasar un paño desinfectante por fuera no limpia la grasa ni las proteínas atrapadas en las ranuras.',
          'Las batidoras de barra y coctelería alternan batidos lácteos, bebidas de almendra y preparaciones con crema de cacahuete tras un simple aclarado con chorro de agua a presión. Del mismo modo, las tostadoras y planchas de bocadillos depositan migas de trigo sobre pan sin gluten, y las tablas de madera absorben aceites de frutos secos y jugos de pescado en las marcas del cuchillo.',
        ],
      },
      {
        heading: '4. Vapor en cocina abierta y errores de última hora en el pase',
        paragraphs: [
          'Las personas con alergia muy sensible al pescado, los crustáceos o el cacahuete pueden reaccionar no solo por ingestión directa, sino también al inhalar aerosoles y vapor cerca de mariscadas abiertas, planchas teppanyaki o lanzas de vapor de cafeteras que espuman leche y bebidas de frutos secos de forma alterna.',
          'Incluso cuando el cocinero ejecuta bien el plato, muchos fallos ocurren en el pase, la mesa caliente donde esperan las comandas. Un pinche puede limpiar el borde del plato con un paño que tocó queso rallado, espolvorear perejil de un recipiente situado junto a nueces picadas o añadir una nuez de mantequilla por pura inercia. Pedir expresamente «sin hierbas decorativas de última hora, sin mantequilla final y sin limpiar el borde con el paño de servicio» evita sorpresas tras el cocinado.',
        ],
      },
      {
        heading: '5. Bufés, barras de ensaladas y soluciones prácticas para pedir',
        paragraphs: [
          'Los bufés de hotel, desayunos libres y barras de ensaladas reúnen todos los riesgos a la vez: comensales que intercambian pinzas entre ensalada de pasta y brotes verdes, picatostes que caen en las vinagretas o leche salpicada junto a cereales sin lácteos. Si tienes una alergia grave, pide al personal que te emplaten una ración recién sacada de envases cerrados en cocina antes de que pase a las bandejas públicas.',
          'Usa la tabla siguiente como lista de comprobación para identificar equipos problemáticos y solicitar soluciones realistas que encajen con el ritmo real de una cocina.',
        ],
        table: {
          caption: 'Equipos críticos en cocina y alternativas seguras para solicitar',
          headers: ['Equipo o zona', 'Por qué ocurre el contacto cruzado', 'Alternativa realista que puedes pedir'],
          rows: [
            ['Freidora compartida', 'Rebozados de trigo, lácteos y marisco contaminan el aceite.', 'Evitar fritos; pedir guarnición hervida, al horno o en sartén limpia.'],
            ['Plancha continua', 'Mantequilla, pan, pescado y marisco comparten la misma placa.', 'Solicitar sartén recién fregada o cocinado sobre papel de aluminio limpio.'],
            ['Cocedor de pasta o fideos', 'El agua acumula almidón de trigo, huevo y restos de rellenos.', 'Pedir cocción aparte en cazo limpio con agua fresca y colador limpio.'],
            ['Cortadora y tablas de madera', 'Quedan restos bajo la cuchilla y dentro de las hendiduras.', 'Pedir corte a cuchillo limpio sobre tabla sintética desinfectada.'],
            ['Batidora de barra', 'Alterna leche, soja y frutos secos con un enjuague superficial.', 'Solicitar jarra recién lavada o elegir bebidas embotelladas sin mezclar.'],
            ['Tostadora y grill de pan', 'Migas de trigo y queso fundido quedan en ranuras y placas.', 'Pedir pan sin tostar o calentado aparte en horno sobre papel limpio.'],
            ['Bufés y barras libres', 'Pinzas intercambiadas, migas y salpicaduras entre fuentes.', 'Solicitar ración emplatada directamente desde reserva cerrada de cocina.'],
          ],
        },
        bullets: [
          'Pregunta siempre si el aceite de las patatas fritas es exclusivo para patatas.',
          'Confirma que la carne o el pescado a la plancha no se pintan con mantequilla ni adobos al emplatar.',
          'Pide que eliminen guarniciones añadidas a mano en el pase (perejil, sésamo, picatostes, frutos secos).',
          'En desayunos de hotel, solicita pan, embutido y fruta cortados aparte en cocina antes de salir al bufé.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Tarjeta para celiaquía y sin gluten', href: '/allergens/celiac-disease-gluten-free-card/' },
      { label: 'Tarjeta para alergia al cacahuete', href: '/allergens/peanut-allergy-card/' },
      { label: 'Crea tu tarjeta de alergias gratuita', href: '/es/' },
    ],
  },
  {
    slug: 'global-allergen-labeling-laws',
    image: '/images/guides/global-allergen-labeling-laws.webp',
    imageAlt: 'Etiquetas alimentarias internacionales mostrando diferencias legales de declaración de alérgenos entre países',
    title: 'Leyes de etiquetado de alérgenos en el mundo comparadas',
    metaTitle: 'Leyes de etiquetado de alérgenos: UE, Reino Unido, EE. UU., Japón y más | AllergyCard',
    description:
      'Compara las normativas de alérgenos de la UE-14, Reino Unido (Ley de Natasha), EE. UU. (Top 9), Japón, Canadá y Australia/NZ y evita sus puntos ciegos al viajar.',
    category: 'Normativa alimentaria',
    readingTimeMin: 6,
    updatedAt: '2026-12-12',
    intro:
      'Un ingrediente que en tu país aparece destacado en negrita en cada envase del supermercado puede ocultarse de forma totalmente legal bajo «aromas naturales» o «especias» al cruzar una frontera. Las leyes alimentarias cambian drásticamente en tres aspectos: qué alimentos se consideran alérgenos de declaración obligatoria, si los restaurantes deben informar por ley y qué validez tienen las advertencias de trazas. Conocer la normativa del país que visitas evita lecturas engañosas frente al lineal del supermercado.',
    keyTakeaways: [
      'No existe una lista mundial única: mostaza y apio son obligatorios en la UE y Reino Unido, pero opcionales en EE. UU. y ausentes en Australia y Nueva Zelanda.',
      'La lista estadounidense (Top 9) no incluye moluscos (almejas, mejillones, ostras) ni exige destacar cebada o centeno como hace la normativa europea.',
      'Japón obliga a declarar 8 alérgenos clave en alimentos envasados (incluidos trigo sarraceno y nuez), mientras que almendra, anacardo y sésamo son solo «recomendados».',
      'La hostelería tiene obligaciones mucho más laxas que la industria envasada fuera de Europa: verifica siempre verbalmente en restaurantes.',
    ],
    sections: [
      {
        heading: '1. Unión Europea (UE-14) y Ley de Natasha en Reino Unido',
        paragraphs: [
          'En toda la Unión Europea y el EEE, el Reglamento (UE) n.º 1169/2011 obliga a declarar 14 alérgenos tanto en productos envasados como en alimentos sin envasar servidos en restaurantes, panaderías o comida para llevar. La lista incluye cereales con gluten (trigo, centeno, cebada, avena), crustáceos, huevos, pescado, cacahuetes, soja, leche, ocho frutos de cáscara concretos, apio, mostaza, sésamo, sulfitos por encima de 10 mg/kg, altramuces y moluscos.',
          'El Reino Unido mantiene esos mismos 14 alérgenos y reforzó en octubre de 2021 la seguridad en comida rápida mediante la Ley de Natasha. Desde entonces, todo alimento envasado para venta directa en el propio establecimiento (PPDS) —como un bocadillo, wrap o bollo empaquetado antes de que el cliente lo elija— debe llevar etiqueta completa de ingredientes con los 14 alérgenos resaltados.',
        ],
        tip: 'Punto ciego europeo: ni el coco ni los piñones forman parte habitual de la definición legal de frutos de cáscara de la UE-14, y las menciones «puede contener» siguen siendo voluntarias.',
      },
      {
        heading: '2. Estados Unidos: los 9 principales de la FALCPA y la Ley FASTER',
        paragraphs: [
          'En Estados Unidos, la ley federal FALCPA regula los alimentos envasados supervisados por la FDA y la Ley FASTER incorporó el sésamo como noveno alérgeno obligatorio desde el 1 de enero de 2023. Así, el Top 9 estadounidense abarca leche, huevos, pescado, crustáceos, frutos de cáscara, cacahuetes, trigo, soja y sésamo.',
          'Los viajeros procedentes de Europa chocan allí con cuatro lagunas legales importantes: primero, los moluscos (almejas, ostras, mejillones, vieiras) NO entran en la definición legal de marisco crustáceo; segundo, la cebada y el centeno NO son de declaración obligatoria (solo el trigo lo es, y la mención «gluten-free» es voluntaria); tercero, mostaza, apio y altramuz pueden quedar ocultos dentro de «spices» o «natural flavors»; y cuarto, la ley FALCPA cubre productos envasados, no cartas de restaurante.',
        ],
      },
      {
        heading: '3. Japón: 8 alérgenos obligatorios frente a 20 recomendados',
        paragraphs: [
          'La Ley de Etiquetado Alimentario japonesa divide los alérgenos de productos procesados envasados en dos niveles. Ocho «materias primas especificadas» son estrictamente obligatorias por su frecuencia o gravedad: gamba/langostino, cangrejo, nuez (elevada a obligatoria en 2023 con aplicación plena desde marzo de 2025), trigo, trigo sarraceno (soba), huevo, leche y cacahuete.',
          'Un segundo bloque de 20 alérgenos —entre los que figuran almendra, anacardo, macadamia, sésamo, soja, salmón, caballa, calamar, abalón, kiwi y gelatina— solo tiene carácter recomendado, no obligatorio por ley. Quienes tengan alergia al anacardo, avellana, pistacho o sésamo deben leer con atención toda la lista de ingredientes y recordar que en Japón la restauración no está sujeta a este etiquetado obligatorio.',
        ],
      },
      {
        heading: '4. Canadá y Australia / Nueva Zelanda (PEAL)',
        paragraphs: [
          'Canadá supera a Estados Unidos en puntos clave: los envases canadienses deben declarar obligatoriamente mostaza, moluscos junto a crustáceos, sulfitos y todas las fuentes de gluten (trigo, cebada, centeno, avena y triticale), además de huevo, leche, cacahuete, sésamo, soja, frutos de cáscara y pescado.',
          'Por su parte, Australia y Nueva Zelanda implantaron el sistema PEAL (Plain English Allergen Labelling) a través de FSANZ, con transición comercial completada en febrero de 2026. Exige términos claros en inglés sencillo y un resumen destacado bajo «Contains» para leche, huevos, pescado, crustáceos, moluscos, cacahuete, sésamo, soja, altramuz, sulfitos añadidos, trigo, gluten y frutos de cáscara nombrados individualmente, aunque excluye mostaza y apio.',
        ],
      },
      {
        heading: '5. Comparativa internacional y lista para comprar en el extranjero',
        paragraphs: [
          'En casi todo el mundo, las advertencias preventivas del tipo «puede contener trazas» (PAL) continúan siendo voluntarias y carecen de umbrales uniformes. Por ello, dos productos idénticos en países distintos pueden mostrar advertencias diferentes según la política de la marca y no por un cambio real de fábrica. Lee siempre la lista íntegra de ingredientes en lugar de confiar únicamente en reclamos frontales.',
        ],
        table: {
          caption: 'Comparativa mundial de leyes de etiquetado de alérgenos',
          headers: ['Jurisdicción', 'Alérgenos cubiertos', 'Obligación en restaurantes', 'Principal punto ciego para viajeros'],
          rows: [
            [
              'UE y EEE (UE-14)',
              '14: cereales con gluten, crustáceos, huevos, pescado, cacahuete, soja, leche, 8 frutos de cáscara, apio, mostaza, sésamo, sulfitos, altramuz y moluscos',
              'Obligatoria (formato oral o escrito según el país)',
              'Coco y piñones fuera de la lista básica de frutos secos; trazas voluntarias.',
            ],
            [
              'Reino Unido',
              'Los mismos 14 alérgenos + etiqueta completa en comida envasada en tienda (PPDS)',
              'Obligatoria para comida suelta y PPDS',
              'Mismas exclusiones que la UE-14 en frutos y legumbres fuera de soja/cacahuete/altramuz.',
            ],
            [
              'Estados Unidos (Top 9)',
              '9: leche, huevos, pescado, crustáceos, frutos de cáscara, cacahuete, trigo, soja y sésamo',
              'No cubiertos por la norma federal FALCPA de envasados',
              'Excluye moluscos, cebada/centeno, mostaza, apio y altramuz; exención en aceites muy refinados.',
            ],
            [
              'Japón',
              '8 obligatorios (gamba, cangrejo, nuez, trigo, soba, huevo, leche, cacahuete) + 20 recomendados',
              'Sin obligación legal general en cartas',
              'Almendra, anacardo, macadamia, sésamo y soja son recomendados, no obligatorios.',
            ],
            [
              'Canadá',
              'Leche, huevos, cacahuete, frutos secos, sésamo, soja, trigo/triticale + gluten, pescado, crustáceos y moluscos, mostaza y sulfitos',
              'Variable; norma envasada de ámbito federal',
              'Apio y altramuz no figuran en la lista prioritaria canadiense.',
            ],
            [
              'Australia y Nueva Zelanda (PEAL)',
              'Inglés claro: leche, huevos, pescado, crustáceos, moluscos, cacahuete, sésamo, soja, altramuz, sulfitos, trigo, gluten y frutos nombrados',
              'Debe facilitarse información bajo petición o cartel',
              'No exige declarar mostaza ni apio en las advertencias obligatorias.',
            ],
          ],
        },
        bullets: [
          'Comprueba antes de viajar si tu alérgeno concreto es de declaración obligatoria en el país de destino.',
          'No asumas que la ausencia de negrita equivale a ausencia del ingrediente en países con listas reducidas.',
          'Desconfía de «aromas naturales» o «especias» si eres alérgico al apio, la mostaza o los moluscos fuera de Europa.',
          'Combina la lectura de etiquetas con una tarjeta traducida cuando comas fuera del supermercado.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Tarjeta para celiaquía y sin gluten', href: '/allergens/celiac-disease-gluten-free-card/' },
      { label: 'Tarjeta de alergias en japonés', href: '/cards/japanese-allergy-card/' },
      { label: 'Todas las guías de viaje y alergias', href: '/es/guides/' },
    ],
  },
  {
    slug: 'how-to-use-allergy-card-effectively',
    image: '/images/guides/how-to-use-allergy-card-effectively.webp',
    imageAlt: 'Tarjeta de alergias plastificada en formato A6 y tarjeta de cartera junto a un teléfono con código QR',
    title: 'Cómo usar una tarjeta de alergias alimentarias de forma eficaz en restaurantes',
    metaTitle: 'Cómo usar una tarjeta de alergias alimentarias en restaurantes | AllergyCard',
    description:
      'Saca el máximo partido a tu tarjeta de alergias: formatos de cartera frente a tarjeta A6 de cocina, momento idóneo, paso a cocina y errores frecuentes a evitar.',
    category: 'Uso de tarjetas',
    readingTimeMin: 5,
    updatedAt: '2026-12-12',
    intro:
      'Una tarjeta bien redactada derriba la barrera del idioma en cuestión de segundos, pero enseñarla no actúa como un escudo mágico por sí solo. Su eficacia real depende del formato que lleves, del momento en que la entregues, de si llega físicamente hasta la persona que cocina y de cómo verifiques el plato al recibirlo. Bien utilizada, convierte una conversación incómoda en un parte técnico claro y profesional para la cocina.',
    keyTakeaways: [
      'Elige el formato según la situación: la tarjeta A6 plastificada resiste el ajetreo de cocina, mientras que la de cartera y el QR sirven como respaldo constante.',
      'Muestra la tarjeta antes de sentarte o pedir bebidas; nunca cuando la comida ya está en marcha o sobre la mesa.',
      'Deja que el camarero lleve la tarjeta física a cocina para que el cocinero la lea directamente sin resumirla de memoria.',
      'Confirma siempre de palabra las adaptaciones acordadas, revisa el plato al llegar y ten listo tu plan médico.',
    ],
    sections: [
      {
        heading: '1. Elegir formato: tarjeta de cartera, tarjeta A6 de cocina o móvil con QR',
        paragraphs: [
          'Cada situación de viaje pide un formato distinto. Una tarjeta tamaño carné o tarjeta bancaria cabe sin esfuerzo en cualquier cartera para no quedar desarmado en una cafetería improvisada o una panadería de paso, aunque su tipografía reducida cuesta más de leer bajo la luz intensa o el vapor de una cocina.',
          'En restaurantes con servicio en mesa, la opción más sólida es una tarjeta A6 plastificada o impresa en cartulina gruesa. Su tamaño permite letra grande, aviso claro de gravedad y lista de comprobación para cocina —sartenes limpias, aceite sin compartir, revisión de caldos y salsas— que puede sujetarse junto a la comanda. Guarda además una captura en el móvil y un enlace QR como copia de seguridad por si pierdes o manchas la copia en papel.',
        ],
        table: {
          caption: 'Comparativa de formatos de tarjeta de alergias para viajar y comer fuera',
          headers: ['Formato', 'Ideal para', 'Principal ventaja', 'Limitación a tener en cuenta'],
          rows: [
            ['Tarjeta de cartera (tamaño ID)', 'Cafeterías, panaderías, paradas imprevistas', 'Va contigo a diario dentro de la cartera sin ocupar espacio', 'Letra pequeña si acumulas varios alérgenos o instrucciones'],
            ['Tarjeta A6 de cocina (plastificada)', 'Restaurantes de mesa y alergias múltiples o graves', 'Lectura cómoda para el cocinero y fácil de limpiar tras usarla', 'Requiere llevarla en bolso, bolsillo amplio o funda de viaje'],
            ['Pantalla de móvil + QR', 'Vuelos, traslados y respaldo si se extravía el papel', 'Cero peso extra y acceso inmediato sin conexión', 'Entregar un móvil desbloqueado en una cocina caliente y húmeda es arriesgado'],
          ],
        },
      },
      {
        heading: '2. El momento oportuno: enséñala antes de comprometerte con la mesa',
        paragraphs: [
          'El mejor instante para entregar tu tarjeta es al recibirte en la puerta o antes de pedir las bebidas, nunca después de haber estudiado la carta veinte minutos y mucho menos cuando un plato sospechoso ya humea delante de ti. Adelantarte da al equipo una oportunidad honesta de valorar si su cocina puede trabajar con seguridad para tu nivel de riesgo.',
          'Si un bistró pequeño solo cuenta con una freidora compartida y carnes ya marinadas de la mañana, enterarte antes de pedir evita tensiones y te permite marcharte con total naturalidad. Presentarla pronto también da margen al encargado para revisar envases originales de salsas, caldos concentrados o panes.',
        ],
        tip: 'Lleva siempre dos copias idénticas impresas: así puedes dejar una enganchada a la comanda en cocina y conservar otra contigo en la mesa.',
      },
      {
        heading: '3. Haz que la tarjeta llegue físicamente a manos del cocinero',
        paragraphs: [
          'La mayor ventaja de una tarjeta impresa frente a una pantalla de teléfono es que puedes soltarla sin miedo. Ningún camarero quiere pasear un teléfono desbloqueado ajeno entre fregaderos, llamas y nubes de harina, por lo que una tarjeta en pantalla suele quedar resumida de palabra por el camarero al entrar en cocina.',
          'Entrega la tarjeta plastificada al personal de sala y pídele amablemente que se la muestre directamente al cocinero y te la devuelva al confirmar el pedido o al servir el plato. Cuando el propio cocinero lee el texto en su idioma y ve las indicaciones de contacto cruzado, desaparece gran parte del margen de malentendidos.',
        ],
      },
      {
        heading: '4. Diseño bilingüe y doble verificación al llegar el plato',
        paragraphs: [
          'Al viajar, utiliza siempre una tarjeta bilingüe que muestre el idioma local para la cocina junto a tu idioma materno o el inglés. Así te aseguras en todo momento de qué tarjeta estás entregando, evitas confusiones si viajas en grupo y facilitas que un encargado que hable inglés coteje cada punto con cocineros que solo leen la escritura local.',
          'Trata la tarjeta como el punto de partida del diálogo, nunca como el cierre. Cuando vuelva el camarero, pide que te confirme verbalmente cómo se adaptará el plato. Cuando lo sirvan, verifica en voz alta que es la ración segura y examina salsas y guarniciones antes de probarlo. Conserva siempre a mano tu medicación pautada y tu plan médico de emergencia.',
        ],
      },
      {
        heading: '5. Cinco errores frecuentes que reducen la eficacia de tu tarjeta',
        paragraphs: [
          'Incluso viajeros veteranos con alergias graves caen a veces en hábitos que debilitan la claridad del mensaje en cocina. Evita estos cinco fallos habituales:',
        ],
        bullets: [
          'Enseñar solo el móvil en lugar de entregar papel o plástico: el cocinero no puede sujetar tu teléfono junto al ticket de comanda.',
          'Mezclar manías gastronómicas con alergias médicas: incluir «no me gusta el cilantro» junto a un riesgo de anafilaxia resta seriedad al aviso.',
          'Usar etiquetas genéricas ambiguas: escribir únicamente «frutos secos» o «marisco» genera dudas; distingue claramente cacahuete, frutos de cáscara concretos, pescado, crustáceos y moluscos.',
          'Omitir reglas de preparación en cocina: nombrar el alérgeno sin advertir sobre freidoras compartidas, sartenes limpias, mantequilla final o caldos deja abierta la puerta al contacto cruzado.',
          'Dejar la tarjeta guardada por cansancio o timidez: las llegadas nocturnas y las cenas de grupo son el escenario clásico de las suposiciones peligrosas; úsala en cada servicio.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Crea tu tarjeta bilingüe personalizada', href: '/es/' },
      { label: 'Tarjeta de alergias en japonés', href: '/cards/japanese-allergy-card/' },
      { label: 'Tarjeta para celiaquía y sin gluten', href: '/allergens/celiac-disease-gluten-free-card/' },
      { label: 'Todas las guías de viaje y alergias', href: '/es/guides/' },
    ],
  },
];
