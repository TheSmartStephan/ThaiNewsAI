import type { NewspaperEdition } from '../types';

export const EDITION_FR: NewspaperEdition = {
  lang: 'fr',
  metaTitle: 'THAILAND AKTUELL — Édition n° 6 · Jeudi 17 décembre 2026',
  metaDescription:
    'THAILAND AKTUELL, édition n° 6 du 17 décembre 2026 — Rédacteur en chef : Stephan Schmidt. Quotidien numérique indépendant pour la Thaïlande.',
  ui: {
    mastheadTitle: 'THAILAND AKTUELL',
    mastheadSubtitle: 'QUOTIDIEN NUMÉRIQUE INDÉPENDANT POUR LE ROYAUME',
    issueLine: 'Édition n° 6 · 1re année',
    editorInChiefLine: 'Rédacteur en chef : Stephan Schmidt',
    dateLine: 'Jeudi 17 décembre 2026 · Bangkok / Hanovre',
    regionsBar: 'NATIONAL · BANGKOK · PATTAYA · KOH SAMUI · KOH CHANG · PHUKET · CHIANG MAI · ISAAN',
    languageBarLabel: 'Langue de l’édition',
    printPdfButton: 'Imprimer / PDF',
    exportHtmlButton: 'Enregistrer HTML',
    exportAllButton: 'Les 7 éditions HTML',
    marketsHeading: 'Bourse, Devises & Matières premières',
    marketsSubheading: 'Cours indicatifs Bangkok · 17/12/2026 (SET, BOT, GTA, EPPO)',
    stockSectionLabel: 'Bourse de Thaïlande',
    fxSectionLabel: 'Taux de change (Baht)',
    commoditiesSectionLabel: 'Or & Pétrole brut',
    fuelSectionLabel: 'Carburants (Bangkok)',
    frontWeatherHeading: 'Météo en Thaïlande',
    frontWeatherSubheading: 'Aperçu des régions classiques · 17–19 décembre 2026',
    forecastLabel: 'Prévisions sur 3 jours',
    cartoonHeading: 'Dessin du jour',
    cartoonTitle: '« Vague de froid à 23 degrés » — Le paradoxe hivernal de Bangkok',
    cartoonCaption:
      'Dès que le thermomètre glisse sous les 24 °C le long du Chao Phraya, les doudounes et bonnets sortent des placards — pendant que le touriste européen en chemise hawaïenne réclame d’urgence un autre café glacé.',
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
    videoPlaceholderDesc: 'Ajoutez une URL YouTube, Vimeo ou MP4 pour intégrer la vidéo du jour à l’édition n° 6.',
    videoCaption: 'Éclairage vidéo de la rédaction sur le retour des Reliques Royales et l’actualité du Royaume.',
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
    editionsLinkedNote: 'Édition n° 6 · Pages HTML reliées : de.html · th.html · en.html · ru.html · zh.html · fr.html · es.html',
  },
  frontWeatherCities: [
    { city: 'Bangkok', highC: 34, lowC: 25, conditionKey: 'partly-cloudy', conditionText: 'Chaud, brumeux, averse en soirée' },
    { city: 'Pattaya', highC: 32, lowC: 24, conditionKey: 'partly-cloudy', conditionText: 'Beau et chaud, brise marine' },
    { city: 'Phuket', highC: 32, lowC: 25, conditionKey: 'sun', conditionText: 'Grand soleil, mer d’Andaman calme' },
    { city: 'Koh Samui', highC: 30, lowC: 24, conditionKey: 'rain', conditionText: 'Averses passagères, vagues 1–2 m' },
    { city: 'Koh Chang', highC: 31, lowC: 24, conditionKey: 'sun', conditionText: 'Ensoleillé, brève ondée côtière' },
    { city: 'Chiang Mai', highC: 30, lowC: 16, conditionKey: 'cool-clear', conditionText: 'Brume matinale, frais 16 °C' },
    { city: 'Isaan (Korat)', highC: 33, lowC: 20, conditionKey: 'cool-clear', conditionText: 'Venté, front froid en approche' },
  ],
  rubrics: [
    // =========================================================================
    // 1. THAÏLANDE NATIONALE
    // =========================================================================
    {
      id: 'ueberregional',
      title: 'THAÏLANDE NATIONALE',
      subtitle: 'Famille royale, politique nationale, économie et grands débats du Royaume',
      editionPage: 'Pages 1–2',
      includeVideoPlaceholder: true,
      weather: {
        regionKey: 'national',
        regionName: 'Tendance nationale (TMD)',
        currentC: 32,
        summary:
          'Le Département météorologique thaïlandais (TMD) prévoit un temps chaud et légèrement brumeux dans les plaines centrales avec des averses éparses dans le golfe, avant l’arrivée d’une nette vague de fraîcheur dès le 20 décembre.',
        days: [
          { dayLabel: 'Jeu 17/12', conditionKey: 'partly-cloudy', conditionText: 'Chaud, averses isolées', highC: 34, lowC: 16, rainPct: 20 },
          { dayLabel: 'Ven 18/12', conditionKey: 'partly-cloudy', conditionText: 'Brume, ondées au golfe', highC: 34, lowC: 16, rainPct: 20 },
          { dayLabel: 'Sam 19/12', conditionKey: 'cool-clear', conditionText: 'Brise fraîche en approche', highC: 32, lowC: 15, rainPct: 15 },
        ],
      },
      articles: [
        {
          id: 'nat-1',
          kicker: 'Cérémonies royales',
          headline: 'Les Reliques Royales regagnent le Grand Palais — Le crématorium ouvrira au public le 20 décembre',
          subheadline:
            'Lors d’une procession solennelle de 38 minutes, le roi Maha Vajiralongkorn et la reine Suthida escortent les Reliques et Cendres de la Reine Mère Sirikit depuis Sanam Luang',
          location: 'Bangkok',
          byline: 'De notre rédaction politique',
          spanTwoColumns: true,
          photoSlotId: 'photo_nat_cremation',
          photoCaption: 'Procession solennelle ramenant les Reliques Royales de Sanam Luang jusqu’au Grand Palais.',
          pullQuote:
            '« Jusqu’à Stockholm, les cloches de l’église de Riddarholmen ont sonné une heure entière en hommage à la Reine Mère. »',
          paragraphs: [
            'En ce jeudi matin 17 décembre 2026, la Thaïlande a franchi une nouvelle étape profondément sacrée des cinq journées de funérailles royales dédiées à Sa Majesté la Reine Mère Sirikit. Au lendemain de la crémation royale historique de mercredi, Sa Majesté le roi Maha Vajiralongkorn et la reine Suthida sont revenus au crématorium doré de Sanam Luang pour accomplir les rites matinaux de recueil des reliques. Comme le rapportent Nation Thailand et les agences internationales, le souverain a recueilli les reliques osseuses parmi les cendres, les a baignées d’eau lustrale parfumée puis les a déposées dans des urnes d’or serties de diamants, aux côtés d’un reliquaire doré destiné aux cendres royales. Le couple royal et les membres de la famille ont ensuite conduit une procession majestueuse de 38 minutes ramenant les urnes jusqu’aux salles du Grand Palais sous un ciel clair de décembre.',
            'Une nouvelle fois, des milliers de citoyens vêtus de noir se sont tenus dans un silence recueilli le long des avenues bouclées, s’inclinant avec respect devant un cérémonial pluriséculaire. Les marques de sympathie venues de l’étranger ont afflué bien au-delà de la cérémonie principale de mercredi. Le président chinois Xi Jinping a dépêché l’envoyée spéciale Shen Yiqin pour représenter Pékin à Bangkok, tandis que le président israélien Isaac Herzog a signé le registre de condoléances à l’ambassade royale de Thaïlande à Tel-Aviv. L’un des gestes les plus émouvants est venu d’Europe du Nord, où l’église historique de Riddarholmen à Stockholm a fait tinter ses cloches pendant une heure entière en mémoire de la souveraine disparue.',
            'Les autorités ont également annoncé une nouvelle attendue aussi bien par les Thaïlandais que par les visiteurs étrangers désireux d’admirer le chef-d’œuvre architectural érigé pour l’occasion. À compter du dimanche 20 décembre, l’impressionnant complexe du crématorium royal de Sanam Luang ouvrira ses portes au grand public. Des maîtres artisans, sculpteurs et architectes ont consacré des mois à bâtir ce monument éphémère de l’art classique siamois. Les organisateurs anticipent une affluence considérable en cette période de fêtes et préparent déjà des créneaux d’entrée structurés ainsi qu’un code vestimentaire strict afin d’offrir à chacun un recueillement ordonné.',
          ],
        },
        {
          id: 'nat-2',
          kicker: 'Économie numérique',
          headline: 'Bangkok envisage un préavis de 180 jours avant toute hausse des commissions sur les plateformes en ligne',
          subheadline:
            'Alors que les petits commerçants dénoncent la flambée des frais sur les géants du e-commerce, la princesse Sirivannavari ravive le débat sur l’IA en supprimant ChatGPT',
          location: 'Bangkok',
          byline: 'Rédaction Économie & Tech',
          photoSlotId: 'photo_nat_tourism_fee',
          photoCaption: 'Les vendeurs en ligne thaïlandais emballent leurs commandes dans un marché e-commerce en plein essor.',
          paragraphs: [
            'Pour des centaines de milliers de petits vendeurs thaïlandais présents sur les grandes places de marché numériques, les hausses soudaines de commissions de vente ressemblent de plus en plus à un parcours d’obstacles permanent. Selon le Bangkok Post, les régulateurs de Bangkok examinent désormais une nouvelle réglementation contraignante obligeant les grandes plateformes de commerce en ligne à annoncer toute augmentation de frais au moins 180 jours à l’avance. Ces derniers trimestres, les boutiques indépendantes, ateliers textiles et marques locales se sont plaints de voir leurs marges fondre du jour au lendemain lorsque les opérateurs relèvent leurs commissions, imposent des formules de livraison obligatoires ou réduisent la visibilité organique des vendeurs qui n’achètent pas de publicité payante.',
            'Si ce délai de six mois est adopté, il offrirait aux PME un répit précieux pour ajuster leurs grilles tarifaires, diversifier leurs canaux de vente ou renégocier avec leurs fournisseurs, plutôt que de découvrir un lundi matin que leur produit vedette est devenu déficitaire. Le projet s’inscrit dans une réflexion plus large des autorités thaïlandaises sur la souveraineté numérique et l’équilibre des forces face aux multinationales technologiques. Sur les réseaux sociaux du Royaume, un tout autre geste a parallèlement enflammé les débats sur les géants de la tech : la princesse Sirivannavari Nariratana Rajakanya a déclaré publiquement avoir supprimé ChatGPT et appelé les internautes à garder un regard critique sur leur dépendance aux outils d’intelligence artificielle.',
            'Cette sortie inattendue a déclenché des milliers de commentaires passionnés, mêlant discussions sur les droits d’auteur des créateurs, souveraineté des données et place du savoir-faire humain dans la mode et l’artisanat thaïlandais. Les spécialistes du numérique soulignent que la combinaison d’un encadrement plus ferme du e-commerce et d’une prise de conscience sur l’IA traduit une maturité nouvelle du débat public à Bangkok. Les plateformes étrangères, longtemps habituées à dicter seules les règles du jeu en Asie du Sud-Est, comprennent désormais que le législateur thaïlandais n’entend plus rester simple spectateur.',
          ],
        },
        {
          id: 'nat-3',
          kicker: 'Politique monétaire',
          headline: 'La Banque de Thaïlande maintient son taux directeur à 1,00 % face à une croissance à deux vitesses',
          subheadline:
            'Entre recettes touristiques robustes et endettement tenace des ménages, la banque centrale prône la prudence pour 2027',
          location: 'Bangkok',
          byline: 'Rédaction Finances',
          paragraphs: [
            'La Banque de Thaïlande (BOT) a choisi la continuité plutôt que la précipitation : son comité de politique monétaire a maintenu le taux directeur inchangé à 1,00 %, confirmant une approche mesurée à l’approche de 2027. D’après les analyses publiées par le Bangkok Post et les économistes de la place, le tableau conjoncturel du Royaume ressemble plus que jamais à une reprise en forme de « K ». D’un côté, le secteur touristique brille de mille feux et génère près de 1 500 milliards de bahts de recettes annuelles, soutenant l’hôtellerie, la restauration et les services aériens dans les grandes destinations balnéaires.',
            'De l’autre côté, l’économie domestique peine encore à retrouver son plein dynamisme. La croissance du produit intérieur brut est estimée autour de 2,4 %, avec une inflation maîtrisée proche de 2,1 %, mais le niveau élevé de l’endettement des ménages et des petites entreprises continue de freiner la consommation courante dans de nombreuses provinces. Les banques commerciales maintiennent des critères d’octroi de crédit stricts, en particulier pour les prêts automobiles et l’immobilier résidentiel d’entrée de gamme, ce qui empêche la reprise de se diffuser uniformément hors des corridors touristiques.',
            'Pour les observateurs financiers, la décision de conserver des munitions monétaires fait sens face aux incertitudes mondiales, aux fluctuations des droits de douane internationaux et à la volatilité des cours énergétiques. Un baht relativement stable autour de 33,94 pour un dollar et de 36,38 pour un euro reste toutefois suivi de très près par les exportateurs thaïlandais de produits agroalimentaires et électroniques, qui redoutent qu’une devise trop ferme n’érode leur compétitivité face aux voisins régionaux au premier trimestre 2027.',
          ],
        },
        {
          id: 'nat-4',
          kicker: 'Sécurité & Frontières',
          headline: 'Coup de filet massif à Chiang Rai : 2,1 millions de pilules de méthamphétamine saisies au barrage de Pu Kaeng',
          subheadline:
            'Un conducteur de 36 ans originaire de Songkhla intercepté sur un axe majeur reliant le Triangle d’or au centre du pays',
          location: 'Chiang Rai',
          byline: 'Rédaction Faits divers',
          paragraphs: [
            'Les brigades anti-stups du Nord de la Thaïlande ont porté un nouveau coup sévère aux réseaux de trafic transfrontalier opérant depuis les zones frontalières du Triangle d’or. Au poste de contrôle routier de Pu Kaeng, dans la province de Chiang Rai, les policiers et unités de renseignement ont intercepté un véhicule suspect transportant pas moins de 2,1 millions de comprimés de méthamphétamine (yaba), soigneusement dissimulés en vue d’un acheminement vers les plaines centrales et le Sud du Royaume. Comme le rapportent les médias policiers nationaux, le suspect interpellé au volant est un homme de 36 ans originaire de la province méridionale de Songkhla.',
            'L’opération est le fruit de plusieurs semaines de filatures coordonnées et d’échanges d’informations entre les postes frontières du Nord et les enquêteurs des narcotiques. Les trafiquants tentent régulièrement de profiter des périodes de forte circulation festive ou des grands jours fériés pour noyer leurs convois dans le flot des véhicules civils et des livraisons agricoles. Cette fois, la vigilance accrue aux barrages fixes et l’utilisation de scanners mobiles ont déjoué la manœuvre avant que la cargaison n’atteigne le réseau autoroutier conduisant vers Bangkok et la péninsule malaise.',
            'Les enquêteurs cherchent désormais à remonter la chaîne financière derrière cette expédition, évaluée à plusieurs centaines de millions de bahts sur le marché de détail. Les autorités rappellent que la pression policière le long des corridors montagneux de Chiang Rai et Chiang Mai restera maximale durant toute la haute saison touristique, afin d’empêcher les cartels régionaux de reconstituer leurs stocks dans les entrepôts de transit de la région centrale.',
          ],
        },
        {
          id: 'nat-5',
          kicker: 'Climat & Environnement',
          headline: 'Alerte PM2,5 du 18 au 20 décembre avant l’arrivée d’une vive poussée d’air froid sur le Royaume',
          subheadline:
            'Le Centre d’atténuation de la pollution atmosphérique prévient d’une stagnation des particules fines suivie d’une chute de 4 à 6 °C en Isaan',
          location: 'Bangkok',
          byline: 'Rédaction Environnement',
          paragraphs: [
            'Les habitants de Thaïlande vont devoir jongler ces prochains jours entre masques anti-particules et pulls en laine. Le Centre d’atténuation de la pollution atmosphérique (CAPM) a émis un avertissement officiel concernant une dégradation marquée de la qualité de l’air entre le 18 et le 20 décembre, particulièrement dans le Grand Bangkok et plusieurs provinces agricoles du Centre et du Nord. En cause : une faible ventilation atmosphérique qui piège les émissions routières, industrielles et les premiers feux agricoles près du sol, faisant grimper les concentrations de particules fines PM2,5 au-delà du seuil sanitaire national de 37,5 microgrammes par mètre cube.',
            'Mais le soulagement est déjà visible sur les cartes satellites du Département météorologique thaïlandais (TMD). À partir du dimanche 20 décembre, une vigoureuse masse d’air froid descendue de Chine va balayer la moitié nord du pays, apportant des vents soutenus capables de disperser une grande partie de la brume polluante tout en faisant chuter le thermomètre. Le Nord-Est (Isaan) ressentira le choc en premier avec une baisse attendue de 4 à 6 degrés Celsius, suivi par le Nord et les plaines centrales, où les matinées redeviendront agréablement fraîches.',
            'Les médecins recommandent aux enfants, aux personnes âgées et aux sportifs amateurs d’éviter les efforts prolongés en extérieur entre jeudi soir et samedi matin, surtout aux heures de pointe matinales. Passé ce pic de poussières fines, le brusque changement de température devrait offrir aux Thaïlandais leur moment favori de l’année : quelques matinées de « vrai hiver » qui suffisent à faire exploser les ventes de vestes matelassées dans les marchés nocturnes et les centres commerciaux.',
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
      subtitle: 'Vie de la métropole, qualité de l’air, transports et scène culturelle',
      editionPage: 'Pages 3–4',
      weather: {
        regionKey: 'bangkok',
        regionName: 'Grand Bangkok (TMD)',
        currentC: 34,
        summary:
          'Temps chaud et brumeux avec un pic de PM2,5 le matin et un risque ponctuel d’averse en fin de journée, avant un net rafraîchissement matinal dès dimanche.',
        days: [
          { dayLabel: 'Jeu 17/12', conditionKey: 'partly-cloudy', conditionText: 'Chaud, brumeux, averse soir', highC: 34, lowC: 25, rainPct: 25 },
          { dayLabel: 'Ven 18/12', conditionKey: 'partly-cloudy', conditionText: 'Air stagnant, pic PM2,5', highC: 34, lowC: 24, rainPct: 20 },
          { dayLabel: 'Sam 19/12', conditionKey: 'partly-cloudy', conditionText: 'Brise naissante, plus clair', highC: 33, lowC: 22, rainPct: 15 },
        ],
      },
      articles: [
        {
          id: 'bkk-1',
          kicker: 'Cœur historique',
          headline: 'Trente-huit minutes de silence à Rattanakosin avant le retour progressif à la vie quotidienne',
          subheadline:
            'La mairie de Bangkok rouvre graduellement les axes du vieux quartier et conseille le métro MRT Sanam Chai et les bateaux du fleuve pour le 20 décembre',
          location: 'Bangkok',
          byline: 'Rédaction Bangkok',
          spanTwoColumns: true,
          photoSlotId: 'photo_bkk_rattanakosin',
          photoCaption: 'L’île de Rattanakosin retrouve son rythme habituel après la procession matinale des Reliques Royales.',
          pullQuote:
            '« Entre le recueillement du matin et les embouteillages de l’après-midi, Bangkok montre en une journée ses deux visages les plus authentiques. »',
          paragraphs: [
            'Ce jeudi matin, le quartier historique de Rattanakosin a une dernière fois retenu son souffle pendant les trente-huit minutes qu’a duré le cortège solennel ramenant les Reliques Royales de Sanam Luang au Grand Palais. Sur l’avenue Ratchadamnoen et autour des remparts blancs du palais, le vacarme habituel des tuk-tuks et des bus rouges s’est effacé devant le son des tambours cérémoniels et des chants rituels. L’Administration métropolitaine de Bangkok (BMA), mobilisée sans relâche depuis le début de la semaine avec des milliers d’agents municipaux, de secouristes et de bénévoles, a salué la discipline exemplaire du public venu rendre un dernier hommage.',
            'Dès la fin de matinée, la capitale a amorcé sa transition vers une journée ouvrée normale, rouvrant progressivement les artères périphériques de la vieille ville et démontant les postes de filtrage les plus lourds. Commerçants de Phra Athit, cafés du bord du fleuve et bureaux ministériels ont repris leurs activités, même si l’émotion restait palpable dans les conversations. Les équipes de nettoyage de la BMA ont œuvré avec une efficacité remarquable, remettant en état trottoirs, pelouses et stations de navettes en un temps record afin de préparer le prochain temps fort du week-end.',
            'À l’approche de l’ouverture au public du crématorium royal de Sanam Luang prévue pour le dimanche 20 décembre, la mairie adresse déjà un conseil de bon sens aux habitants comme aux voyageurs : laissez les voitures au garage. La station de métro MRT Sanam Chai, joyau souterrain situé à quelques minutes à pied du site, ainsi que les bateaux-express du Chao Phraya desservant les embarcadères Tha Chang et Maharaj, constitueront de loin le moyen le plus rapide, agréable et fiable pour rejoindre le cœur historique.',
          ],
        },
        {
          id: 'bkk-2',
          kicker: 'Qualité de l’air',
          headline: 'Alerte orange dès l’aube : la moyenne des PM2,5 à Bangkok grimpe à 42,4 µg/m³',
          subheadline:
            'Le seuil national de 37,5 µg/m³ est dépassé dans plusieurs districts, avec des pointes notables dans le sud-ouest vers Bang Khun Thian',
          location: 'Bangkok',
          byline: 'Rédaction Métropole',
          photoSlotId: 'photo_bkk_ferry',
          photoCaption: 'Voile brumeux matinal au-dessus du Chao Phraya et de la ligne d’horizon de Bangkok.',
          paragraphs: [
            'Au réveil ce jeudi 17 décembre, le ciel de Bangkok arborait ce voile laiteux que les résidents ne connaissent que trop bien à l’approche du nouvel an. Selon les relevés matinaux de l’Administration métropolitaine de Bangkok et du réseau national Air4Thai, la concentration moyenne de particules fines PM2,5 dans la capitale a atteint 42,4 microgrammes par mètre cube, franchissant nettement la limite sanitaire thaïlandaise fixée à 37,5 µg/m³ et déclenchant une alerte de niveau orange. Les quartiers occidentaux et côtiers, notamment Bang Khun Thian, ont figuré parmi les secteurs les plus exposés en raison des courants aériens piégés.',
            'La reprise simultanée du trafic pendulaire après le jour férié exceptionnel de mercredi a mécaniquement aggravé le phénomène. Des centaines de milliers de voitures, camionnettes diesel et poids lourds de livraison ont convergé en même temps vers le centre-ville alors qu’une couche d’inversion thermique empêchait la dispersion verticale des fumées. Dans les parcs de Lumphini et Benjakitti, bon nombre de coureurs matinaux ont écourté leur séance ou troqué le jogging en plein air contre les tapis de course climatisés.',
            'Les autorités municipales ont rappelé aux chantiers de construction l’obligation de pulvériser régulièrement de l’eau sur les zones poussiéreuses et renforcé les contrôles d’émissions noires sur les véhicules utilitaires aux entrées de la ville. Les spécialistes de la qualité de l’air invitent les écoles à limiter les activités sportives extérieures jusqu’à samedi, en espérant que les rafales fraîches annoncées pour dimanche balaient enfin ce couvercle gris au-dessus de la métropole.',
          ],
        },
        {
          id: 'bkk-3',
          kicker: 'Trafic & Transports',
          headline: 'Rentrée sous haute tension sur les routes de Bangkok : série d’accrochages sur Bang Na-Trat et la Motorway 7',
          subheadline:
            'Au lendemain du jour férié et de l’incendie spectaculaire d’une Ferrari sur l’autoroute surélevée, la reprise matinale vire au casse-tête',
          location: 'Bangkok',
          byline: 'Rédaction Transports',
          paragraphs: [
            'Après le calme presque irréel de mercredi, les automobilistes de Bangkok ont été brutalement ramenés à la réalité dès l’heure de pointe du jeudi 17 décembre. Plusieurs collisions en chaîne et accrochages matinaux sur l’axe très fréquenté de Bang Na-Trat, sur Pattanakan Road ainsi que sur les bretelles d’accès de la Motorway 7 ont provoqué des bouchons kilométriques jusque tard dans la matinée. Des milliers de salariés pressés de rattraper le retard accumulé la veille se sont retrouvés coincés pare-chocs contre pare-chocs, transformant des trajets habituels de trente minutes en véritables épreuves de patience.',
            'Ces incidents surviennent alors que les réseaux sociaux commentaient encore abondamment les images spectaculaires de la veille : une Ferrari rouge entièrement dévorée par les flammes sur la voie rapide Chalerm Maha Nakhon, à proximité de la sortie Sukhumvit 50. Bien que le conducteur ait heureusement pu s’extraire à temps de la supercar en feu, la colonne de fumée noire visible à des kilomètres avait brièvement paralysé le tronçon et rappelé les risques liés à la surchauffe mécanique dans la circulation dense de la capitale.',
            'La police de la route de Bangkok a multiplié les patrouilles moto pour évacuer au plus vite les véhicules endommagés sur les voies rapides, rappelant qu’un simple accrochage mineur laissé dix minutes sur une bande de roulement suffit à bloquer tout un corridor autoroutier. Pour les trajets vers l’aéroport de Suvarnabhumi en cette fin de semaine ultra-chargée, les habitués conseillent plus que jamais l’Airport Rail Link afin d’éviter toute mauvaise surprise.',
          ],
        },
        {
          id: 'bkk-4',
          kicker: 'Économie & Bâtiment',
          headline: 'Après 22 ans d’attente, Bangkok accueille la 48e convention de l’IFAWPCA sous le signe du béton bas-carbone',
          subheadline:
            'L’Association des entrepreneurs thaïlandais met l’accent sur la construction verte et le ciment hydraulique dans un climat industriel en hausse',
          location: 'Bangkok',
          byline: 'Rédaction Économie',
          paragraphs: [
            'Le secteur de la construction d’Asie-Pacifique a les yeux rivés sur la capitale thaïlandaise : pour la première fois depuis vingt-deux ans, l’Association des entrepreneurs thaïlandais (TCA) accueille à Bangkok la 48e convention de la Fédération internationale des associations d’entrepreneurs d’Asie et du Pacifique occidental (IFAWPCA). Délégations dirigeantes, ingénieurs et promoteurs venus de toute la région débattent pendant plusieurs jours de l’avenir des grandes infrastructures, avec un mot d’ordre omniprésent : accélérer la transition vers des chantiers bas-carbone sans compromettre la rentabilité.',
            'Les intervenants thaïlandais ont particulièrement mis en avant l’adoption généralisée du ciment hydraulique, moins émetteur de dioxyde de carbone que le ciment Portland traditionnel, ainsi que la numérisation des chantiers par modélisation 3D pour réduire le gaspillage de matériaux. Ce rendez-vous tombe à point nommé alors que l’indice de confiance industrielle thaïlandais montre de nouveaux signes d’amélioration, porté par les investissements dans les corridors logistiques, les centres de données et les infrastructures touristiques de nouvelle génération.',
            'Si la pénurie de main-d’œuvre qualifiée et le coût du financement restent des défis réels pour de nombreux sous-traitants, l’événement redonne un coup de projecteur bienvenu au savoir-faire de l’ingénierie thaïlandaise. Les professionnels espèrent que les partenariats noués cette semaine à Bangkok déboucheront dès 2027 sur de nouveaux appels d’offres conjoints dans les énergies propres, les réseaux ferroviaires régionaux et les bâtiments résilients au climat tropical.',
          ],
        },
        {
          id: 'bkk-5',
          kicker: 'Culture & Tourisme',
          headline: 'Du théâtre masqué Khon de Sanam Luang aux illuminations de fin d’année : la capitale prépare le sprint de Noël',
          subheadline:
            'Les représentations traditionnelles de Nang Yai et de Khon cèdent peu à peu le relais à la grande offensive touristique de la TAT',
          location: 'Bangkok',
          byline: 'Rédaction Culture',
          paragraphs: [
            'Peu de capitales au monde réussissent une transition culturelle aussi saisissante que Bangkok en cette mi-décembre. Alors que les scènes éphémères installées autour de Sanam Luang ont rendu hommage toute la nuit par des représentations magistrales de théâtre masqué Khon et de théâtre d’ombres géantes Nang Yai — joyaux vivants du patrimoine immatériel siamois —, le reste de la métropole s’apprête déjà à basculer vers le sprint final des fêtes de fin d’année. Sur Ratchaprasong, Siam et les rives du Chao Phraya, les grands centres commerciaux et hôtels de luxe peaufinent leurs décors hivernaux pour accueillir les voyageurs de Noël.',
            'L’Office national du tourisme de Thaïlande (TAT) observe avec satisfaction le rebond simultané des réservations européennes et l’afflux soutenu des visiteurs chinois de fin d’année, attirés autant par la gastronomie de rue étoilée que par les grands feux d’artifice fluviaux annoncés pour la Saint-Sylvestre. Les tour-opérateurs notent d’ailleurs une demande croissante pour les circuits culturels mêlant visites des temples historiques, croisières patrimoniales sur les khlongs et découvertes culinaires dans les vieux quartiers de Talat Noi et Yaowarat.',
            'Pour les hôteliers de Sukhumvit et Riverside, les deux dernières semaines de décembre promettent des taux d’occupation frôlant les sommets d’avant-pandémie. L’enjeu des prochains jours sera de concilier la dignité des visites publiques du crématorium royal dès le 20 décembre avec l’énergie festive des millions de voyageurs venus célébrer la fin de 2026 sous le soleil tropical de Bangkok.',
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
      subtitle: 'Police de l’immigration, vie nocturne, sécurité et haute saison à Chonburi',
      editionPage: 'Pages 5–6',
      weather: {
        regionKey: 'pattaya',
        regionName: 'Pattaya & Côte Est (TMD)',
        currentC: 32,
        summary:
          'Temps agréable et ensoleillé avec une légère brise marine dans la baie de Pattaya ; air plus sec et légèrement plus frais à partir du week-end.',
        days: [
          { dayLabel: 'Jeu 17/12', conditionKey: 'partly-cloudy', conditionText: 'Beau, brise marine légère', highC: 32, lowC: 24, rainPct: 15 },
          { dayLabel: 'Ven 18/12', conditionKey: 'sun', conditionText: 'Ensoleillé et chaud', highC: 32, lowC: 23, rainPct: 10 },
          { dayLabel: 'Sam 19/12', conditionKey: 'sun', conditionText: 'Ciel clair, soirée douce', highC: 31, lowC: 22, rainPct: 10 },
        ],
      },
      articles: [
        {
          id: 'pty-1',
          kicker: 'Police de l’immigration',
          headline: 'Fin de partie pour un streameur russe : arrêté près de Suvarnabhumi et inscrit sur liste noire après un dérapage à Pattaya',
          subheadline:
            'L’influenceur Irakli Pachullia, filmé en direct jetant des bouteilles dans une villa avec piscine, est frappé d’expulsion et d’interdiction de territoire',
          location: 'Pattaya',
          byline: 'Rédaction Côte Est',
          spanTwoColumns: true,
          photoSlotId: 'photo_pty_tomorrowland',
          photoCaption: 'Les agents de l’immigration renforcent la vigilance face aux dérapages filmés en direct à Pattaya.',
          pullQuote:
            '« Quelques minutes de provocation pour récolter des vues en direct — et un billet retour définitif signé par l’immigration. »',
          paragraphs: [
            'La course effrénée au buzz sur les réseaux sociaux vient de coûter très cher à un créateur de contenu étranger de passage à Pattaya. La police thaïlandaise de l’immigration a arrêté le streameur russe Irakli Pachullia à proximité de l’aéroport international de Suvarnabhumi, mettant un terme brutal à une affaire qui avait suscité une vive indignation sur Internet. Quelques jours plus tôt, l’homme s’était filmé en direct dans une villa avec piscine de Pattaya en train de jeter violemment des bouteilles et d’adopter un comportement dangereux et humiliant, dans le seul but de stimuler les dons et les réactions de son audience en ligne.',
            'Sitôt les extraits devenus viraux auprès des internautes thaïlandais et de la presse locale, dont Pattaya Mail et The Thaiger, les enquêteurs de l’immigration de Chonburi et de Bangkok ont recoupé les images, identifié le suspect et révoqué son autorisation de séjour. Interpellé alors qu’il s’apprêtait à quitter le pays, l’intéressé a été placé en procédure d’expulsion formelle et inscrit sur la liste noire lui interdisant tout retour futur sur le sol thaïlandais. Les autorités ont souligné que ce genre de mise en scène nuit gravement à l’image d’une station balnéaire qui cherche justement à attirer une clientèle familiale et respectueuse.',
            'À Pattaya, de nombreux commerçants et résidents expatriés ont accueilli la sanction avec un soulagement non dissimulé. Ces derniers mois, la ville a vu fleurir une petite minorité de « nuisance streamers » prêts à toutes les provocations dans la rue ou dans des villas louées pour quelques clics. Le message envoyé cette semaine par l’immigration est limpide : en Thaïlande, la caméra qui tourne en direct constitue désormais la meilleure preuve à charge contre son propre propriétaire.',
          ],
        },
        {
          id: 'pty-2',
          kicker: 'Contrôles & Séjours',
          headline: 'Descente de l’immigration dans une résidence de luxe de Wong Amat : deux suspects chinois interpellés',
          subheadline:
            'Les policiers de Chonburi découvrent des séjours irréguliers et quatre passeports marqués par d’incessants allers-retours avec le Cambodge',
          location: 'Pattaya',
          byline: 'Rédaction Faits divers',
          paragraphs: [
            'Le quartier résidentiel huppé de Wong Amat, au nord de Pattaya, a été le théâtre d’une opération ciblée de la police de l’immigration de Chonburi. Agissant sur la base d’un signalement de voisinage et de vérifications de registres locatifs, les agents ont perquisitionné un appartement dans un condominium haut de gamme en bord de mer et arrêté deux ressortissants chinois poursuivis pour dépassement de séjour et entrée illégale dans le Royaume. L’intervention illustre la volonté des autorités de ne plus limiter les contrôles aux quartiers nocturnes, mais de surveiller aussi de près les résidences de luxe.',
            'Lors de la fouille du logement, les enquêteurs ont saisi quatre passeports présentant de multiples tampons de passages frontaliers répétés entre la Thaïlande et le Cambodge — un schéma qui intrigue particulièrement les services de renseignement spécialisés dans la lutte contre les centres d’escroquerie en ligne et le blanchiment. Les téléphones portables et supports numériques trouvés sur place ont été confiés aux experts cyber afin de déterminer si les deux hommes opéraient seuls ou servaient de relais logistiques à un réseau transnational plus vaste.',
            'La police de l’immigration a saisi l’occasion pour rappeler aux propriétaires de condominiums et aux agences immobilières de Pattaya leur obligation stricte de déclarer chaque locataire étranger dans les 24 heures via le formulaire TM30. Faute de respect de cette règle, les bailleurs s’exposent eux aussi à des amendes administratives lourdes alors que les vérifications s’intensifient pour la haute saison.',
          ],
        },
        {
          id: 'pty-3',
          kicker: 'Vie locale & Solidarité',
          headline: 'Grand élan de solidarité au temple royal Wat Chai Mongkhon : plus de cent commerces offrent des repas gratuits',
          subheadline:
            'Pattaya s’unit autour du dépôt de fleurs de bois de santal tandis que la gratuité de la Motorway 7 facilite les déplacements',
          location: 'Pattaya',
          byline: 'Rédaction Pattaya',
          paragraphs: [
            'Loin des clichés habituels sur la vie nocturne de la station, Pattaya a montré son visage le plus chaleureux et solidaire lors des cérémonies d’hommage au temple royal Wat Chai Mongkhon, dans le sud de la ville. À l’occasion du grand rassemblement du 16 décembre, plus de cent entreprises locales, hôtels, restaurateurs et associations de quartier se sont mobilisés pour monter des stands de nourriture et de boissons fraîches entièrement gratuits à destination des milliers d’habitants et de visiteurs venus déposer des fleurs de bois de santal. Du riz sauté fumant aux soupes de nouilles maison en passant par des milliers de bouteilles d’eau glacée, la générosité collective a impressionné tous les participants.',
            'L’organisation logistique mise en place par la municipalité de Pattaya et les bénévoles de Sawang Boriboon a permis d’éviter toute bousculade malgré la chaleur de l’après-midi. En parallèle, la gratuité exceptionnelle des péages pendant 24 heures sur la Motorway 7 reliant Bangkok à Chonburi et Pattaya a soulagé les familles de la région qui se rendaient aux cérémonies dans la capitale ou revenaient vers la côte Est en fin de soirée.',
            'Ce jeudi matin, le calme et la propreté impeccable autour du temple témoignaient encore de l’esprit de coopération entre autorités municipales, moines et entrepreneurs locaux. Pour beaucoup d’observateurs de la vie pattayoise, cette capacité à unir instantanément Thaïlandais et résidents étrangers autour d’une cause commune demeure l’un des ressorts les plus attachants de la ville.',
          ],
        },
        {
          id: 'pty-4',
          kicker: 'Police touristique',
          headline: 'Un touriste américain égaré ramené sain et sauf à son hôtel par la Police touristique de Pattaya',
          subheadline:
            'Les patrouilles de la sous-division 4 multiplient les rondes préventives entre Beach Road et Walking Street en pleine haute saison',
          location: 'Pattaya',
          byline: 'Rédaction Côte Est',
          paragraphs: [
            'Toutes les interventions policières à Pattaya ne se terminent pas par des menottes — certaines se concluent même par un grand sourire soulagé. Les agents de la Police touristique (Sous-division 4, Division 2) ont porté assistance à un visiteur américain désorienté qui peinait à retrouver le chemin de son hébergement en soirée. Après l’avoir rassuré en anglais et vérifié calmement ses coordonnées, les officiers l’ont personnellement raccompagné sain et sauf jusqu’à la réception de son hôtel, The Right Resort, où le personnel a pris le relais.',
            'Si l’anecdote peut paraître modeste, elle s’inscrit dans une stratégie très visible de présence rassurante déployée durant tout le mois de décembre. Des équipes mixtes d’officiers thaïlandais et de volontaires multilingues sillonnent désormais à pied et en scooter électrique l’ensemble du front de mer, de Beach Road jusqu’à l’entrée de Walking Street, afin d’assister les voyageurs égarés, prévenir les vols à la tire et désamorcer d’éventuels litiges entre clients et conducteurs de taxis ou de songthaews.',
            'Les responsables de la Police touristique rappellent aux vacanciers deux réflexes simples mais efficaces : enregistrer la carte de visite ou l’adresse thaïlandaise de son hôtel sur son téléphone, et composer la ligne d’urgence gratuite 1155 disponible 24 heures sur 24 en plusieurs langues en cas de besoin. En cette semaine de forte affluence, cette police de proximité gagne visiblement des points auprès des visiteurs.',
          ],
        },
        {
          id: 'pty-5',
          kicker: 'Tourisme & Urbanisme',
          headline: 'Bataille de décibels autour de Walking Street alors que les hôtels de Pattaya affichent quasi complet',
          subheadline:
            'Entre bars survoltés et résidents réclamant le calme nocturne, la municipalité cherche un équilibre durable de Naklua à Jomtien',
          location: 'Pattaya',
          byline: 'Rédaction Pattaya',
          paragraphs: [
            'Pattaya tourne à plein régime en cette mi-décembre : de Naklua jusqu’aux plages plus familiales de Jomtien en passant par Central Pattaya, les hôtels affichent des taux d’occupation remarquables, portés par le retour en force des Européens, des voyageurs indiens et des touristes d’Asie de l’Est. Mais cette effervescence réveille aussi un débat récurrent qui agite les conseils municipaux et les groupes de quartier : jusqu’où peut grimper le niveau sonore autour de Walking Street et des zones de divertissement nocturne sans nuire aux résidents et aux hôtels voisins ?',
            'Plusieurs riverains et hôteliers haut de gamme situés sur les collines de Pratumnak et à la lisière du centre ont demandé des contrôles acoustiques plus réguliers, estimant que certains établissements en plein air dépassent largement les limites légales de décibels bien après minuit. De leur côté, les gérants de clubs et de salles de concerts rappellent que l’animation nocturne demeure un pilier économique majeur qui fait vivre des dizaines de milliers d’employés, de musiciens et de chauffeurs de la région.',
            'La mairie de Pattaya plaide pour une voie médiane reposant sur l’insonorisation progressive des façades, l’orientation raisonnée des enceintes vers l’intérieur des salles et des mesures sonométriques transparentes. Trouver la bonne harmonie entre une station balnéaire festive et un lieu de villégiature reposant reste le grand défi urbain de Pattaya pour 2027.',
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
      subtitle: 'Archipel du golfe, liaisons maritimes, parcs marins et stratégie touristique',
      editionPage: 'Pages 7–8',
      weather: {
        regionKey: 'koh-samui',
        regionName: 'Koh Samui & Golfe (TMD)',
        currentC: 30,
        summary:
          'La mousson du golfe s’essouffle progressivement ; averses encore possibles jeudi avec une houle de 1 à 2 mètres, puis belles éclaircies vers le week-end.',
        days: [
          { dayLabel: 'Jeu 17/12', conditionKey: 'rain', conditionText: 'Ondées éparses, houle 1–2 m', highC: 30, lowC: 24, rainPct: 55 },
          { dayLabel: 'Ven 18/12', conditionKey: 'partly-cloudy', conditionText: 'Éclaircies et averses brèves', highC: 30, lowC: 24, rainPct: 35 },
          { dayLabel: 'Sam 19/12', conditionKey: 'partly-cloudy', conditionText: 'Mer plus calme, soleil', highC: 31, lowC: 24, rainPct: 25 },
        ],
      },
      articles: [
        {
          id: 'sam-1',
          kicker: 'Parc marin national',
          headline: 'Feu vert dans le golfe : le parc marin national de Mu Ko Ang Thong rouvre officiellement ses 42 îles',
          subheadline:
            'Après 45 jours de fermeture écologique de mousson, les excursions vers le lagon d’Émeraude et les falaises calcaires reprennent',
          location: 'Koh Samui',
          byline: 'Rédaction Îles du Golfe',
          spanTwoColumns: true,
          photoSlotId: 'photo_samui_pier',
          photoCaption: 'Les bateaux d’excursion reprennent la mer vers les îles calcaires spectaculaires de Mu Ko Ang Thong.',
          pullQuote:
            '« Quarante-cinq jours de repos total ont permis aux récifs et aux plages de retrouver toute leur splendeur sauvage. »',
          paragraphs: [
            'C’est le signal que tous les skippers, guides de plongée et vacanciers de Koh Samui attendaient avec impatience : le parc national marin de Mu Ko Ang Thong a officiellement rouvert ses portes au public au terme de sa fermeture annuelle de mousson de 45 jours, en vigueur du 1er novembre au 15 décembre. Dès les premières heures de la reprise, vedettes rapides et bateaux traditionnels ont largué les amarres depuis Nathon et Bophut en direction de cet archipel mythique composé de 42 îles calcaires sculptées par l’érosion, célèbre pour ses lagons intérieurs d’un vert émeraude saisissant et ses panoramas vertigineux.',
            'Selon les gardes du Département des parcs nationaux, cette pause saisonnière s’est une nouvelle fois révélée salutaire pour les écosystèmes marins. Privés du passage quotidien des hélices et des palmes, les récifs coralliens peu profonds ont pu récupérer, les plages de sable blanc se sont naturellement régénérées et la faune insulaire — notamment les langurs à lunettes et les aigles pêcheurs — s’est montrée particulièrement active lors des inspections préalables à la réouverture. Les équipes du parc ont également profité de l’accalmie pour réparer les escaliers menant aux points de vue, vérifier les bouées d’amarrage et nettoyer les sentiers forestiers.',
            'Les autorités rappellent néanmoins que la prudence reste de mise en mer pendant les derniers soubresauts de la mousson de décembre, avec des vagues pouvant encore atteindre un à deux mètres par endroits. Les capitaines ont reçu pour consigne stricte d’appliquer les règles de capacité quotidienne, de proscrire les plastiques à usage unique à bord et d’interdire formellement tout nourrissage de poissons ou mouillage sur le corail.',
          ],
        },
        {
          id: 'sam-2',
          kicker: 'Infrastructures portuaires',
          headline: 'Grand chantier maritime à Samui et Phangan : 3e embarcadère à Nathon dès janvier 2027 et terminal de croisière en vue',
          subheadline:
            'Le ministère des Transports accélère le projet de Laem Hin Khom à 12,17 milliards de bahts et étudie un second port à Koh Phangan',
          location: 'Koh Samui',
          byline: 'Rédaction Infrastructures',
          paragraphs: [
            'L’archipel du golfe de Thaïlande s’apprête à connaître la plus vaste modernisation de ses infrastructures maritimes depuis plusieurs décennies. D’après les plans détaillés par le ministère des Transports, les travaux d’un troisième embarcadère à Nathon, sur la côte ouest de Koh Samui, doivent démarrer dès janvier 2027 afin de désengorger le trafic croissant de ferries, de véhicules et de passagers transitant depuis le continent. Parallèlement, le projet phare d’un terminal international de croisière à Laem Hin Khom, évalué à 12,17 milliards de bahts, avance dans ses étapes de validation afin de permettre aux grands paquebots d’accoster directement sans recourir à des navettes souvent perturbées par la houle.',
            'L’île voisine de Koh Phangan n’est pas oubliée dans cette refonte régionale. Alors que le port principal de Thong Sala a déjà franchi le cap impressionnant des 2,2 millions de passagers par an — saturant régulièrement les quais lors des semaines de Full Moon Party et des grands congés —, les ingénieurs du ministère ont lancé une étude de faisabilité pour un second embarcadère dédié afin de séparer le fret commercial des flux touristiques.',
            'Chez les professionnels du tourisme de Surat Thani, ces investissements suscitent un enthousiasme mêlé d’exigence environnementale. Les associations locales applaudissent l’amélioration attendue de la sécurité maritime et des retombées économiques, tout en demandant que les études d’impact protègent strictement les courants côtiers, les herbiers marins et le charme naturel qui fait la réputation internationale de Samui et Phangan.',
          ],
        },
        {
          id: 'sam-3',
          kicker: 'Liaisons Bangkok–Îles',
          headline: 'Lomprayah transfère son comptoir d’enregistrement et son pôle de bus de Bangkok vers Pinklao',
          subheadline:
            'Les voyageurs rejoignant Koh Samui, Koh Phangan et Koh Tao par billets combinés bus-catamaran doivent ajuster leur point de départ',
          location: 'Koh Samui / Bangkok',
          byline: 'Rédaction Voyages',
          paragraphs: [
            'Avis important aux milliers de routards, familles et habitués qui rejoignent chaque semaine Koh Samui, Koh Phangan et Koh Tao grâce aux célèbres billets combinés bus et catamaran à grande vitesse : l’opérateur Lomprayah a réorganisé sa logistique dans la capitale en déplaçant son bureau d’enregistrement et son hub d’embarquement des autocars vers le secteur de Pinklao, sur la rive ouest du Chao Phraya. Ce changement vise à fluidifier les départs vers le Sud en évitant une partie des goulets d’étranglement historiques du vieux centre autour de Khao San Road.',
            'Pour les voyageurs partant tôt le matin ou en soirée vers les embarcadères de Chumphon et Surat Thani, la nouvelle localisation à Pinklao offre un accès plus direct aux grands axes routiers menant vers la péninsule méridionale. Il convient toutefois d’anticiper le trajet en taxi ou en transport en commun jusqu’au nouveau terminal, particulièrement en fin d’après-midi lorsque les ponts traversant le fleuve sont très chargés.',
            'Les agences de voyage de l’archipel invitent les passagers ayant réservé longtemps à l’avance à revérifier attentivement leur bon de confirmation et à arriver au moins 45 minutes avant l’horaire indiqué. Avec l’afflux de Noël et du Nouvel An qui démarre cette semaine, les catamarans affichent déjà complet sur plusieurs créneaux prisés vers Koh Tao et Thong Sala.',
          ],
        },
        {
          id: 'sam-4',
          kicker: 'Contrôles administratifs',
          headline: 'Surat Thani durcit les inspections sur les dépassements de visa, le travail illégal et les prête-noms étrangers',
          subheadline:
            'Les autorités provinciales multiplient les vérifications coordonnées sur Koh Samui, Koh Phangan et Koh Tao',
          location: 'Surat Thani / Koh Samui',
          byline: 'Rédaction Îles du Golfe',
          paragraphs: [
            'La province de Surat Thani ne relâche pas la pression sur les activités commerciales irrégulières dans ses trois îles vedettes. Des équipes conjointes réunissant la police de l’immigration, l’inspection du travail, les services fiscaux et l’administration provinciale ont intensifié leurs contrôles sur Koh Samui, Koh Phangan et Koh Tao. Dans le viseur des autorités : les ressortissants étrangers en dépassement de séjour, l’exercice sans permis de travail de professions réservées aux citoyens thaïlandais et le recours à des prête-noms (« nominees ») pour contourner la loi sur la détention de sociétés ou de terrains.',
            'Au cours des derniers mois, le boom immobilier et la multiplication des studios de yoga, agences d’excursions et sociétés de location de villas gérés par des étrangers avaient suscité de vives protestations de la part d’entrepreneurs thaïlandais dénonçant une concurrence déloyale. Les inspecteurs passent désormais au peigne fin les statuts d’entreprises, les registres d’actionnaires, les factures et les contrats de travail, n’hésitant pas à procéder à des visites inopinées dans les cafés, centres de plongée et agences immobilières.',
            'Les chambres de commerce locales soulignent que les investisseurs étrangers qui respectent scrupuleusement le cadre légal, emploient du personnel thaïlandais déclaré et paient leurs impôts n’ont rien à craindre de cette campagne de mise en conformité. L’objectif affiché par Surat Thani est d’assainir le marché avant la montée en puissance de la haute saison 2027 et de garantir que les retombées du boom insulaire profitent équitablement aux communautés locales.',
          ],
        },
        {
          id: 'sam-5',
          kicker: 'Météo & Stratégie TAT',
          headline: 'Fin de mousson en vue et cap sur le bien-être : la TAT lance sa stratégie « Îles aux Trésors »',
          subheadline:
            'Alors que la houle s’apaise peu à peu dans le golfe, l’office du tourisme mise sur la gastronomie et la détente haut de gamme',
          location: 'Koh Samui',
          byline: 'Rédaction Tourisme',
          paragraphs: [
            'Sur les plages de Chaweng, Lamai et Fisherman’s Village, le ciel commence enfin à tourner la page des fortes pluies de novembre. Bien que quelques averses passagères et des vagues d’un à deux mètres rappellent encore la queue de la mousson du golfe en ce jeudi, les prévisionnistes annoncent des éclaircies nettement plus généreuses d’ici le week-end. Une excellente nouvelle pour les hôteliers de Koh Samui, qui s’apprêtent à accueillir les premières grandes vagues de vacanciers des fêtes de fin d’année.',
            'Dans le même temps, l’Office national du tourisme de Thaïlande (TAT) déploie sa nouvelle feuille de route marketing baptisée « Treasure Islands Samui–Phangan–Tao ». Plutôt que de miser uniquement sur le volume de visiteurs ou les soirées festives, la campagne promeut une complémentarité raffinée entre les trois perles du golfe : resorts de bien-être holistique et gastronomie du Sud à Koh Samui, retraites nature et plages secrètes à Koh Phangan, plongée responsable et préservation marine à Koh Tao.',
            'Les chefs locaux y jouent un rôle de premier plan en remettant à l’honneur les noix de coco aromatiques de Samui, les herbes sauvages et les fruits de mer issus de la pêche artisanale. Pour les professionnels de l’archipel, ce positionnement qualitatif constitue la meilleure assurance pour allonger la durée moyenne de séjour et fidéliser une clientèle prête à revenir même hors des pics traditionnels.',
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
      subtitle: 'Archipel de Trat, liaisons ferries, écotourisme et haute saison européenne',
      editionPage: 'Pages 9–10',
      weather: {
        regionKey: 'koh-chang',
        regionName: 'Koh Chang & Trat (TMD)',
        currentC: 31,
        summary:
          'Mer calme autour d’un mètre, ciel généreusement ensoleillé et brève ondée côtière possible avant une brise nord-est plus tonique dès le 20 décembre.',
        days: [
          { dayLabel: 'Jeu 17/12', conditionKey: 'sun', conditionText: 'Ensoleillé, mer calme ~1 m', highC: 31, lowC: 24, rainPct: 15 },
          { dayLabel: 'Ven 18/12', conditionKey: 'sun', conditionText: 'Beau temps, snorkeling idéal', highC: 31, lowC: 23, rainPct: 10 },
          { dayLabel: 'Sam 19/12', conditionKey: 'partly-cloudy', conditionText: 'Brise plus vive en soirée', highC: 30, lowC: 22, rainPct: 15 },
        ],
      },
      articles: [
        {
          id: 'chg-1',
          kicker: 'Haute saison record',
          headline: 'Les vacanciers européens portent l’archipel de Trat au sommet : plus de 90 % de remplissage à Koh Chang',
          subheadline:
            'Allemands, Français et Danois représentent 70 à 80 % des arrivées tandis que le début décembre génère déjà 332 millions de bahts',
          location: 'Koh Chang / Trat',
          byline: 'Rédaction Archipel de Trat',
          spanTwoColumns: true,
          photoSlotId: 'photo_chang_bay',
          photoCaption: 'Les baies tranquilles de Koh Chang affichent complet grâce au grand retour des Européens en décembre.',
          pullQuote:
            '« Entre White Sand Beach, Kai Bae et Lonely Beach, trouver un bungalow libre en bord de mer relève désormais de l’exploit. »',
          paragraphs: [
            'L’archipel de Trat vit un début de haute saison digne des meilleures années : selon l’Office du tourisme de Thaïlande (TAT) à Trat, les voyageurs européens venus fuir le froid hivernal représentent actuellement entre 70 et 80 % de l’ensemble des arrivées sur les îles. En tête du peloton figurent les vacanciers allemands, français et danois, particulièrement séduits par le mélange encore préservé de jungle montagneuse, de longues plages de sable blond et d’atmosphère décontractée. Résultat : les hôtels et bungalows de Koh Chang dépassent désormais la barre des 90 % de taux d’occupation à l’approche de Noël.',
            'Les chiffres financiers confirment cette embellie spectaculaire. Rien que sur les premiers jours de décembre, le lancement de la saison a déjà injecté quelque 332 millions de bahts dans l’économie locale de la province, irriguant aussi bien les grands resorts de Klong Prao que les restaurants familiaux de pêcheurs à Bang Bao, les loueurs de scooters et les écoles de plongée. Contrairement aux séjours éclair observés lors des week-ends thaïlandais, les touristes européens restent en moyenne une à trois semaines, assurant une stabilité précieuse aux commerçants insulaires.',
            'Les hôteliers conseillent vivement aux voyageurs de dernière minute de confirmer leur réservation avant même d’embarquer sur le ferry à Laem Ngop. Sur place, les restaurateurs apprécient également la curiosité culinaire de cette clientèle fidèle, qui alterne volontiers poissons grillés sur la plage et spécialités épicées de l’Est thaïlandais.',
          ],
        },
        {
          id: 'chg-2',
          kicker: 'Transports maritimes',
          headline: 'Affluence record aux embarcadères : les compagnies maritimes déploient des navires supplémentaires vers Koh Chang et Koh Kood',
          subheadline:
            'Boonsiri, Seudamgo, Koh Kood Express et Koh Chang International renforcent leurs rotations depuis Laem Ngop et Laem Sok',
          location: 'Trat',
          byline: 'Rédaction Transports',
          paragraphs: [
            'Face à l’afflux massif de vacanciers convergent chaque matin vers la côte de Trat, les opérateurs maritimes ont sorti les grands moyens. Les principales compagnies desservant l’archipel — Boonsiri High Speed Ferries, Seudamgo, Koh Kood Express ainsi que Koh Chang International — ont ajouté des rotations supplémentaires et engagé des navires de plus grande capacité au départ des embarcadères de Laem Ngop et Laem Sok. L’objectif est clair : absorber les pointes de fin d’année sans laisser les passagers patienter des heures sous le soleil du quai.',
            'Sur les lignes de car-ferries reliant le continent à Koh Chang, les files d’attente se sont sensiblement allongées dès la fin de matinée, notamment les vendredis et samedis lorsque les familles venues de Bangkok croisent les autocars de touristes internationaux. Les opérateurs recommandent désormais de réserver ses billets en ligne plusieurs jours à l’avance, en particulier pour les catamarans rapides à destination de Koh Kood et Koh Mak dont le nombre de places assises reste strictement encadré pour des raisons de sécurité maritime.',
            'Les autorités portuaires de Trat ont par ailleurs renforcé les contrôles des gilets de sauvetage, des manifestes de passagers et des conditions météorologiques avant chaque appareillage. Cette organisation rodée permet aux voyageurs de troquer l’asphalte de Bangkok contre les eaux turquoise de l’archipel en un temps maîtrisé.',
          ],
        },
        {
          id: 'chg-3',
          kicker: 'Écotourisme',
          headline: 'Trois fois plus de demandes pour Koh Mak : l’île bas-carbone séduit les voyageurs en quête de sérénité',
          subheadline:
            'Dans le sillage du succès de Koh Kood, la petite perle voisine attire une clientèle sensible au tourisme durable',
          location: 'Koh Mak / Trat',
          byline: 'Rédaction Archipel de Trat',
          paragraphs: [
            'Longtemps restée dans l’ombre de sa grande sœur Koh Chang, la paisible île de Koh Mak connaît cet hiver une véritable consécration : les professionnels du tourisme de Trat constatent que la demande pour cette petite île plate bordée de cocoteraies a quasiment triplé par rapport à l’an dernier, dans le sillage de l’engouement déjà très fort pour Koh Kood. Ici, pas de jet-skis vrombissants, pas de chaînes de restauration rapide ni de boîtes de nuit tapageuses — et c’est précisément ce qui fait courir les voyageurs européens et thaïlandais lassés des stations balnéaires surpeuplées.',
            'Pionnière en Thaïlande avec sa charte « Low Carbon Destination », Koh Mak mise depuis plusieurs années sur les vélos, les voiturettes électriques, le compostage des déchets organiques et la valorisation de ses petites plantations d’hévéas et de cocotiers. Les hébergements de charme, souvent gérés par des familles installées sur l’île depuis plusieurs générations, privilégient les matériaux naturels et encouragent leurs hôtes à réduire leur empreinte plastique dès l’arrivée au ponton.',
            'Les responsables communautaires veillent toutefois à ce que ce succès fulgurant ne dénature pas l’âme tranquille de l’île. Grâce à une capacité hôtelière volontairement limitée, Koh Mak espère prouver qu’une île thaïlandaise peut prospérer économiquement tout en gardant intact le bruit des vagues et le chant des oiseaux au coucher du soleil.',
          ],
        },
        {
          id: 'chg-4',
          kicker: 'Mer & Plongée',
          headline: 'Mer d’huile couleur émeraude et visibilité parfaite : conditions rêvées pour le snorkeling avant le vent du 20 décembre',
          subheadline:
            'Les vagues autour d’un mètre offrent une fenêtre idéale autour de Koh Rang avant l’arrivée d’une brise nord-est plus soutenue',
          location: 'Koh Chang',
          byline: 'Rédaction Nature',
          paragraphs: [
            'Les amateurs de masque et tuba comme les plongeurs bouteille ne pourraient rêver meilleur cadeau avant Noël : les eaux entourant Koh Chang et le parc marin voisin de Koh Rang affichent actuellement un calme remarquable, avec une houle discrète autour d’un mètre et une clarté cristalline rarement atteinte en début de saison. Les centres de plongée basés à Bang Bao et Kai Bae signalent une excellente visibilité sur les jardins de coraux mous, autour de l’épave du HTMS Chang ainsi que sur les récifs peu profonds prisés des familles.',
            'Les sorties quotidiennes en bateau vers les îlots inhabités du sud de l’archipel tournent à plein régime, permettant aux vacanciers d’observer bancs de poissons-perroquets, raies pastenagues et tortues marines dans une eau avoisinant les 28 degrés. Les guides marins en profitent pour sensibiliser les baigneurs à l’usage de crèmes solaires respectueuses des coraux et au maintien d’une distance respectueuse avec les récifs vivants.',
            'Un conseil toutefois pour ceux qui hésitent sur le jour de leur excursion en mer : mieux vaut privilégier jeudi, vendredi ou samedi matin. À partir du dimanche 20 décembre, la poussée d’air frais venue du nord-est devrait lever une brise plus soutenue dans le golfe oriental, rendant les traversées vers les îlots les plus exposés légèrement plus sportives.',
          ],
        },
        {
          id: 'chg-5',
          kicker: 'Voyageurs & Réglementation',
          headline: 'Taxe d’entrée de 450 bahts pour les touristes étrangers : calendrier en deux temps et ferries intérieurs exemptés',
          subheadline:
            'Le dispositif débutera par les arrivées aériennes 180 jours après publication au Journal officiel, la voie maritime et terrestre suivant un an plus tard',
          location: 'Koh Chang / Bangkok',
          byline: 'Rédaction Voyages',
          paragraphs: [
            'Dans les cafés de plage de Koh Chang comme sur les forums de voyageurs préparant leur séjour de 2027, la future contribution touristique de 450 bahts pour les visiteurs étrangers alimente de nombreuses questions — et parfois quelques malentendus. Les précisions officielles permettent heureusement d’y voir clair : le prélèvement ne s’applique pas encore en ce mois de décembre 2026 et suivra un déploiement progressif en deux étapes bien distinctes une fois publié à la Gazette royale.',
            'Dans un premier temps, seuls les voyageurs entrant en Thaïlande par avion seront concernés, 180 jours après l’entrée en vigueur officielle du texte, via un recouvrement intégré ou numérique simplifié. Les arrivées internationales par voie maritime et par les postes-frontières terrestres ne seront intégrées au mécanisme qu’un an plus tard, le temps de déployer une infrastructure de contrôle fluide aux frontières. Point essentiel qui rassure les hôteliers de l’archipel de Trat : les ferries intérieurs reliant le continent à Koh Chang, Koh Mak ou Koh Kood ne sont absolument pas concernés et restent totalement exemptés.',
            'Les autorités rappellent que ces fonds seront affectés à la prise en charge d’une assurance accident de base pour les visiteurs étrangers ainsi qu’à l’entretien et la modernisation des sites touristiques et parcs nationaux. Les vacanciers qui posent leurs valises sur les plages de Trat cette semaine peuvent donc profiter de leurs vacances l’esprit léger, sans aucun supplément imprévu au ponton.',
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
      subtitle: 'Sécurité routière, faune marine, grands festivals et immobilier insulaire',
      editionPage: 'Pages 11–12',
      weather: {
        regionKey: 'phuket',
        regionName: 'Phuket & Mer d’Andaman (TMD)',
        currentC: 32,
        summary:
          'Temps radieux de haute saison avec une mer d’Andaman paisible, un soleil généreux autour de 32 °C et des soirées douces idéales pour les plages et les festivals.',
        days: [
          { dayLabel: 'Jeu 17/12', conditionKey: 'sun', conditionText: 'Grand soleil, mer calme', highC: 32, lowC: 25, rainPct: 10 },
          { dayLabel: 'Ven 18/12', conditionKey: 'sun', conditionText: 'Chaud et sec, ciel bleu', highC: 32, lowC: 24, rainPct: 10 },
          { dayLabel: 'Sam 19/12', conditionKey: 'sun', conditionText: 'Idéal plages & sorties mer', highC: 32, lowC: 24, rainPct: 10 },
        ],
      },
      articles: [
        {
          id: 'phk-1',
          kicker: 'Sécurité routière',
          headline: 'Frayeur sur Kata Road : une toupie à béton sans freins percute un bac en béton et un van, faisant neuf blessés',
          subheadline:
            'Un massif bac à fleurs près du carrefour Tom Yum Goong dévie le poids lourd de justesse et épargne les clients d’un restaurant bondé',
          location: 'Phuket',
          byline: 'Rédaction Andaman',
          spanTwoColumns: true,
          photoSlotId: 'photo_phuket_traffic',
          photoCaption: 'Les pentes raides de Kata Road à Phuket rappellent l’urgence d’un contrôle strict des poids lourds.',
          pullQuote:
            '« Sans ce solide bac en béton au coin de la rue, le camion fou aurait foncé tout droit dans la salle du restaurant. »',
          paragraphs: [
            'Le drame absolu a été évité de quelques mètres mardi soir 16 décembre sur les pentes redoutées de Kata Road, dans le sud-ouest de Phuket. Aux abords du célèbre carrefour « Tom Yum Goong », un camion-toupie chargé de béton a perdu ses freins dans la descente et dévalé la chaussée hors de contrôle avant de heurter violemment un massif bac à fleurs en béton puis un van transportant des passagers. Selon les secours locaux et la presse insulaire, neuf personnes ont été blessées dans le choc et rapidement évacuées vers les hôpitaux voisins pour y recevoir des soins.',
            'Selon les témoins encore sous le choc, l’imposant bac en béton installé devant un établissement en bord de route a joué un rôle providentiel en freinant et déviant la course folle du poids lourd, empêchant le véhicule d’emboutir de plein fouet un restaurant voisin où dînaient des clients. Les secours de la fondation Kusoldharm et la police de Karon ont bouclé le secteur pendant plusieurs heures pour sécuriser les lieux, dégager les débris et évacuer les véhicules accidentés.',
            'L’incident relance immédiatement le débat chronique sur la circulation des poids lourds et des camions de chantier sur les routes côtières pentues reliant Patong, Karon et Kata. En pleine haute saison touristique, alors que ces artères sont saturées de scooters, de minibus et de piétons, riverains et professionnels du tourisme réclament des inspections mécaniques drastiques, des créneaux horaires stricts pour les camions-toupie et des voies de détresse mieux aménagées dans les descentes dangereuses de l’île.',
          ],
        },
        {
          id: 'phk-2',
          kicker: 'Faune marine',
          headline: 'Vive émotion à Karon Beach : un dugong femelle de 325 kilos meurt piégé dans un filet de pêche',
          subheadline:
            'L’autopsie pratiquée le 17 décembre sur le mammifère marin de 268 centimètres relance l’alerte sur la survie de l’espèce en mer d’Andaman',
          location: 'Phuket',
          byline: 'Rédaction Environnement',
          paragraphs: [
            'La communauté scientifique et les défenseurs des océans de Phuket sont en deuil après la découverte d’un dugong adulte femelle sans vie au large de Karon Beach. Mesurant 268 centimètres pour un poids impressionnant de 325 kilogrammes, l’animal avait été repéré à proximité de la côte avant d’être pris en charge par les vétérinaires du Centre de recherche sur les ressources marines et côtières de la mer d’Andaman. L’autopsie réalisée ce jeudi 17 décembre a livré un verdict cruel et sans appel : le mammifère marin s’est noyé après s’être empêtré dans un filet de pêche.',
            'Les examens ont révélé des marques typiques de cordages sur les nageoires ainsi que de l’eau dans les poumons, confirmant que l’animal, privé de la possibilité de remonter respirer à la surface, a succombé à l’asphyxie. Cette perte est d’autant plus tragique que les populations de dugongs de la côte d’Andaman sont déjà extrêmement fragilisées ces deux dernières années par la dégradation de leurs herbiers marins nourriciers à Trang et Krabi, qui pousse certains individus affamés à migrer vers les eaux très fréquentées autour de Phuket.',
            'Les biologistes marins appellent de toute urgence à étendre les zones sans filets maillants dans les baies où des dugongs ont été récemment observés, et demandent aux pêcheurs comme aux pilotes de bateaux rapides une vigilance redoublée. Chaque femelle adulte disparue représente un coup dur pour la survie à long terme de cette espèce emblématique et strictement protégée en Thaïlande.',
          ],
        },
        {
          id: 'phk-3',
          kicker: 'Festival & Circulation',
          headline: 'Cherng Talay passe en plan de circulation spécial du 18 au 20 décembre pour l’EDC Thailand 2026',
          subheadline:
            'Sens uniques temporaires et interdictions de stationnement autour de Rhythm Park pour canaliser des dizaines de milliers de festivaliers',
          location: 'Phuket',
          byline: 'Rédaction Phuket',
          paragraphs: [
            'Le nord-ouest de Phuket s’apprête à vibrer au rythme des basses électroniques tout au long du week-end. À l’occasion de l’Electric Daisy Carnival (EDC Thailand 2026) organisé du 18 au 20 décembre sur le site de Rhythm Park, la police provinciale et les autorités de Cherng Talay ont publié un dispositif spécial de circulation comprenant plusieurs rues en sens unique temporaire ainsi que des interdictions strictes de stationnement le long des axes menant vers Bang Tao, Laguna et Boat Avenue.',
            'L’objectif des autorités est d’éviter la paralysie totale d’un secteur déjà notoirement encombré en haute saison, alors que des dizaines de milliers de amateurs de musique électronique venus de toute l’Asie, d’Europe et d’Australie convergeront chaque fin d’après-midi vers l’enceinte du festival. Des navettes officielles et des zones de dépose-minute dédiées ont été mises en place afin de limiter le nombre de voitures individuelles et de taxis stationnés en double file sur les routes étroites du district.',
            'Les résidents de Cherng Talay et les voyageurs devant rejoindre l’aéroport international de Phuket entre vendredi après-midi et dimanche soir sont vivement invités à prévoir une marge confortable d’au moins 45 à 60 minutes supplémentaires. Pour les hôteliers et restaurateurs du secteur, en revanche, l’événement est une aubaine économique majeure qui lance les fêtes de fin d’année sur les chapeaux de roue.',
          ],
        },
        {
          id: 'phk-4',
          kicker: 'Tradition & Haute saison',
          headline: 'Recueillement dans les temples de Phuket avant une semaine de Noël baignée par un soleil à 32 degrés',
          subheadline:
            'Des milliers d’habitants ont déposé des fleurs de bois de santal le 16 décembre alors que les plages s’animent pour les fêtes',
          location: 'Phuket',
          byline: 'Rédaction Andaman',
          paragraphs: [
            'À l’unisson du reste du Royaume, les habitants de Phuket se sont rassemblés en nombre le 16 décembre dans les grands temples de l’île pour déposer des fleurs de bois de santal en mémoire de Sa Majesté la Reine Mère Sirikit. De Phuket Town jusqu’aux sanctuaires des districts côtiers, familles locales, écoliers et représentants de la communauté internationale ont partagé un moment de recueillement digne et apaisé, dans une atmosphère contrastant avec l’agitation habituelle des stations balnéaires en décembre.',
            'Ce jeudi 17 décembre, l’île retrouve son rythme solaire de haute saison sous un ciel parfaitement dégagé et des températures agréables avoisinant 32 degrés. La mer d’Andaman offre un miroir turquoise idéal pour les sorties vers les îles Phi Phi, Racha et la baie de Phang Nga, tandis que les restaurants de bord de mer et les marchés de nuit de la vieille ville sino-portugaise accueillent des foules grandissantes à l’approche de la semaine de Noël.',
            'Les professionnels du tourisme soulignent l’excellente tenue de la demande européenne, nordique et moyen-orientale pour cette deuxième quinzaine de décembre. Sur les plages de Surin, Kamala et Nai Harn, la combinaison d’une météo sans nuage et d’une organisation locale bien rodée promet des fêtes mémorables aux visiteurs.',
          ],
        },
        {
          id: 'phk-5',
          kicker: 'Économie & Immobilier',
          headline: 'Les recettes touristiques nationales de 1 500 milliards de bahts dopent l’hôtellerie et la location à Phuket',
          subheadline:
            'Selon les indicateurs de la Banque de Thaïlande, l’île demeure le principal moteur de l’immobilier balnéaire haut de gamme',
          location: 'Phuket',
          byline: 'Rédaction Économie',
          paragraphs: [
            'Alors que la Banque de Thaïlande met en lumière la résilience remarquable du secteur touristique national — estimé autour de 1 500 milliards de bahts de recettes annuelles —, Phuket récolte une part disproportionnée de cette dynamique. Les analystes immobiliers et hôteliers de l’île confirment que les taux d’occupation hivernaux et les tarifs moyens par nuitée maintiennent une pression soutenue sur le marché de la location saisonnière comme sur les résidences de marque le long de la côte ouest.',
            'Des secteurs comme Bang Tao, Layan, Kamala et Rawai continuent d’attirer des acheteurs internationaux ainsi que des familles expatriées cherchant des villas avec piscine à proximité des écoles internationales et des nouveaux pôles commerciaux. Contrairement à certaines zones urbaines du pays freinées par le resserrement du crédit domestique, le marché phukétois profite largement d’acquéreurs payant comptant et d’investisseurs visant des rendements locatifs élevés durant la longue saison sèche.',
            'Les acteurs locaux reconnaissent toutefois que cette prospérité rapide impose d’accélérer la mise à niveau des routes, de la gestion de l’eau et du traitement des déchets. Préserver la qualité de vie et la fluidité des déplacements sera déterminant pour que Phuket conserve son statut de perle incontestée de l’immobilier balnéaire en Asie du Sud-Est.',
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
      subtitle: 'Hauts plateaux du Nord, environnement, patrimoine artisanal et saisons fleuries',
      editionPage: 'Pages 13–14',
      weather: {
        regionKey: 'chiang-mai',
        regionName: 'Chiang Mai & Nord (TMD)',
        currentC: 30,
        summary:
          'Matinées fraîches et légèrement brumeuses entre 15 et 16 °C, après-midis lumineux et secs ; refroidissement supplémentaire attendu à partir du 20 décembre.',
        days: [
          { dayLabel: 'Jeu 17/12', conditionKey: 'cool-clear', conditionText: 'Brume matinale, frais 16 °C', highC: 30, lowC: 16, rainPct: 5 },
          { dayLabel: 'Ven 18/12', conditionKey: 'cool-clear', conditionText: 'Clair, air sec en journée', highC: 30, lowC: 15, rainPct: 5 },
          { dayLabel: 'Sam 19/12', conditionKey: 'cool-clear', conditionText: 'Nuit fraîche, soleil doux', highC: 29, lowC: 15, rainPct: 5 },
        ],
      },
      articles: [
        {
          id: 'cm-1',
          kicker: 'Secours & Courage',
          headline: 'Incendie avant l’aube à San Kamphaeng : les secouristes sauvent un retraité étranger alité et son épouse',
          subheadline:
            'Dans une maison traditionnelle en teck de Ban Nam Cham, l’intervention éclair des pompiers évite le pire malgré des brûlures légères',
          location: 'Chiang Mai',
          byline: 'Rédaction Nord',
          spanTwoColumns: true,
          photoSlotId: 'photo_cm_doitung',
          photoCaption: 'Les maisons traditionnelles en bois de teck du district de San Kamphaeng exigent une vigilance incendie accrue en saison sèche.',
          pullQuote:
            '« Quelques minutes de plus et les flammes dans le vieux teck sec auraient rendu tout sauvetage impossible. »',
          paragraphs: [
            'Il a fallu tout le sang-froid et la rapidité des pompiers locaux pour éviter une tragédie avant l’aube du 16 décembre dans le village de Ban Nam Cham, au sein du district de San Kamphaeng à l’est de Chiang Mai. Un incendie s’est brutalement déclaré dans une maison traditionnelle en bois de teck, un matériau superbe mais redoutablement inflammable en pleine saison sèche. Alertés par les voisins réveillés par les crépitements et la fumée épaisse, les secouristes ont pénétré sans hésiter dans le bâtiment enfumé pour extraire un résident étranger de 75 ans, alité, ainsi que son épouse thaïlandaise de 57 ans.',
            'Le couple a miraculeusement échappé aux flammes en vie, ne souffrant que de brûlures légères aux bras et d’inhalation modérée de fumée. Tous deux ont été immédiatement transportés à l’hôpital Lanna de Chiang Mai afin de recevoir des soins appropriés et de rester en observation. Pendant ce temps, plusieurs camions-citernes venus des municipalités voisines ont lutté près d’une heure pour circonscrire le brasier et empêcher le feu de se propager aux habitations mitoyennes du quartier.',
            'La police scientifique et les techniciens locaux examinent désormais les décombres pour déterminer l’origine exacte du sinistre, un court-circuit électrique figurant parmi les premières pistes étudiées. Les pompiers de Chiang Mai profitent de cet incident pour rappeler aux propriétaires de maisons anciennes en bois l’importance vitale de faire vérifier leurs installations électriques vieillissantes et d’installer des détecteurs de fumée autonomes, surtout lorsque des personnes âgées ou à mobilité réduite résident dans le foyer.',
          ],
        },
        {
          id: 'cm-2',
          kicker: 'Faits divers & Réseaux',
          headline: 'Indignation à Chiang Mai après une vidéo montrant un client étranger bousculant le personnel d’un restaurant mexicain',
          subheadline:
            'Les images de vidéosurveillance d’une dispute autour d’une addition déclenchent une vague de soutien aux employés sur Internet',
          location: 'Chiang Mai',
          byline: 'Rédaction Chiang Mai',
          paragraphs: [
            'Une séquence de vidéosurveillance tournée dans un restaurant mexicain apprécié de Chiang Mai a provoqué une vive colère sur les réseaux sociaux du Nord de la Thaïlande. On y voit un client étranger perdre totalement son calme au moment de régler son addition, invectiver violemment les membres du personnel puis bousculer physiquement un employé qui tentait simplement de clarifier la facture et de calmer la situation. Partagée des milliers de fois en quelques heures, la vidéo a déclenché une avalanche de messages de solidarité envers l’équipe du restaurant.',
            'Les internautes thaïlandais comme de nombreux résidents expatriés de Chiang Mai ont condamné sans détour un comportement jugé inacceptable et indigne d’une ville réputée pour la courtoisie et la douceur de son accueil. Plusieurs commentateurs ont appelé les propriétaires de l’établissement à déposer plainte officiellement auprès de la police locale afin que ce type d’agression ne reste pas impuni et ne se banalise pas dans les quartiers touristiques.',
            'Du côté des restaurateurs de Nimman et de la vieille ville, cet incident rappelle la nécessité de protéger les jeunes serveurs et serveuses confrontés à des clients agressifs, notamment lorsque l’alcool s’en mêle. La majorité écrasante des visiteurs de Chiang Mai reste heureusement respectueuse et chaleureuse, mais les professionnels estiment que la tolérance zéro doit prévaloir dès qu’un désaccord verbal dégénère en geste physique.',
          ],
        },
        {
          id: 'cm-3',
          kicker: 'Eau & Environnement',
          headline: 'Surveillance de l’arsenic dans les rivières du Nord : six points fluviaux élevés mais eau du robinet et récoltes confirmées sûres',
          subheadline:
            'Le DDPM suit de près les bassins de la Kok, Sai, Ruak et du Mékong tout en rassurant sur les 39 stations d’eau potable contrôlées',
          location: 'Chiang Mai / Nord',
          byline: 'Rédaction Environnement',
          paragraphs: [
            'Les autorités environnementales et le Département de prévention et d’atténuation des catastrophes (DDPM) maintiennent une surveillance scientifique étroite sur plusieurs grands cours d’eau du Nord de la Thaïlande, notamment les rivières Kok, Sai, Ruak et le Mékong. Selon les derniers bulletins d’analyse rendus publics, des concentrations élevées d’arsenic ont été détectées sur six points de prélèvement en rivière, un phénomène que les experts relient aux activités minières en amont de la frontière et aux sédiments transportés par les crues saisonnières.',
            'Afin de dissiper toute inquiétude inutile au sein des populations locales et des voyageurs, les services sanitaires ont parallèlement multiplié les tests sur l’ensemble de la chaîne alimentaire et du réseau domestique. Le bilan se veut rassurant : les 39 usines de traitement d’eau potable inspectées dans la région respectent pleinement les normes de sécurité sanitaire, et les échantillons de produits agricoles cultivés localement n’ont révélé aucune contamination dangereuse pour les consommateurs.',
            'Les autorités provinciales recommandent néanmoins aux riverains d’éviter de consommer directement de l’eau brute puisée dans les sections surveillées des rivières et de suivre attentivement les bulletins périodiques du ministère de la Santé publique. Sur le plan diplomatique et technique, Bangkok continue par ailleurs de réclamer une meilleure coopération transfrontalière afin de tarir les sources de pollution métallique à l’origine de ces anomalies.',
          ],
        },
        {
          id: 'cm-4',
          kicker: 'Hommage collectif',
          headline: 'Plus d’1,1 million de fleurs de bois de santal façonnées dans les 25 districts de Chiang Mai',
          subheadline:
            '650 représentants de sept groupes ethniques des montagnes se réunissent au Centre des congrès pour un hommage émouvant',
          location: 'Chiang Mai',
          byline: 'Rédaction Culture',
          paragraphs: [
            'L’attachement profond du Nord de la Thaïlande à la Reine Mère Sirikit, longtemps marraine des projets royaux d’artisanat et de développement montagnard, s’est illustré de façon bouleversante à Chiang Mai. À travers les vingt-cinq districts de la province, des milliers de bénévoles, villageois, étudiants et artisans ont confectionné à la main plus d’1,1 million de fleurs de bois de santal destinées aux cérémonies d’hommage. Au Centre international des congrès et d’expositions de Chiang Mai, quelque 650 membres issus de sept groupes ethniques des hauts plateaux, revêtus de leurs costumes traditionnels brodés, ont uni leurs voix et leurs prières dans un tableau d’une rare dignité.',
            'Pour de nombreuses familles Karen, Hmong, Lahu, Akha, Lisu, Mien et Palong, l’hommage revêt une dimension très personnelle. Les initiatives royales lancées il y a plusieurs décennies ont permis de remplacer durablement la culture du pavot par le café arabica, le thé, les fraises, les fleurs coupées et le tissage d’art, offrant aux villages reculés des revenus stables et une fierté culturelle renouvelée.',
            'Malgré l’affluence exceptionnelle, les cérémonies se sont déroulées dans une sérénité absolue, rythmée par les mélodies traditionnelles du Lanna. Les organisateurs ont salué un élan d’unité provinciale qui restera gravé dans la mémoire collective de Chiang Mai bien au-delà de cette semaine de décembre.',
          ],
        },
        {
          id: 'cm-5',
          kicker: 'Saison fraîche & Festivals',
          headline: 'Fleurs en majesté jusqu’au 3 janvier, nuits étoilées à Chiang Dao et fraîcheur matinale à 16 degrés',
          subheadline:
            'Le Charming Chiang Mai Flower Festival bat son plein tandis que les amateurs d’astronomie profitent des ciels limpides d’hiver',
          location: 'Chiang Mai',
          byline: 'Rédaction Voyages',
          paragraphs: [
            'C’est sans conteste la plus belle saison pour arpenter Chiang Mai et ses vallées environnantes. Avec des matinées vivifiantes oscillant entre 15 et 18 degrés et des après-midis secs baignés d’une lumière dorée, la capitale du Nord vit au rythme du « Charming Chiang Mai Flower Festival », qui déploie jusqu’au 3 janvier 2027 ses parterres spectaculaires de tulipes, lys, hortensias et installations lumineuses nocturnes au parc Chaloem Phrakiat. Familles thaïlandaises venues du Sud et touristes internationaux s’y pressent dès la tombée du jour pour immortaliser les allées fleuries.',
            'Un peu plus au nord, la réserve de ciel étoilé de Chiang Dao attire en cette mi-décembre les passionnés d’astronomie et de photographie nocturne. Dans le sillage de la pluie de météores des Géminides et grâce à l’air limpide d’altitude, la voûte céleste y apparaît d’une netteté saisissante loin de la pollution lumineuse urbaine. Les petits lodges de montagne et cafés panoramiques surplombant les mers de brume matinales affichent d’ailleurs complet sur plusieurs week-ends.',
            'Avec l’arrivée annoncée d’un nouveau souffle d’air froid dès le 20 décembre, le mercure pourrait encore perdre quelques degrés sur les sommets du Doi Inthanon et du Doi Ang Khang. De quoi ravir tous ceux qui rêvent de déguster un café torréfié local en respirant l’air pur des montagnes du Lanna.',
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
      subtitle: 'Plateau du Nord-Est, météo hivernale, sport régional, traditions et grands projets',
      editionPage: 'Pages 15–16',
      weather: {
        regionKey: 'isaan',
        regionName: 'Isaan / Korat (TMD)',
        currentC: 33,
        summary:
          'Temps sec et venteux avant que l’Isaan ne soit la première région touchée par la poussée froide du 20 décembre, faisant chuter le thermomètre de 4 à 6 °C.',
        days: [
          { dayLabel: 'Jeu 17/12', conditionKey: 'cool-clear', conditionText: 'Venteux, nuit douce 20 °C', highC: 33, lowC: 20, rainPct: 5 },
          { dayLabel: 'Ven 18/12', conditionKey: 'cool-clear', conditionText: 'Sec, brise du nord-est', highC: 32, lowC: 19, rainPct: 5 },
          { dayLabel: 'Sam 19/12', conditionKey: 'cool-clear', conditionText: 'Refroidissement en soirée', highC: 30, lowC: 17, rainPct: 5 },
        ],
      },
      articles: [
        {
          id: 'isa-1',
          kicker: 'Alerte météo hivernale',
          headline: 'L’Isaan en première ligne du coup de froid : le TMD annonce une chute de 4 à 6 degrés dès le 20 décembre',
          subheadline:
            'Les nuits glisseront sous les 18 °C dans les plaines et jusqu’à 13–15 °C sur les collines de Loei, Nong Khai et Sakon Nakhon',
          location: 'Nakhon Ratchasima / Isaan',
          byline: 'Rédaction Nord-Est',
          spanTwoColumns: true,
          photoSlotId: 'photo_isaan_expo',
          photoCaption: 'Les marchés matinaux de l’Isaan se préparent à une chute brutale des températures dès le 20 décembre.',
          pullQuote:
            '« Quand le vent descend de Chine sur le plateau de Korat, les couvertures épaisses et les braseros matinaux reprennent vite du service. »',
          paragraphs: [
            'Les habitants du Nord-Est thaïlandais vont bientôt pouvoir ressortir pulls en laine, écharpes et chaussettes épaisses du fond des armoires. Dans son dernier bulletin prévisionnel, le Département météorologique thaïlandais (TMD) avertit que le plateau de l’Isaan sera la toute première région du Royaume frappée par une puissante poussée d’air froid en provenance de Chine à partir du dimanche 20 décembre. Le changement ne passera pas inaperçu : le mercure devrait plonger de 4 à 6 degrés Celsius en l’espace de 48 heures, accompagné de rafales sèches venues du nord-est.',
            'Concrètement, les températures minimales nocturnes tomberont sous la barre des 18 degrés dans la plupart des grandes villes de plaine comme Nakhon Ratchasima, Khon Kaen, Udon Thani et Ubon Ratchathani. Dans les zones montagneuses et les plateaux élevés des provinces de Loei, Phu Kradueng, Sakon Nakhon et Nakhon Phanom, les thermomètres pourraient même afficher entre 13 et 15 degrés au lever du jour — un véritable frisson hivernal sous les tropiques qui attire chaque année des milliers de campeurs thaïlandais.',
            'Les services de santé provinciaux invitent les familles à veiller particulièrement sur les personnes âgées et les jeunes enfants, sensibles aux brusques écarts thermiques entre des matinées glacées et des après-midis encore ensoleillés autour de 28 degrés. Les pompiers rappellent également que cet air très sec combiné au vent accroît sensiblement les risques d’incendies de broussailles dans les rizières fraîchement moissonnées.',
          ],
        },
        {
          id: 'isa-2',
          kicker: 'Sport régional',
          headline: 'Futsal féminin U19 de l’ASEAN à Korat : la Thaïlande domine brillamment l’Indonésie 4 à 1',
          subheadline:
            'Le Terminal 21 Korat vibre au rythme de la toute première édition du championnat régional des moins de 19 ans',
          location: 'Nakhon Ratchasima',
          byline: 'Rédaction Sports',
          paragraphs: [
            'Ambiance électrique et drapeaux tricolores dans les tribunes du Terminal 21 Korat : à l’occasion de la toute première édition du Championnat féminin de futsal U19 de l’ASEAN organisé à Nakhon Ratchasima, la sélection thaïlandaise a envoyé un message retentissant à ses rivales en s’imposant avec autorité 4 buts à 1 face à l’Indonésie. Portées par un public bruyant et enthousiaste, les jeunes joueuses thaïlandaises ont imposé d’entrée un rythme étourdissant, combinant pressings hauts, passes redoublées millimétrées et finition clinique devant le but adverse.',
            'Cette compétition inaugurale confirme une nouvelle fois le statut de Korat comme l’une des grandes capitales sportives de Thaïlande, régulièrement choisie par les fédérations asiatiques pour la qualité de ses infrastructures couvertes et la ferveur de ses supporters. Malgré une belle réaction d’orgueil des joueuses indonésiennes en seconde période, la discipline tactique et la cohésion défensive des hôtes n’ont laissé que peu d’espaces à leurs adversaires.',
            'Pour les entraîneurs nationaux présents en tribune, ce tournoi représente un vivier précieux pour préparer la relève de l’équipe senior de futsal féminin, déjà l’une des puissances majeures du continent asiatique. La suite de la compétition au Terminal 21 promet encore de belles affiches et une superbe vitrine pour le sport féminin en Isaan.',
          ],
        },
        {
          id: 'isa-3',
          kicker: 'Commerce & Vie locale',
          headline: 'Fin des rumeurs à Nakhon Ratchasima : The Mall Korat confirme la poursuite normale de ses activités après janvier 2027',
          subheadline:
            'Le centre commercial emblématique du Nord-Est dément les spéculations locales et rassure locataires, salariés et clients',
          location: 'Nakhon Ratchasima',
          byline: 'Rédaction Économie',
          paragraphs: [
            'Les rumeurs vont vite sur les réseaux sociaux locaux, mais la direction a choisi d’y mettre un terme clair et définitif. Comme le rapporte notamment Der Farang, The Mall Korat — l’un des pôles commerciaux et de loisirs les plus emblématiques de tout le Nord-Est thaïlandais — a officiellement confirmé que ses activités se poursuivront tout à fait normalement au-delà de janvier 2027. Ces dernières semaines, des spéculations persistantes concernant un éventuel arrêt d’exploitation ou une fermeture majeure avaient circulé en ligne, suscitant l’inquiétude de certains commerçants locataires et habitués.',
            'La mise au point rassure des milliers d’employés, d’enseignes partenaires et de familles de Nakhon Ratchasima pour qui le complexe demeure, depuis son ouverture, un point de rendez-vous incontournable mêlant boutiques, gastronomie, cinéma et événements communautaires. Face à une concurrence commerciale devenue très vive à Korat avec la présence de grands centres rivaux, The Mall mise sur la fidélité de sa clientèle régionale et sur une programmation régulière d’animations familiales et de festivals culinaires.',
            'En cette seconde quinzaine de décembre, les allées décorées aux couleurs de fin d’année connaissent d’ailleurs une belle fréquentation, portée par les achats de cadeaux et le retour prochain des travailleurs originaires d’Isaan rentrant passer le Nouvel An en famille.',
          ],
        },
        {
          id: 'isa-4',
          kicker: 'Patrimoine & Festivals',
          headline: 'Première édition du festival « Nai Hoi Lueat Isan » à Khon Kaen : les caravanes de chars à bœufs à l’honneur',
          subheadline:
            'Entre histoire des marchands itinérants, Festival de la Soie et cérémonies d’hommage, la province célèbre ses racines vivantes',
          location: 'Khon Kaen',
          byline: 'Rédaction Culture',
          paragraphs: [
            'La province de Khon Kaen fait revivre l’une des épopées les plus fascinantes de l’histoire du Nord-Est avec la toute première édition du festival « Nai Hoi Lueat Isan » organisée dans le district de Mueang Khon Kaen. L’événement rend hommage aux légendaires « Nai Hoi », ces chefs de caravanes et marchands de bétail qui conduisaient autrefois leurs troupeaux et leurs charrettes à bœufs sur des centaines de kilomètres à travers les plaines et forêts jusqu’aux marchés du Centre du Royaume. Défilés de chars traditionnels, reconstitutions historiques, musique mor lam entraînante et spécialités culinaires rustiques plongent les visiteurs dans l’âme profonde de l’Isaan.',
            'Cette initiative originale s’ajoute à l’effervescence déjà suscitée par le célèbre Festival international de la soie de Khon Kaen, où les tisserandes villageoises exposent leurs plus belles pièces de soie Mudmee aux motifs géométriques transmis de mère en fille. En parallèle, la ville a également pris le temps du recueillement lors des cérémonies provinciales d’hommage à la Reine Mère Sirikit, grande protectrice précisément de cet artisanat textile qui fait vivre tant de villages du plateau.',
            'Pour les responsables touristiques de Khon Kaen, miser sur l’authenticité du patrimoine vivant — plutôt que sur des attractions standardisées — constitue la clé pour convaincre les voyageurs thaïlandais et étrangers de découvrir la richesse culturelle souvent méconnue du Nord-Est.',
          ],
        },
        {
          id: 'isa-5',
          kicker: 'Exposition horticole',
          headline: 'L’Exposition horticole internationale d’Udon Thani 2026 sert de laboratoire pour les futurs grands événements de Korat',
          subheadline:
            'Déployée sur 1 030 rai dans les zones humides de Nong Dae jusqu’au 14 mars 2027, l’expo livre déjà de précieux enseignements opérationnels',
          location: 'Udon Thani / Korat',
          byline: 'Rédaction Nord-Est',
          paragraphs: [
            'À Udon Thani, l’Exposition horticole internationale 2026 bat son plein sur les 1 030 rai des zones humides aménagées de Nong Dae, où elle accueillera les visiteurs jusqu’au 14 mars 2027. Mais au-delà des pavillons botaniques, des jardins aquatiques et des milliers de visiteurs quotidiens, ce méga-événement fait l’objet d’une observation très attentive de la part des urbanistes et décideurs de Nakhon Ratchasima. Selon le Bangkok Post, les leçons opérationnelles tirées sur le terrain à Udon Thani — gestion des flux de visiteurs, navettes électriques, entretien paysager sous climat tropical et retombées pour les producteurs agricoles locaux — sont déjà étudiées de près pour préparer les futures grandes expositions internationales de Korat.',
            'Transformer une vaste zone humide en vitrine internationale de la biodiversité et de l’agriculture durable représente un défi logistique considérable. Les organisateurs soulignent l’importance de l’accessibilité depuis l’aéroport et la gare, de la signalétique multilingue ainsi que de l’héritage durable laissé à la ville une fois les pavillons démontés : un grand parc public écologique capable d’attirer les familles et de réguler les eaux pluviales pour les décennies à venir.',
            'À l’approche de la vague de fraîcheur annoncée dès le 20 décembre, les jardins d’Udon Thani s’attendent à un pic de fréquentation pour les vacances de fin d’année. Pour tout l’Isaan, le succès de Nong Dae prouve que le Nord-Est possède désormais l’envergure nécessaire pour rivaliser avec Bangkok et Chiang Mai dans l’accueil des grands rendez-vous internationaux.',
          ],
        },
      ],
    },
  ],
};
