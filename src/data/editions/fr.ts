import type { NewspaperEdition } from '../types';

export const EDITION_FR: NewspaperEdition = {
  lang: 'fr',
  metaTitle: 'THAILAND AKTUELL — Édition n° 5 · Mercredi 16 décembre 2026',
  metaDescription:
    'THAILAND AKTUELL, édition n° 5 du 16 décembre 2026 — Rédacteur en chef : Stephan Schmidt. Quotidien numérique indépendant pour la Thaïlande.',
  ui: {
    mastheadTitle: 'THAILAND AKTUELL',
    mastheadSubtitle: 'QUOTIDIEN NUMÉRIQUE INDÉPENDANT POUR LE ROYAUME',
    issueLine: 'Édition n° 5 · 1re année',
    editorInChiefLine: 'Rédacteur en chef : Stephan Schmidt',
    dateLine: 'Mercredi 16 décembre 2026 · Bangkok / Hanovre',
    regionsBar: 'NATIONAL · BANGKOK · PATTAYA · KOH SAMUI · KOH CHANG · PHUKET · CHIANG MAI · ISAAN',
    languageBarLabel: 'Langue de l’édition',
    printPdfButton: 'Imprimer / PDF',
    exportHtmlButton: 'Enregistrer HTML',
    exportAllButton: 'Les 7 éditions HTML',
    marketsHeading: 'Bourse, Devises & Matières premières',
    marketsSubheading: 'Cours indicatifs Bangkok · 16/12/2026 (SET, BOT, GTA, EPPO)',
    stockSectionLabel: 'Bourse de Thaïlande',
    fxSectionLabel: 'Taux de change (Baht)',
    commoditiesSectionLabel: 'Or & Pétrole brut',
    fuelSectionLabel: 'Carburants (Bangkok)',
    frontWeatherHeading: 'Météo en Thaïlande',
    frontWeatherSubheading: 'Aperçu des régions classiques · 16–18 décembre 2026',
    forecastLabel: 'Prévisions sur 3 jours',
    cartoonHeading: 'Dessin du jour',
    cartoonTitle: '« Mai phet » — L’échelle thaïlandaise du piment',
    cartoonCaption:
      '« Ne vous inquiétez pas, monsieur, c’est notre version ultra-douce pour touristes : seulement six piments oiseau au lieu de douze. »',
    aiGeneratedCredit: 'Illustration générée par IA',
    photoPlaceholderBadge: 'Emplacement photo · Nano Banana 3',
    nanoBananaPromptLabel: 'Prompt anglais pour Nano Banana 3 :',
    copyPromptLabel: 'Copier le prompt',
    copiedPromptLabel: 'Copié',
    insertPhotoLabel: 'Insérer une photo',
    replacePhotoLabel: 'Remplacer',
    removePhotoLabel: 'Supprimer',
    masterSyncHint: 'Insérée une seule fois dans l’édition allemande, la photo apparaît dans les 7 éditions.',
    goToGermanMasterLabel: 'Insérer dans l’édition allemande',
    photoModalTitle: 'Insérer une photo éditoriale (7 éditions)',
    photoModalUploadTab: 'Téléverser une image',
    photoModalUrlTab: 'Coller une URL d’image',
    photoModalUrlPlaceholder: 'https://... ou /images/photo.jpg',
    photoModalSave: 'Appliquer et masquer le prompt',
    photoModalCancel: 'Annuler',
    photoModalHint: 'Une fois validée, le prompt Nano Banana 3 disparaît et la photo s’affiche dans les 7 éditions.',
    videoHeading: 'Reportage vidéo de la rédaction',
    videoPlaceholderTitle: 'Emplacement vidéo intégrée (Thaïlande Nationale)',
    videoPlaceholderDesc: 'Ajoutez une URL YouTube, Vimeo ou MP4 pour intégrer la vidéo du jour à l’édition n° 5.',
    videoCaption: 'Éclairage vidéo de la rédaction sur le jour férié national et l’actualité du Royaume.',
    videoInsertButton: 'Intégrer une URL vidéo',
    videoRemoveButton: 'Retirer la vidéo',
    videoUrlPlaceholder: 'https://www.youtube.com/watch?v=... ou https://.../video.mp4',
    impressumHeading: 'Mentions légales (Impressum)',
    impressumAiNotice:
      'Die Beiträge auf dieser Seite werden mithilfe künstlicher Intelligenz erstellt und vor der Veröffentlichung redaktionell geprüft. (Les articles de ce site sont rédigés à l’aide de l’intelligence artificielle et vérifiés par la rédaction avant publication.)',
    impressumLegalIntro: 'Mentions légales selon § 5 DDG et responsabilité éditoriale selon § 18 Abs. 2 MStV :',
    impressumResponsibleLabel: 'Rédacteur en chef & Éditeur',
    impressumContactLabel: 'Contact',
    impressumDisclaimerTitle: 'Clause de non-responsabilité & Sources',
    impressumDisclaimerText:
      'Tous les articles sont documentés quotidiennement à partir de sources publiques thaïlandaises et internationales, rédigés de manière indépendante et relus avant publication. Cours financiers et prévisions météo donnés à titre indicatif.',
    impressumCopyrightTitle: 'Droits d’auteur & Mention IA',
    impressumCopyrightText:
      'Les textes originaux et la mise en page sont protégés par le droit d’auteur. Toute illustration générée par IA est discrètement signalée en légende.',
    backToTopLabel: 'Haut de page',
    editionsLinkedNote: 'Édition n° 5 · Pages HTML reliées : de.html · th.html · en.html · ru.html · zh.html · fr.html · es.html',
  },
  frontWeatherCities: [
    { city: 'Bangkok', highC: 35, lowC: 25, conditionKey: 'sun', conditionText: 'Chaud, sec et très ensoleillé' },
    { city: 'Pattaya', highC: 33, lowC: 24, conditionKey: 'partly-cloudy', conditionText: 'Éclaircies après l’orage' },
    { city: 'Phuket', highC: 32, lowC: 24, conditionKey: 'sun', conditionText: 'Mer calme et grand soleil' },
    { city: 'Koh Samui', highC: 30, lowC: 24, conditionKey: 'rain', conditionText: 'Averses de mousson éparses' },
    { city: 'Koh Chang', highC: 32, lowC: 24, conditionKey: 'sun', conditionText: 'Sec et idéal pour la plage' },
    { city: 'Chiang Mai', highC: 29, lowC: 15, conditionKey: 'cool-clear', conditionText: 'Brume matinale, frais 15 °C' },
    { city: 'Isaan (Korat)', highC: 31, lowC: 19, conditionKey: 'cool-clear', conditionText: 'Brise fraîche et air sec' },
  ],
  rubrics: [
    // =========================================================================
    // 1. THAÏLANDE NATIONALE
    // =========================================================================
    {
      id: 'ueberregional',
      title: 'THAÏLANDE NATIONALE',
      subtitle: 'Famille royale, politique gouvernementale, économie et débats nationaux',
      editionPage: 'Pages 1–2',
      includeVideoPlaceholder: true,
      weather: {
        regionKey: 'national',
        regionName: 'Tendance nationale (TMD)',
        currentC: 33,
        summary:
          'Selon le Département météorologique thaïlandais (TMD), la fraîche mousson du nord-est maintient des matinées claires et brumeuses au Nord et en Isaan, tandis que des averses locales traversent le sud du golfe.',
        days: [
          { dayLabel: 'Mer 16/12', conditionKey: 'sun', conditionText: 'Nord frais, Centre chaud', highC: 35, lowC: 15, rainPct: 15 },
          { dayLabel: 'Jeu 17/12', conditionKey: 'partly-cloudy', conditionText: 'Stable, averses au golfe', highC: 34, lowC: 15, rainPct: 20 },
          { dayLabel: 'Ven 18/12', conditionKey: 'cool-clear', conditionText: 'Air sec et ciel clair', highC: 34, lowC: 14, rainPct: 10 },
        ],
      },
      articles: [
        {
          id: 'nat-1',
          kicker: 'Jour férié spécial & Cérémonie d’État',
          headline: 'Adieu historique à Sanam Luang : la Thaïlande accompagne la Reine Mère Sirikit vers son dernier repos',
          subheadline:
            'Le roi Maha Vajiralongkorn et la reine Suthida mènent la procession solennelle tandis que 973 sites nationaux accueillent le dépôt de fleurs de bois de santal',
          location: 'Bangkok',
          byline: 'De notre rédaction politique',
          spanTwoColumns: true,
          photoSlotId: 'photo_nat_cremation',
          photoCaption: 'Procession funéraire solennelle en marche vers le crématorium royal de Sanam Luang à Bangkok.',
          pullQuote:
            '« Dès l’aube, des centaines de milliers de citoyens vêtus de noir bordent les avenues de la capitale — tout un royaume retient son souffle. »',
          paragraphs: [
            'En ce mercredi 16 décembre 2026, le Royaume tout entier s’arrête : le gouvernement a décrété un jour férié national exceptionnel afin que des millions de citoyens puissent accompagner avec dignité le point culminant des cinq jours de cérémonies royales de crémation de Sa Majesté la Reine Mère Sirikit. Comme le rapportent le Bangkok Post, Der Farang et les agences internationales, Sa Majesté le roi Maha Vajiralongkorn et la reine Suthida, entourés de la famille royale, ont conduit dès le matin la procession traditionnelle du Grand Palais, via le temple Wat Pho, jusqu’au crématorium royal richement doré de Sanam Luang. Bien avant le lever du soleil, des centaines de milliers de personnes vêtues de noir sobre s’étaient rassemblées le long des barrières pour adresser un dernier hommage à celle qui fut longtemps la Mère de la Nation.',
            'Cet événement historique a également retenu l’attention de la scène internationale : têtes couronnées et délégations de haut rang venues de quinze nations — parmi lesquelles le roi Jigme Khesar Namgyel Wangchuck du Bhoutan et le prince héritier Akishino du Japon — ont assisté aux rites à Bangkok. Afin que les provinces puissent elles aussi se recueillir, les autorités ont aménagé 973 lieux officiels de dépôt de fleurs de bois de santal à travers le pays, dont 93 rien que dans le Grand Bangkok. La Police royale thaïlandaise a déployé un dispositif colossal de sécurité et de circulation qui, malgré l’immense affluence, s’est déroulé dans un calme et une discipline remarquables.',
            'Parallèlement, la gratuité des péages pendant 24 heures sur les principaux axes autoroutiers a permis aux familles venues des provinces de rejoindre les cérémonies sans frais supplémentaires. Quiconque connaît le vacarme habituel des klaxons, les panneaux lumineux et l’effervescence permanente de la Thaïlande découvre en ce mercredi un pays plongé dans un recueillement collectif. Jusque dans les hauts lieux touristiques, boutiques et restaurants ont baissé la musique pour s’accorder à la gravité du moment. Les derniers rituels de cet hommage d’État de cinq jours se poursuivront jusqu’au samedi 19 décembre.',
          ],
        },
        {
          id: 'nat-2',
          kicker: 'Politique touristique',
          headline: '450 bahts pour entrer au paradis : le Cabinet officialise enfin la taxe d’entrée touristique',
          location: 'Bangkok',
          byline: 'Rédaction économique',
          photoSlotId: 'photo_nat_tourism_fee',
          photoCaption: 'Aéroport de Suvarnabhumi : les passagers aériens seront les premiers à acquitter la nouvelle taxe de 450 bahts.',
          paragraphs: [
            'Pendant des années, la taxe touristique thaïlandaise a plané à l’horizon tel un grain tropical — annoncée, reportée, rebaptisée puis rangée dans un tiroir —, mais le Cabinet vient bel et bien d’apposer son tampon final. Comme le rapportent Der Farang, Khaosod English et ScandAsia, les ministres ont formellement adopté mardi une redevance uniforme de 450 bahts pour les visiteurs étrangers. Équivalant à environ douze euros, cette contribution servira non seulement à moderniser les infrastructures et les sites patrimoniaux, mais financera aussi une assurance voyage de base temporaire pour les visiteurs. Détail bienvenu pour les voyageurs réguliers et les navetteurs régionaux : la nouvelle règle d’entrées multiples permet, dans les trente jours suivant le premier règlement, de sortir et de revenir librement sans repasser à la caisse.',
            'Le budget des vacanciers ne sera toutefois pas entamé dès demain matin, l’administration s’accordant une montée en charge méthodique. La première phase ne débutera que 180 jours après publication au Journal officiel royal et concernera exclusivement les arrivées aériennes. Les voyageurs franchissant une frontière terrestre ou arrivant par mer bénéficient d’une année de sursis supplémentaire. Sont par ailleurs exemptés les diplomates, les jeunes enfants ainsi que les étrangers titulaires d’un permis de travail thaïlandais valide. Sur les forums d’expatriés, on parie déjà avec malice pour savoir si la taxe se fondra discrètement dans le billet d’avion ou si elle inaugurera une toute nouvelle culture de la file d’attente à l’aéroport. Le secteur touristique accueille la mesure avec calme, espérant surtout que l’assurance incluse réduira les cagnottes embarrassantes après des accidents de scooter sans couverture.',
          ],
        },
        {
          id: 'nat-3',
          kicker: 'Forces armées & Numérique',
          headline: 'Onze commandements pour le smartphone : le ministère de la Défense recadre les soldats sur les réseaux',
          location: 'Bangkok',
          byline: 'Rédaction nationale',
          paragraphs: [
            'Ce qui se déroulait autrefois lors de l’appel matinal dans la cour de la caserne se joue manifestement de plus en plus sur TikTok et Facebook en 2026 — au grand déplaisir de l’état-major. Comme l’indique Khaosod English, le ministère thaïlandais de la Défense a promulgué onze règles strictes encadrant les réseaux sociaux, auxquelles tous les militaires doivent désormais se plier sans exception. Ce tour de vis numérique fait suite à une série de vidéos de soldats en uniforme mêlant chorégraphies virales, commentaires politiques improvisés et aperçus imprudents d’installations militaires, provoquant de sérieux froncements de sourcils au ministère. La consigne est désormais limpide : ni procédures opérationnelles sensibles ni propos désobligeants envers la hiérarchie, les institutions politiques ou l’image des armées ne doivent atterrir en ligne.',
            'Les rédacteurs du règlement se montrent particulièrement tatillons concernant la géolocalisation, les clichés pris en zones sensibles et la frontière floue entre compte personnel et devoir de réserve. Quiconque apparaît en uniforme face à la caméra de son téléphone représente automatiquement toute l’armée, martèle le ministère — même s’il voulait simplement noter le plateau-repas de la cantine. Les contrevenants s’exposent à des sanctions disciplinaires bien plus lourdes que la simple suppression d’une vidéo embarrassante. Les défenseurs de la liberté d’expression soulignent que de telles directives peuvent facilement être interprétées de manière très extensive dans l’administration. Pour le jeune conscrit moyen, la règle d’or reste simple : se déconnecter avant de sourire, et laisser les secrets de service au vestiaire.',
          ],
        },
        {
          id: 'nat-4',
          kicker: 'Justice & Anti-corruption',
          headline: 'La NACC passe à l’offensive contre « Big Joke » : poursuites pour dissimulation présumée de patrimoine',
          location: 'Bangkok',
          byline: 'Rédaction judiciaire & politique',
          paragraphs: [
            'Dans ce qui s’apparente au feuilleton judiciaire le plus long de l’état-major policier thaïlandais, un nouveau chapitre particulièrement explosif s’est ouvert à la veille du jour férié. Comme le rapporte Der Farang en citant la Commission nationale anti-corruption (NACC), les enquêteurs ont officiellement engagé des démarches juridiques contre l’ancien chef adjoint de la police nationale, Surachate « Big Joke » Hakparn. Au cœur du dossier figure le lourd soupçon que cet officier jadis omniprésent aurait dissimulé des actifs évalués à plusieurs centaines de millions de bahts et soumis des déclarations incomplètes aux organes de contrôle. Cette initiative de la NACC marque une nette escalade dans une affaire qui met depuis des mois la confiance envers la haute hiérarchie policière à rude épreuve.',
            'Surachate, longtemps incontournable aux journaux télévisés du soir grâce à ses conférences de presse très médiatisées contre les centres d’appels frauduleux et les escroqueries aux visas, a toujours catégoriquement nié toute irrégularité. Les juristes de Bangkok rappellent qu’une procédure formelle de la NACC pour fausse déclaration patrimoniale expose non seulement à des poursuites pénales, mais aussi à de longues années d’inéligibilité et d’interdiction de fonction publique. Les observateurs y voient en outre un avertissement adressé à l’ensemble de l’appareil d’État : les étoiles sur l’épaulette ne garantissent plus un bouclier éternel. Dans les cafés politiques de la capitale, on parie déjà sur le nombre de contre-offensives juridiques que le combatif ex-général garde encore dans sa manche. Une certitude demeure : on ne risque pas de s’ennuyer autour du quartier général de la police l’an prochain.',
          ],
        },
        {
          id: 'nat-5',
          kicker: 'Réformes économiques & Sécurité routière',
          headline: '« Fast Pass » pour viser 3 % de croissance — et accident mortel de voiture électrique sur Phetkasem Road',
          location: 'Bangkok / Prachuap Khiri Khan',
          byline: 'Rédaction économie & actualités',
          paragraphs: [
            'Alors que la Bourse de Bangkok cédait mardi un léger 0,62 % à 1 441,49 points, le gouvernement a posé sur la table un ambitieux programme de relance et de réformes structurelles. Comme le rapporte The Thaiger, le Cabinet vise d’ici 2030 une croissance économique stable d’au moins trois pour cent par an et l’entrée parmi les vingt économies les plus compétitives au monde. Le pilier de cette offensive repose sur des réformes juridiques dites « Fast Pass », censées dégager enfin les procédures d’autorisation pour investisseurs étrangers de la jungle bureaucratique. Les fédérations patronales saluent la volonté politique, tout en rappelant avec une ironie polie que plus d’une « voie rapide » promise dans le Royaume a fini bloquée au tampon administratif suivant.',
            'Une ombre bien plus tragique s’est par ailleurs abattue tôt mercredi matin sur le grand axe méridional de Phetkasem Road, dans la province de Prachuap Khiri Khan. Selon Thai Examiner, un véhicule électrique blanc a perdu le contrôle, percuté une glissière de sécurité avant de s’encastrer violemment dans un poteau électrique en bord de chaussée. Trois personnes ont péri dans le choc, dont un jeune enfant âgé de seulement deux ans. À l’approche du grand chassé-croisé de Noël et du Nouvel An, la police routière appelle fermement les conducteurs à modérer leur allure et à multiplier les pauses sur les longs trajets. Ce drame rappelle une fois encore que la technologie embarquée la plus moderne ne remplace jamais la vigilance au volant.',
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
      subtitle: 'Capitale, circulation, chantiers et vie quotidienne métropolitaine',
      editionPage: 'Page 3',
      weather: {
        regionKey: 'bangkok',
        regionName: 'Grand Bangkok',
        currentC: 35,
        summary:
          'Temps très chaud et sec avec un franc soleil l’après-midi ; la faible ventilation favorise des pics localisés de particules fines (PM2.5).',
        days: [
          { dayLabel: 'Mer 16/12', conditionKey: 'sun', conditionText: 'Chaud, dégagé, légère brume', highC: 35, lowC: 25, rainPct: 5 },
          { dayLabel: 'Jeu 17/12', conditionKey: 'partly-cloudy', conditionText: 'Ensoleillé, rares nuages', highC: 35, lowC: 26, rainPct: 10 },
          { dayLabel: 'Ven 18/12', conditionKey: 'sun', conditionText: 'Sec et très chaud', highC: 34, lowC: 25, rainPct: 5 },
        ],
      },
      articles: [
        {
          id: 'bkk-1',
          kicker: 'Vieille ville & Gestion des flux',
          headline: 'Rattanakosin sous haute organisation : 16 artères bouclées et 93 pavillons floraux dans la capitale',
          subheadline:
            'Dès potron-minet, les foules en noir franchissent calmement les contrôles de sécurité vers le Grand Palais',
          location: 'Bangkok',
          byline: 'De notre rédaction de Bangkok',
          spanTwoColumns: true,
          photoSlotId: 'photo_bkk_rattanakosin',
          photoCaption: 'Discipline paisible autour de l’île de Rattanakosin : dépôt de fleurs de santal sur 93 sites de Bangkok.',
          pullQuote:
            '« Seize axes majeurs demeurent bouclés — et pourtant le cœur historique de Bangkok n’a rarement paru aussi ordonné et silencieux. »',
          paragraphs: [
            'Quiconque s’est risqué ce mercredi à approcher l’île historique de Rattanakosin au volant de sa voiture personnelle a fait preuve soit d’un optimisme à toute épreuve, soit d’une ignorance totale de l’actualité. Comme l’indiquent The Nation, Time Out Bangkok et The Thaiger, plus de seize axes principaux et rues secondaires autour du Grand Palais et de Sanam Luang font l’objet de fermetures strictes assorties d’interdictions absolues de stationnement. Des milliers de policiers, bénévoles et agents municipaux ont canalisé les immenses flux de visiteurs à travers des points de contrôle fluides vers les espaces de recueillement. Ceux qui n’ont pu accéder aux abords immédiats du crématorium se sont dirigés vers l’un des 93 pavillons officiels répartis dans tous les districts de Bangkok pour déposer une fleur de bois de santal.',
            'Pour les habitants et visiteurs de la mégapole, le décor urbain habituellement frénétique s’est mué en un panorama insolite de silence et de tenues noires. Une fois les voitures particulières écartées de la vieille ville, des navettes gratuites et des cadences renforcées de bateaux sur le Chao Phraya ont assuré l’essentiel des déplacements. Sous une chaleur d’après-midi avoisinant les 35 degrés, des volontaires ont distribué sans relâche eau fraîche, éventails et collations aux aînés patientant dans les files. C’est précisément dans ces journées d’exception que Bangkok dévoile son alliage unique de pragmatisme improvisé et de générosité sincère qu’aucun manuel d’urbanisme ne saurait planifier.',
          ],
        },
        {
          id: 'bkk-2',
          kicker: 'Sécurité des chantiers',
          headline: 'Chute d’une grue sur Phahon Yothin Road : trois femmes blessées sur un chantier de Bang Khen',
          location: 'Bangkok–Bang Khen',
          byline: 'Rédaction locale Bangkok',
          photoSlotId: 'photo_bkk_ferry',
          photoCaption: 'Phahon Yothin Road au nord de Bangkok : les autorités inspectent le chantier après l’effondrement de la grue.',
          paragraphs: [
            'Un accident de travail inquiétant est venu briser la quiétude du jour férié ce mercredi dans le district nord de Bang Khen. Comme le rapporte Khaosod English, une grue de chantier s’est effondrée en bordure immédiate de la très fréquentée Phahon Yothin Road, semant la frayeur parmi les ouvriers et les passants. Trois femmes ont été blessées aux mains et aussitôt prises en charge par les secouristes vers l’hôpital Bhumibol Adulyadej voisin. Aucun pronostic vital n’est heureusement engagé, mais la frayeur d’un drame évité de justesse reste vive dans le quartier.',
            'La police et les inspecteurs municipaux du bâtiment ont immédiatement bouclé le périmètre et ouvert une enquête technique afin d’établir les causes de la chute. À Bangkok, chaque incident impliquant une grue instable ou un élément en béton réveille aussitôt une vive angoisse, tant le souvenir de précédents accidents sur de grands axes demeure présent. Les associations d’ingénieurs réclament de nouveau des contrôles inopinés chez les sous-traitants, surtout lorsque les délais de fin d’année mettent les équipes sous pression. Les travaux restent suspendus sur la zone concernée en attendant le rapport officiel. Quant aux automobilistes de Phahon Yothin Road, la prudence recommande pour l’heure un coup d’œil vers le ciel — et d’éviter de patienter au feu rouge pile sous une flèche de grue.',
          ],
        },
        {
          id: 'bkk-3',
          kicker: 'Autoroute urbaine',
          headline: 'Frayeur en flammes sur l’Expressway : une supercar de luxe part en fumée, deux blessés',
          location: 'Bangkok',
          byline: 'Rédaction transports',
          paragraphs: [
            'Un incident aussi spectaculaire que coûteux a coupé le souffle aux automobilistes circulant sur une voie rapide surélevée de Bangkok. Selon Khaosod English, une sportive de grand luxe — vraisemblablement une Ferrari d’après les premières indications — a soudainement pris feu en pleine marche, se transformant en quelques minutes en un épais panache de fumée noire. Deux occupants ont été blessés et pris en charge par les secours pendant que les pompiers déployaient leurs lances à mousse pour maîtriser le brasier sur le bitume. Les vidéos filmées par des automobilistes de passage ont fait le tour des réseaux sociaux en un éclair.',
            'La police autoroutière a dû neutraliser plusieurs voies autour de l’épave afin de laisser passer camions de pompiers et dépanneuses, provoquant un sérieux bouchon temporaire. Des experts techniques cherchent désormais à déterminer si une fuite de carburant, une surchauffe mécanique ou un court-circuit est à l’origine du sinistre. Parmi les conducteurs bangkokiens, la vue de la carrosserie calcinée a suscité un mélange d’empathie et d’humour noir discret. Même les propriétaires de modestes citadines le savent bien : dans les embouteillages en accordéon des expressways par 35 degrés à l’ombre, il n’y a pas que les nerfs qui frôlent parfois la surchauffe — les circuits de refroidissement aussi. Heureusement, les deux blessés ont pu s’extraire à temps.',
          ],
        },
        {
          id: 'bkk-4',
          kicker: 'Qualité de l’air & Santé',
          headline: 'Pic de particules fines sur le Chao Phraya : la BMA maintient son appel au télétravail',
          location: 'Bangkok',
          byline: 'Rédaction environnement',
          paragraphs: [
            'Alors que le franc soleil de décembre sur les toits dorés des temples promet une carte postale parfaite, la saison fraîche ramène une fois encore le familier voile grisâtre sur l’horizon de Bangkok. Les météorologues ayant prévu une masse d’air quasi immobile autour du 16 décembre, l’administration métropolitaine de Bangkok (BMA) a exhorté dès le début de semaine administrations, entreprises et établissements scolaires à privilégier le télétravail. L’objectif consiste à atténuer sensiblement le concert matinal de gaz d’échappement de centaines de milliers de véhicules. En parallèle, le ministère de la Santé publique recommande via l’application Air4Thai aux enfants, aux aînés et aux personnes souffrant de troubles respiratoires de reporter leurs efforts sportifs en extérieur.',
            'Si le jour férié exceptionnel de ce mercredi a offert aux stations de mesure une brève bouffée d’oxygène, les chercheurs mettent en garde contre tout optimisme prématuré. Dès le retour du trafic pendulaire normal jeudi, conjugué aux fumées de brûlis agricoles portées depuis les provinces voisines, les relevés PM2.5 risquent de remonter vivement en zone orange. Dans les pharmacies de Sukhumvit et Silom, les masques N95 sont redevenus aussi banals que les parapluies en septembre. Fait encourageant, de plus en plus de grandes tours de bureaux acceptent le travail à distance dès que les capteurs virent au rouge — même si la plupart des habitants échangeraient volontiers la meilleure circulaire municipale contre une bonne brise du golfe.',
          ],
        },
        {
          id: 'bkk-5',
          kicker: 'Vie urbaine en jour de recueillement',
          headline: 'Centres commerciaux feutrés, péages ouverts : Bangkok vit un mercredi hors du temps',
          location: 'Bangkok',
          byline: 'Chronique de Bangkok',
          paragraphs: [
            'Un mercredi ordinaire de décembre, flâner dans les immenses galeries marchandes de Siam, Ratchaprasong ou Phrom Phong signifie généralement affronter les refrains de Noël en boucle, des illuminations géantes et une frénésie d’achats débordante. Aujourd’hui, c’est au contraire une atmosphère remarquablement feutrée et digne qui enveloppe la métropole. La majorité des centres commerciaux, cafés et restaurants ont maintenu leurs portes ouvertes aux habitants comme aux voyageurs internationaux, tout en coupant volontairement sonorisations tonitruantes, animations commerciales et scènes festives. De nombreux employés portent également une tenue noire ou sobre en signe de respect discret.',
            'Sur des autoroutes urbaines habituellement saturées, la gratuité de 24 heures a procuré une conduite inhabituellement détendue — du moins partout où l’on contournait habilement les barrages de la vieille ville. Même certains chauffeurs de taxi notoirement pressés semblaient avoir levé le pied pour s’accorder au calme ambiant. Quant aux touristes surpris par les fermetures de musées ou les horaires adaptés près du Grand Palais, policiers touristiques et bénévoles les ont patiemment orientés vers d’autres visites. Dès demain, le pouls effréné de la mégapole reprendra peu à peu ses droits, mais ce mercredi silencieux marquera durablement les esprits.',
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
      subtitle: 'Côte Est, caprices météo, grands festivals et chronique locale',
      editionPage: 'Page 4',
      weather: {
        regionKey: 'pattaya',
        regionName: 'Pattaya & Côte Est',
        currentC: 33,
        summary:
          'Après l’orage inhabituel de la veille, le temps se calme rapidement ; journées chaudes et généralement sèches avec une agréable brise marine.',
        days: [
          { dayLabel: 'Mer 16/12', conditionKey: 'partly-cloudy', conditionText: 'Éclaircies et retour au sec', highC: 33, lowC: 24, rainPct: 15 },
          { dayLabel: 'Jeu 17/12', conditionKey: 'sun', conditionText: 'Ensoleillé, légère brise', highC: 33, lowC: 24, rainPct: 10 },
          { dayLabel: 'Ven 18/12', conditionKey: 'sun', conditionText: 'Temps de plage idéal', highC: 33, lowC: 25, rainPct: 10 },
        ],
      },
      articles: [
        {
          id: 'pty-1',
          kicker: 'Orage en saison sèche',
          headline: 'Déluge à l’heure du dîner : un rare orage de décembre inonde une partie de Pattaya',
          subheadline:
            'Plus de 50 centimètres d’eau le long de la voie ferrée, de Khao Noi et de Soi 3 — la ville déploie des véhicules d’alerte',
          location: 'Pattaya',
          byline: 'De notre rédaction Côte Est',
          spanTwoColumns: true,
          photoSlotId: 'photo_pty_tomorrowland',
          photoCaption: 'Orage de décembre inhabituel à Pattaya : les secours sécurisent les axes inondés en soirée.',
          pullQuote:
            '« Décembre promet théoriquement une haute saison sèche — pourtant, à 19 h 30, la moitié de Pattaya s’est changée en piscine en quelques minutes. »',
          paragraphs: [
            'Vacanciers et résidents de la côte Est avaient depuis belle lurette relégué leurs ponchos au fond du placard : la Thaïlande est tout de même en pleine saison sèche. Pourtant, mardi soir vers 19 h 30, un rare et violent orage de décembre a rappelé Pattaya et le district de Banglamung à l’ordre. Comme le rapporte The Pattaya News, des trombes d’eau se sont abattues en un rien de temps sur la cité balnéaire, saturant sur toute la ligne son réseau de drainage bien connu pour ses faiblesses. Aux points bas habituels — le long de la voie ferrée derrière Wat Thammasamakki, sur Khao Noi Road et Pattaya Soi 3 — le niveau d’eau a dépassé les cinquante centimètres.',
            'De nombreux deux-roues ont disparu dans les flots boueux jusqu’au-dessus du pot d’échappement, tandis que plusieurs berlines restaient immobilisées moteur noyé au milieu de la chaussée. La municipalité a réagi promptement en envoyant des patrouilles gyrophare et sirène allumés aux carrefours noyés afin de prévenir les automobilistes imprudents. Dans les gargotes autour de Soi Buakhao, les expatriés chevronnés ont accueilli l’épisode avec un flegme olympien, ôtant leurs tongs et retroussant leurs pantalons — sur la côte Est, chacun sait que la prochaine inondation arrive presque aussi sûrement que le lever du soleil. Mercredi matin, l’eau s’était retirée, mais l’appel en faveur de canaux d’évacuation réellement fiables résonne une fois de plus jusqu’à l’hôtel de ville.',
          ],
        },
        {
          id: 'pty-2',
          kicker: 'Éclat routier',
          headline: 'Course-poursuite jusqu’à Third Road : dix motards encerclent un conducteur étranger après un accrochage',
          location: 'Pattaya',
          byline: 'Rédaction locale Pattaya',
          paragraphs: [
            'Une vidéo de dashcam devenue virale à Pattaya alimente aujourd’hui de vives discussions bien au-delà de la province de Chon Buri. Comme l’indique The Thaiger, plus d’une dizaine de motards locaux et de chauffeurs Bolt ont engagé une poursuite houleuse derrière la voiture d’un conducteur étranger à travers le centre-ville. Le tumulte a débuté par une collision suivie d’une altercation près de Walking Street, où le véhicule de l’étranger aurait accroché un taxi collectif songthaew. Plutôt que de s’arrêter pour attendre la police routière, l’automobiliste a appuyé sur l’accélérateur — un pari qui réussit rarement face à une escorte déterminée de scooters agiles dans la circulation de Pattaya.',
            'La cavale s’est achevée sur Pattaya Third Road, lorsque les motards excédés ont bloqué et encerclé la voiture. Par bonheur, des passants et riverains gardant la tête froide se sont interposés pour calmer les esprits et appeler la police avant que la situation ne dégénère davantage. Les agents ont conduit les deux parties au commissariat pour audition et examinent désormais les images de vidéosurveillance afin d’établir les responsabilités exactes. Sur les réseaux sociaux, les avis se partagent entre condamnation du délit de fuite et fermes mises en garde contre toute justice expéditive dans la rue. Quiconque conduit à Pattaya retiendra une leçon limpide : après le moindre froissement de tôle, mieux vaut rester calmement sur place — fuir rend presque toujours la facture plus salée et plus douloureuse.',
          ],
        },
        {
          id: 'pty-3',
          kicker: 'Bilan du méga-festival',
          headline: 'Cinq milliards de bahts pour la région : la TAT célèbre le succès de Tomorrowland et fixe les dates 2027',
          location: 'Pattaya / Wisdom Valley',
          byline: 'Rédaction tourisme & économie',
          paragraphs: [
            'La dernière ligne de basse s’était à peine tue à Wisdom Valley que l’Autorité du tourisme de Thaïlande (TAT) se frottait déjà les mains. Comme le rapporte The Thaiger en citant le bilan officiel publié le 15 décembre par la TAT, la première édition thaïlandaise du célèbre festival électro Tomorrowland a injecté environ cinq milliards de bahts dans les hôtels, la restauration, les services et les compagnies aériennes. Plus de 200 000 entrées ont été comptabilisées durant l’événement, avec environ 85 % de festivaliers venus de l’étranger. Galvanisée par ce coup d’essai triomphal, la TAT a immédiatement officialisé le prochain rendez-vous : Tomorrowland reviendra à Pattaya du 10 au 12 décembre 2027.',
            'Un tel mastodonte n’échappe évidemment jamais totalement à la chronique policière : à l’entrée ouest du site, la police provinciale de Chon Buri a interpellé un Américain de 39 ans en possession d’ecstasy, de kétamine et de onze flacons de GHB liquide. Les enquêteurs ont souligné que les contrôles stricts autour du périmètre visaient précisément à écarter de tels fauteurs de troubles. Les hôteliers de Pattaya Nord et de Jomtien savourent néanmoins un taux d’occupation historique pour décembre, qui s’enchaîne sans transition avec Noël et le Nouvel An. Même les riverains sceptiques qui redoutaient des bouchons interminables reconnaissent que Pattaya a spectaculairement redoré son blason de scène internationale. Seul souci des fans pour 2027 : réserver une chambre avant une nouvelle envolée des tarifs.',
          ],
        },
        {
          id: 'pty-4',
          kicker: 'Politique municipale & Mobilité',
          headline: 'Action sociale sur Beach Road — et péage gratuit sur l’autoroute M7 pour le jour férié',
          location: 'Pattaya',
          byline: 'Rédaction locale Pattaya',
          paragraphs: [
            'À la veille de la grande vague des vacanciers de Noël et du Nouvel An, la mairie de Pattaya retrousse sérieusement ses manches dans l’espace public. Comme l’indique le Pattaya Mail, des équipes conjointes réunissant personnel municipal, services sociaux et représentants provinciaux ont mené mardi une opération coordonnée d’aide et de mise en ordre dans les quartiers touristiques centraux. Une attention particulière a été portée à Pattaya Beach Road, Walking Street, Soi Buakhao et Soi 15, suite aux signalements répétés de riverains et commerçants concernant des personnes sans abri ou vulnérables. L’objectif consistait à orienter les personnes en détresse vers des structures d’accueil adaptées tout en gardant trottoirs et promenades côtières accueillants pour les familles.',
            'Bonne nouvelle parallèle pour tous ceux qui circulent entre Bangkok et la côte Est : à l’occasion du jour férié exceptionnel d’aujourd’hui, le gouvernement a suspendu les péages pendant 24 heures sur plusieurs grands axes, dont l’intégralité de l’autoroute Motorway M7 reliant Bangkok, Chon Buri, Pattaya et Map Ta Phut. Les automobilistes se rendant aux cérémonies dans la capitale ou regagnant tranquillement le littoral ont franchi les barrières sans sortir le portefeuille. La police autoroutière appelle néanmoins à la prudence, la gratuité faisant traditionnellement grimper le trafic. Jeudi, la tarification habituelle reprendra ponctuellement son cours.',
          ],
        },
        {
          id: 'pty-5',
          kicker: 'Fêtes & Chronique policière',
          headline: 'Ours géants de Noël sur le sable — et enquêteurs très sollicités sur plusieurs affaires à Jomtien',
          location: 'Pattaya / Jomtien',
          byline: 'Rédaction régionale Est',
          paragraphs: [
            'À Pattaya, la féerie tropicale de Noël et les gros titres policiers ne sont traditionnellement séparés que par quelques coins de rue. Alors que Der Farang et Wochenblitz préparent déjà le terrain pour le gigantesque « Pattaya Countdown Festival 2027 » sur Beach Road et que les vacanciers posent avec enthousiasme devant des ours de Noël géants sur la plage, les enquêteurs n’ont pas chômé ces quarante-huit dernières heures. Sur Soi Welcome à Jomtien, la police a arrêté un homme de 26 ans originaire de Bangkok après une bagarre sanglante dans un bar à bières, au cours de laquelle il aurait poignardé un Australien de 38 ans sur fond de querelle autour d’une ex-compagne. Par ailleurs, la noyade tragique d’un résident français de 86 ans mardi dans la piscine privée d’une résidence proche de Soi Khao Talo a profondément ému la communauté expatriée.',
            'Les enquêteurs et la presse internationale suivent également l’affaire retentissante d’un Sud-Coréen de 28 ans interpellé dans un condominium de luxe du sud de Pattaya. Heureusement, une tension d’une demi-heure sur un balcon du septième étage s’est conclue sans drame, les secouristes ayant ramené en sécurité une touriste de 29 ans bouleversée après une dispute portant sur 8 000 bahts. La police annonce une présence encore renforcée sur les promenades, dans les rues animées et les résidences durant les fêtes. Entre guirlandes festives et réalités graves, Pattaya confirme encore son goût des contrastes tranchés.',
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
      subtitle: 'Îles du Golfe, boom touristique, diplomatie et infrastructures',
      editionPage: 'Page 5',
      weather: {
        regionKey: 'samui',
        regionName: 'Koh Samui, Phangan & Tao',
        currentC: 30,
        summary:
          'Transition typique dans le sud du golfe : la mousson du nord-est alterne éclaircies chaudes et averses locales parfois soutenues.',
        days: [
          { dayLabel: 'Mer 16/12', conditionKey: 'rain', conditionText: 'Soleil & averses locales', highC: 30, lowC: 24, rainPct: 55 },
          { dayLabel: 'Jeu 17/12', conditionKey: 'partly-cloudy', conditionText: 'Changeant, vent frais', highC: 30, lowC: 24, rainPct: 45 },
          { dayLabel: 'Ven 18/12', conditionKey: 'partly-cloudy', conditionText: 'Éclaircies progressives', highC: 31, lowC: 24, rainPct: 30 },
        ],
      },
      articles: [
        {
          id: 'sam-1',
          kicker: 'Haute saison & Événements',
          headline: 'Fièvre Halfmoon et ruée de Noël : ferries et vols vers les îles du Golfe tournent à saturation',
          subheadline:
            'Le Halfmoon Festival des 16 et 17 décembre à Koh Phangan fait exploser les réservations chez Lomprayah et à l’aéroport de Samui',
          location: 'Koh Samui / Koh Phangan',
          byline: 'De notre rédaction insulaire',
          spanTwoColumns: true,
          photoSlotId: 'photo_samui_pier',
          photoCaption: 'Affluence de pointe à l’embarcadère de Nathon : les catamarans acheminent chaque heure les vacanciers vers les îles.',
          pullQuote:
            '« Quiconque cherche encore à la dernière minute un siège hublot pour Samui avant Noël aura besoin de chance — ou d’un budget très souple. »',
          paragraphs: [
            'Sur les trois perles du golfe de Thaïlande — Koh Samui, Koh Phangan et Koh Tao — la haute saison passe résolument à la vitesse supérieure à l’approche de Noël. Comme le rapportent The Thaiger et Khaosod English, outre la vague habituelle d’hivernants européens, le très prisé Halfmoon Festival de Koh Phangan ce 16 et demain 17 décembre remplit les jetées à ras bord et sature les transferts. Les grands opérateurs de catamarans rapides tels que Lomprayah affichent des taux de remplissage records entre le continent à Surat Thani, Samui et les îles voisines. Sur le charmant aéroport tropical de Koh Samui, les appareils s’enchaînent à cadence soutenue tandis que les hôtels de Chaweng, Bophut et Lamai peaufinent leurs réveillons.',
            'Seule la météo rappelle avec malice que la mousson du nord-est n’a pas encore pris sa retraite à la mi-décembre, alternant franches éclaircies et averses vigoureuses. Les capitaines surveillent vent et houle de près, mais la desserte maritime régulière reste globalement stable. Les voyagistes recommandent vivement à tous ceux qui souhaitent naviguer entre les îles pendant les fêtes de réserver ferries et taxis bien à l’avance. Dans les bars de plage de Fisherman’s Village, l’humeur est au beau fixe : les caisses tintent à des niveaux records, et une averse tropicale ne chasse jamais les convives sous un toit de palmes plus d’un quart d’heure.',
          ],
        },
        {
          id: 'sam-2',
          kicker: 'Diplomatie régionale',
          headline: 'Échos de Kuala Lumpur : le Premier ministre malaisien évoque des inquiétudes sécuritaires sur les îles du Sud',
          location: 'Surat Thani / Bangkok',
          byline: 'Rédaction politique & régions',
          paragraphs: [
            'Une remarque diplomatique notable issue des derniers entretiens bilatéraux entre la Thaïlande et la Malaisie nourrit de vives discussions à Koh Samui et Koh Phangan. Comme l’a rapporté le Bangkok Post, le Premier ministre malaisien Anwar Ibrahim a exprimé devant son homologue thaïlandais Anutin Charnvirakul à Bangkok ses préoccupations concernant la croissance des communautés de ressortissants israéliens dans les stations balnéaires du sud thaïlandais — citant nommément Phuket, Koh Samui et Koh Phangan. Du point de vue de Kuala Lumpur, l’essor de communautés étrangères relativement proches de la frontière malaiso-thaïlandaise fait l’objet d’une attention sécuritaire particulière.',
            'Côté thaïlandais, on s’est empressé d’apporter des précisions mesurées et factuelles afin de ménager aussi bien le bon voisinage diplomatique que le précieux secteur touristique. Les autorités ont rappelé que les quelque 390 000 entrées israéliennes recensées d’ici fin 2026 concernent essentiellement des vacanciers ordinaires, des familles et des nomades numériques soumis aux lois thaïlandaises comme tout autre visiteur. Dans le même temps, les services de sécurité de Surat Thani ont réaffirmé que les contrôles d’immigration et les règles locales s’appliquent avec la même rigueur à toutes les nationalités. Pour les restaurateurs et loueurs de Samui, l’essentiel reste inchangé : des hôtes paisibles, du respect mutuel et la sérénité au paradis.',
          ],
        },
        {
          id: 'sam-3',
          kicker: 'Hôtellerie & Investissements',
          headline: 'Confiance sous les cocotiers : le groupe Centara étend son portefeuille hôtelier à Koh Samui',
          location: 'Koh Samui',
          byline: 'Rédaction économique Sud',
          paragraphs: [
            'Tandis que certains investisseurs sortent encore prudemment leur calculatrice ailleurs, les grands groupes hôteliers thaïlandais misent résolument sur la croissance à Koh Samui. Comme l’a annoncé le Bangkok Post le 15 décembre, le prestigieux groupe Centara poursuit l’expansion de son portefeuille sur l’île aux cocotiers, confirmant sa solide confiance dans la saison d’hiver 2026/27. Dans le segment haut de gamme quatre et cinq étoiles en particulier, Samui enregistre une demande au fort pouvoir d’achat venue d’Europe, du Moyen-Orient et d’Australie. L’allongement des séjours et la hausse des tarifs poursuivent la mue de l’ancienne légende routarde en destination lifestyle exclusive.',
            'Les entreprises locales du bâtiment et des services saluent ces investissements qui créent des emplois qualifiés et assurent des revenus toute l’année. Les observateurs rappellent néanmoins que chaque nouveau resort de luxe accroît la pression sur les réseaux électriques, les réserves d’eau douce et la gestion des déchets. Les directeurs d’hôtels mettent donc de plus en plus l’accent sur les stations de traitement d’eau modernes, les toitures solaires et les filières durables. Quiconque a connu Samui dans les années quatre-vingt-dix avec ses modestes paillotes en bambou sourira peut-être devant les piscines à débordement — mais économiquement, la montée en gamme porte l’île avec assurance.',
          ],
        },
        {
          id: 'sam-4',
          kicker: 'Infrastructures',
          headline: 'Jetée de Nathon, terminal de croisière et eau potable : les grands chantiers d’avenir de Samui',
          location: 'Koh Samui',
          byline: 'Rédaction infrastructures',
          paragraphs: [
            'L’afflux record de visiteurs fait rêver tout office du tourisme — tout en soumettant chaque canalisation d’eau et chaque quai à un redoutable test de résistance. En coulisses, Koh Samui accélère donc la préparation de plusieurs grands projets structurants, comme le synthétisent le Bangkok Post et The Thaiger. À court terme, la priorité porte sur la modernisation de la jetée historique de Nathon ainsi que sur la sécurisation de l’approvisionnement en eau et en électricité pour les mois secs de pointe dès janvier. À plus long terme, le projet d’un grand terminal de croisière et l’ambitieuse liaison par pont avec le continent continuent d’enflammer les débats insulaires.',
            'Les partisans d’une meilleure connexion promettent des coûts de fret en baisse, des évacuations médicales d’urgence plus rapides et des prix plus doux dans les supermarchés. Les sceptiques redoutent au contraire que trop de béton et d’autocars n’étouffent précisément le charme insulaire décontracté pour lequel les voyageurs parcourent des milliers de kilomètres. La municipalité promet concertation transparente et garanties environnementales strictes à chaque étape. Avant qu’un éventuel pont ne voie jamais le jour, ferries, vedettes rapides et l’aéroport de Samui resteront longtemps les artères vitales de l’île — et chaque quai rénové à Nathon soulage déjà les usagers.',
          ],
        },
        {
          id: 'sam-5',
          kicker: 'Réglementation & Contrôles',
          headline: 'Sociétés prête-noms dans le viseur : Surat Thani serre la vis à Samui et Phangan',
          location: 'Koh Samui / Surat Thani',
          byline: 'Rédaction locale Sud',
          paragraphs: [
            'Ceux qui exploitent une petite affaire sur les îles du Golfe en contournant les règles strictes thaïlandaises de propriété et de travail dorment nettement moins bien ces dernières semaines. Des brigades conjointes réunissant police de l’immigration, administration provinciale de Surat Thani et ministère du Commerce poursuivent des inspections serrées à Koh Samui et Koh Phangan contre les montages illégaux à prête-noms et entreprises non déclarées. Sont particulièrement visées les locations de villas sans licence, les excursions privées informelles ainsi que les petites sociétés de construction ou de services adossées à des actionnaires thaïlandais fictifs. À l’aube du pic saisonnier, les autorités entendent garantir une concurrence loyale aux entrepreneurs locaux en règle.',
            'Sur les routes et aux belvédères fréquentés, police régulière et police touristique intensifient aussi les contrôles de permis de conduire, de port du casque et d’autorisations commerciales. Les entrepreneurs étrangers respectueux des lois sur Samui applaudissent généralement cette fermeté, sachant que quelques brebis galeuses ternissent toute la communauté expatriée. Comptables et cabinets d’avocats insulaires rapportent de leur côté une vague de demandes pressées pour remettre statuts sociaux et permis de travail au carré. Le message de Surat Thani ne souffre aucune ambiguïté : bienvenue au paradis — à condition d’avoir tous les tampons officiels en règle.',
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
      subtitle: 'Archipel de Trat, ferries, nature préservée et quotidien insulaire',
      editionPage: 'Page 6',
      weather: {
        regionKey: 'koh-chang',
        regionName: 'Koh Chang & Archipel de Trat',
        currentC: 32,
        summary:
          'Temps idéal de saison sèche dans l’est du golfe : soleil généreux, mer émeraude calme et conditions rêvées pour les ferries et le snorkeling.',
        days: [
          { dayLabel: 'Mer 16/12', conditionKey: 'sun', conditionText: 'Ensoleillé & mer calme', highC: 32, lowC: 24, rainPct: 10 },
          { dayLabel: 'Jeu 17/12', conditionKey: 'sun', conditionText: 'Sec & parfait pour la plage', highC: 32, lowC: 24, rainPct: 10 },
          { dayLabel: 'Ven 18/12', conditionKey: 'partly-cloudy', conditionText: 'Lumineux, légère brise', highC: 32, lowC: 23, rainPct: 15 },
        ],
      },
      articles: [
        {
          id: 'chg-1',
          kicker: 'Haute saison dans l’archipel',
          headline: 'Plus de 90 % de remplissage : Koh Chang, Koh Kood et Koh Mak filent vers un Noël record',
          subheadline:
            'Opérateurs de ferries et offices du tourisme de Trat conseillent de réserver au plus tôt chambres et traversées véhicules',
          location: 'Koh Chang / Trat',
          byline: 'De notre correspondante à Trat',
          spanTwoColumns: true,
          photoSlotId: 'photo_chang_bay',
          photoCaption: 'Haute saison à l’embarcadère : les ferries automobiles acheminent les vacanciers sur une mer calme vers Koh Chang.',
          pullQuote:
            '« Les plus beaux bungalows de plage de Koh Chang et Koh Kood sont pratiquement complets pour Noël — l’île Éléphant tourne à plein régime. »',
          paragraphs: [
            'Sur l’île Éléphant, à l’extrême est de la Thaïlande, la mi-décembre offre cet équilibre parfait entre effervescence commerciale et sérénité balnéaire qui fait rayonner les hôteliers. Après avoir déjà franchi la barre des 90 % d’occupation lors du long week-end de début décembre, les réservations sur Koh Chang, Koh Kood et Koh Mak poursuivent sans répit leur ascension vers le sommet de Noël et du Nouvel An. Les offices régionaux du tourisme et les compagnies de grands ferries automobiles de Laem Ngop recommandent donc vivement aux voyageurs de réserver hébergements et traversées bien avant le départ. Quiconque débarquerait à l’improviste en voiture de location à l’embarcadère les week-ends prochains ferait bien de glisser un bon roman et une réserve de café glacé dans le coffre.',
            'Cet hiver, l’engouement se porte tout particulièrement sur les hôtels-boutiques familiaux de Klong Prao Beach et Kai Bae Beach ainsi que sur les criques paisibles de la voisine Koh Kood. Outre les Européens fuyant le froid, de plus en plus de citadins aisés de Bangkok apprécient la facilité d’accès de la province de Trat. Les restaurants de la côte ouest ont renforcé leurs brigades en cuisine et garni leurs étals de poissons frais. Sous un soleil radieux et une mer d’huile, l’archipel de Mu Ko Chang montre actuellement son plus beau visage.',
          ],
        },
        {
          id: 'chg-2',
          kicker: 'Aménagement & Transports',
          headline: 'Le projet de pont vers Koh Chang : entre lassitude des queues au ferry et crainte pour l’écrin vert',
          location: 'Trat / Koh Chang',
          byline: 'Rédaction infrastructures Est',
          paragraphs: [
            'Rares sont les sujets qui divisent les tablées du soir entre White Sand Beach et Lonely Beach aussi sûrement que le débat récurrent autour d’un pont fixe reliant le continent à Koh Chang. Comme le rapporte le Bangkok Post, les planificateurs poursuivent les évaluations économiques et techniques de ce grand chantier censé arrimer logistiquement Trat à l’île et mettre fin aux célèbres embouteillages des jours fériés au débarcadère. Pour les artisans, livreurs et ambulances d’urgence, une route directe sans attente au quai constituerait incontestablement un progrès historique. Promoteurs immobiliers et une partie de la chambre de commerce en espèrent également un fort élan économique.',
            'Sur l’île même, l’enthousiasme se heurte toutefois aux mises en garde appuyées des écologistes, des résidents longue durée et des petits hôteliers. Ils rappellent que les lacets étroits et escarpés de la côte ouest frôlent déjà la saturation les jours d’affluence — une avalanche non filtrée de voitures venues du continent transformerait vite la paisible île Éléphant en nouveau goulot d’étranglement. Les associations environnementales exigent en outre des études irréprochables pour protéger mangroves et courants marins du détroit. Des années d’examen s’écouleront encore avant qu’un premier pilier ne touche l’eau ; d’ici là, la traversée d’une demi-heure dans la brise salée reste le plus charmant filtre de décélération de Thaïlande.',
          ],
        },
        {
          id: 'chg-3',
          kicker: 'Sérénité voyageurs',
          headline: 'Feu vert total pour les vacanciers : Koh Chang et Koh Kood paisibles et en plein fonctionnement normal',
          location: 'Trat / Koh Chang',
          byline: 'Rédaction régionale Est',
          paragraphs: [
            'Ces dernières semaines, quelques messages inquiets de vacanciers européens sont parvenus aux hôtels de Trat après la réapparition en ligne d’anciens titres relatifs à des districts continentaux proches de la frontière cambodgienne. Les autorités touristiques et des médias comme The Thaiger remettent les pendules à l’heure sans ambiguïté : les îles de Koh Chang, Koh Kood et Koh Mak se situent loin de toute question frontalière et fonctionnent dans la plus totale normalité de haute saison, sans la moindre restriction. Ni les ferries de Laem Ngop, ni l’aéroport de Trat, ni les plages ne connaissent la moindre perturbation, et la police touristique locale confirme un calme absolu sur tout l’archipel.',
            'Les guides sur place racontent en souriant que nombre de nouveaux arrivants, face à la baie turquoise et paisible de Klong Prao Beach, se demandent bien pourquoi ils s’étaient inquiétés avant de partir. La province de Trat profite de cette belle fréquentation pour diffuser une information transparente, rassurer les voyageurs et couper court aux rumeurs des réseaux sociaux. Les bateaux d’excursion vers les îlots de snorkeling du sud partent chaque jour à l’heure, et les marchés nocturnes de White Sand Beach et Kai Bae affichent complet dans une ambiance détendue. Pour un hiver tropical loin des boulevards bruyants, l’archipel de Trat sonne juste.',
          ],
        },
        {
          id: 'chg-4',
          kicker: 'Jour férié spécial sur l’île',
          headline: 'Dignité silencieuse sous les palmiers : cérémonies dans les temples et soirées feutrées à White Sand Beach',
          location: 'Koh Chang',
          byline: 'Rédaction locale Koh Chang',
          paragraphs: [
            'Même sur cette île de vacances habituellement si insouciante, le jour férié national consacré à la crémation royale de la Reine Mère Sirikit a profondément marqué l’atmosphère de ce mercredi. Dans les temples de l’île comme sur les sites officiels du continent à Trat, habitants, employés d’hôtels et représentants locaux se sont réunis vêtus de noir pour déposer des fleurs de bois de santal dans le recueillement. Beaucoup ont évoqué avec émotion des décennies de soutien de la défunte souveraine à l’artisanat traditionnel et aux communautés rurales, tandis que des bénévoles distribuaient de l’eau fraîche et accompagnaient les aînés aux portes des temples.',
            'Dans les pôles touristiques de White Sand Beach, Chai Chet et Kai Bae, la plupart des resorts, restaurants et clubs de plongée ont maintenu leur accueil normal pour les vacanciers internationaux, tout en renonçant ce soir aux concerts bruyants, fêtes sur le sable et spectacles de feu. Les visiteurs ont salué cette atmosphère respectueuse avec beaucoup de tact, savourant un dîner paisible au son des vagues. Plusieurs hôteliers européens avaient pris soin la veille d’expliquer la portée de cette journée à leurs hôtes, et maintes boutiques arboraient de discrets rubans noir et blanc. Le petit monde insulaire de Koh Chang a ainsi prouvé combien hospitalité chaleureuse et profond respect s’accordent naturellement.',
          ],
        },
        {
          id: 'chg-5',
          kicker: 'Parc national marin',
          headline: 'Les gardes en patrouille : protection des coraux et règles strictes d’amarrage autour de Koh Rang',
          location: 'Parc national de Mu Ko Chang',
          byline: 'Rédaction environnement & voyages',
          paragraphs: [
            'Avec des bateaux d’excursion remplis à ras bord en haute saison, la responsabilité envers les récifs coralliens fragiles autour de Koh Rang et Koh Yak grandit d’autant dans le parc national marin de Mu Ko Chang. Les rangers ont donc intensifié leurs patrouilles maritimes quotidiennes à l’approche de Noël afin de faire respecter strictement les règles d’amarrage. Aucun capitaine n’est plus autorisé à jeter l’ancre sur les bancs de corail ; tous doivent impérativement s’amarrer aux bouées dédiées, entretenues régulièrement par les plongeurs du parc. Les agents veillent également à bannir plastiques à usage unique, glacières en polystyrène et crèmes solaires nocives pour le corail des baies protégées.',
            'Les centres de plongée et de snorkeling de Koh Chang approuvent pleinement ces contrôles, sachant que des récifs intacts peuplés de poissons-clowns, poissons-perroquets et tortues marines forment la vraie richesse de l’île. Avant même de quitter l’embarcadère de Bang Bao, les passagers sont aimablement invités à garder leurs distances avec les coraux et à ne pas nourrir les poissons avec du pain de mie — même si quelques habitants du récif semblent garder la mémoire d’anciens buffets gratuits. La visibilité sous-marine cristalline de la mi-décembre récompense déjà les défenseurs de la nature par des tableaux féeriques.',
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
      subtitle: 'Côte d’Andaman, afflux à l’aéroport, justice et protection marine',
      editionPage: 'Page 7',
      weather: {
        regionKey: 'phuket',
        regionName: 'Phuket & Côte d’Andaman',
        currentC: 32,
        summary:
          'Saison sèche de rêve sur la côte ouest abritée : plein soleil, pluies quasi absentes et mer calme pour les croisières en baie de Phang Nga.',
        days: [
          { dayLabel: 'Mer 16/12', conditionKey: 'sun', conditionText: 'Clair, ensoleillé & mer calme', highC: 32, lowC: 24, rainPct: 10 },
          { dayLabel: 'Jeu 17/12', conditionKey: 'sun', conditionText: 'Idéal plage et navigation', highC: 32, lowC: 24, rainPct: 10 },
          { dayLabel: 'Ven 18/12', conditionKey: 'partly-cloudy', conditionText: 'Ensoleillé, rares nuages', highC: 32, lowC: 25, rainPct: 15 },
        ],
      },
      articles: [
        {
          id: 'phk-1',
          kicker: 'Hommage royal & Vague de voyageurs',
          headline: 'Recueillement à Wat Chalong — tandis que l’aéroport de Phuket se prépare à accueillir 628 000 passagers',
          subheadline:
            'Le gouverneur Chotinarin Kerdsom préside la cérémonie au grand temple avant le grand rush aérien de Noël et du Nouvel An',
          location: 'Phuket',
          byline: 'De notre rédaction de Phuket',
          spanTwoColumns: true,
          photoSlotId: 'photo_phuket_traffic',
          photoCaption: 'Recueillement dans la cour de Wat Chalong : les habitants déposent des fleurs de bois de santal.',
          pullQuote:
            '« Entre le 25 décembre et le 3 janvier, l’aéroport de Phuket attend près de 3 800 vols — une vague festive gigantesque s’annonce. »',
          paragraphs: [
            'En ce jour férié national exceptionnel, la plus grande île balnéaire de Thaïlande a montré à la fois sa gravité et son sens de l’organisation. Comme le rapporte The Phuket News, des milliers d’habitants vêtus de noir se sont rassemblés au temple historique Wat Chaiyathararam — plus connu sous le nom de Wat Chalong — où le gouverneur Chotinarin Kerdsom a présidé la cérémonie de dépôt de fleurs de bois de santal en hommage à la Reine Mère Sirikit. Des rites parallèles se sont déroulés à Wat Manik dans le district de Thalang et à Wat Kathu, appuyés par des navettes gratuites au départ de Saphan Hin afin d’épargner aux fidèles les bouchons insulaires.',
            'À peine ce mercredi solennel refermé, les responsables des transports et du tourisme se tournent déjà vers les journées les plus intenses de l’année. Selon The Thaiger, l’aéroport international de Phuket se prépare à une déferlante sans précédent : rien que sur les dix jours du 25 décembre au 3 janvier, plus de 628 000 passagers et près de 3 800 mouvements d’avions sont attendus. Guichets d’immigration supplémentaires, effectifs de sécurité renforcés et régulation serrée des taxis doivent éviter que la magie des vacances ne s’essouffle dès le tapis à bagages. Mieux vaudra tout de même suivre le conseil avisé de la direction aéroportuaire et prévoir une bonne heure de marge pour les célèbres embouteillages de l’île.',
          ],
        },
        {
          id: 'phk-2',
          kicker: 'Indignation virale',
          headline: 'Scooters de location dans les vagues de Patong : la vidéo de trois touristes provoque un tollé',
          location: 'Patong / Phuket',
          byline: 'Rédaction locale Phuket',
          paragraphs: [
            'On se demande parfois si certains vacanciers n’oublient pas leur bon sens dans le coffre à bagages de l’avion en même temps que leur manteau d’hiver. Comme le rapporte The Thaiger, une vidéo fraîchement tournée à Patong a provoqué une vague d’indignation dans tout le pays sur les réseaux sociaux. On y voit trois touristes étrangers rouler tranquillement en scooters de location sur le sable bondé de Patong Beach, avant même de s’engager directement dans les vagues peu profondes. Au milieu des enfants qui jouent, des baigneurs et des transats, cette équipée motorisée en eau salée avait tout d’une imprudence dangereuse, filmée avec stupéfaction par de nombreux témoins.',
            'Habitants, vacanciers et chauffeurs de taxi locaux ont aussitôt réclamé des contrôles plus fermes et de lourdes amendes de la part de la police de Patong. Outre le danger évident pour les piétons, les défenseurs de l’environnement rappellent que résidus d’huile et d’essence n’ont rien à faire sur une plage publique. Les loueurs de scooters n’ont guère dû apprécier le spectacle non plus, l’eau salée tiède de la mer d’Andaman ne figurant sur aucune notice d’entretien pour disques de frein ou allumage électronique. La mairie promet une signalisation plus visible aux accès de plage, et la police rappelle que le sable reste réservé aux piétons : pour se mouiller, mieux vaut choisir le maillot de bain que le scooter automatique.',
          ],
        },
        {
          id: 'phk-3',
          kicker: 'Criminalité financière',
          headline: 'Escroquerie de 200 millions de bahts : une femme d’affaires recherchée arrêtée dans un hôtel de luxe à Cherng Talay',
          location: 'Thalang / Phuket',
          byline: 'Rédaction judiciaire Sud',
          paragraphs: [
            'Un séjour reposant face à la mer s’est brusquement interrompu pour une femme d’affaires thaïlandaise de 43 ans lorsque des enquêteurs, plutôt que le service d’étage, ont frappé à sa porte. Comme le rapportent The Phuket News et The Thaiger, des agents de la police provinciale et judiciaire ont localisé et interpellé la fugitive dans un établissement balnéaire de grand standing à Cherng Talay, dans le district de Thalang. Elle faisait l’objet de pas moins de dix mandats d’arrêt en suspens pour fraude, chèques sans provision et faux en écriture, pour un préjudice total estimé à plus de 200 millions de bahts.',
            'La suspecte avait manifestement parié sur l’effervescence internationale de la côte ouest de Phuket pour se fondre dans le décor — un calcul de plus en plus risqué à l’ère des croisements automatisés des registres hôteliers. Transférée aux autorités judiciaires compétentes après son arrestation, elle devra répondre de ses actes devant les tribunaux. La police souligne que le contrôle rigoureux des enregistrements hôteliers renforce non seulement la sécurité des visiteurs, mais permet aussi de neutraliser des délinquants financiers recherchés à l’échelle nationale. Même la plus belle vue sur l’océan ne protège pas d’une convocation au tribunal.',
          ],
        },
        {
          id: 'phk-4',
          kicker: 'Enquêtes & Drames',
          headline: 'Enquête judiciaire à Chalong, conclusion sur le décès d’un yacht et noyade tragique aux îles Similan',
          location: 'Phuket / Phang Nga',
          byline: 'Rédaction police Andaman',
          paragraphs: [
            'Les autorités de Phuket et de la province voisine de Phang Nga traitent actuellement avec rigueur trois décès très différents de ressortissants étrangers. Selon The Phuket News et Thai Examiner, une enquête judiciaire formelle a été ouverte sur le décès de la ressortissante russe Ekaterina Istomina, 32 ans, survenu dans une cellule du poste de police de Chalong. Les premières images de vidéosurveillance évoquent un comportement inhabituel et une chute depuis les barreaux sans indice d’intervention extérieure, l’autopsie à l’hôpital Vachira devant établir les conclusions définitives. Dans la baie de Chalong, les médecins légistes ont par ailleurs élucidé la mort du comptable italien Alberto Rosa, 61 ans, retrouvé sans vie sur son yacht : il a succombé à une cause naturelle liée à un trouble cardiaque durant son sommeil.',
            'Une vive émotion entoure également un accident mortel survenu mardi lors d’une excursion à la journée aux célèbres îles Similan, où un touriste chinois de 20 ans s’est noyé en nageant en mer ouverte. Malgré des manœuvres de réanimation immédiates à bord d’un bateau du parc national, les médecins du Khao Lak Medical Center n’ont pu que constater son décès. Autorités maritimes et voyagistes réitèrent leur appel pressant à porter systématiquement le gilet de sauvetage et à ne jamais sous-estimer courants et fatigue en pleine mer, même sous un ciel de carte postale.',
          ],
        },
        {
          id: 'phk-5',
          kicker: 'Environnement & Diplomatie',
          headline: 'Des centaines de récifs artificiels en mer d’Andaman — et coopération renforcée entre Phuket et l’Indonésie',
          location: 'Phuket',
          byline: 'Rédaction régions & environnement',
          paragraphs: [
            'Loin des bouchons et des faits divers, Phuket livre deux nouvelles résolument tournées vers l’avenir durable de l’île. Comme le rapporte Wochenblitz, autorités locales et protecteurs des océans accélèrent la restauration des écosystèmes marins côtiers en immergeant des centaines de structures de récifs artificiels. Ces modules soigneusement positionnés offrent rapidement de nouveaux habitats aux jeunes coraux, poissons et crustacés, tout en soulageant la pression touristique sur les sites de plongée naturels les plus fréquentés. Dans les années à venir, plongeurs et amateurs de palmes-masque-tuba y découvriront de nouveaux jardins sous-marins foisonnants.',
            'Sur le plan diplomatique, le gouverneur de Phuket Chotinarin Kerdsom a reçu mardi le consul général d’Indonésie Winardi Hanafi Lucky pour une séance de travail approfondie, selon The Thaiger. Les deux parties ont convenu de renforcer leurs échanges en matière de tourisme durable de qualité, de culture et d’éducation, en misant sur des liaisons aériennes directes et des promotions conjointes entre deux destinations phares d’Asie du Sud-Est. Forte du beau lancement de la haute saison autour du 40e Patong Festival, Phuket aborde la nouvelle année avec une confiance affirmée.',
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
      subtitle: 'Nord de la Thaïlande, hauts plateaux, écologie et fraîcheur hivernale',
      editionPage: 'Page 8',
      weather: {
        regionKey: 'chiang-mai',
        regionName: 'Chiang Mai & Nord de la Thaïlande',
        currentC: 27,
        summary:
          'Superbe saison fraîche avec brumes matinales dans les vallées et 14 à 16 °C au lever du jour ; air nettement hivernal sur les sommets.',
        days: [
          { dayLabel: 'Mer 16/12', conditionKey: 'cool-clear', conditionText: 'Brume matinale, clair & doux', highC: 29, lowC: 15, rainPct: 5 },
          { dayLabel: 'Jeu 17/12', conditionKey: 'cool-clear', conditionText: '14 °C à l’aube, grand soleil', highC: 28, lowC: 14, rainPct: 5 },
          { dayLabel: 'Ven 18/12', conditionKey: 'sun', conditionText: 'Ciel limpide & air sec', highC: 29, lowC: 15, rainPct: 5 },
        ],
      },
      articles: [
        {
          id: 'cm-1',
          kicker: 'Hommage émouvant dans le Nord',
          headline: '650 représentants de sept peuples des montagnes rendent un dernier hommage à la « Mère du pays » à Chiang Mai',
          subheadline:
            'Vêtus de costumes finement brodés, Akha, Karen, Lahu, Lisu, Shan, Kachin et Pa-O ont financé eux-mêmes leur descente vers la cérémonie',
          location: 'Chiang Mai',
          byline: 'De notre rédaction Nord-Thaïlande',
          spanTwoColumns: true,
          photoSlotId: 'photo_cm_doitung',
          photoCaption: 'Profonde attache dans les hautes terres : sept ethnies du Nord déposent des fleurs de santal à Chiang Mai.',
          pullQuote:
            '« À leurs propres frais, 650 habitants sont descendus des villages reculés des montagnes pour remercier celle qui n’a jamais oublié leur terre. »',
          paragraphs: [
            'L’une des images les plus bouleversantes de ce jour férié historique n’est pas née qu’à Bangkok, mais loin au nord, au pied des montagnes de Chiang Mai. Comme le rapportent The Nation et Chiang Mai Citylife, près de 650 représentants de sept minorités ethniques des hautes terres se sont réunis au Chiang Mai International Exhibition and Convention Centre. Parmi eux figuraient des membres des communautés Akha, Shan, Lahu, Kachin, Karen, Lisu et Pa-O, venus déposer ensemble des fleurs de bois de santal en mémoire de la Reine Mère Sirikit. Beaucoup d’aînés et de familles ont assumé intégralement le coût du long trajet depuis leurs villages isolés, revêtant avec fierté leurs costumes tissés et brodés à la main en signe de respect suprême.',
            'Pour les populations montagnardes, la Reine Mère Sirikit fut pendant des décennies bien davantage qu’une souveraine lointaine dans la capitale. Par ses innombrables visites sur les sommets, le développement d’artisanats durables et son engagement pour l’éducation et la nature, elle a gagné le surnom affectueux de « Mère du pays ». De nombreuses familles rappelaient en marge de la cérémonie que les projets royaux avaient ouvert à leurs villages des revenus stables bien au-delà de la pauvreté d’autrefois. En amont de la semaine de deuil, bénévoles, élèves et villages de la province de Chiang Mai avaient confectionné à la main environ 1,1 million de fleurs de bois de santal. Dans l’air frais de décembre, au tintement discret des parures d’argent, le centre des congrès a offert un moment inoubliable de communion du Nord.',
          ],
        },
        {
          id: 'cm-2',
          kicker: 'Écologie transfrontalière',
          headline: 'Rivières polluées venues du Myanmar : un député propose de financer des stations d’épuration via le fonds Mékong',
          location: 'Chiang Mai / Bangkok',
          byline: 'Rédaction environnement & politique',
          paragraphs: [
            'L’inquiétude face à la contamination aux métaux lourds et produits chimiques des rivières du nord thaïlandais issues de zones minières frontalières débouche enfin sur une proposition de financement concrète au Parlement. Comme l’indique Thai PBS World, le député de Chiang Mai Phattarapong Leelaphat (People’s Party), président de la commission parlementaire sur la prévention des catastrophes, propose de mobiliser le Lancang-Mekong Cooperation Special Fund. Il presse les autorités de ne plus repousser les solutions transfrontalières : ce fonds régional permettrait de construire des installations d’épuration conformes près des mines de terres rares et de minerais dans l’État Shan voisin, au Myanmar, afin de capter les rejets toxiques à la source après des mois d’alertes des riverains.',
            'Jusqu’ici, autorités et communes de Chiang Mai et Chiang Rai se sentaient souvent impuissantes face à un problème qui ignore les frontières — les lois thaïlandaises s’arrêtent au poste-frontière, alors que l’eau polluée n’a manifestement pas besoin de passeport. Associations écologistes et agriculteurs du Nord saluent cette initiative pragmatique, tout en soulignant qu’une pression diplomatique soutenue sur les pays voisins reste indispensable. Les régies locales d’eau demandent en parallèle des analyses de laboratoire ininterrompues et des alertes précoces fiables. Si le fonds Mékong finance réellement de l’eau propre plutôt que des brochures de sommet, ce sera une avancée majeure pour tout le Nord.',
          ],
        },
        {
          id: 'cm-3',
          kicker: 'Immigration & Droit des affaires',
          headline: 'Descente dans le quartier de Hai Ya : la police démantèle un réseau de prête-noms à trois millions de bahts',
          location: 'Chiang Mai',
          byline: 'Rédaction locale Chiang Mai',
          paragraphs: [
            'Les îles balnéaires du Sud ne sont pas les seules concernées : dans la capitale culturelle du Nord aussi, les enquêteurs passent les montages d’entreprises étrangères au peigne fin. Comme le rapporte The Thaiger, la police de l’immigration de Chiang Mai a annoncé l’arrestation de six ressortissants birmans à la suite d’un raid ciblé dans le quartier central de Hai Ya. Les policiers ont démantelé un réseau illégal à prête-noms exploitant un hôtel, une agence de voyages et un restaurant qui auraient généré plus de trois millions de bahts de chiffre d’affaires en dix mois seulement. Cette opération prolonge une série de perquisitions récentes contre des plateformes étrangères de location immobilière sans licence à Doi Saket et San Sai.',
            'Ce durcissement répond aux plaintes persistantes d’hôteliers et restaurateurs locaux pénalisés par une concurrence à bas prix échappant aux taxes et autorisations légales. Les autorités examinent désormais comptes bancaires, baux et éventuels actionnaires thaïlandais de paille rémunérés à la commission. Les conseillers juridiques de Chiang Mai mettent fermement en garde les investisseurs étrangers contre les formules douteuses de création « clé en main ». Pour bâtir durablement dans le Nord, une comptabilité limpide et un vrai avocat coûtent toujours moins cher qu’une visite imprévue de l’immigration.',
          ],
        },
        {
          id: 'cm-4',
          kicker: 'Frontières & Cybercriminalité',
          headline: 'Rapatriement via Chiang Rai : 27 Thaïlandais libérés des centres d’arnaques en ligne au Laos',
          location: 'Chiang Rai / Nord-Thaïlande',
          byline: 'Rédaction régionale Nord',
          paragraphs: [
            'Les forces de sécurité thaïlandaises de l’extrême nord ont enregistré un succès concret dans la lutte transfrontalière contre les réseaux d’escroquerie par centres d’appels. Comme l’annonce Khaosod English, les enquêteurs de la province de Chiang Rai ont pris en charge 27 ressortissants thaïlandais rapatriés après des opérations coordonnées contre des complexes frauduleux sur la rive laotienne du Mékong. Dès leur passage de frontière, tous ont suivi un protocole d’évaluation mené par la police et les services sociaux pour distinguer avec rigueur les véritables victimes de traite humaine des complices volontaires. Pour nombre de familles restées au pays, ce retour met fin à des mois d’angoisse sans nouvelles fiables.',
            'Les syndicats criminels du Triangle d’Or continuent d’appâter des recrues avec de fausses offres d’emplois de bureau bien payés à l’étranger avant de confisquer leurs passeports et de les contraindre à la fraude en ligne. Police et travailleurs sociaux exploitent désormais les témoignages pour démanteler commanditaires, recruteurs et comptes bancaires blanchisseurs en Thaïlande. Parallèlement, les campagnes de prévention battent leur plein dans les écoles et villages du Nord pour dissuader les jeunes face aux salaires miraculeux promis sur les messageries. Chaque personne libérée est une victoire, même si le combat contre ces usines numériques s’annonce long.',
          ],
        },
        {
          id: 'cm-5',
          kicker: 'Charme hivernal du Nord',
          headline: '14 degrés au petit matin, brume sur le Doi Inthanon : Chiang Mai sort les pulls et bonnets',
          location: 'Chiang Mai',
          byline: 'Chronique du Nord',
          paragraphs: [
            'Pendant qu’à Bangkok l’on cherche encore l’entrée climatisée du centre commercial le plus proche par 35 degrés l’après-midi, Chiang Mai savoure à la mi-décembre sa saison préférée. Selon le Département météorologique (TMD), les températures matinales descendront ces prochains jours entre 14 et 16 degrés Celsius, drapant les vallées d’une brume pittoresque tandis qu’un vent franchement vif accueille les lève-tôt au sommet du Doi Inthanon. Pour les habitants, c’est le signal officiel pour arborer fièrement bonnets en laine, écharpes et doudounes matelassées — un spectacle attendrissant qui fait sourire les visiteurs aguerris venus de Hambourg ou de Zurich. Même certains chiens de quartier dans les ruelles de la vieille ville arborent désormais de petits pulls colorés.',
            'Après l’affluence enthousiaste pour la pluie d’étoiles filantes des Géminides à Chiang Dao, belvédères, torréfacteurs artisanaux et marchés de nuit de la vieille ville se remplissent de voyageurs détendus. En journée, le mercure grimpe vers un agréable et sec 28 à 29 degrés, parfait pour flâner entre les temples sans suffoquer. Les propriétaires de cafés de spécialité autour de Nimmanhaemin constatent une ruée sur les cafés filtres brûlants au détriment des habituels gobelets glacés géants. La Rose du Nord profite encore de quelques semaines d’air limpide — autant en inspirer profondément dès l’aurore.',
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
      subtitle: 'Nord-Est : découverte archéologique, Expo horticole, sécurité routière et société',
      editionPage: 'Page 9',
      weather: {
        regionKey: 'isaan',
        regionName: 'Isaan (Korat / Udon / Khon Kaen)',
        currentC: 30,
        summary:
          'Temps frais, sec et agréablement ventilé avec légère brume matinale ; l’air sec dans le haut Isaan invite à surveiller les poussières locales.',
        days: [
          { dayLabel: 'Mer 16/12', conditionKey: 'cool-clear', conditionText: 'Matinée fraîche, soleil', highC: 31, lowC: 19, rainPct: 5 },
          { dayLabel: 'Jeu 17/12', conditionKey: 'cool-clear', conditionText: 'Sec & brise légère', highC: 31, lowC: 18, rainPct: 5 },
          { dayLabel: 'Ven 18/12', conditionKey: 'sun', conditionText: 'Clair et agréablement doux', highC: 32, lowC: 18, rainPct: 5 },
        ],
      },
      articles: [
        {
          id: 'isa-1',
          kicker: 'Sensation archéologique à Korat',
          headline: 'Un trésor khmer vieux de 900 ans mis au jour : sculpture de style Baphuon exhumée à Ku Prasat Hin Sai',
          subheadline:
            'Le Fine Arts Department laisse le chantier de fouilles de Mueang Nakhon Ratchasima ouvert aux curieux jusqu’à fin décembre',
          location: 'Nakhon Ratchasima (Korat)',
          byline: 'De notre correspondant en Isaan',
          spanTwoColumns: true,
          photoSlotId: 'photo_isaan_expo',
          photoCaption: 'Découverte séculaire en grès à Korat : les fouilles de Ku Prasat Hin Sai fascinent les passionnés d’histoire.',
          pullQuote:
            '« Les plis finement ciselés du drapé de la statue féminine en grès renvoient sans équivoque à l’âge d’or khmer du XIe siècle. »',
          paragraphs: [
            'En plein cœur historique de l’Isaan, des archéologues viennent d’ouvrir à la veille de la nouvelle année une fenêtre spectaculaire sur le XIe siècle. Comme le rapportent le Bangkok Post et Khaosod English, le 10e bureau régional du Fine Arts Department a annoncé une découverte majeure sur le site ancien de Ku Prasat Hin Sai (Bu Tham), dans le district de Mueang Nakhon Ratchasima. Lors des fouilles de décembre, les spécialistes ont dégagé un piédestal en grès endommagé destiné à une effigie sacrée ainsi qu’une sculpture féminine en grès d’une finesse exceptionnelle. Ses plis vestimentaires caractéristiques l’inscrivent selon les experts dans la célèbre époque Baphuon de la civilisation khmère, témoignant de plus de 900 ans d’histoire culturelle dans le Nord-Est thaïlandais.',
            'Outre la statue, des coups de pinceau minutieux ont mis au jour de délicats tessons de céramique glaçurée ancienne, provenant de fours historiques de la province voisine de Buriram et attestant d’anciens réseaux commerciaux régionaux. Plutôt que de refermer immédiatement le site au public, les autorités locales ont pris une belle décision citoyenne : la zone de fouilles reste accessible aux visiteurs jusqu’à fin décembre afin que riverains, scolaires et voyageurs observent le travail archéologique au plus près. Pour Nakhon Ratchasima, c’est non seulement une aubaine scientifique, mais aussi la preuve charmante que bien des chapitres d’Asie du Sud-Est sommeillent encore sous les champs de l’Isaan.',
          ],
        },
        {
          id: 'isa-2',
          kicker: 'Exposition internationale à Udon Thani',
          headline: 'Horticultural Expo 2026 : budget renforcé pour l’ombre, les navettes et les standards AIPH',
          location: 'Udon Thani',
          byline: 'Rédaction économie & régions',
          paragraphs: [
            'La grande International Horticultural Expo 2026, installée dans la zone humide de Nong Dae à Udon Thani, se trouve au milieu de ses 134 jours d’ouverture jusqu’en mars 2027 — et reçoit un bel élan pour la suite de la saison hivernale. Comme le rapportent The Nation et ASEAN NOW, le ministère de l’Agriculture et les autorités locales répondent à la vive affluence par des améliorations ciblées et des crédits additionnels. Durant les premières semaines, plusieurs visiteurs avaient signalé un soleil de midi mordant, des allées peu ombragées et des engorgements de flux. Bonne surprise : loin de balayer ces critiques sous le tapis floral, les organisateurs ont rapidement installé des zones de repos ombragées, une signalétique clarifiée, des navettes plus fréquentes et de nouveaux points d’eau potable.',
            'Ce complément budgétaire doit également garantir que tous les pavillons botaniques répondent impeccablement aux normes strictes de l’Association internationale des producteurs horticoles (AIPH) sur toute la durée de l’événement. En ces semaines fraîches de décembre, lorsqu’une brise du nord-est de vingt degrés effleure les étangs le matin, orchidées et jardins aquatiques dévoilent tout leur éclat. Hôtels, restaurants et cafés d’Udon Thani ressentent déjà nettement les retombées économiques. Pour profiter sereinement des jardins, mieux vaut tout de même emporter un chapeau et arriver dès l’ouverture matinale avant l’affluence de midi.',
          ],
        },
        {
          id: 'isa-3',
          kicker: 'Sécurité routière avant le Nouvel An',
          headline: 'Après l’accident mortel de car à Khon Kaen : contrôles renforcés des freins sur Mittraphap Road',
          location: 'Khon Kaen',
          byline: 'Rédaction transports Isaan',
          paragraphs: [
            'Au lendemain du tragique accident d’autocar sur Mittraphap Road dans le district de Ban Haet, la consternation demeure profonde parmi les policiers et voyageurs du Nord-Est. Comme le rapportent The Thaiger et le Bangkok Post à la suite du drame de mardi — où un car de ligne en route vers Bangkok, victime d’une défaillance présumée de freins, a percuté un contrôle routier et tué l’officier Pol. Lt. Chettha Khoemkhan — les autorités des transports serrent nettement la vis. Si la trentaine de passagers s’en est miraculeusement sortie indemne, la tragédie braque un projecteur impitoyable sur l’état mécanique des flottes longue distance à la veille du grand exode du Nouvel An.',
            'Dans les grandes gares routières de Khon Kaen, Korat et Udon Thani, le Land Transport Department a annoncé des inspections durcies des systèmes de freinage, des pneus, des limiteurs GPS et des temps de repos des chauffeurs. Entre Noël et le 2 janvier, le trafic sur Mittraphap Road se multiplie traditionnellement lorsque des centaines de milliers de travailleurs quittent Bangkok pour retrouver leurs villages en Isaan. Collègues et citoyens ont rendu aujourd’hui un hommage silencieux à l’inspecteur tombé en service. Tous s’accordent sur une évidence : aucun horaire au monde ne vaut plus qu’un freinage en parfait état.',
          ],
        },
        {
          id: 'isa-4',
          kicker: 'Santé & Qualité de l’air',
          headline: 'Brise sèche d’hiver, poussières en hausse : le ministère de la Santé alerte le haut Isaan sur les PM2.5',
          location: 'Khon Kaen / Udon Thani',
          byline: 'Rédaction environnement Nord-Est',
          paragraphs: [
            'Le temps frais et sec de la mi-décembre en Isaan fait le bonheur des sorties vélo matinales et des soirées autour d’un poulet grillé, mais s’accompagne d’un revers moins réjouissant. Comme le rapporte Khaosod English, le ministère thaïlandais de la Santé publique a diffusé des recommandations de prudence à l’échelle nationale visant expressément plusieurs provinces du haut Isaan, dont Khon Kaen et Udon Thani. Les inversions thermiques et l’absence de pluie retiennent les particules fines PM2.5 près du sol, troublant périodiquement l’atmosphère.',
            'Aînés, enfants et personnes asthmatiques ou cardiaques sont instamment invités à consulter les relevés horaires via l’application officielle Air4Thai et à limiter les efforts soutenus en plein air en cas de pic. Parallèlement, les gouverneurs du Nord-Est rappellent aux exploitants agricoles l’interdiction stricte du brûlage illégal de la canne à sucre et des chaumes, qui aggrave chaque hiver la pollution. De plus en plus de communes misent heureusement sur l’aide mécanique à la récolte et des primes de rachat des feuilles non brûlées — un petit pas essentiel. D’ici une solution définitive, jeter un œil au capteur d’air le matin devient presque aussi réflexe en Isaan que regarder le thermomètre.',
          ],
        },
        {
          id: 'isa-5',
          kicker: 'Société & Mise en garde',
          headline: 'Pavillons de recueillement à Thung Si Mueang — et sévère alerte après un piège à l’emploi à Buriram',
          location: 'Udon Thani / Buriram',
          byline: 'Rédaction société',
          paragraphs: [
            'Un silence respectueux régnait ce mercredi au parc central Thung Si Mueang d’Udon Thani, où de nombreux habitants ont rejoint les pavillons commémoratifs soigneusement aménagés. À l’occasion du jour férié national, les citoyens vêtus de noir ont déposé des fleurs de bois de santal en mémoire de la Reine Mère Sirikit. À Korat, Khon Kaen, Buriram et Ubon Ratchathani également, familles, élèves et chefs de village se sont réunis lors de cérémonies dignes illustrant la forte cohésion du Nord-Est. La journée a permis à beaucoup de suspendre un instant la pression économique quotidienne pour se recentrer sur la solidarité.',
            'Combien cette vigilance collective reste vitale, un récit bouleversant du Bangkok Post venu de la province de Buriram est venu le rappeler le jour même. Un homme de 54 ans originaire d’un village du Nord-Est avait été attiré en Russie par une connaissance sous le faux prétexte d’un travail agricole en Australie ; au lieu de la ferme promise, il s’est retrouvé engagé comme mercenaire dans la guerre en Ukraine, où il a perdu la vie. Le ministère des Affaires étrangères et les responsables locaux ont renouvelé aujourd’hui leurs avertissements les plus fermes contre les intermédiaires douteux promettant des salaires mirobolants sur les réseaux sociaux. Toute offre d’emploi à l’étranger doit impérativement être vérifiée gratuitement auprès des bureaux officiels du travail avant d’acheter le moindre billet d’avion.',
          ],
        },
      ],
    },
  ],
};
