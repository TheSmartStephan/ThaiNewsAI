import type { NewspaperEdition } from '../types';

export const EDITION_ES: NewspaperEdition = {
  lang: 'es',
  metaTitle: 'THAILAND AKTUELL — Edición n.º 5 · Miércoles, 16 de diciembre de 2026',
  metaDescription:
    'THAILAND AKTUELL, edición n.º 5 del 16 de diciembre de 2026 — Director editorial: Stephan Schmidt. Diario digital independiente para Tailandia.',
  ui: {
    mastheadTitle: 'THAILAND AKTUELL',
    mastheadSubtitle: 'DIARIO DIGITAL INDEPENDIENTE PARA EL REINO DE TAILANDIA',
    issueLine: 'Edición n.º 5 · Año I',
    editorInChiefLine: 'Director editorial: Stephan Schmidt',
    dateLine: 'Miércoles, 16 de diciembre de 2026 · Bangkok / Hannover',
    regionsBar: 'NACIONAL · BANGKOK · PATTAYA · KOH SAMUI · KOH CHANG · PHUKET · CHIANG MAI · ISAAN',
    languageBarLabel: 'Idioma de la edición',
    printPdfButton: 'Imprimir / PDF',
    exportHtmlButton: 'Guardar HTML',
    exportAllButton: 'Las 7 ediciones HTML',
    marketsHeading: 'Bolsa, Divisas y Materias Primas',
    marketsSubheading: 'Referencias Bangkok · 16/12/2026 (SET, BOT, GTA, EPPO)',
    stockSectionLabel: 'Bolsa de Tailandia',
    fxSectionLabel: 'Tipos de cambio (Baht)',
    commoditiesSectionLabel: 'Oro y Petróleo',
    fuelSectionLabel: 'Combustibles (Bangkok)',
    frontWeatherHeading: 'El Tiempo en Tailandia',
    frontWeatherSubheading: 'Panorama de regiones clásicas · 16–18 de diciembre de 2026',
    forecastLabel: 'Previsión a 3 días',
    cartoonHeading: 'Viñeta del día',
    cartoonTitle: '«Mai phet» — La escala tailandesa del picante',
    cartoonCaption:
      '«No se preocupe, señor, esta es nuestra versión extra suave para turistas: solo seis chiles ojo de pájaro en vez de doce.»',
    aiGeneratedCredit: 'Ilustración generada por IA',
    photoPlaceholderBadge: 'Espacio para foto · Nano Banana 3',
    nanoBananaPromptLabel: 'Prompt en inglés para Nano Banana 3:',
    copyPromptLabel: 'Copiar prompt',
    copiedPromptLabel: 'Copiado',
    insertPhotoLabel: 'Insertar foto',
    replacePhotoLabel: 'Reemplazar',
    removePhotoLabel: 'Eliminar',
    masterSyncHint: 'Inserte la foto una vez en la edición alemana y aparecerá automáticamente en los 7 idiomas.',
    goToGermanMasterLabel: 'Insertar en la edición alemana',
    photoModalTitle: 'Insertar fotografía editorial (7 ediciones)',
    photoModalUploadTab: 'Subir archivo de imagen',
    photoModalUrlTab: 'Pegar URL de imagen',
    photoModalUrlPlaceholder: 'https://... o /images/foto.jpg',
    photoModalSave: 'Aplicar y ocultar prompt',
    photoModalCancel: 'Cancelar',
    photoModalHint: 'Al guardar, el prompt de Nano Banana 3 desaparece y la imagen se muestra en las 7 ediciones.',
    videoHeading: 'Videorreportaje de la redacción',
    videoPlaceholderTitle: 'Espacio para vídeo incrustado (Tailandia Nacional)',
    videoPlaceholderDesc: 'Pegue un enlace de YouTube, Vimeo o MP4 para insertar el vídeo del día en la edición n.º 5.',
    videoCaption: 'Crónica en vídeo de la redacción sobre el festivo nacional y la actualidad del Reino.',
    videoInsertButton: 'Incrustar URL de vídeo',
    videoRemoveButton: 'Quitar vídeo',
    videoUrlPlaceholder: 'https://www.youtube.com/watch?v=... o https://.../video.mp4',
    impressumHeading: 'Aviso legal (Impressum)',
    impressumAiNotice:
      'Die Beiträge auf dieser Seite werden mithilfe künstlicher Intelligenz erstellt und vor der Veröffentlichung redaktionell geprüft. (Los artículos de esta página se elaboran con ayuda de inteligencia artificial y se revisan editorialmente antes de su publicación.)',
    impressumLegalIntro: 'Información legal conforme a § 5 DDG y responsabilidad editorial según § 18 Abs. 2 MStV:',
    impressumResponsibleLabel: 'Director editorial y Editor',
    impressumContactLabel: 'Contacto',
    impressumDisclaimerTitle: 'Exención de responsabilidad y fuentes',
    impressumDisclaimerText:
      'Todas las noticias se investigan diariamente en fuentes públicas tailandesas e internacionales, se redactan de forma independiente y se revisan antes de su publicación. Las cotizaciones y previsiones meteorológicas son orientativas.',
    impressumCopyrightTitle: 'Derechos de autor y aviso de IA',
    impressumCopyrightText:
      'Los textos originales y el diseño periodístico están protegidos por derechos de autor. Todas las ilustraciones generadas por IA se indican de forma discreta en el pie de foto.',
    backToTopLabel: 'Volver arriba',
    editionsLinkedNote: 'Edición n.º 5 · Ediciones HTML enlazadas: de.html · th.html · en.html · ru.html · zh.html · fr.html · es.html',
  },
  frontWeatherCities: [
    { city: 'Bangkok', highC: 35, lowC: 25, conditionKey: 'sun', conditionText: 'Caluroso, seco y despejado' },
    { city: 'Pattaya', highC: 33, lowC: 24, conditionKey: 'partly-cloudy', conditionText: 'Mejora tras la tormenta' },
    { city: 'Phuket', highC: 32, lowC: 24, conditionKey: 'sun', conditionText: 'Mar tranquilo y sol pleno' },
    { city: 'Koh Samui', highC: 30, lowC: 24, conditionKey: 'rain', conditionText: 'Variable, chubascos monzónicos' },
    { city: 'Koh Chang', highC: 32, lowC: 24, conditionKey: 'sun', conditionText: 'Seco e ideal para la playa' },
    { city: 'Chiang Mai', highC: 29, lowC: 15, conditionKey: 'cool-clear', conditionText: 'Niebla matinal, fresco 15 °C' },
    { city: 'Isaan (Korat)', highC: 31, lowC: 19, conditionKey: 'cool-clear', conditionText: 'Brisa fresca y tiempo seco' },
  ],
  rubrics: [
    // =========================================================================
    // 1. TAILANDIA NACIONAL
    // =========================================================================
    {
      id: 'ueberregional',
      title: 'TAILANDIA NACIONAL',
      subtitle: 'Casa Real, política de Gabinete, economía y grandes debates nacionales',
      editionPage: 'Págs. 1–2',
      includeVideoPlaceholder: true,
      weather: {
        regionKey: 'national',
        regionName: 'Tendencia nacional (TMD)',
        currentC: 33,
        summary:
          'Según el Departamento Meteorológico de Tailandia (TMD), el fresco monzón del noreste mantiene mañanas claras con niebla en el Norte e Isaan, mientras cruzan chubascos dispersos por el golfo sur.',
        days: [
          { dayLabel: 'Mié 16/12', conditionKey: 'sun', conditionText: 'Norte fresco, Centro caluroso', highC: 35, lowC: 15, rainPct: 15 },
          { dayLabel: 'Jue 17/12', conditionKey: 'partly-cloudy', conditionText: 'Estable, lluvias en el golfo', highC: 34, lowC: 15, rainPct: 20 },
          { dayLabel: 'Vie 18/12', conditionKey: 'cool-clear', conditionText: 'Aire seco y cielo limpio', highC: 34, lowC: 14, rainPct: 10 },
        ],
      },
      articles: [
        {
          id: 'nat-1',
          kicker: 'Festivo especial y Ceremonia de Estado',
          headline: 'Histórico adiós en Sanam Luang: Tailandia acompaña a la Reina Madre Sirikit hasta su última morada',
          subheadline:
            'El rey Maha Vajiralongkorn y la reina Suthida encabezan la solemne procesión mientras se depositan flores de sándalo en 973 puntos del país',
          location: 'Bangkok',
          byline: 'De nuestra redacción política',
          spanTwoColumns: true,
          photoSlotId: 'photo_nat_cremation',
          photoCaption: 'Solemne procesión funeraria camino del crematorio real en la explanada de Sanam Luang en Bangkok.',
          pullQuote:
            '«Desde el amanecer, cientos de miles de ciudadanos vestidos de riguroso negro flanquean las avenidas de la capital: todo un reino contiene el aliento.»',
          paragraphs: [
            'En este miércoles 16 de diciembre de 2026, el Reino entero se detiene. El Gobierno ha declarado la jornada festivo nacional extraordinario para que millones de ciudadanos puedan acompañar con dignidad el momento culminante de los cinco días de ceremonias de cremación real de Su Majestad la Reina Madre Sirikit. Según informan el Bangkok Post, Der Farang y agencias internacionales, Su Majestad el rey Maha Vajiralongkorn y la reina Suthida, junto con miembros de la Familia Real, encabezaron desde primera hora la tradicional procesión desde el Gran Palacio, pasando por el templo Wat Pho, hasta el primorosamente dorado crematorio real de Sanam Luang. Mucho antes del alba, cientos de miles de dolientes vestidos de negro riguroso ya se congregaban tras las vallas para rendir el último homenaje a la venerada Madre de la Nación.',
            'El histórico acontecimiento captó también una amplia atención internacional, con monarcas y delegaciones de alto nivel procedentes de quince naciones —entre ellas el rey Jigme Khesar Namgyel Wangchuck de Bután y el príncipe heredero Akishino de Japón— presentes en los ritos en Bangkok. Para que los ciudadanos de todas las provincias pudieran participar en la despedida, las autoridades habilitaron un total de 973 recintos oficiales para depositar flores de madera de sándalo en todo el país, incluidos 93 puntos solo en el área metropolitana de Bangkok. La Policía Real Tailandesa desplegó un gigantesco operativo de seguridad y tráfico que, pese a las colosales multitudes, funcionó con un silencio y una disciplina admirables.',
            'Al mismo tiempo, la exención de peajes durante 24 horas en las principales autopistas permitió que familias llegadas desde provincias viajaran a las ceremonias sin trabas adicionales. Quien acostumbra ver el incesante coro de cláxones, las pantallas parpadeantes y el bullicio interminable de Tailandia descubre hoy un país en recogimiento colectivo. Incluso en los principales enclaves turísticos, comercios y restaurantes bajaron la música para sumarse a la solemnidad de la jornada. Los ritos finales de esta ceremonia estatal de cinco días proseguirán hasta el próximo sábado 19 de diciembre.',
          ],
        },
        {
          id: 'nat-2',
          kicker: 'Política turística',
          headline: '450 bahts para entrar al paraíso: el Gabinete hace oficial la tasa de entrada para turistas',
          location: 'Bangkok',
          byline: 'Redacción de Economía',
          photoSlotId: 'photo_nat_tourism_fee',
          photoCaption: 'Aeropuerto de Suvarnabhumi: los pasajeros aéreos serán los primeros en abonar la nueva tasa de 450 bahts.',
          paragraphs: [
            'Durante años, la tasa turística tailandesa planeó en el horizonte como una tormenta tropical —anunciada, aplazada, rebautizada y archivada una y otra vez—, pero ahora el Gabinete ha estampado por fin su sello definitivo. Según informan Der Farang, Khaosod English y ScandAsia, el Consejo de Ministros aprobó formalmente el martes una tarifa única de entrada de 450 bahts para visitantes extranjeros. Equivalente a unos doce euros, el importe se destinará tanto a modernizar infraestructuras y monumentos como a financiar un seguro básico temporal de viaje para los huéspedes. Un detalle muy agradecido por viajeros frecuentes y desplazamientos regionales es la nueva regla de entradas múltiples: durante treinta días tras el primer pago se podrá salir y volver a entrar sin pagar de nuevo.',
            'Con todo, el presupuesto vacacional no se resentirá mañana mismo, pues la administración se concede un arranque escalonado. La primera fase comenzará 180 días después de la publicación en la Gaceta Real y se aplicará únicamente a llegadas por vía aérea. Quienes crucen fronteras terrestres o lleguen por mar contarán con un año adicional de prórroga antes de pasar por caja. Quedan exentos diplomáticos, niños pequeños y extranjeros con permiso de trabajo tailandés vigente. En los foros de expatriados ya se apuesta con sorna si la tasa desaparecerá discretamente dentro del billete de avión o inaugurará una nueva cultura de colas en el aeropuerto. El sector turístico reacciona con serenidad y confía sobre todo en que el seguro incluido reduzca las incómodas colectas solidarias tras accidentes de moto sin cobertura.',
          ],
        },
        {
          id: 'nat-3',
          kicker: 'Fuerzas Armadas y Mundo Digital',
          headline: 'Once mandamientos para el móvil: Defensa ata en corto a los soldados en las redes sociales',
          location: 'Bangkok',
          byline: 'Redacción Nacional',
          paragraphs: [
            'Lo que antes ocurría en la formación matinal del patio de cuartel se traslada cada vez más a TikTok y Facebook en 2026, para claro disgusto del alto mando. Según informa Khaosod English, el Ministerio de Defensa de Tailandia ha promulgado once estrictas normas de conducta en redes sociales que todo el personal militar deberá acatar sin excepciones. El paquete disciplinario digital responde a reiterados vídeos de soldados uniformados alternando retos de baile, comentarios espontáneos sobre política diaria y planos imprudentes de instalaciones castrenses que encendieron las alarmas en el ministerio. A partir de ahora la consigna es tajante: ni rutinas sensibles ni comentarios despectivos sobre superiores, instituciones políticas o el prestigio militar podrán acabar en internet.',
            'Los redactores del reglamento se muestran especialmente meticulosos con la geolocalización, las fotos en zonas restringidas y el difuso límite de cuándo una cuenta personal sigue siendo privada. Quien aparece de uniforme ante la cámara del teléfono representa automáticamente a todo el ejército, sostiene el ministerio, aunque solo pretendiera puntuar la bandeja del comedor. Las infracciones acarrean sanciones disciplinarias mucho más duras que borrar un vídeo bochornoso. Los defensores de la libertad de expresión advierten que este tipo de pautas suele interpretarse con gran elasticidad en el aparato estatal. Para el recluta medio, sin embargo, queda una regla sencilla: primero cerrar sesión, luego sonreír, y dejar los secretos de servicio bien guardados en la taquilla.',
          ],
        },
        {
          id: 'nat-4',
          kicker: 'Justicia y Anticorrupción',
          headline: 'La NACC aprieta el cerco sobre «Big Joke»: acciones legales por presunta ocultación patrimonial',
          location: 'Bangkok',
          byline: 'Redacción Jurídica y Política',
          paragraphs: [
            'En la que probablemente sea la telenovela policial más longeva de la cúpula de seguridad tailandesa se abrió en vísperas del festivo un nuevo capítulo especialmente explosivo. Según informa Der Farang citando a la Comisión Nacional Anticorrupción (NACC), los investigadores han iniciado formalmente acciones legales contra el ex subdirector de la Policía Nacional Surachate «Big Joke» Hakparn. Sobre la mesa pesa la grave sospecha de que el otrora omnipresente alto mando habría ocultado bienes valorados en cientos de millones de bahts y presentado declaraciones incompletas ante los organismos de control. El paso dado por la NACC supone una clara escalada en un caso que lleva meses poniendo a prueba la confianza ciudadana en los altos mandos policiales.',
            'Surachate, habitual durante años de los telediarios nocturnos gracias a sonadas ruedas de prensa contra bandas de estafas telefónicas y fraudes de visados, siempre ha negado tajantemente toda irregularidad. Juristas en Bangkok señalan que un procedimiento formal de la NACC por declaraciones patrimoniales falsas conlleva no solo posibles consecuencias penales, sino también largos años de inhabilitación para cargos públicos. Los analistas interpretan además el gesto de la comisión como un aviso a toda la administración: las estrellas en el hombro ya no garantizan un escudo eterno. En los cafés políticos de Bangkok, entretanto, ya se cruzan apuestas sobre cuántas contraofensivas legales guarda aún bajo la manga el combativo exgeneral. Una cosa es segura: en torno a la jefatura de policía no reinará el aburrimiento el próximo año.',
          ],
        },
        {
          id: 'nat-5',
          kicker: 'Reformas económicas y Seguridad vial',
          headline: '«Fast Pass» en busca del 3 % de crecimiento — y mortal accidente de coche eléctrico en Phetkasem Road',
          location: 'Bangkok / Prachuap Khiri Khan',
          byline: 'Redacción de Economía y Actualidad',
          paragraphs: [
            'Mientras la Bolsa de Bangkok cedía el martes un leve 0,62 % hasta los 1.441,49 puntos, el Gobierno puso sobre la mesa un ambicioso programa de estímulo y reformas estructurales. Según informa The Thaiger, el Gabinete se marca como objetivo para 2030 un crecimiento estable de al menos el tres por ciento anual y situar al país entre las veinte economías más competitivas del planeta. El eje de la ofensiva serán reformas legales «Fast Pass» destinadas a sacar por fin los lentos permisos para inversores extranjeros de la espesura burocrática. Las patronales celebran la voluntad política, aunque recuerdan con fina ironía que más de un «carril rápido» prometido en el Reino acabó atascado en la siguiente ventanilla de sellos.',
            'Una sombra mucho más luctuosa cayó en la madrugada del miércoles sobre la gran arteria meridional Phetkasem Road, en la provincia de Prachuap Khiri Khan. Según Thai Examiner, un vehículo eléctrico blanco perdió el control, chocó contra el quitamiedos y se empotró con violencia contra un poste eléctrico en el arcén. Tres personas perdieron la vida en el brutal impacto, incluido un niño de apenas dos años. Ante la inminente oleada de viajes de Navidad y Año Nuevo, la policía de carreteras instó con firmeza a moderar la velocidad y hacer pausas frecuentes en trayectos largos. La dolorosa tragedia confirma una vez más que la tecnología más moderna no puede compensar el cansancio al volante.',
          ],
        },
      ],
    },

    // =========================================================================
    // 2. BANGKOK
    // =========================================================================
    {
      id: 'bangkok',
      title: 'BANGKOK',
      subtitle: 'Capital, tráfico, seguridad en obras y pulso de la metrópoli',
      editionPage: 'Pág. 3',
      weather: {
        regionKey: 'bangkok',
        regionName: 'Área Metropolitana de Bangkok',
        currentC: 35,
        summary:
          'Muy caluroso y seco con sol intenso por la tarde; la escasa ventilación favorece repuntes locales de partículas finas (PM2.5).',
        days: [
          { dayLabel: 'Mié 16/12', conditionKey: 'sun', conditionText: 'Caluroso, despejado y brumoso', highC: 35, lowC: 25, rainPct: 5 },
          { dayLabel: 'Jue 17/12', conditionKey: 'partly-cloudy', conditionText: 'Soleado, nubes aisladas', highC: 35, lowC: 26, rainPct: 10 },
          { dayLabel: 'Vie 18/12', conditionKey: 'sun', conditionText: 'Seco y muy caluroso', highC: 34, lowC: 25, rainPct: 5 },
        ],
      },
      articles: [
        {
          id: 'bkk-1',
          kicker: 'Casco histórico y Tráfico',
          headline: 'Rattanakosin bajo control excepcional: 16 vías cerradas y 93 pabellones florales en la capital',
          subheadline:
            'Desde el alba, miles de asistentes pasan con orden por los controles de seguridad rumbo al entorno del Gran Palacio',
          location: 'Bangkok',
          byline: 'De nuestra redacción de Bangkok',
          spanTwoColumns: true,
          photoSlotId: 'photo_bkk_rattanakosin',
          photoCaption: 'Disciplina serena en torno a la isla de Rattanakosin: ofrendas de flores de sándalo en 93 puntos de Bangkok.',
          pullQuote:
            '«Dieciséis arterias clave permanecen cerradas —y, sin embargo, el casco histórico de Bangkok luce hoy más sereno y ordenado que casi ningún otro día del año.»',
          paragraphs: [
            'Quien haya intentado este miércoles adentrarse en la histórica isla de Rattanakosin en coche particular demostró o bien un optimismo inquebrantable o bien una desconexión total de las noticias. Según informan The Nation, Time Out Bangkok y The Thaiger, rigen cierres estrictos en más de dieciséis calles principales y secundarias alrededor del Gran Palacio y Sanam Luang, junto con prohibiciones tajantes de estacionamiento. Miles de policías, voluntarios y empleados municipales canalizaron los enormes flujos de visitantes por controles ordenados hacia las zonas ceremoniales. Quienes no lograron acercarse al recinto inmediato del crematorio acudieron a alguno de los 93 pabellones oficiales instalados en todos los distritos de Bangkok para depositar flores de madera de sándalo.',
            'Para residentes y viajeros de la megalópolis, el paisaje urbano habitualmente frenético se transformó en una inusual estampa de recogimiento silencioso y atuendos negros. Autobuses lanzadera gratuitos y frecuencias reforzadas de barcos por el río Chao Phraya asumieron el grueso del transporte tras quedar vetados los coches privados en el casco antiguo. Con máximas vespertinas de 35 grados, los voluntarios repartieron sin descanso agua fría, abanicos y refrigerios a las personas mayores en las filas. Precisamente en jornadas tan extraordinarias Bangkok exhibe esa admirable mezcla de improvisación práctica y calidez humana que ningún manual urbanístico sabría replicar.',
          ],
        },
        {
          id: 'bkk-2',
          kicker: 'Seguridad en obras',
          headline: 'Desplome de grúa en Phahon Yothin Road: tres mujeres heridas en una obra de Bang Khen',
          location: 'Bangkok–Bang Khen',
          byline: 'Redacción Local Bangkok',
          photoSlotId: 'photo_bkk_ferry',
          photoCaption: 'Phahon Yothin Road al norte de Bangkok: técnicos revisan la seguridad de la obra tras la caída de la grúa.',
          paragraphs: [
            'La apacible calma del festivo se vio sacudida este miércoles por un inquietante accidente laboral en el distrito norteño de Bang Khen. Según informa Khaosod English, una grúa de obra se desplomó en un solar situado directamente junto a la transitada Phahon Yothin Road, provocando escenas de angustia entre operarios y peatones. Tres mujeres sufrieron lesiones en las manos y fueron trasladadas de inmediato por equipos de rescate al cercano Hospital Bhumibol Adulyadej. Por fortuna no hubo víctimas de gravedad vital, pero el susto por un desenlace evitado por milímetros caló hondo entre los vecinos.',
            'La policía y los inspectores municipales de edificación acordonaron de inmediato la zona de peligro y abrieron una investigación técnica para esclarecer el desplome. En Bangkok, cualquier noticia sobre grúas inestables o bloques de hormigón desprendidos despierta un reflejo inmediato de preocupación, con recuerdos aún muy frescos de anteriores accidentes en grandes avenidas. Las asociaciones de ingenieros exigieron de nuevo inspecciones sin previo aviso a subcontratistas, especialmente cuando las prisas de fin de año aprietan los plazos. Los trabajos permanecen paralizados hasta contar con el dictamen final. Para quienes circulan por Phahon Yothin Road conviene echar un vistazo hacia arriba —y procurar no esperar el semáforo justo bajo el brazo de una grúa.',
          ],
        },
        {
          id: 'bkk-3',
          kicker: 'Autopista urbana',
          headline: 'Susto en llamas en el Expressway: un superdeportivo arde en plena marcha con dos heridos',
          location: 'Bangkok',
          byline: 'Redacción de Tráfico',
          paragraphs: [
            'Un incidente tan costoso como espectacular dejó sin aliento a los conductores que circulaban por una autopista elevada de Bangkok. Según informa Khaosod English, un deportivo de altísima gama —presuntamente un Ferrari según los primeros indicios— comenzó a arder de improviso mientras circulaba y en pocos minutos quedó envuelto en una densa columna de humo negro. Dos ocupantes resultaron heridos y requirieron atención médica mientras los bomberos desplegaban mangueras de espuma para sofocar las llamas sobre el asfalto. Los vídeos grabados por otros conductores corrieron como la pólvora por las redes sociales.',
            'La policía de autopistas clausuró varios carriles en torno al vehículo calcinado para facilitar el paso de autobombas y grúas, generando retenciones temporales considerables. Especialistas técnicos investigan ahora si el incendio se debió a una fuga de combustible, al recalentamiento del motor o a un cortocircuito eléctrico. Entre los automovilistas capitalinos, la imagen del coche de ensueño carbonizado despertó a partes iguales compasión y un punto de humor negro. Al fin y al cabo, hasta los dueños de utilitarios modestos saben que a 35 grados a la sombra en los atascos eternos de Bangkok no solo hierven los ánimos, sino a veces también los circuitos de refrigeración. Al menos ambos heridos lograron ponerse a salvo a tiempo.',
          ],
        },
        {
          id: 'bkk-4',
          kicker: 'Calidad del aire y Salud',
          headline: 'Pico de polvo fino sobre el Chao Phraya: la BMA insiste en el teletrabajo para aliviar el tráfico',
          location: 'Bangkok',
          byline: 'Redacción de Medio Ambiente',
          paragraphs: [
            'Aunque el sol radiante de diciembre sobre los tejados dorados de los templos promete estampas de postal, la estación fresca vuelve a tender el conocido velo gris sobre el horizonte de Bangkok. Ante las previsiones meteorológicas de aire estancado y casi sin viento alrededor del 16 de diciembre, la Administración Metropolitana de Bangkok (BMA) instó ya desde inicios de semana a organismos públicos, empresas y colegios a fomentar jornadas de teletrabajo. El objetivo es amortiguar el concierto matinal de tubos de escape de cientos de miles de vehículos. En paralelo, el Ministerio de Salud Pública recomendó mediante la aplicación Air4Thai a niños, mayores y personas con dolencias respiratorias aplazar el ejercicio intenso al aire libre.',
            'El festivo especial de hoy ofreció a las estaciones de medición un breve y bienvenido respiro, pero los expertos ambientales advierten contra cantar victoria antes de tiempo. En cuanto regrese el jueves el tráfico laboral ordinario —sumado al humo de quemas agrícolas llegado desde provincias vecinas—, los registros de PM2.5 volverán previsiblemente a escalar hacia la franja naranja. En las farmacias de Sukhumvit y Silom, las mascarillas N95 vuelven a ser tan cotidianas como el paraguas en septiembre. Al menos cada vez más torres de oficinas permiten teletrabajo flexible cuando los indicadores se tiñen de rojo, aunque la mayoría de los habitantes preferiría una buena brisa del golfo a la mejor circular oficial.',
          ],
        },
        {
          id: 'bkk-5',
          kicker: 'Vida urbana en jornada solemne',
          headline: 'Centros comerciales en silencio y peajes levantados: así vivió Bangkok un miércoles irrepetible',
          location: 'Bangkok',
          byline: 'Crónica de Bangkok',
          paragraphs: [
            'En un miércoles cualquiera de diciembre, pasear por los colosales centros comerciales de Siam, Ratchaprasong o Phrom Phong implica sumergirse entre villancicos pop en bucle, montajes luminosos descomunales y fiebre consumista. Hoy, en cambio, la metrópoli respiró una serenidad sobria y respetuosa. La mayoría de centros comerciales, cafeterías y restaurantes mantuvieron sus puertas abiertas para vecinos y turistas internacionales, pero apagaron deliberadamente la megafonía estridente, los espectáculos promocionales y las animaciones festivas. Numerosos empleados vistieron asimismo prendas negras o discretas como gesto silencioso de respeto.',
            'En las autopistas urbanas habitualmente saturadas, la gratuidad durante 24 horas propició una conducción sorprendentemente relajada, al menos para quienes sortearon con destreza los cortes del casco antiguo. Incluso algunos taxistas célebres por su impaciencia parecieron bajar una marcha y acomodarse al ritmo pausado de la ciudad. Los turistas sorprendidos por museos cerrados o horarios modificados junto al Gran Palacio fueron orientados con paciencia hacia visitas alternativas por agentes de la Policía Turística y voluntarios. Mañana volverá poco a poco el pulso acelerado de la gran ciudad, pero este miércoles apacible perdurará mucho tiempo en la memoria.',
          ],
        },
      ],
    },

    // =========================================================================
    // 3. PATTAYA
    // =========================================================================
    {
      id: 'pattaya',
      title: 'PATTAYA',
      subtitle: 'Costa Este, caprichos del tiempo, grandes festivales y crónica local',
      editionPage: 'Pág. 4',
      weather: {
        regionKey: 'pattaya',
        regionName: 'Pattaya y Costa Este',
        currentC: 33,
        summary:
          'Tras la inusual tormenta vespertina, el tiempo se estabiliza con rapidez; jornadas cálidas, mayormente secas y con agradable brisa marina.',
        days: [
          { dayLabel: 'Mié 16/12', conditionKey: 'partly-cloudy', conditionText: 'Despejando y más seco', highC: 33, lowC: 24, rainPct: 15 },
          { dayLabel: 'Jue 17/12', conditionKey: 'sun', conditionText: 'Soleado, brisa suave', highC: 33, lowC: 24, rainPct: 10 },
          { dayLabel: 'Vie 18/12', conditionKey: 'sun', conditionText: 'Tiempo ideal de playa', highC: 33, lowC: 25, rainPct: 10 },
        ],
      },
      articles: [
        {
          id: 'pty-1',
          kicker: 'Temporal en estación seca',
          headline: 'Diluvio a la hora de la cena: una rara tormenta de diciembre deja bajo el agua media Pattaya',
          subheadline:
            'Más de 50 centímetros de agua junto a la vía férrea, Khao Noi y Soi 3 obligan al Ayuntamiento a desplegar patrullas de aviso',
          location: 'Pattaya',
          byline: 'De nuestra redacción Costa Este',
          spanTwoColumns: true,
          photoSlotId: 'photo_pty_tomorrowland',
          photoCaption: 'Inusual tormenta de diciembre en Pattaya: equipos de rescate balizan calles inundadas al anochecer.',
          pullQuote:
            '«Diciembre promete temporada alta seca, pero a las siete y media de la tarde media Pattaya se convirtió en una piscina en cuestión de minutos.»',
          paragraphs: [
            'Turistas y residentes de la costa este habían guardado sus chubasqueros al fondo del armario desde hacía semanas, convencidos de disfrutar de plena estación seca. Sin embargo, el martes hacia las 19:30 horas una rara y violenta tormenta de diciembre dio una buena lección a Pattaya y al distrito de Banglamung. Según informa The Pattaya News, enormes volúmenes de lluvia cayeron en muy poco tiempo y desbordaron de inmediato los célebres desagües de la ciudad costera. En puntos bajos bien conocidos —como la carretera paralela al ferrocarril tras Wat Thammasamakki, Khao Noi Road y Pattaya Soi 3— el agua superó los cincuenta centímetros de altura.',
            'Numerosas motocicletas quedaron sumergidas por encima del tubo de escape, mientras varios turismos quedaban parados en plena calzada con los motores anegados. El Ayuntamiento reaccionó con rapidez desplegando vehículos municipales con sirenas y luces azules en los cruces más anegados para advertir a conductores desprevenidos. En los locales callejeros en torno a Soi Buakhao, los expatriados veteranos encajaron el espectáculo con serena rutina, se quitaron las chanclas y se remangaron los pantalones: en la costa este se sabe que la próxima riada llega casi tan puntual como el amanecer. El miércoles por la mañana el agua había remitido, pero el clamor por un drenaje de verdad vuelve a retumbar en el consistorio.',
          ],
        },
        {
          id: 'pty-2',
          kicker: 'Incidente vial',
          headline: 'Persecución hasta Third Road: diez motoristas acorralan a un conductor extranjero tras una colisión',
          location: 'Pattaya',
          byline: 'Redacción Local Pattaya',
          paragraphs: [
            'Un vídeo viral de cámara a bordo grabado en Pattaya alimenta hoy el debate mucho más allá de la provincia de Chon Buri. Según informa The Thaiger, más de diez motoristas locales y repartidores de Bolt protagonizaron una tensa persecución por el centro urbano tras el coche de un conductor extranjero. El alboroto estalló a raíz de una colisión y un forcejeo cerca de Walking Street, donde el vehículo del extranjero habría rozado a una camioneta colectiva songthaew. En vez de detenerse a esperar a la policía de tráfico, el conductor pisó el acelerador: una decisión que rara vez funciona ante un pelotón decidido de ágiles escúteres en el tráfico de Pattaya.',
            'La carrera terminó finalmente en Pattaya Third Road, cuando los motoristas indignados cerraron el paso y rodearon el automóvil. Por fortuna, varios transeúntes y vecinos con la cabeza fría intervinieron para mediar y avisaron a la policía antes de que el altercado pasara a mayores. Los agentes trasladaron a ambas partes a comisaría para tomar declaración y revisan todas las grabaciones de cámaras para depurar responsabilidades. En las redes sociales los comentarios se dividieron entre el rechazo frontal a la fuga y advertencias claras contra tomarse la justicia por su mano. Para quien conduzca en Pattaya la moraleja es cristalina: tras cualquier golpe de chapa, conviene quedarse quieto con calma; huir solo encarece y complica la factura.',
          ],
        },
        {
          id: 'pty-3',
          kicker: 'Balance del megafestival',
          headline: 'Cinco mil millones de bahts para la región: la TAT celebra el debut de Tomorrowland y fija fechas para 2027',
          location: 'Pattaya / Wisdom Valley',
          byline: 'Redacción de Turismo y Economía',
          paragraphs: [
            'Apenas se había apagado el último grave en Wisdom Valley cuando la Autoridad de Turismo de Tailandia (TAT) ya se frotaba las manos con satisfacción. Según informa The Thaiger citando el balance oficial publicado el 15 de diciembre por la TAT, el estreno tailandés del célebre festival electrónico Tomorrowland inyectó unos cinco mil millones de bahts en hoteles, restaurantes, proveedores de servicios y aerolíneas. Se registraron más de 200.000 accesos durante el evento, con cerca de un 85 % de asistentes llegados desde el extranjero. Animada por el rotundo triunfo, la TAT confirmó sin dilación la próxima cita: Tomorrowland regresará a Pattaya del 10 al 12 de diciembre de 2027.',
            'Claro que ningún macroevento se libra del todo de alguna nota policial: en la puerta oeste del recinto, la policía provincial de Chon Buri arrestó a un estadounidense de 39 años con éxtasis, ketamina y once frascos de GHB líquido. Los investigadores recalcaron que los estrictos controles perimetrales buscaban precisamente filtrar a este tipo de infractores. Aun así, los hoteleros del norte de Pattaya y Jomtien festejan una ocupación histórica de diciembre que enlaza sin pausa con Navidad y Fin de Año. Incluso vecinos escépticos que temían atascos infinitos admiten que Pattaya ha pulido su prestigio internacional. La única inquietud de los fans para 2027 será reservar habitación antes de que los precios vuelvan a dispararse.',
          ],
        },
        {
          id: 'pty-4',
          kicker: 'Política municipal y Movilidad',
          headline: 'Operativo social en Beach Road — y paso gratuito por la autopista M7 durante el festivo',
          location: 'Pattaya',
          byline: 'Redacción Local Pattaya',
          paragraphs: [
            'Justo antes de la gran avalancha de visitantes de Navidad y Año Nuevo, el Ayuntamiento de Pattaya se arremanga para ordenar el espacio público. Según informa el Pattaya Mail, equipos coordinados de funcionarios municipales, servicios sociales y autoridades provinciales desplegaron el martes una campaña de asistencia y orden en zonas turísticas clave. El foco se situó en Pattaya Beach Road, Walking Street, Soi Buakhao y Soi 15 tras reiterados avisos de vecinos y comerciantes sobre personas sin hogar y en situación vulnerable. El objetivo era derivar a los afectados a centros de acogida social y mantener al mismo tiempo aceras y paseos marítimos cuidados para familias y turistas.',
            'En paralelo, llegó una grata noticia para quienes se desplazan entre Bangkok y la costa este: con motivo del festivo extraordinario de hoy, el Gobierno suprimió durante 24 horas los peajes en importantes vías rápidas, incluida toda la autopista Motorway M7 entre Bangkok, Chon Buri, Pattaya y Map Ta Phut. Quienes acudieron a la capital a las ceremonias o regresaron tranquilamente a la costa cruzaron las cabinas sin abrir la cartera. La policía de carreteras pidió no obstante máxima atención, dado que las jornadas gratuitas elevan sensiblemente el flujo vehicular. El jueves volverán puntualmente las tarifas habituales.',
          ],
        },
        {
          id: 'pty-5',
          kicker: 'Fiestas y Crónica policial',
          headline: 'Osos gigantes de Navidad en la playa — mientras la policía resuelve graves sucesos en Jomtien',
          location: 'Pattaya / Jomtien',
          byline: 'Redacción Regional Este',
          paragraphs: [
            'Entre la alegría navideña tropical y los titulares policiales de alto impacto suele mediar en Pattaya apenas un par de esquinas. Mientras Der Farang y Wochenblitz calientan motores para el colosal «Pattaya Countdown Festival 2027» en Beach Road y los turistas posan encantados junto a enormes osos navideños sobre la arena, los detectives locales tuvieron cuarenta y ocho horas frenéticas. En Soi Welcome, Jomtien, la policía arrestó a un hombre de 26 años procedente de Bangkok tras una reyerta sangrienta en un bar de cerveza en la que habría apuñalado a un australiano de 38 años durante una disputa por una expareja. Además, la comunidad expatriada lamentó el fallecimiento de un francés de 86 años ahogado el martes en la piscina privada de una urbanización cerca de Soi Khao Talo.',
            'Los investigadores y la prensa internacional siguen también de cerca el mediático caso de un surcoreano de 28 años detenido en un condominio de lujo al sur de Pattaya. Mejor final tuvo un tenso episodio de media hora en un balcón de séptima planta, donde los rescatistas lograron poner a salvo a una turista de 29 años muy alterada tras discutir por 8.000 bahts. La policía anunció un refuerzo de patrullas en paseos marítimos, zonas de ocio y complejos residenciales durante todas las fiestas. Entre luces festivas y cruda realidad, Pattaya sigue siendo una ciudad de fuertes contrastes.',
          ],
        },
      ],
    },

    // =========================================================================
    // 4. KOH SAMUI
    // =========================================================================
    {
      id: 'koh-samui',
      title: 'KOH SAMUI',
      subtitle: 'Islas del Golfo, auge turístico, diplomacia e infraestructuras',
      editionPage: 'Pág. 5',
      weather: {
        regionKey: 'samui',
        regionName: 'Koh Samui, Phangan y Tao',
        currentC: 30,
        summary:
          'Transición típica en el golfo sur: el monzón activo del noreste alterna ratos soleados con chubascos dispersos, localmente intensos.',
        days: [
          { dayLabel: 'Mié 16/12', conditionKey: 'rain', conditionText: 'Sol y chubascos locales', highC: 30, lowC: 24, rainPct: 55 },
          { dayLabel: 'Jue 17/12', conditionKey: 'partly-cloudy', conditionText: 'Variable, viento fresco', highC: 30, lowC: 24, rainPct: 45 },
          { dayLabel: 'Vie 18/12', conditionKey: 'partly-cloudy', conditionText: 'Progresivamente más claro', highC: 31, lowC: 24, rainPct: 30 },
        ],
      },
      articles: [
        {
          id: 'sam-1',
          kicker: 'Temporada alta y Eventos',
          headline: 'Fiebre Halfmoon y oleada navideña: ferris y vuelos a las islas del Golfo rozan el límite',
          subheadline:
            'El Halfmoon Festival de los días 16 y 17 en Koh Phangan dispara las reservas en Lomprayah y el aeropuerto de Samui',
          location: 'Koh Samui / Koh Phangan',
          byline: 'De nuestra redacción insular',
          spanTwoColumns: true,
          photoSlotId: 'photo_samui_pier',
          photoCaption: 'Actividad máxima en el muelle de Nathon: catamaranes rápidos trasladan cada hora a turistas hacia las islas.',
          pullQuote:
            '«Quien busque a última hora un asiento de ventanilla hacia Samui antes de Navidad necesitará mucha suerte —o un presupuesto sumamente elástico.»',
          paragraphs: [
            'En las tres grandes perlas del golfo de Tailandia —Koh Samui, Koh Phangan y Koh Tao— la temporada alta acelera con fuerza puntual para la semana previa a Navidad. Según informan The Thaiger y Khaosod English, además de la habitual oleada de viajeros europeos que escapan del invierno, el popular Halfmoon Festival de Koh Phangan hoy 16 y mañana 17 de diciembre llena los embarcaderos y agota los traslados. Grandes operadores de catamaranes rápidos como Lomprayah registran ocupaciones altísimas entre Surat Thani, Samui y las islas vecinas. En el pintoresco aeropuerto tropical de Koh Samui los vuelos se suceden sin pausa mientras los hoteles de Chaweng, Bophut y Lamai ultiman sus cenas navideñas.',
            'Solo la meteorología recuerda con picardía que a mediados de diciembre el monzón del noreste aún no se ha jubilado del todo, combinando claros cálidos con chaparrones breves e intensos. Los capitanes vigilan de cerca viento y oleaje, pero el tráfico marítimo regular se mantiene estable. Los turoperadores aconsejan reservar con antelación ferris y taxis a quienes planeen saltar de isla durante las fiestas. En los bares frente al mar de Fisherman’s Village reina el optimismo: las cajas vuelven a sonar a ritmo récord y un chubasco tropical apenas refugia a los clientes bajo las palmeras un cuarto de hora.',
          ],
        },
        {
          id: 'sam-2',
          kicker: 'Diplomacia regional',
          headline: 'Ecos desde Kuala Lumpur: el primer ministro malasio expresa inquietud de seguridad sobre las islas del sur',
          location: 'Surat Thani / Bangkok',
          byline: 'Redacción Política y Regional',
          paragraphs: [
            'Un llamativo apunte diplomático de las recientes conversaciones bilaterales entre Tailandia y Malasia despierta hoy animados comentarios en Koh Samui y Koh Phangan. Según informó el Bangkok Post, el primer ministro malasio Anwar Ibrahim trasladó durante su reunión en Bangkok con su homólogo tailandés Anutin Charnvirakul su preocupación por el crecimiento de comunidades de ciudadanos israelíes en destinos turísticos del sur de Tailandia, citando expresamente Phuket, Koh Samui y Koh Phangan. Desde Kuala Lumpur se observa con atención bajo el prisma de la seguridad la formación de grandes núcleos extranjeros relativamente cerca de la frontera común.',
            'Desde la parte tailandesa se ofrecieron enseguida aclaraciones serenas y objetivas para no tensar ni la vecindad diplomática ni el vital negocio turístico. Fuentes gubernamentales señalaron que las aproximadamente 390.000 llegadas israelíes previstas hasta finales de 2026 corresponden en lo esencial a turistas comunes, familias y nómadas digitales de larga estancia sujetos a la ley tailandesa igual que cualquier otro visitante. Al mismo tiempo, las fuerzas de seguridad de Surat Thani reiteraron que los controles migratorios y ordenanzas locales se aplican con idéntico rigor a todas las nacionalidades. Para hosteleros y propietarios de Samui, lo esencial sigue siendo sencillo: huéspedes pacíficos, respeto mutuo y calma en el paraíso.',
          ],
        },
        {
          id: 'sam-3',
          kicker: 'Hotelería e Inversiones',
          headline: 'Apuesta decidida por el trópico: el grupo Centara amplía su cartera hotelera en Koh Samui',
          location: 'Koh Samui',
          byline: 'Redacción Económica Sur',
          paragraphs: [
            'Mientras algunos inversores en otros mercados aún hacen cuentas con cautela, los grandes grupos hoteleros tailandeses apuestan decididamente por crecer en Koh Samui. Según publicó el Bangkok Post el 15 de diciembre, el prestigioso grupo Centara impulsa la expansión de su cartera en la isla de los cocoteros, subrayando su firme confianza en la temporada invernal 2026/27. Especialmente en la franja superior de cuatro y cinco estrellas, Samui registra una demanda de elevado poder adquisitivo procedente de Europa, Oriente Medio y Australia. Estancias medias más largas y tarifas al alza consolidan el paso de la antigua leyenda mochilera a destino lifestyle exclusivo.',
            'Las empresas locales de construcción y servicios celebran el capital fresco porque genera empleo cualificado y asegura ingresos durante todo el año. Al mismo tiempo, voces expertas advierten que cada nuevo resort de lujo incrementa la presión sobre redes eléctricas, reservas de agua dulce y gestión de residuos. Por ello, los directores hoteleros priorizan ya plantas modernas de depuración, techos solares y cadenas de suministro sostenibles como estándar irrenunciable. Quien recuerde la Samui de los años noventa con modestas cabañas de bambú quizá sonría ante tantas piscinas infinitas, pero económicamente la apuesta por la calidad sostiene con solidez a la isla.',
          ],
        },
        {
          id: 'sam-4',
          kicker: 'Infraestructuras',
          headline: 'Muelle de Nathon, terminal de cruceros y agua potable: los grandes proyectos de futuro de Samui',
          location: 'Koh Samui',
          byline: 'Redacción de Infraestructuras',
          paragraphs: [
            'Las cifras récord de visitantes son el sueño de toda oficina turística y, al mismo tiempo, una prueba de resistencia para cada tubería y cada embarcadero. Por eso en Koh Samui avanzan entre bastidores varios proyectos decisivos de infraestructura, según resumen el Bangkok Post y The Thaiger. A corto plazo la prioridad recae en modernizar el histórico muelle de Nathon y blindar el suministro de agua y energía ante los meses secos de mayor demanda desde enero. A más largo plazo, los planes de una gran terminal de cruceros y el ambicioso puente hacia el continente siguen encendiendo intensos debates entre isleños.',
            'Quienes defienden una mejor conexión prometen menores costes de transporte de mercancías, traslados sanitarios de urgencia más ágiles y precios más moderados en los supermercados. Los críticos temen en cambio que demasiado hormigón y demasiados autocares asfixien el encanto relajado por el que miles de turistas cruzan medio mundo. El municipio promete participación ciudadana transparente y estrictas garantías medioambientales en cada fase. Hasta que un eventual puente llegue a hacerse realidad, ferris, lanchas rápidas y el aeropuerto seguirán siendo durante años las arterias vitales de Samui, y cada mejora en Nathon supone ya un alivio inmediato.',
          ],
        },
        {
          id: 'sam-5',
          kicker: 'Control y Legalidad',
          headline: 'Empresas testaferro en el punto de mira: Surat Thani estrecha la vigilancia en Samui y Phangan',
          location: 'Koh Samui / Surat Thani',
          byline: 'Redacción Local Sur',
          paragraphs: [
            'Quienes gestionen un pequeño negocio en las islas del Golfo esquivando las estrictas normas tailandesas sobre propiedad y permisos de trabajo duermen bastante menos tranquilos estas semanas. Equipos conjuntos de Policía de Inmigración, administración provincial de Surat Thani y Ministerio de Comercio mantienen intensas inspecciones en Koh Samui y Koh Phangan contra sociedades testaferro ilegales y negocios sin registrar. El escrutinio apunta especialmente a alquileres de villas sin licencia, excursiones privadas informales y pequeñas empresas de obras o servicios registradas a nombre de socios tailandeses ficticios. En vísperas del pico turístico, las autoridades buscan asegurar competencia leal para los negocios locales en regla.',
            'En carreteras y miradores concurridos, la policía ordinaria y la turística también han redoblado los controles de permisos de conducir, uso de casco y licencias comerciales. Los empresarios extranjeros cumplidores en Samui suelen aplaudir esta firmeza, conscientes de que unas pocas manzanas podridas dañan la reputación de toda la comunidad expatriada. Asesorías fiscales y despachos jurídicos isleños registran entretanto un aluvión de consultas nerviosas para regularizar estructuras societarias y permisos laborales. El mensaje desde Surat Thani es inequívoco: bienvenidos al paraíso, pero con todos los sellos en regla.',
          ],
        },
      ],
    },

    // =========================================================================
    // 5. KOH CHANG
    // =========================================================================
    {
      id: 'koh-chang',
      title: 'KOH CHANG',
      subtitle: 'Archipiélago de Trat, ferris, naturaleza y vida cotidiana en la isla',
      editionPage: 'Pág. 6',
      weather: {
        regionKey: 'koh-chang',
        regionName: 'Koh Chang y Archipiélago de Trat',
        currentC: 32,
        summary:
          'Clima inmejorable de estación seca en el golfo oriental: sol abundante, aguas esmeralda en calma y condiciones ideales para ferris y esnórquel.',
        days: [
          { dayLabel: 'Mié 16/12', conditionKey: 'sun', conditionText: 'Soleado y mar en calma', highC: 32, lowC: 24, rainPct: 10 },
          { dayLabel: 'Jue 17/12', conditionKey: 'sun', conditionText: 'Seco e ideal para playa', highC: 32, lowC: 24, rainPct: 10 },
          { dayLabel: 'Vie 18/12', conditionKey: 'partly-cloudy', conditionText: 'Luminoso, brisa suave', highC: 32, lowC: 23, rainPct: 15 },
        ],
      },
      articles: [
        {
          id: 'chg-1',
          kicker: 'Temporada alta en el archipiélago',
          headline: 'Más del 90 % de ocupación: Koh Chang, Koh Kood y Koh Mak ponen rumbo a una Navidad récord',
          subheadline:
            'Operadores de ferris y oficinas de turismo de Trat recomiendan reservar con tiempo habitaciones y plazas para vehículos',
          location: 'Koh Chang / Trat',
          byline: 'De nuestra corresponsal en Trat',
          spanTwoColumns: true,
          photoSlotId: 'photo_chang_bay',
          photoCaption: 'Temporada alta en el embarcadero: ferris de vehículos trasladan viajeros sobre mar calmo hacia Koh Chang.',
          pullQuote:
            '«Los mejores bungalós frente al mar en Koh Chang y Koh Kood están prácticamente agotados para Navidad: la Isla Elefante vibra.»',
          paragraphs: [
            'En la Isla Elefante, en el extremo oriental de Tailandia, mediados de diciembre trae esa mezcla exacta de animación comercial y serenidad playera que hace sonreír a los hoteleros. Después de superar ya el noventa por ciento de ocupación durante el puente de comienzos de mes, las reservas en Koh Chang, Koh Kood y Koh Mak siguen escalando sin pausa hacia el techo de Navidad y Año Nuevo. Las oficinas regionales de turismo y las navieras de grandes ferris en Laem Ngop piden encarecidamente a los viajeros no dejar ni el alojamiento ni el embarque de coches para última hora. Quien aparezca sin reserva en coche de alquiler los próximos fines de semana hará bien en llevar una buena novela y café helado en el maletero para la fila.',
            'Este invierno brillan especialmente los resorts boutique familiares de Klong Prao Beach y Kai Bae Beach, junto con las tranquilas calas de la vecina Koh Kood. Además de los europeos que huyen del frío, cada vez más escapadas acomodadas desde Bangkok aprovechan la cómoda conexión con Trat. Los restaurantes de la costa oeste han reforzado cocinas y surtido sus mostradores de marisco fresco. Con sol brillante y un mar como un espejo, el archipiélago de Mu Ko Chang luce hoy su mejor versión.',
          ],
        },
        {
          id: 'chg-2',
          kicker: 'Planificación vial',
          headline: 'El proyectado puente a Koh Chang: entre el hastío por las colas del ferri y el temor por el edén verde',
          location: 'Trat / Koh Chang',
          byline: 'Redacción de Infraestructuras Este',
          paragraphs: [
            'Pocos temas dividen las sobremesas entre White Sand Beach y Lonely Beach con tanta eficacia como el recurrente debate sobre un puente fijo entre tierra firme y Koh Chang. Según informa el Bangkok Post, los planificadores de transporte prosiguen las evaluaciones técnicas y económicas de un gran proyecto destinado a integrar logísticamente la provincia de Trat con la isla y acabar con las célebres colas festivas en los muelles. Para gremios, distribuidores y ambulancias, una conexión directa sin esperas portuarias supondría sin duda un avance histórico; promotores inmobiliarios y parte de la cámara de comercio aguardan asimismo un fuerte empuje económico.',
            'En la propia isla, no obstante, al entusiasmo se contraponen numerosas voces prudentes de conservacionistas, residentes veteranos y pequeños hoteleros. Recuerdan que las estrechas y empinadas curvas de la costa oeste ya van al límite en días punta, y una avalancha sin filtro de coches desde el continente convertiría rápidamente la tranquila Isla Elefante en un nuevo cuello de botella. Los grupos ambientales exigen además estudios impecables que protejan manglares y corrientes marinas del estrecho. Aún quedan años de trámites antes de clavar el primer pilar; entretanto, la travesía de media hora con brisa salada sigue siendo el filtro más encantador de desaceleración en Tailandia.',
          ],
        },
        {
          id: 'chg-3',
          kicker: 'Tranquilidad para viajeros',
          headline: 'Calma total para turistas: Koh Chang y Koh Kood operan con absoluta normalidad',
          location: 'Trat / Koh Chang',
          byline: 'Redacción Regional Este',
          paragraphs: [
            'En las últimas semanas llegaron esporádicamente correos inquietos de turistas europeos a hoteles de Trat tras reaparecer en redes viejos titulares sobre distritos continentales próximos a la frontera con Camboya. Las autoridades turísticas y medios como The Thaiger dejan la situación meridiana una vez más: las islas vacacionales de Koh Chang, Koh Kood y Koh Mak se hallan muy lejos de cualquier cuestión fronteriza y funcionan sin la menor restricción en plena normalidad relajada de temporada alta. Ni los ferris desde Laem Ngop, ni el aeropuerto de Trat ni las playas sufren alteración alguna, y la Policía Turística local ratifica un entorno completamente tranquilo y seguro en todo el archipiélago.',
            'Los guías locales cuentan entre sonrisas que muchos recién llegados pisan Klong Prao Beach, contemplan el sereno mar turquesa y se preguntan por qué se preocuparon antes de volar. La administración provincial de Trat aprovecha la buena afluencia para ofrecer información transparente, reforzar la confianza y desactivar rumores digitales. Los barcos de esnórquel hacia los islotes del sur zarpan puntuales cada mañana y los mercados nocturnos de White Sand Beach y Kai Bae rebosan ambiente distendido. Quien busque un invierno tropical sosegado lejos del bullicio nocturno halla en Trat el equilibrio perfecto.',
          ],
        },
        {
          id: 'chg-4',
          kicker: 'Festivo especial en la isla',
          headline: 'Solemne serenidad bajo las palmeras: ritos en templos y veladas tranquilas en White Sand Beach',
          location: 'Koh Chang',
          byline: 'Redacción Local Koh Chang',
          paragraphs: [
            'Incluso en esta isla habitualmente tan despreocupada, el festivo nacional extraordinario por la cremación real de la Reina Madre Sirikit marcó el pulso público de este miércoles. En los templos isleños y en los recintos ceremoniales del continente en Trat, habitantes, trabajadores hoteleros y representantes comunitarios vestidos de negro depositaron en silencio flores de madera de sándalo. Muchos lugareños recordaron con profunda gratitud décadas de impulso a la artesanía tradicional y a las comunidades rurales por parte de la fallecida Reina Madre, mientras voluntarios ofrecían agua fresca y acompañaban a los mayores a sus asientos.',
            'En núcleos turísticos como White Sand Beach, Chai Chet y Kai Bae, la mayoría de resorts, restaurantes y centros de buceo mantuvieron su servicio habitual para huéspedes extranjeros, pero renunciaron hoy deliberadamente a música en vivo a todo volumen, fiestas playeras y espectáculos de fuego. Los turistas acogieron el ambiente respetuoso con gran sensibilidad, disfrutando cenas tranquilas arrulladas por las olas. Varios anfitriones europeos habían explicado amablemente la víspera el sentido de la fecha, y numerosos comercios lucieron discretos lazos blanquinegros. El pequeño universo de Koh Chang demostró así con cuánta naturalidad conviven hospitalidad y profundo respeto.',
          ],
        },
        {
          id: 'chg-5',
          kicker: 'Parque Nacional Marino',
          headline: 'Guardaparques en acción: protección coralina y reglas más estrictas para barcos en torno a Koh Rang',
          location: 'Parque Nacional Mu Ko Chang',
          byline: 'Redacción de Medio Ambiente y Viajes',
          paragraphs: [
            'Con las embarcaciones de excursión llenas en temporada alta, crece también en el Parque Nacional Marino de Mu Ko Chang la responsabilidad hacia los delicados arrecifes de coral que rodean Koh Rang y Koh Yak. Los guardaparques han reforzado sus patrullas marítimas diarias justo antes de Navidad para hacer cumplir con rigor las normas de amarre y fondeo. Ningún capitán puede lanzar el ancla sobre bancos de coral; todas las lanchas deben amarrar únicamente a boyas autorizadas revisadas de forma periódica por buzos del parque. Los agentes vigilan asimismo que plásticos de un solo uso, neveras de poliestireno y protectores solares dañinos para el coral queden fuera de las bahías protegidas.',
            'Los centros de buceo y esnórquel de Koh Chang respaldan plenamente estos controles, sabedores de que unos arrecifes sanos llenos de peces payaso, peces loro y ocasionales tortugas marinas constituyen el mayor tesoro de la isla. Antes de zarpar desde el muelle de Bang Bao se pide cortésmente a los viajeros mantener distancia con los corales y no dar pan a los peces —aunque algunos habitantes del arrecife todavía parezcan recordar viejos bufés gratuitos. La visibilidad cristalina de mediados de diciembre recompensa ya el esfuerzo con estampas submarinas espectaculares.',
          ],
        },
      ],
    },

    // =========================================================================
    // 6. PHUKET
    // =========================================================================
    {
      id: 'phuket',
      title: 'PHUKET',
      subtitle: 'Costa de Andamán, récord aeroportuario, justicia y protección marina',
      editionPage: 'Pág. 7',
      weather: {
        regionKey: 'phuket',
        regionName: 'Phuket y Costa de Andamán',
        currentC: 32,
        summary:
          'Estación seca de ensueño en la resguardada costa oeste: mucho sol, lluvias casi nulas y mar en calma para navegar por la bahía de Phang Nga.',
        days: [
          { dayLabel: 'Mié 16/12', conditionKey: 'sun', conditionText: 'Despejado, sol y mar calmo', highC: 32, lowC: 24, rainPct: 10 },
          { dayLabel: 'Jue 17/12', conditionKey: 'sun', conditionText: 'Tiempo óptimo de baño y barco', highC: 32, lowC: 24, rainPct: 10 },
          { dayLabel: 'Vie 18/12', conditionKey: 'partly-cloudy', conditionText: 'Soleado, nubes sueltas', highC: 32, lowC: 25, rainPct: 15 },
        ],
      },
      articles: [
        {
          id: 'phk-1',
          kicker: 'Homenaje real y Oleada aérea',
          headline: 'Despedida silenciosa en Wat Chalong — mientras el aeropuerto de Phuket se prepara para 628.000 pasajeros',
          subheadline:
            'El gobernador Chotinarin Kerdsom encabeza la ceremonia en el templo principal en vísperas del gran pico aéreo navideño',
          location: 'Phuket',
          byline: 'De nuestra redacción de Phuket',
          spanTwoColumns: true,
          photoSlotId: 'photo_phuket_traffic',
          photoCaption: 'Recogimiento en el patio de Wat Chalong: residentes depositan flores de madera de sándalo en el festivo.',
          pullQuote:
            '«Entre el 25 de diciembre y el 3 de enero, el aeropuerto de Phuket prevé casi 3.800 vuelos: la isla afronta una gigantesca oleada festiva.»',
          paragraphs: [
            'En la jornada festiva de hoy, la mayor isla turística de Tailandia mostró su faceta más reflexiva y, al mismo tiempo, impecablemente organizada. Según informa The Phuket News, miles de vecinos vestidos de luto negro acudieron al histórico templo Wat Chaiyathararam —más conocido como Wat Chalong— para depositar solemnemente flores de sándalo en memoria de la Reina Madre Sirikit bajo la presidencia del gobernador Chotinarin Kerdsom. También se celebraron ceremonias paralelas en Wat Manik (distrito de Thalang) y Wat Kathu, respaldadas por lanzaderas gratuitas desde Saphan Hin para evitar quedar atrapados en el denso tráfico isleño.',
            'Apenas concluya este miércoles solemne, planificadores turísticos y aeroportuarios enfocarán toda su energía en los días más intensos del año. Según The Thaiger, el Aeropuerto Internacional de Phuket se prepara para un aluvión descomunal: solo en los diez días comprendidos entre el 25 de diciembre y el 3 de enero se proyectan más de 628.000 pasajeros y cerca de 3.800 operaciones aéreas. Más mostradores de inmigración, refuerzo de seguridad y coordinación estrecha de taxis buscan evitar que la alegría vacacional se atasque ya en las cintas de equipaje. Quien vuele desde Phuket en las próximas dos semanas hará bien en atender el consejo del aeropuerto y reservar una hora extra para los legendarios atascos de la isla.',
          ],
        },
        {
          id: 'phk-2',
          kicker: 'Indignación viral',
          headline: 'Motos de alquiler en el mar de Patong: vídeo de tres turistas desata críticas y advertencia policial',
          location: 'Patong / Phuket',
          byline: 'Redacción Local Phuket',
          paragraphs: [
            'A veces cabe preguntarse si ciertos viajeros no habrán olvidado el sentido común en el compartimento superior del avión junto al abrigo de invierno. Según informa The Thaiger, un vídeo recién grabado en Patong desató indignación nacional en las redes sociales tailandesas. En las imágenes se ve a tres turistas extranjeros circulando con total parsimonia en motocicletas alquiladas sobre la arena concurrida de Patong Beach e incluso adentrándose en las olas poco profundas. Entre niños jugando, bañistas y tumbonas, la excursión motorizada en agua salada resultó tan temeraria como irresponsable, y numerosos testigos la grabaron incrédulos con sus móviles.',
            'Vecinos, bañistas y taxistas locales exigieron de inmediato mayor vigilancia y sanciones ejemplares por parte de la policía de Patong. Además del evidente riesgo de atropello, los ecologistas subrayan que restos de aceite y gasolina no pintan nada en aguas públicas de baño. Tampoco los negocios de alquiler de motos habrán visto las imágenes con simpatía, pues el agua salada tibia del mar de Andamán no figura entre los cuidados recomendados para frenos ni sistemas eléctricos. El municipio prometió señalización más visible en los accesos playeros y la policía recordó que las playas son zonas peatonales: quien desee mojarse, que elija bañador y no escúter automático.',
          ],
        },
        {
          id: 'phk-3',
          kicker: 'Delincuencia económica',
          headline: 'Estafa de 200 millones de bahts: arrestan en un hotel de lujo de Cherng Talay a una empresaria fugitiva',
          location: 'Thalang / Phuket',
          byline: 'Redacción Judicial Sur',
          paragraphs: [
            'Una plácida estancia frente al mar tocó bruscamente a su fin para una empresaria tailandesa de 43 años cuando a su puerta llamaron agentes judiciales en lugar del servicio de habitaciones. Según informan The Phuket News y The Thaiger, policías provinciales y judiciales localizaron y detuvieron a la prófuga en un lujoso hotel playero del exclusivo enclave de Cherng Talay, en el distrito de Thalang. Sobre ella pesaban nada menos que diez órdenes de arresto vigentes por fraude, cheques sin fondos y falsedad documental, con un perjuicio estimado superior a los 200 millones de bahts.',
            'Todo apunta a que la buscada confió en pasar inadvertida entre el bullicio cosmopolita de la pujante costa oeste de Phuket, una apuesta cada vez menos viable gracias al cruce automatizado de registros hoteleros. Tras su captura fue puesta a disposición de las autoridades judiciales competentes para proseguir el proceso penal. La policía destacó la operación como prueba de que controles rigurosos en la hostelería no solo protegen a los visitantes, sino que también sacan de circulación a prófugos económicos buscados en todo el país. Ni la vista al mar más cara protege de una cita aún más cara ante el juez.',
          ],
        },
        {
          id: 'phk-4',
          kicker: 'Investigaciones y Tragedias',
          headline: 'Pesquisa judicial en Chalong, dictamen en un yate y trágico ahogamiento en las islas Similan',
          location: 'Phuket / Phang Nga',
          byline: 'Redacción Policial Andamán',
          paragraphs: [
            'Las autoridades de Phuket y la vecina provincia de Phang Nga investigan con rigor tres fallecimientos muy distintos de ciudadanos extranjeros. Según The Phuket News y Thai Examiner, se abrió una pesquisa judicial formal por la muerte de la ciudadana rusa Ekaterina Istomina, de 32 años, en una celda de detención de la comisaría de Chalong. Las primeras grabaciones de seguridad apuntarían a un comportamiento inusual y una caída desde los barrotes sin indicios de intervención de terceros, quedando la conclusión definitiva a cargo de la autopsia en el Hospital Vachira. En la bahía de Chalong, los forenses aclararon entretanto la muerte del contable italiano Alberto Rosa, de 61 años, hallado sin vida en su yate: falleció por causa natural debido a una afección cardíaca mientras dormía.',
            'Honda consternación causó además un trágico ahogamiento el martes durante una excursión de un día a las célebres islas Similan, donde perdió la vida un turista chino de 20 años mientras nadaba en mar abierto. Pese a las maniobras inmediatas de reanimación a bordo de una embarcación del parque nacional, los médicos del Khao Lak Medical Center solo pudieron certificar el deceso. Autoridades marítimas y operadores turísticos reiteran su llamamiento urgente a llevar siempre chaleco salvavidas y nunca subestimar corrientes ni fuerzas propias en aguas abiertas.',
          ],
        },
        {
          id: 'phk-5',
          kicker: 'Medio Ambiente y Diplomacia',
          headline: 'Cientos de arrecifes artificiales para el mar de Andamán — y nuevo impulso entre Phuket e Indonesia',
          location: 'Phuket',
          byline: 'Redacción Regional y Ambiental',
          paragraphs: [
            'Al margen del tráfico y los partes policiales, Phuket aporta dos noticias francamente constructivas para su futuro a largo plazo. Según informa Wochenblitz, autoridades y conservacionistas marinos impulsan con decisión la recuperación de los ecosistemas submarinos costeros sumergiendo cientos de estructuras de arrecifes artificiales. Estos módulos cuidadosamente colocados ofrecen en poco tiempo nuevo hogar a corales jóvenes, peces y crustáceos, a la vez que descargan de presión los puntos de buceo naturales más frecuentados. En los próximos años, buceadores y aficionados al esnórquel disfrutarán de paisajes submarinos renovados y rebosantes de vida.',
            'En el plano diplomático, el gobernador de Phuket Chotinarin Kerdsom recibió el martes al cónsul general de Indonesia, Winardi Hanafi Lucky, para una fructífera reunión de trabajo, según The Thaiger. Ambas partes acordaron estrechar la cooperación entre el centro turístico de Andamán y regiones indonesias socias en turismo sostenible de calidad, intercambio cultural y educación, apostando por vuelos directos y ferias conjuntas entre dos destinos estrella del Sudeste Asiático. Tras un exitoso arranque de temporada con el 40.º Festival de Patong, Phuket encara el nuevo año con paso firme.',
          ],
        },
      ],
    },

    // =========================================================================
    // 7. CHIANG MAI
    // =========================================================================
    {
      id: 'chiang-mai',
      title: 'CHIANG MAI',
      subtitle: 'Norte de Tailandia, tierras altas, medio ambiente y fresco invernal',
      editionPage: 'Pág. 8',
      weather: {
        regionKey: 'chiang-mai',
        regionName: 'Chiang Mai y Norte de Tailandia',
        currentC: 27,
        summary:
          'Magnífica estación fresca con niebla matinal en los valles y mínimas de 14 a 16 °C al amanecer; frío invernal en las cumbres.',
        days: [
          { dayLabel: 'Mié 16/12', conditionKey: 'cool-clear', conditionText: 'Niebla matinal, luego claro y suave', highC: 29, lowC: 15, rainPct: 5 },
          { dayLabel: 'Jue 17/12', conditionKey: 'cool-clear', conditionText: '14 °C al alba, mucho sol', highC: 28, lowC: 14, rainPct: 5 },
          { dayLabel: 'Vie 18/12', conditionKey: 'sun', conditionText: 'Cielo cristalino y seco', highC: 29, lowC: 15, rainPct: 5 },
        ],
      },
      articles: [
        {
          id: 'cm-1',
          kicker: 'Emotivo homenaje en el Norte',
          headline: '650 miembros de siete etnias de montaña rinden último homenaje en Chiang Mai a la «Madre del País»',
          subheadline:
            'Ataviados con trajes bordados a mano, representantes akha, karen, lahu, lisu, shan, kachin y pa-o sufragaron su propio viaje a la ceremonia',
          location: 'Chiang Mai',
          byline: 'De nuestra redacción Norte de Tailandia',
          spanTwoColumns: true,
          photoSlotId: 'photo_cm_doitung',
          photoCaption: 'Hondo vínculo en las tierras altas: siete etnias del norte depositan flores de sándalo en Chiang Mai.',
          pullQuote:
            '«Por sus propios medios bajaron 650 personas desde remotas aldeas de montaña para dar las gracias a quien jamás olvidó su tierra.»',
          paragraphs: [
            'Una de las estampas más conmovedoras de este histórico festivo no solo se vivió en Bangkok, sino también muy al norte, a los pies de las montañas de Chiang Mai. Según informan The Nation y Chiang Mai Citylife, cerca de 650 representantes de siete minorías étnicas de las tierras altas se congregaron en el Centro Internacional de Exposiciones y Convenciones de Chiang Mai. Entre ellos figuraban miembros de las comunidades akha, shan, lahu, kachin, karen, lisu y pa-o, unidos para depositar flores de madera de sándalo en honor a la Reina Madre Sirikit. Numerosos mayores y familias financiaron íntegramente de su bolsillo el largo viaje desde aldeas serranas apartadas, vistiendo con orgullo sus coloridos trajes tejidos y bordados a mano en señal de máximo respeto.',
            'Para las comunidades montañesas, la Reina Madre Sirikit fue durante décadas mucho más que una monarca distante en la capital. Sus incontables visitas a la sierra, el fomento de artesanías sostenibles y su empeño en la educación y la protección natural le valieron el afectuoso sobrenombre de «Madre del País». Muchas familias destacaron al margen del acto que las iniciativas reales brindaron por primera vez ingresos estables frente a la pobreza histórica. Antes de la semana de luto, voluntarios, estudiantes y aldeas de Chiang Mai ya habían elaborado a mano alrededor de 1,1 millones de flores de sándalo. Entre el aire fresco de diciembre y el suave tintineo de ornamentos de plata nació un momento inolvidable de unidad norteña.',
          ],
        },
        {
          id: 'cm-2',
          kicker: 'Ecología transfronteriza',
          headline: 'Ríos contaminados desde Myanmar: diputado propone depuradoras con cargo al fondo especial del Mekong',
          location: 'Chiang Mai / Bangkok',
          byline: 'Redacción de Medio Ambiente y Política',
          paragraphs: [
            'La preocupación por metales pesados y sustancias químicas en ríos del norte tailandés alimentados por zonas mineras al otro lado de la frontera recibe al fin una propuesta concreta de financiación en el Parlamento. Según informa Thai PBS World, el diputado por Chiang Mai Phattarapong Leelaphat (People’s Party), presidente de la comisión parlamentaria de prevención de desastres, plantea recurrir al Lancang-Mekong Cooperation Special Fund. Urge a dejar de aplazar soluciones transfronterizas: ese fondo regional debería financiar plantas adecuadas de tratamiento de aguas residuales en las minas de tierras raras y minerales del vecino Estado Shan, en Myanmar, para frenar vertidos tóxicos en origen tras meses de alertas ribereñas.',
            'Hasta ahora, municipios y autoridades de Chiang Mai y Chiang Rai se topaban con una frustrante impotencia, pues las leyes tailandesas concluyen en la frontera mientras que el agua contaminada no necesita pasaporte. Organizaciones ambientales y agricultores del norte celebran el enfoque pragmático del diputado, aunque recalcan que la presión diplomática constante sobre los países vecinos sigue siendo esencial. Las empresas locales de agua exigen además controles continuos de laboratorio y alertas tempranas claras. Si el fondo del Mekong logra agua limpia en vez de meros folletos de cumbre, será un verdadero hito para todo el norte.',
          ],
        },
        {
          id: 'cm-3',
          kicker: 'Inmigración y Derecho mercantil',
          headline: 'Redada en Hai Ya: la policía desmantela una red testaferro con tres millones de bahts de facturación',
          location: 'Chiang Mai',
          byline: 'Redacción Local Chiang Mai',
          paragraphs: [
            'No solo en las islas turísticas del sur, también en la capital cultural del norte los investigadores miran hoy con lupa las estructuras societarias extranjeras. Según informa The Thaiger, la Policía de Inmigración de Chiang Mai anunció la detención de seis ciudadanos birmanos tras una redada selectiva en el céntrico barrio de Hai Ya. Los agentes desarticularon una red ilegal de testaferros que operaba un hotel, una agencia de viajes y un restaurante con ingresos superiores a los tres millones de bahts en apenas diez meses. El golpe enlaza con una serie reciente de registros contra plataformas extranjeras de alquiler inmobiliario sin licencia en Doi Saket y San Sai.',
            'Detrás de esta mano dura laten las quejas sostenidas de hoteleros y hosteleros locales que se sienten desplazados por competencia barata irregular exenta de impuestos y licencias. Las autoridades rastrean ahora cuentas bancarias, contratos de arrendamiento y posibles socios nominales tailandeses que prestaron su nombre a cambio de comisión. Los asesores jurídicos de Chiang Mai advierten tajantemente a los inversores extranjeros contra paquetes dudosos de «empresa llave en mano»: a largo plazo, una contabilidad limpia y un buen abogado salen mucho más baratos que una visita inesperada de Inmigración.',
          ],
        },
        {
          id: 'cm-4',
          kicker: 'Frontera y Ciberdelincuencia',
          headline: 'Repatriación por Chiang Rai: 27 tailandeses rescatados de centros de estafas digitales en Laos',
          location: 'Chiang Rai / Norte de Tailandia',
          byline: 'Redacción Regional Norte',
          paragraphs: [
            'Las fuerzas de seguridad tailandesas del extremo norte se anotaron un éxito tangible en la lucha transfronteriza contra las célebres mafias de centros de llamadas fraudulentos. Según informa Khaosod English, investigadores de la provincia de Chiang Rai recibieron a 27 ciudadanos tailandeses repatriados tras operativos coordinados contra complejos de estafa en línea en la orilla laosiana del Mekong. Nada más cruzar la frontera, todos pasaron por entrevistas estandarizadas con policía y servicios sociales para distinguir cuidadosamente entre verdaderas víctimas de trata humana y cómplices voluntarios. Para muchas familias en casa, la entrega cerró meses de angustia sin noticias seguras.',
            'Las redes criminales del Triángulo de Oro siguen tendiendo anzuelos con falsas ofertas de oficina y atención al cliente muy bien remuneradas en el extranjero, para luego requisar pasaportes y forzar a los captados a cometer fraudes digitales. Policía y trabajadores sociales analizan ya los testimonios para cercar a cabecillas, captadores y cuentas mula dentro de Tailandia. Al mismo tiempo avanzan a todo ritmo campañas informativas en escuelas y aldeas norteñas para que los jóvenes desconfíen de salarios milagrosos en chats. Cada repatriado supone un alivio, aunque la batalla contra estas fábricas digitales exige resistencia a largo plazo.',
          ],
        },
        {
          id: 'cm-5',
          kicker: 'Encanto invernal en el Norte',
          headline: '14 grados al alba y niebla sobre Doi Inthanon: Chiang Mai saca a pasear los jerséis',
          location: 'Chiang Mai',
          byline: 'Crónica del Norte',
          paragraphs: [
            'Mientras en Bangkok todavía se busca por la tarde a 35 grados la puerta climatizada del centro comercial más cercano, Chiang Mai disfruta a mediados de diciembre de su sueño estacional favorito. Según el Departamento Meteorológico (TMD), las mínimas de madrugada descenderán estos días hasta unos deliciosos 14 a 16 grados centígrados, tejiendo nieblas matinales en los valles mientras un frío serrano genuino saluda a quienes contemplan el amanecer desde Doi Inthanon. Para los lugareños es el pistoletazo oficial para lucir con orgullo gorros de lana, bufandas y chaquetas acolchadas —una estampa entrañable que arranca sonrisas a viajeros curtidos de Hamburgo o Zúrich. Hasta varios perros callejeros del casco antiguo estrenan ya coloridos suéteres tejidos.',
            'Tras la gran afluencia a la lluvia de estrellas de las Gemínidas en la pintoresca Chiang Dao, miradores, tostadores artesanales de café y mercados nocturnos del casco antiguo se llenan de visitantes invernales sin prisas. De día el termómetro asciende a unos secos y agradables 28 o 29 grados, ideales para pasear entre templos sin sofocos. Los dueños de cafeterías de especialidad en Nimmanhaemin celebran el auge del café de filtro bien caliente frente a los habituales vasos gigantes de café helado. A la Rosa del Norte le esperan varias semanas gloriosas de aire puro: merece la pena madrugar y respirar hondo.',
          ],
        },
      ],
    },

    // =========================================================================
    // 8. ISAAN
    // =========================================================================
    {
      id: 'isaan',
      title: 'ISAAN',
      subtitle: 'Noreste: hallazgo arqueológico, Expo hortícola, carreteras y sociedad',
      editionPage: 'Pág. 9',
      weather: {
        regionKey: 'isaan',
        regionName: 'Isaan (Korat / Udon / Khon Kaen)',
        currentC: 30,
        summary:
          'Fresco, seco y agradablemente ventoso con ligera niebla al amanecer; el aire seco en el alto Isaan aconseja vigilar los niveles locales de polvo.',
        days: [
          { dayLabel: 'Mié 16/12', conditionKey: 'cool-clear', conditionText: 'Mañana fresca y soleada', highC: 31, lowC: 19, rainPct: 5 },
          { dayLabel: 'Jue 17/12', conditionKey: 'cool-clear', conditionText: 'Seco con brisa suave', highC: 31, lowC: 18, rainPct: 5 },
          { dayLabel: 'Vie 18/12', conditionKey: 'sun', conditionText: 'Despejado y suave', highC: 32, lowC: 18, rainPct: 5 },
        ],
      },
      articles: [
        {
          id: 'isa-1',
          kicker: 'Sensación arqueológica en Korat',
          headline: 'Desentierran un tesoro jemer de 900 años: arqueólogos hallan escultura Baphuon en Ku Prasat Hin Sai',
          subheadline:
            'El Fine Arts Department mantiene abierta al público hasta finales de diciembre la excavación en Mueang Nakhon Ratchasima',
          location: 'Nakhon Ratchasima (Korat)',
          byline: 'De nuestro corresponsal en Isaan',
          spanTwoColumns: true,
          photoSlotId: 'photo_isaan_expo',
          photoCaption: 'Hallazgo centenario en arenisca en Korat: la excavación de Ku Prasat Hin Sai atrae a apasionados de la historia.',
          pullQuote:
            '«Los delicados pliegues del ropaje de la figura femenina en arenisca remiten sin género de dudas al esplendor jemer del siglo XI.»',
          paragraphs: [
            'En pleno corazón histórico de Isaan, los arqueólogos han abierto en la recta final del año una espectacular ventana hacia el siglo XI. Según informan el Bangkok Post y Khaosod English, la 10.ª Oficina Regional del Fine Arts Department anunció un notable descubrimiento en el antiguo yacimiento de Ku Prasat Hin Sai (Bu Tham), en el distrito de Mueang Nakhon Ratchasima. Durante las excavaciones de diciembre salieron a la luz un pedestal de arenisca dañado destinado a una imagen sagrada y una escultura femenina de arenisca tallada con extraordinaria delicadeza. Sus pliegues característicos la adscriben inequívocamente al célebre período Baphuon de la civilización jemer, atestiguando más de 900 años de rica historia cultural en el noreste tailandés.',
            'Junto a la sobresaliente estatua, los trabajos cuidadosos recuperaron finos fragmentos de cerámica vidriada antigua procedentes de hornos históricos de la vecina provincia de Buriram, testimonio de antiguas redes comerciales regionales. En lugar de guardar el hallazgo de inmediato tras puertas cerradas, las autoridades locales tomaron una decisión ejemplarmente cercana: el yacimiento permanecerá abierto al público hasta fin de diciembre para que vecinos, escolares y viajeros presencien de cerca la labor arqueológica. Para Nakhon Ratchasima es un triunfo científico y una encantadora prueba de cuántos capítulos del Sudeste Asiático siguen durmiendo bajo los campos de Isaan.',
          ],
        },
        {
          id: 'isa-2',
          kicker: 'Exposición Internacional en Udon Thani',
          headline: 'Horticultural Expo 2026: presupuesto extra para sombras, lanzaderas y estándares AIPH',
          location: 'Udon Thani',
          byline: 'Redacción de Economía y Regiones',
          paragraphs: [
            'La gran International Horticultural Expo 2026 en el humedal de Nong Dae, en Udon Thani, se halla en pleno ecuador de sus 134 días hasta marzo de 2027 y recibe ahora un sólido impulso para la recta invernal. Según The Nation y ASEAN NOW, el Ministerio de Agricultura y las autoridades locales responden a la animada afluencia con mejoras específicas y partidas presupuestarias adicionales. En las primeras semanas varios visitantes habían señalado el fuerte sol de mediodía, senderos poco sombreados y pequeños cuellos de botella. Con buen criterio, los organizadores no escondieron las quejas bajo las flores, sino que instalaron rápidamente áreas sombreadas de descanso, mejor señalización, lanzaderas más frecuentes y nuevos puntos de agua potable.',
            'Los fondos extra buscan también garantizar que cada pabellón botánico cumpla sin fisuras los exigentes estándares de la Asociación Internacional de Productores Hortícolas (AIPH) durante toda la temporada. Especialmente en estas semanas frescas de diciembre, cuando una brisa del noreste de veinte grados riza por la mañana las lagunas, las orquídeas y jardines acuáticos despliegan todo su esplendor. Hoteles, restaurantes y cafeterías de Udon Thani notan ya con claridad el tirón económico. Aun así, para disfrutar los jardines con calma conviene llevar sombrero y entrar a primera hora antes del bullicio del mediodía.',
          ],
        },
        {
          id: 'isa-3',
          kicker: 'Seguridad vial ante Año Nuevo',
          headline: 'Tras el mortal accidente de autobús en Khon Kaen: controles severos de frenos en Mittraphap Road',
          location: 'Khon Kaen',
          byline: 'Redacción de Tráfico Isaan',
          paragraphs: [
            'Un día después del trágico siniestro de un autocar de larga distancia en Mittraphap Road, en el distrito de Ban Haet, la conmoción sigue muy presente entre policías y viajeros del Noreste. Según informan The Thaiger y el Bangkok Post tras el accidente del martes —en el que un autobús rumbo a Bangkok sufrió un presunto fallo de frenos, arrolló un control policial y segó la vida del agente de tráfico Pol. Lt. Chettha Khoemkhan—, las autoridades de transporte endurecen notablemente las inspecciones. Aunque la treintena de pasajeros salió milagrosamente ilesa, el suceso arroja una luz implacable sobre el mantenimiento de las flotas interurbanas justo antes del gran éxodo de Año Nuevo.',
            'En las grandes estaciones de Khon Kaen, Korat y Udon Thani, el Land Transport Department anunció revisiones más estrictas de sistemas de frenado, neumáticos, limitadores GPS y descansos de conductores. Entre Navidad y el 2 de enero el tráfico en Mittraphap Road se multiplica cuando cientos de miles de trabajadores parten desde Bangkok hacia sus aldeas de Isaan. Compañeros y vecinos rindieron hoy un silencioso tributo al inspector caído en acto de servicio. Todos coinciden en una verdad indiscutible: ningún horario del mundo vale más que unos frenos en perfecto estado.',
          ],
        },
        {
          id: 'isa-4',
          kicker: 'Salud y Calidad del aire',
          headline: 'Brisa seca invernal y polvo al alza: Salud alerta al alto Isaan por partículas PM2.5',
          location: 'Khon Kaen / Udon Thani',
          byline: 'Redacción Ambiental Noreste',
          paragraphs: [
            'El tiempo fresco y seco de mediados de diciembre en Isaan resulta una bendición para el paseo matinal en bicicleta y las cenas de pollo a la brasa, pero trae consigo una compañía menos deseada. Según informa Khaosod English, el Ministerio de Salud Pública emitió avisos preventivos a escala nacional que mencionan expresamente provincias del alto Isaan como Khon Kaen y Udon Thani. Las inversiones térmicas y la ausencia de lluvia atrapan las partículas finas PM2.5 cerca del suelo, enturbiando por momentos la atmósfera.',
            'Se recomienda encarecidamente a mayores, niños y personas con asma o afecciones cardiovasculares consultar las mediciones horarias en la app oficial Air4Thai y moderar los esfuerzos intensos al aire libre en horas pico. En paralelo, los gobernadores del Noreste recuerdan al sector agrícola la prohibición tajante de quemar ilegalmente caña de azúcar y rastrojos, fuente habitual de humo cada invierno. Cada vez más municipios impulsan cosecha mecanizada y primas por recoger hoja sin quemar, un paso modesto pero valioso. Mientras no se erradique del todo, mirar el índice de aire al despertar resulta en Isaan casi tan habitual como consultar el termómetro.',
          ],
        },
        {
          id: 'isa-5',
          kicker: 'Sociedad y Alerta ciudadana',
          headline: 'Pabellones de homenaje en Thung Si Mueang — y dura advertencia tras una trampa laboral en Buriram',
          location: 'Udon Thani / Buriram',
          byline: 'Redacción de Sociedad',
          paragraphs: [
            'Un sereno recogimiento envolvió este miércoles el parque central Thung Si Mueang de Udon Thani mientras numerosos vecinos acudían a los pabellones conmemorativos preparados con esmero. En el marco del festivo nacional, ciudadanos vestidos de negro depositaron flores de sándalo en recuerdo de la Reina Madre Sirikit. Ceremonias igualmente solemnes en Korat, Khon Kaen, Buriram y Ubon Ratchathani reunieron a familias, escolares y líderes locales, reflejando la profunda cohesión comunitaria del Noreste y ofreciendo una breve pausa frente a las presiones cotidianas.',
            'Cuán necesarias siguen siendo esa solidaridad y vigilancia mutua lo puso de relieve el mismo día una estremecedora crónica del Bangkok Post desde la provincia de Buriram. Un hombre de 54 años del medio rural del Noreste fue engañado por un conocido que le prometió trabajo agrícola en Australia y terminó conduciéndolo a Rusia; en lugar de la granja esperada, acabó enviado como mercenario a la guerra de Ucrania, donde murió. El Ministerio de Exteriores y dirigentes locales renovaron hoy sus más severas advertencias contra intermediarios turbios que prometen sueldos soñados en redes sociales: toda oferta laboral en el extranjero debe verificarse gratis en las oficinas oficiales de empleo antes de comprar un solo billete de avión.',
          ],
        },
      ],
    },
  ],
};
