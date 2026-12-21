import type { NewspaperEdition } from '../types';

export const EDITION_EN: NewspaperEdition = {
  lang: 'en',
  metaTitle: 'THAILAND AKTUELL — Issue No. 9 · Monday, 21 December 2026',
  metaDescription:
    'THAILAND AKTUELL, Issue No. 9 of 21 December 2026 — Editor-in-Chief: Stephan Schmidt. Independent digital daily newspaper covering Thailand across all eight regions.',
  ui: {
    mastheadTitle: 'THAILAND AKTUELL',
    mastheadSubtitle: 'INDEPENDENT DIGITAL DAILY NEWSPAPER FOR THE KINGDOM',
    issueLine: 'Issue No. 9 · Volume 1',
    editorInChiefLine: 'Editor-in-Chief: Stephan Schmidt',
    dateLine: 'Monday, 21 December 2026 · Bangkok / Hanover',
    regionsBar: 'NATIONAL · BANGKOK · PATTAYA · KOH SAMUI · KOH CHANG · PHUKET · CHIANG MAI · ISAAN',
    languageBarLabel: 'Select language edition',
    printPdfButton: 'Print / PDF',
    exportHtmlButton: 'Save HTML',
    exportAllButton: 'All 7 HTML files',
    marketsHeading: 'Stock Market, FX & Commodities',
    marketsSubheading: 'Bangkok Reference Rates · As of 21.12.2026 (SET, BOT, GTA, EPPO)',
    stockSectionLabel: 'Thai Stock Exchange',
    fxSectionLabel: 'Exchange Rates (Baht)',
    commoditiesSectionLabel: 'Gold & Crude Oil',
    fuelSectionLabel: 'Fuel Prices (Bangkok)',
    frontWeatherHeading: 'Weather in Thailand',
    frontWeatherSubheading: 'Overview of Classic Regions · 21–23 December 2026',
    forecastLabel: '3-Day Forecast',
    cartoonHeading: 'Cartoon of the Day',
    cartoonTitle: '“Spin Cycle Instead of Entry Stamp” — Passport Control with E-Gate and Capybara',
    cartoonCaption:
      'While Suvarnabhumi opens automated e-gates for 33 countries and a runaway capybara in Pai calmly strolls home on its own, an American YouTuber gets turned away at immigration because his passport apparently went through a washing machine.',
    aiGeneratedCredit: 'AI-generated illustration',
    photoPlaceholderBadge: 'Photo Placeholder · Nano Banana 3',
    nanoBananaPromptLabel: 'English Image Prompt for Nano Banana 3:',
    copyPromptLabel: 'Copy prompt',
    copiedPromptLabel: 'Copied',
    insertPhotoLabel: 'Insert photo',
    replacePhotoLabel: 'Replace',
    removePhotoLabel: 'Remove',
    masterSyncHint: 'Inserted once in the German master edition — automatically synced across all 7 language editions.',
    goToGermanMasterLabel: 'Insert in German edition',
    photoModalTitle: 'Insert Editorial Photo (All 7 Editions)',
    photoModalUploadTab: 'Upload image file',
    photoModalUrlTab: 'Paste image URL',
    photoModalUrlPlaceholder: 'https://... or /images/my-photo.jpg',
    photoModalSave: 'Apply & hide prompt',
    photoModalCancel: 'Cancel',
    photoModalHint:
      'Once you apply the image, the Nano Banana 3 prompt disappears and the photo immediately appears across all seven language editions.',
    videoHeading: 'Editorial Video Report',
    videoPlaceholderTitle: 'Embedded Video Placeholder (Thailand National)',
    videoPlaceholderDesc:
      'Paste a YouTube, Vimeo or MP4 URL here to display a topical video feature for Issue No. 9 directly inside the national news section.',
    videoCaption: 'Editorial video report on tributes to former Prime Minister Chavalit, Suvarnabhumi’s new e-gates, and Thailand’s December cold snap.',
    videoInsertButton: 'Embed video URL',
    videoRemoveButton: 'Remove video',
    videoUrlPlaceholder: 'https://www.youtube.com/watch?v=... or https://.../video.mp4',
    impressumHeading: 'Imprint & Legal Notice',
    impressumAiNotice:
      'The articles on this page are created with the assistance of artificial intelligence and editorially reviewed prior to publication. (Die Beiträge auf dieser Seite werden mithilfe künstlicher Intelligenz erstellt und vor der Veröffentlichung redaktionell geprüft.)',
    impressumLegalIntro: 'Information pursuant to Section 5 DDG and editorially responsible pursuant to Section 18 (2) MStV:',
    impressumResponsibleLabel: 'Editor-in-Chief & Publisher',
    impressumContactLabel: 'Contact',
    impressumDisclaimerTitle: 'Disclaimer & Sources',
    impressumDisclaimerText:
      'All reports are researched daily from publicly accessible Thai and international news sources, independently summarized and editorially reviewed before publication. Despite utmost care, no liability is assumed for stock quotes, exchange rates, fuel prices or weather forecasts. External links remain outside our sphere of responsibility.',
    impressumCopyrightTitle: 'Copyright & Image Disclosure',
    impressumCopyrightText:
      'The independently written texts and newspaper layout are protected by copyright. All editorial illustrations and AI-generated visuals are discreetly labelled as AI-generated in their captions.',
    backToTopLabel: 'Back to top',
    editionsLinkedNote: 'Issue No. 9 · Linked HTML editions: de.html · th.html · en.html · ru.html · zh.html · fr.html · es.html',
  },
  frontWeatherCities: [
    { city: 'Bangkok', highC: 31, lowC: 22, conditionKey: 'cool-clear', conditionText: 'Brisk northeast wind, clear' },
    { city: 'Pattaya', highC: 31, lowC: 22, conditionKey: 'sun', conditionText: 'Sunny, dry Gulf breeze' },
    { city: 'Hua Hin', highC: 30, lowC: 22, conditionKey: 'partly-cloudy', conditionText: 'Breezy, pleasantly mild' },
    { city: 'Phuket', highC: 32, lowC: 25, conditionKey: 'sun', conditionText: 'Bright sun, calm seas' },
    { city: 'Krabi', highC: 32, lowC: 24, conditionKey: 'sun', conditionText: 'Sunny & warm' },
    { city: 'Koh Samui', highC: 29, lowC: 24, conditionKey: 'rain', conditionText: 'Rough seas (2–3 m), showers' },
    { city: 'Koh Chang', highC: 31, lowC: 23, conditionKey: 'sun', conditionText: 'Dry, fresh easterly breeze' },
    { city: 'Hat Yai', highC: 29, lowC: 23, conditionKey: 'rain', conditionText: 'Northeast monsoon & gusts' },
    { city: 'Chiang Mai', highC: 29, lowC: 16, conditionKey: 'cool-clear', conditionText: 'Cool mornings, peaks 5–15 °C' },
    { city: 'Chiang Rai', highC: 26, lowC: 12, conditionKey: 'cool-clear', conditionText: 'Cold snap, light mist' },
    { city: 'Isaan (Korat)', highC: 27, lowC: 15, conditionKey: 'cool-clear', conditionText: 'Strong gusts, notably cold' },
    { city: 'Khon Kaen', highC: 27, lowC: 14, conditionKey: 'cool-clear', conditionText: 'Cold alert, crisp night' },
  ],
  rubrics: [
    {
      id: 'ueberregional',
      title: 'THAILAND NATIONAL',
      subtitle: 'Politics, Immigration, Economy, Public Health & National Debates',
      editionPage: 'Pages 1–2',
      includeVideoPlaceholder: true,
      weather: {
        regionKey: 'national',
        regionName: 'Nationwide Trend (TMD)',
        currentC: 30,
        summary:
          'The Thai Meteorological Department (TMD) reports the peak of the strong Chinese high-pressure surge: morning lows plunge to 14–17 °C in Isaan and 5 °C on northern peaks, while rough 2–3 metre waves batter the lower Gulf through 24 December.',
        days: [
          { dayLabel: 'Mon 21.12.', conditionKey: 'cool-clear', conditionText: 'Cold snap & wind in North/Isaan', highC: 30, lowC: 14, rainPct: 10 },
          { dayLabel: 'Tue 22.12.', conditionKey: 'cool-clear', conditionText: 'Dry, crisp & sunny', highC: 30, lowC: 15, rainPct: 10 },
          { dayLabel: 'Wed 23.12.', conditionKey: 'sun', conditionText: 'Gradually milder, rough Gulf', highC: 31, lowC: 16, rainPct: 15 },
        ],
      },
      articles: [
        {
          id: 'nat-1',
          kicker: 'Obituary & History',
          headline: 'Farewell to a Political Veteran: Former Prime Minister General Chavalit Yongchaiyudh Dies at 94 in Bangkok',
          subheadline:
            'Thailand’s 22nd Prime Minister and former army chief passed away at King Chulalongkorn Memorial Hospital, leaving a legacy forever tied to the 1997 financial crisis',
          location: 'Bangkok',
          byline: 'By our Political Desk',
          spanTwoColumns: true,
          photoSlotId: 'photo_nat_cremation',
          photoCaption: 'Mourning in Bangkok: General Chavalit Yongchaiyudh helped shape Thailand’s military and democratic transition over decades.',
          pullQuote:
            '“From army commander to prime minister in the storm of the Asian financial crisis, Chavalit’s life reads like a history book of modern Thailand.”',
          paragraphs: [
            'The passing of General Chavalit Yongchaiyudh closes a long and pivotal chapter in Thailand’s modern political history. As reported by The Thaiger and national broadcasters, the former prime minister died at the age of 94 at Bangkok’s King Chulalongkorn Memorial Hospital. Widely known for decades by the affectionate nickname “Big Jiew,” Chavalit belonged to a generation of senior officers who not only steered the armed forces but later became central architects of Thailand’s parliamentary party landscape. Condolences poured in across the political spectrum on Monday morning, honouring his decades of public service and his reputation as a tireless mediator during turbulent eras.',
            'Taking office as Thailand’s 22nd prime minister in late 1996, Chavalit soon found himself at the helm during the fiercest economic storm in contemporary Southeast Asian history. In July 1997 his administration was forced to abandon the baht’s peg to the US dollar, triggering the historic Asian financial crisis that shook banks and battered millions of livelihoods. He stepped down that November to clear the way for a political reset. Earlier in the 1980s, while serving as army commander-in-chief, he had played a decisive role in ending armed insurgency through political amnesty rather than purely military force.',
            'Even after leaving Government House, Chavalit remained an influential elder statesman, founder of the New Aspiration Party, and sought-after advisor behind the scenes. Historians in Bangkok noted on Monday that his blend of military discipline, rural development ambitions for Isaan, and parliamentary pragmatism made him an unmistakable figure. As his family prepares traditional Buddhist funeral rites, the Kingdom reflects with respect on a life spanning nearly a century of Thailand’s modern triumphs and trials.',
          ],
        },
        {
          id: 'nat-2',
          kicker: 'Immigration & Airports',
          headline: 'Washed Passport and Six-Hour Myth: Suvarnabhumi Clears the Air — and Opens E-Gates for 33 Nations',
          subheadline:
            'An American creator is turned away under Section 12 with a laundered passport, a Japanese traveller apologizes after CCTV review, and TAT details fast-track e-gates',
          location: 'Bangkok / Suvarnabhumi',
          byline: 'By our Travel Desk',
          photoSlotId: 'photo_nat_tourism_fee',
          photoCaption: 'Faster arrivals: Visa-exempt travellers from 33 eligible countries can now clear automated biometric e-gates at major Thai airports.',
          paragraphs: [
            'Life at Thailand’s flagship Suvarnabhumi Airport is rarely dull ahead of Christmas, especially when viral social media claims collide with airport security cameras. According to The Thaiger, a Japanese traveller issued a formal apology admitting his viral post about being stuck in a six-hour immigration queue was inaccurate after officials released CCTV footage showing actual wait times. Almost simultaneously, immigration officers barred entry to an American content creator who had publicly urged followers to avoid Thailand. Invoking Section 12(1) of the Immigration Act, officials noted dryly that his passport was severely damaged — reportedly because it had taken a full spin through a washing machine.',
            'While the laundered travel booklet sparked lively amusement online, the Tourism Authority of Thailand (TAT) delivered welcome news for travellers whose passports stay safely out of the laundry basket. Under newly released TAT guidelines, visitors from 33 eligible countries entering visa-free can now use automated biometric passport gates at major hubs including Suvarnabhumi and Phuket. Travellers simply need an intact passport, a completed Thailand Digital Arrival Card (TDAC), and previously registered facial and fingerprint biometrics to glide past peak-season counter queues.',
            'For holiday flyers heading to Thailand this week, the twin stories offer an effortless pre-flight checklist: submit the digital arrival card, double-check that your passport was not washed with your jeans on a warm cycle, and stroll calmly through the glass e-gates. Airport officials have made it clear they know the difference between online drama and genuine service modernization — leaving well-prepared guests reaching baggage claim faster than ever.',
          ],
        },
        {
          id: 'nat-3',
          kicker: 'Culture & Economy',
          headline: 'Record Filming Year in the Kingdom: Foreign Film and TV Productions Inject 10.1 Billion Baht into Thailand',
          subheadline:
            'Department of Tourism figures from January to November already smash full-year targets as global streaming hits fill local hotels and production crews’ schedules',
          location: 'Bangkok',
          byline: 'By our Business Desk',
          paragraphs: [
            'While hotel associations debate holiday room rates, another high-profile sector is quietly delivering blockbuster returns for the Thai economy. According to the Department of Tourism, as cited by The Thaiger, foreign film, television, and commercial shoots injected a record 10.1 billion baht into Thailand between January and November — surpassing the full-year target with a whole month to spare. From emerald southern islands and neon-lit Bangkok alleys to misty northern highlands, Hollywood studios, European producers, and major Asian streaming platforms have queued up to roll cameras across the Kingdom.',
            'The boom reflects far more than photogenic sunsets and welcoming hosts. Thailand competes fiercely on the global production map thanks to veteran local cinematographers, skilled set builders, world-class post-production houses, and an attractive cash-rebate incentive programme that refunds a share of local spending. Those billions ripple well beyond studios into regional supply chains: boutique hotels in Phuket and Krabi, catering outfits in Chiang Mai, transport fleets, boat skippers, and hundreds of extras all enjoy reliable off-peak bookings.',
            'Tourism strategists prize an even bigger bonus: priceless global screen exposure. Whenever an international hit series showcases Thailand’s coastlines or street markets, waves of “set-jetting” travellers inevitably follow six months later with real luggage and holiday budgets. Small wonder officials are promising even faster filming permits — a ten-billion-baht camera crew is almost as popular as a tourist who books an entire hotel floor for a season.',
          ],
        },
        {
          id: 'nat-4',
          kicker: 'Public Health & Prevention',
          headline: 'Over 41,500 Dengue Cases Nationwide: Health Authorities Sound the Alarm Across Ten Priority Provinces',
          subheadline:
            'Despite cooler air in the North, doctors warn that dengue fever remains stubbornly active — mosquito protection and prompt medical checks remain vital in humid coastal areas',
          location: 'Nonthaburi / Bangkok',
          byline: 'By our Health Desk',
          paragraphs: [
            'Crisp winter mornings in northern and central Thailand tempt many residents and tourists into assuming mosquito season has packed up for the year. Public health officials are now stepping in with sobering figures to correct that assumption. As reported by Khaosod English, Thailand’s recorded dengue fever cases have climbed past 41,500 nationwide, with epidemiologists flagging ten provinces experiencing the highest infection rates. Recent monsoon downpours across southern and coastal areas have left countless hidden breeding spots in puddles, plant trays, and uncovered water containers.',
            'The daytime-biting Aedes aegypti mosquito is notoriously unimpressed by pleasant December breezes along the coast. Hospitals and provincial health offices are urging households, resorts, and communities to empty standing water regularly and avoid casual self-medication if fever strikes. Sudden high fever, severe headache behind the eyes, joint aches, and rashes warrant a prompt clinic check; doctors specifically warn against taking aspirin or ibuprofen when dengue is suspected because they can elevate bleeding risks.',
            'For holidaymakers, the alert calls for sensible tropical habits rather than alarm. Packing reliable DEET or icaridin repellent, wearing light long sleeves around dusk, and closing window screens remain smart basics even during Christmas week. Taking the tiny striped pest seriously protects both holiday plans and hospital staff already juggling busy festive travel.',
          ],
        },
        {
          id: 'nat-5',
          kicker: 'Tourism & Financial Markets',
          headline: '450-Baht Tourist Fee Under Fire: THA and ATTA Question Rollout Timing and Insurance Mechanics',
          subheadline:
            'As hospitality leaders warn against confusing peak-season guests, the SET Index climbs to 1,448.62 points while Brent crude drops to 88.06 dollars',
          location: 'Bangkok',
          byline: 'By our Business Desk',
          paragraphs: [
            'No sooner does Thailand’s proposed 450-baht foreign entry fee return to headlines than resistance gathers pace across the hospitality industry. According to The Thaiger, both the Thai Hotels Association (THA) and the Association of Thai Travel Agents (ATTA) have voiced serious reservations about the timing and operational mechanics of the levy. Particular scrutiny falls on its bundled tourist insurance component: industry leaders want clear answers on how the fee will be collected smoothly across airlines and land borders without double-charging insured visitors or creating fresh airport bottlenecks.',
            'In fierce regional competition with Vietnam, Japan, and Malaysia — all courting high-spending international visitors aggressively — hoteliers argue that every psychological signal counts. Roughly twelve euros may look modest on a long-haul trip, yet muddled messaging or unclear benefits risk unnecessary goodwill damage. Trade bodies are therefore urging the Tourism Ministry to publish transparent collection systems, clear emergency coverage rules, and tested airline integrations before rushing an implementation date.',
            'Meanwhile, Bangkok’s financial markets opened the week in firmer spirits. The benchmark SET Index advanced 0.51 percent on Monday to 1,448.62 points, buoyed by a sharp 2.46 percent drop in Brent crude oil to 88.06 US dollars per barrel — welcome relief for Thailand’s airlines and energy-intensive industries. In currency trade, the euro edged up to 36.61 baht and the Swiss franc to 39.45 baht, while the US dollar softened slightly to 34.20 baht and Thai 96.5 percent gold bars traded at 59,250 baht per baht weight.',
          ],
        },
      ],
    },
    {
      id: 'bangkok',
      title: 'BANGKOK',
      subtitle: 'Metropolis, Transit, Urban Policy & City Life',
      editionPage: 'Page 3',
      weather: {
        regionKey: 'bangkok',
        regionName: 'Greater Bangkok',
        currentC: 31,
        summary:
          'The cold surge has unmistakably arrived: brisk northeast winds sweep haze off the Chao Phraya, lowering morning temperatures to 22 °C with dry, comfortable 31 °C afternoons.',
        days: [
          { dayLabel: 'Mon 21.12.', conditionKey: 'cool-clear', conditionText: 'Fresh breeze, clearer air', highC: 31, lowC: 22, rainPct: 5 },
          { dayLabel: 'Tue 22.12.', conditionKey: 'sun', conditionText: 'Sunny, crisp 21 °C morning', highC: 31, lowC: 21, rainPct: 5 },
          { dayLabel: 'Wed 23.12.', conditionKey: 'partly-cloudy', conditionText: 'Mild, minimal rain risk', highC: 32, lowC: 22, rainPct: 10 },
        ],
      },
      articles: [
        {
          id: 'bkk-1',
          kicker: 'Transit & City Politics',
          headline: 'Free New Year Expressway Rides for Drivers — and Cabinet Showdown Over BTS Green and Gold Lines',
          subheadline:
            'Motorists enjoy toll-free holiday getaways to ease exit gridlock while ministers weigh transferring Bangkok’s flagship Skytrain lines to the MRTA',
          location: 'Bangkok',
          byline: 'By our City Desk',
          spanTwoColumns: true,
          photoSlotId: 'photo_bkk_rattanakosin',
          photoCaption: 'Raised toll barriers below, governance debate above: Bangkok recalibrates both highways and Skytrain lines ahead of the New Year.',
          pullQuote:
            '“Toll-free highways below and a tug-of-war over the Skytrain above — Bangkok’s transport planners will have zero quiet days before New Year’s Eve.”',
          paragraphs: [
            'Bangkok motorists heading upcountry or toward the eastern beaches for the New Year break can count on at least one cheerful holiday perk at the toll plazas. As reported by The Thaiger, authorities have approved free New Year expressway rides to ease peak getaway traffic and trim household travel costs. Lifting barriers keeps hundreds of thousands of departing cars moving smoothly rather than backing up bumper-to-bumper behind toll booths — a blessing appreciated by anyone who has ever spent an hour inching onto an outbound expressway on 30 December.',
            'High above the tarmac on the city’s elevated tracks, however, the policy picture is far more intricate. According to The Thaiger, cabinet proposals are advancing to hand over administrative oversight of the vital BTS Green Line and Gold Line to the state-run Mass Rapid Transit Authority of Thailand (MRTA). Behind the bureaucratic phrasing lies a multibillion-baht turning point for Bangkok’s rail network: unifying lines under a single authority is seen as crucial to enforcing standardized fare caps and untangling years of concession and debt disputes between City Hall and operators.',
            'Yet warnings continue to mount that lower flat-range fares starting in January could pack platforms to bursting point unless extra train sets arrive alongside policy changes. Urban transit experts remind ministers that reshuffling agency logos does not add a single carriage at Siam or Asok during rush hour. For now, pragmatic Bangkok commuters gladly accept the free holiday expressways — while quietly hoping the return trip after New Year runs just as smoothly on both road and rail.',
          ],
        },
        {
          id: 'bkk-2',
          kicker: 'Airport & Crime',
          headline: 'Interpol Red Notice and 5.9 Million Baht in Suitcases: Double Arrest Operation at Suvarnabhumi',
          subheadline:
            'Immigration and Tourist Police detain a South Korean fugitive wanted over a six-million-baht medical scam and intercept three travellers carrying undeclared cash',
          location: 'Bangkok / Suvarnabhumi',
          byline: 'By our Crime Desk',
          photoSlotId: 'photo_bkk_ferry',
          photoCaption: 'Tightened screening at international terminals: Customs and immigration teams made back-to-back high-profile interceptions at Suvarnabhumi.',
          paragraphs: [
            'Automated passport gates are not the only systems running at full speed inside Suvarnabhumi Airport this week; police and customs watchlists are working just as briskly. As The Thaiger reports, Immigration and Tourist Police executed two notable interceptions in quick succession. First, officers arrested a South Korean national sought under an Interpol Red Notice in connection with an alleged six-million-baht fraud scheme involving cardiac pacemakers and defibrillators.',
            'Only terminals away, baggage screening caught three Indian nationals attempting to pass through with undeclared cash totalling 5.9 million baht stuffed inside their luggage. Under Thai customs and currency regulations, large sums of local or foreign banknotes must be declared upon arrival or departure to curb money laundering and illicit financial flows. Customs officials promptly seized the undeclared bundles while investigators trace the origin and intended destination of the money.',
            'Security analysts in Bangkok view the swift arrests as proof that linked biometric databases and international police alerts are closing old loopholes fast. Suspects frequently gamble that peak Christmas crowds will provide easy cover, yet recent results tell the opposite story: arriving in Bangkok with an Interpol warrant or millions in unannounced banknotes is a reliable shortcut to the interrogation room rather than the taxi queue.',
          ],
        },
        {
          id: 'bkk-3',
          kicker: 'Weather & Air Quality',
          headline: 'Fresh Air Returns to the Chao Phraya: Brisk Northeast Winds Sweep Away Bangkok’s PM2.5 Haze',
          subheadline:
            'China’s high-pressure system cools capital mornings to 22 °C and clears the skyline — joggers, sidewalk cafés, and overworked air conditioners breathe a sigh of relief',
          location: 'Bangkok',
          byline: 'By our Environment Desk',
          paragraphs: [
            'Sometimes one vigorous gust from the northeast accomplishes more than ten municipal committees combined. On Monday morning, Bangkok residents woke to the sight they had missed throughout weeks of milky December haze: crisp visibility from Lumphini Park across the Chao Phraya skyline, vivid blue skies, and a dry breeze flushing fine dust out of the basin. According to The Nation and the Thai Meteorological Department (TMD), morning temperatures across Greater Bangkok dipped two to three degrees to 22–24 °C, holding daytime highs at a comfortable 31 °C.',
            'Along Sukhumvit skywalks and Silom sidewalks, the drop instantly triggered Bangkok’s endearing annual winter fashion parade. The moment thermometers touch 22 degrees at dawn, office workers proudly unpack neatly folded cardigans, denim jackets, and the occasional knitted scarf as though snow flurries were imminent. European visitors in short sleeves smile warmly over their iced coffee while secretly relishing a morning stroll through Rattanakosin that does not turn into a sauna workout within five minutes.',
            'Environmental researchers gently note that crisp air remains a temporary gift from the high-pressure ridge. Once winds slacken mid-week and stagnant inversions return, heavy holiday traffic could nudge PM2.5 levels upward again. Until then, Bangkok is soaking up every cool breath — filling city parks at dawn, throwing apartment windows wide open, and giving electricity meters a rare festive breather.',
          ],
        },
        {
          id: 'bkk-4',
          kicker: 'City Life & Tribute',
          headline: 'Second Day at Sanam Luang: Tens of Thousands Visit the Royal Crematorium in Quiet Order',
          subheadline:
            'Steady queues continue into the Monday workweek under shaded tents while Ratchaprasong’s shopping boulevards sparkle with holiday lights',
          location: 'Bangkok',
          byline: 'By our City Desk',
          paragraphs: [
            'Following Sunday’s moving public opening, disciplined crowds continued flowing onto Sanam Luang throughout Monday morning. School groups, families travelling from nearby provinces, and respectful overseas visitors lined up calmly beneath white shade canopies as cool morning breezes eased the wait. Free shuttle buses from major transit hubs and Chao Phraya express boats kept access smooth, while volunteers distributed drinking water and guides detailing the intricate craftsmanship of the gilded Meru pavilions.',
            'Just a few kilometres east, Bangkok simultaneously displays its cosmopolitan festive spirit. Around Ratchaprasong, CentralWorld, Siam Paragon, and riverside Iconsiam, towering illuminated Christmas trees and glowing tunnels draw thousands of evening strollers posing for holiday snapshots. Few capitals balance deep national reverence in their historic heart with joyful international festivities in their commercial districts quite so effortlessly.',
            'Traffic police still urge visitors bound for the Grand Palace area to rely on the MRT to Sanam Chai or river ferries instead of braving narrow Old City streets by car. Combining a quiet morning tribute at Sanam Luang with an evening walk through the breezy, sparkling downtown boulevards offers an unforgettable snapshot of Bangkok this week.',
          ],
        },
        {
          id: 'bkk-5',
          kicker: 'Road Safety & Police',
          headline: 'Holiday Safety Offensive on Bangkok Roads: Police Ramp Up Drunk-Driving, Helmet and Seatbelt Checks',
          subheadline:
            'Even before the official New Year road-safety count begins, officers tighten inspections at bus hubs and nightlife exits following recent fatal crashes',
          location: 'Bangkok',
          byline: 'By our National Desk',
          paragraphs: [
            'For Thailand’s traffic police, the toughest stretch of the calendar begins well before New Year’s Eve. As Pattaya Mail and national authorities report, police in Bangkok and along major outbound highways have stepped up a sweeping safety campaign targeting drunk driving, speeding, and missing helmets or seatbelts. The renewed push follows sobering highway statistics and recent fatal collisions nationwide, including a tragic crash in which a bus slammed into a checkpoint, killing a police officer.',
            'At Bangkok’s major coach terminals — Mo Chit, Ekkamai, and Sai Tai Mai — transport inspectors are conducting stricter breathalyser tests on intercity drivers alongside checks on worn tyres and emergency exits. Officers also warn against early-morning microsleep hazards when fatigued drivers merge onto northern and northeastern highways overnight. Inside the capital, mobile evening checkpoints near entertainment zones aim to stop festive dinners from turning into midnight tragedies.',
            'Safety advocates welcome the early crackdown while urging authorities to sustain enforcement well beyond 3 January. For anyone navigating Bangkok on two or four wheels this week, the smartest move costs nothing: strap on the helmet, click the seatbelt, and hail a cab or Skytrain after a second festive drink.',
          ],
        },
      ],
    },
    {
      id: 'pattaya',
      title: 'PATTAYA',
      subtitle: 'Eastern Seaboard, Tourism, Nightlife & City Management',
      editionPage: 'Page 4',
      weather: {
        regionKey: 'pattaya',
        regionName: 'Pattaya & Eastern Seaboard',
        currentC: 31,
        summary:
          'Crisp, dry peak-season air along the bay: abundant sunshine, daytime highs near 31 °C, moderate northeast breezes, and pleasantly cool 22 °C evenings.',
        days: [
          { dayLabel: 'Mon 21.12.', conditionKey: 'sun', conditionText: 'Sunny, brisk cool breeze', highC: 31, lowC: 22, rainPct: 5 },
          { dayLabel: 'Tue 22.12.', conditionKey: 'sun', conditionText: 'Clear, pleasantly dry air', highC: 31, lowC: 22, rainPct: 5 },
          { dayLabel: 'Wed 23.12.', conditionKey: 'partly-cloudy', conditionText: 'Fair, light coastal wind', highC: 31, lowC: 23, rainPct: 10 },
        ],
      },
      articles: [
        {
          id: 'pty-1',
          kicker: 'City Order & Nightlife',
          headline: '55,660-Baht Walking Street Bill and Soi 6 Footpath Sweep: Pattaya Cleans Up Before Christmas',
          subheadline:
            'An Italian visitor’s eye-watering bar tab sparks uproar as City Hall inspects public land boundaries and clears encroaching parking along Second Road',
          location: 'Pattaya',
          byline: 'By our Eastern Seaboard Correspondent',
          spanTwoColumns: true,
          photoSlotId: 'photo_pty_tomorrowland',
          photoCaption: 'Reclaiming sidewalks in high season: Pattaya officials survey public boundaries and footpath encroachments along Second Road and Soi 6.',
          pullQuote:
            '“Clear boundaries on the pavement and clear prices on the menu — Pattaya cannot afford sour headlines ahead of its New Year countdown.”',
          paragraphs: [
            'In Pattaya, a single printed bar receipt can sometimes set the entire resort city talking overnight. As Pattaya Mail reports, an Italian tourist expressed disbelief after being handed a staggering 55,660-baht bill at a venue on famous Walking Street. The incident rippled swiftly across visitor forums and local business circles, where reputable restaurateurs and hoteliers dread viral pricing disputes that tarnish the city’s hard-won holiday appeal just as December bookings hit peak levels.',
            'Almost simultaneously, municipal inspectors moved decisively on another chronic downtown headache. City officials began checking public land boundaries and tackling illegal footpath parking and commercial encroachment along busy corridors such as Soi 6 and Second Road. Anyone who has tried pushing a stroller or rolling suitcase down cluttered city pavements without stepping into multi-lane traffic is quietly cheering City Hall’s overdue tidy-up.',
            'Both City Hall and Tourist Police stress the campaign is designed to protect fairness rather than dampen Pattaya’s famous festive energy. Visible price menus at every bar and unobstructed emergency and pedestrian routes matter more than ever as massive Christmas and New Year crowds arrive. And for visitors, one timeless Walking Street rule still beats every guidebook tip: confirm prices before buying rounds for the entire counter.',
          ],
        },
        {
          id: 'pty-2',
          kicker: 'Police & Extradition',
          headline: 'Hotel Lobby Arrests: Police Capture Two Fugitives Wanted in New York and an Interpol Murder Suspect in Pattaya',
          subheadline:
            'Bang Lamung immigration officers nab two men tied to an alleged call-centre wire-fraud ring alongside a separate arrest of a Turkish Red Notice fugitive',
          location: 'Pattaya / Bang Lamung',
          byline: 'By our Crime Desk',
          paragraphs: [
            'International fugitives hoping to vanish quietly into Pattaya’s bustling tourist crowds are discovering that the resort city has become a remarkably tight net. According to The Thaiger, immigration police operating in Bang Lamung arrested two Indian nationals right inside a hotel lobby. Both men were wanted by a New York court over alleged wire fraud and money-laundering schemes linked to an international call-centre scam.',
            'The enforcement sweep did not stop there. As Pattaya Mail additionally reported, local officers apprehended a Turkish fugitive sought for murder under an Interpol Red Notice in a separate operation. Mandatory electronic hotel reporting (TM30), biometric border matching, and direct liaison channels with foreign embassies have dramatically narrowed hiding spaces for wanted suspects posing as carefree winter tourists.',
            'For the overwhelming majority of law-abiding residents, retirees, and holidaymakers in Pattaya and Jomtien, the arrests bring reassuring news ahead of the festive week. Pattaya’s message to the world is unmistakable: sun-seekers are warmly welcomed, but anyone dodging a New York courtroom or an Interpol notice should reconsider unpacking.',
          ],
        },
        {
          id: 'pty-3',
          kicker: 'Immigration & Social Media',
          headline: 'Visa Revoked After Livestream Outburst: Authorities Move to Deport Russian Influencer Over Bottle Throw',
          subheadline:
            'After viral footage showed the streamer hurling a bottle at a woman in Pattaya, immigration police cancel his stay and place him on the blacklist',
          location: 'Pattaya',
          byline: 'By our Eastern Seaboard Correspondent',
          paragraphs: [
            'A handful of online attention-seekers still confuse viral views with immunity from local law, yet Pattaya’s immigration authorities keep reminding them otherwise. As The Thaiger reports, immigration police revoked the visa of a Russian content creator who went viral after throwing a bottle at a woman during a livestream in Pattaya. Rather than internet fame, the stunt earned him blacklisting and pending deportation from the Kingdom.',
            'The swift sanction joins a growing series of firm enforcement actions across Pattaya, Phuket, and Koh Samui against disrespectful behaviour staged for social media clicks. Thai netizens had reacted with swift outrage to the clip, questioning why visitors treat local communities as props for reckless stunts. Officials reiterated that hospitality carries clear legal boundaries and that assaulting or harassing others immediately forfeits the privilege of staying in Thailand.',
            'Respectful travel vloggers and ordinary holidaymakers have nothing to worry about from the zero-tolerance line. For the disruptive few chasing cheap shock value, however, the lesson could hardly be clearer: one foolish throw on camera books a one-way ticket home faster than any travel agent.',
          ],
        },
        {
          id: 'pty-4',
          kicker: 'Street Safety & Patrols',
          headline: 'Assault Near Tukcom on South Pattaya Road Prompts Heightened Pre-Christmas Police Patrols',
          subheadline:
            'After a tourist is punched for declining to hand over money — alongside minor visitor scuffles — officers step up downtown patrols and sobriety checks',
          location: 'Pattaya',
          byline: 'By our Eastern Seaboard Correspondent',
          paragraphs: [
            'An unsettling downtown incident has renewed focus on street safety and social outreach in South Pattaya ahead of the holidays. As The Thaiger reports, a Pakistani tourist was assaulted and punched in the face by a homeless man on South Pattaya Road near the Tukcom electronics mall after declining a demand for money. Bystanders and medics assisted the injured visitor while police launched an investigation and combed surrounding streets.',
            'Combined with several minor, alcohol-fuelled tourist altercations noted by Pattaya Mail, the incident prompted police and local authorities to reinforce their holiday security deployment early. Joint patrols of local officers, Tourist Police, and volunteer interpreters are stepping up visibility along South Pattaya Road, Beach Road, and major shopping hubs alongside nightly sobriety checkpoints. Social advocates also emphasize that long-term shelter and mental-health programmes are needed alongside policing to address street homelessness compassionately.',
            'Visitors should keep the isolated incident in proportion: amid hundreds of thousands of guests enjoying a near-sold-out Christmas week, the vast majority of the city remains friendly, lively, and safe. Staying in well-lit corridors and steering calmly past aggressive panhandlers keeps evening strolls relaxed.',
          ],
        },
        {
          id: 'pty-5',
          kicker: 'Community & High Season',
          headline: 'Christmas Gatherings Under Palms: Expat Clubs and Winter Visitors Celebrate Festive Week in Pattaya and Jomtien',
          subheadline:
            'Dry 31 °C afternoons, breezy 22 °C evenings, and packed community calendars usher in Christmas Eve across the Eastern Seaboard',
          location: 'Pattaya / Jomtien',
          byline: 'By our Society Desk',
          paragraphs: [
            'While sleet and grey skies dominate much of Northern Europe, long-stay expats and winter visitors in Pattaya and Jomtien are enjoying the exact December climate that justifies a twelve-hour flight. Sunny 31 °C afternoons, noticeably lower humidity, and cool 22 °C coastal breezes have transformed promenades from Naklua to Na Jomtien into bustling evening meeting points. As Der Farang highlights, German-speaking clubs, churches, charities, and longstanding restaurants are hosting packed Advent gatherings, charity fundraisers, and traditional holiday dinners.',
            'From Pratumnak to Jomtien and the Eastside, bakeries and kitchens already fill the air with aromas of roast goose, red cabbage, stollen, and potato salad — lovingly prepared by veteran expat chefs and Thai cooks who know their regulars’ festive cravings by heart. Seeing guests in short sleeves singing carols beside glowing tropical Christmas trees captures the joyful contrast that draws generations of winter regulars back to the Eastern Seaboard.',
            'With hotels approaching full occupancy for 24 December, restaurateurs urge latecomers to reserve Christmas Eve tables promptly. Those craving quieter shores can head just south to Bang Saray’s breezy wooden seafood piers for clear views across the Gulf without the downtown bustle.',
          ],
        },
      ],
    },
    {
      id: 'koh-samui',
      title: 'KOH SAMUI',
      subtitle: 'Gulf Islands, Ferries, Tourism & Island Infrastructure',
      editionPage: 'Page 5',
      weather: {
        regionKey: 'koh-samui',
        regionName: 'Koh Samui & Gulf Islands',
        currentC: 29,
        summary:
          'Strengthening northeast monsoon in the lower Gulf: TMD forecasts rough 2–3 metre waves (higher in showers). Small boats remain ashore through 24 December, with bright spells between clouds.',
        days: [
          { dayLabel: 'Mon 21.12.', conditionKey: 'rain', conditionText: 'Rough seas, gusty, showers', highC: 29, lowC: 24, rainPct: 55 },
          { dayLabel: 'Tue 22.12.', conditionKey: 'rain', conditionText: 'Windy, 2–3 m waves, clouds', highC: 29, lowC: 24, rainPct: 50 },
          { dayLabel: 'Wed 23.12.', conditionKey: 'partly-cloudy', conditionText: 'Brighter, seas still choppy', highC: 30, lowC: 24, rainPct: 35 },
        ],
      },
      articles: [
        {
          id: 'samui-1',
          kicker: 'Marine Weather & Ferries',
          headline: 'Three-Metre Waves in the Gulf: Authorities Keep Small Boats Ashore Through Christmas Eve While Big Ferries Watch Forecasts',
          subheadline:
            'The TMD warns of rough seas around Koh Samui, Koh Phangan, and Koh Tao — travellers catching onward flights are urged to build generous buffer time',
          location: 'Koh Samui / Surat Thani',
          byline: 'By our Southern Desk',
          spanTwoColumns: true,
          photoSlotId: 'photo_samui_pier',
          photoCaption: 'Choppy Gulf waters: With waves running two to three metres high, small excursion craft around Koh Samui stay safely moored in harbour.',
          pullQuote:
            '“On the big car ferries only your coffee sloshes — but for small longtail boats, harbour rest applies straight through 24 December.”',
          paragraphs: [
            'While northern Thailand celebrates crisp dry winter air, the exact same strengthening northeast monsoon is showing its rougher temper across the lower Gulf of Thailand. According to Thai Meteorological Department (TMD) advisories reported by The Thaiger and Thai PBS World, brisk winds are whipping up waves of two to three metres around Koh Samui, Koh Phangan, Koh Tao, and Surat Thani — exceeding three metres in thundershower zones. Maritime authorities have strongly urged all small vessels to stay ashore through 24 December.',
            'For island holidaymakers, the advisory means small speedboat snorkelling excursions or spontaneous longtail charters along exposed coasts may face short-notice delays or cancellations. Larger vehicle ferries such as Raja and Seatran linking Donsak and Samui, along with high-speed Lomprayah catamarans, continue operating subject to daily marine forecasts. Local travel agencies strongly recommend adding extra buffer hours — or an overnight cushion near the airport — before tight onward flight connections.',
            'Beach lifeguards and resort teams along Chaweng, Lamai, and Bophut are also closely monitoring red warning flags and coastal rip currents. Relief is already visible on the charts, however: forecasters expect winds and swell to ease noticeably around Christmas Eve, returning the Gulf to calmer holiday waters.',
          ],
        },
        {
          id: 'samui-2',
          kicker: 'Festive Peak & Pricing',
          headline: 'Christmas Eve Full Moon on Koh Phangan: Ferry Surge Meets 14,000-Baht New Year Gala Surcharges on Samui',
          subheadline:
            'Haad Rin’s 24 December Full Moon Party and 31 December countdown fuel massive inter-island traffic as luxury resorts enforce mandatory festive dinner fees',
          location: 'Koh Samui / Koh Phangan',
          byline: 'By our Southern Desk',
          paragraphs: [
            'A full moon landing squarely on Christmas Eve is an astronomical jackpot for Koh Phangan — and a serious logistical test for Koh Samui’s ferry piers. Published festive schedules show Haad Rin beach hosting its famed Full Moon Party this Thursday, 24 December, followed just seven days later by its massive New Year’s Eve countdown. Already on Monday, waves of international revellers are pouring through Samui Airport and piers at Bang Rak and Maenam toward the neighbouring island.',
            'On Koh Samui itself, peak-season demand shows up not only on packed flight manifests but vividly on resort invoices. Regional travel guides have flagged a longstanding luxury hotel custom that routinely catches first-timers off guard: many upscale Samui resorts enforce mandatory New Year’s Eve gala dinner surcharges reaching up to 14,000 baht per adult — even for guests who would happily trade a tuxedo buffet for barefoot Pad Thai at a beach shack.',
            'Seasoned Gulf travellers take the festive rush in stride by checking small print early, booking ferry seats in advance, and keeping an eye on marine updates. Whether relaxing in Samui’s quieter southern coves or dancing beneath Phangan’s Christmas Eve moon, the archipelago promises an unforgettable end to 2026.',
          ],
        },
        {
          id: 'samui-3',
          kicker: 'Police & Licensing',
          headline: 'Unlicensed “Tantric” Studio Raided on Koh Phangan: Tourist Police Arrest Russian Operator',
          subheadline:
            'An arrest following a female tourist’s complaint highlights tighter inspections of illegal home-run foreign businesses across the Gulf islands',
          location: 'Koh Phangan / Koh Samui',
          byline: 'By our Crime Desk',
          paragraphs: [
            'Authorities across Surat Thani’s Gulf islands are sending an unmistakable pre-holiday warning that unlicensed wellness operations have no place in the archipelago. As The Thaiger reports, Tourist Police on Koh Phangan arrested a Russian man accused of running an illegal tantric massage business from his residence after a female tourist filed a formal complaint alleging he groped her during a session.',
            'Officers quickly determined the suspect held neither a valid work permit nor health-service licences — a double violation in Thailand, where traditional massage and several personal services remain strictly regulated. Investigators have initiated charges covering both the alleged assault and unauthorized employment, with visa revocation and blacklisting expected to follow.',
            'Reputable spa operators and certified wellness retreats across Koh Samui and Koh Phangan welcomed the decisive police response as essential to protecting the islands’ hard-earned reputation. Separating world-class licensed sanctuaries from dubious social-media backroom schemes benefits residents and honest visitors alike.',
          ],
        },
        {
          id: 'samui-4',
          kicker: 'Infrastructure & Flood Readiness',
          headline: 'January Start for Nathon Pier Upgrade: Samui Modernizes Key Ferry Hub and Flood Defences',
          subheadline:
            'After early-December 180mm flash floods hit Chaweng, island planners advance major Nathon pier works from January to August 2027 alongside drainage upgrades',
          location: 'Koh Samui',
          byline: 'By our Southern Desk',
          paragraphs: [
            'Memories of early December’s severe monsoon deluge remain vivid across Koh Samui, after roughly 180 millimetres of rain in a single day flooded low-lying Chaweng roads, forced temporary school closures, and left a foreign motorist scrambling from a sinking SUV. Attention is now squarely focused on making the island’s core infrastructure tougher for 2027. According to The Thaiger and regional plans, major upgrades to Nathon’s busiest ferry pier are scheduled to kick off in January 2027 and run through August.',
            'Simultaneously, provincial officials are advancing funding talks for a secondary pier on Koh Phangan to handle surging passenger and cargo flows more reliably during choppy monsoon spells. Local businesses around Chaweng and canals such as Bang Tao are also pressing for permanent pump capacity and wider drainage channels rather than last-minute floodgate scrambles, alongside ongoing refinement of the disaster agency’s cell-broadcast emergency alerts.',
            'For Koh Samui, the upgrades represent a vital investment in its year-round standing as a premier island hub. Putting Nathon Pier on a concrete renovation timeline offers welcome reassurance to commuters, ferry crews, and guests alike.',
          ],
        },
        {
          id: 'samui-5',
          kicker: 'Tourism & Seasonal Turn',
          headline: 'Between Lingering Monsoon Clouds and Sunshine: Why Samui’s Holiday Order Books Stay Packed',
          subheadline:
            'Despite choppy seas early this week, forecasters expect drier late-December spells as boutique resorts and flights run near capacity into New Year',
          location: 'Koh Samui',
          byline: 'By our Travel Desk',
          paragraphs: [
            'Step off a flight at Koh Samui’s open-air garden airport this Monday and it is immediately clear that passing monsoon clouds are not dampening Christmas spirits. Boutique hotels across Bophut, Choeng Mon, and Fisherman’s Village report robust occupancy for the next fortnight, while luxury hillside villas along the north coast have few last-minute openings left. Seasoned visitors know this third week of December marks the traditional pivot toward Samui’s sunniest, driest window from January through April.',
            'Restaurateurs and tour desks are feeling the welcome lift after the soggy start to the month. Evening walking streets buzz with holiday shoppers, beach clubs light torches along the sand, and whenever a brief shower sweeps across the palms, island life simply pauses for an hour of coffee or Thai massage before sunshine returns. Transparent guidance from hoteliers — steering guests toward sturdy ferries rather than small boats until seas calm — keeps satisfaction high.',
            'With brighter intervals and easing winds forecast around Christmas Eve, Koh Samui enters the festive home stretch in buoyant mood, proving once again that its tropical charm easily outlasts three metres of Gulf swell.',
          ],
        },
      ],
    },
    {
      id: 'koh-chang',
      title: 'KOH CHANG',
      subtitle: 'Trat Archipelago, Marine Park, Ferries & Eastern Gulf',
      editionPage: 'Page 6',
      weather: {
        regionKey: 'koh-chang',
        regionName: 'Koh Chang & Trat Archipelago',
        currentC: 31,
        summary:
          'Superb Eastern Gulf island weather: dry high-pressure air brings bright sunshine, comfortable 31 °C highs, and a fresh, clear easterly breeze across Koh Chang, Koh Mak, and Koh Kood.',
        days: [
          { dayLabel: 'Mon 21.12.', conditionKey: 'sun', conditionText: 'Sunny, fresh easterly breeze', highC: 31, lowC: 23, rainPct: 10 },
          { dayLabel: 'Tue 22.12.', conditionKey: 'sun', conditionText: 'Dry & clear, calm coves', highC: 31, lowC: 22, rainPct: 10 },
          { dayLabel: 'Wed 23.12.', conditionKey: 'partly-cloudy', conditionText: 'Mostly sunny, mild nights', highC: 31, lowC: 23, rainPct: 10 },
        ],
      },
      articles: [
        {
          id: 'chang-1',
          kicker: 'Tourism & Festivities',
          headline: 'Christmas Sprint on White Sand: Koh Chang Draws Crowds with Christmas Eve “Bikini Run” and 90%-Plus Occupancy',
          subheadline:
            'Elephant Island alongside Koh Kood and Koh Mak rides a stellar December wave powered by dry sunshine, European winter escapes, and playful beachfront events',
          location: 'Koh Chang / Trat',
          byline: 'By our Eastern Seaboard Desk',
          spanTwoColumns: true,
          photoSlotId: 'photo_chang_bay',
          photoCaption: 'Sunny festive rush on Koh Chang: Over 90 percent occupancy and the Christmas Eve “Bikini Run” highlight a thriving high season.',
          pullQuote:
            '“Swap heavy coats for running shoes and sea spray — Koh Chang greets Christmas Eve with sunshine and resorts over 90 percent full.”',
          paragraphs: [
            'While Europe scrambles through last-minute holiday shopping in freezing rain, Koh Chang is serving up a far breezier version of Christmas cheer. As Bangkok Post, The Thaiger, and Pattaya Mail report, Trat’s largest island — along with tranquil neighbours Koh Kood and Koh Mak — is enjoying a standout high-season surge. Hotel occupancy topped 90 percent as early as the Father’s Day holiday weekend on the back of strong international arrivals, and local operators are keeping momentum high with lively holiday draws including the festive “Koh Chang Bikini Run” on Christmas Eve.',
            'Along the western beaches from White Sand and Klong Prao to Kai Bae, the atmosphere strikes a sweet balance: vibrant enough for twinkling beachside dining and full dive boats, yet far more laid-back than Thailand’s mega-resorts. Dry easterly breezes make 31 °C afternoons feel remarkably effortless, and families love how easily an afternoon swim pairs with a quick drive up into lush rainforest hills.',
            'Local hoteliers see the packed December ledgers as rich reward for years of patient stewardship. Spontaneous travellers hoping to hop across this week should book ahead before boarding the ferry — prime beachfront bungalows are virtually spoken for until the New Year.',
          ],
        },
        {
          id: 'chang-2',
          kicker: 'Infrastructure & Debate',
          headline: 'Mainland Bridge to Koh Chang: Debate Reignites Between Ending Ferry Queues and Protecting Island Rainforest',
          subheadline:
            'Tourism and logistics advocates welcome faster crossings to Trat while conservationists warn of steep costs, road congestion, and ecological strain',
          location: 'Koh Chang / Trat',
          byline: 'By our Business Desk',
          paragraphs: [
            'No sooner does Koh Chang celebrate bumper high-season bookings than Trat’s perennial mega-project debate roars back to life: should a fixed bridge link the island to the mainland? As Bangkok Post reports, renewed discussions have brought tourism leaders, engineers, and residents back to the table. Supporters argue a bridge would eliminate notorious holiday ferry queues, trim transport costs for groceries and building supplies, and guarantee rapid emergency medical transfers to mainland hospitals.',
            'On the island itself, scepticism runs equally deep. Environmentalists, boutique resort owners, and many locals point out that the short ferry crossing has long served as a natural filter shielding Koh Chang from unchecked day-trip traffic. The island’s steep, winding coastal roads already strain under peak-season cars, while massive construction bills and potential impacts on coral beds and marine habitats remain unresolved.',
            'For now, the proposed Trat–Koh Chang span stays a classic Thai crossroads between modern convenience and unspoiled character. Years of studies and public hearings still lie ahead — leaving plenty of time for visitors to savour the breezy 30-minute ferry crossing as the proper start of island time.',
          ],
        },
        {
          id: 'chang-3',
          kicker: 'Region & Stability',
          headline: 'Calm Beaches Despite Frontier Headlines: Trat Keeps Strict Border Checks Distinct from Peaceful Island Life',
          subheadline:
            'Eastern tourism and commerce have stabilized following earlier border tensions — Koh Chang, Koh Mak, and Koh Kood operate smoothly at peak capacity',
          location: 'Trat / Chanthaburi',
          byline: 'By our National Desk',
          paragraphs: [
            'Travellers scanning international headlines about tight monitoring at certain eastern frontier checkpoints along the Cambodian border occasionally wonder whether Trat’s holiday islands are affected. Local reporting from Bangkok Post and Tourism Authority of Thailand (TAT) guidance provide a clear answer: no. While security forces maintain strict vigilance at specific inland frontier posts in Chanthaburi and Trat after earlier tensions, coastal resorts across Koh Chang, Koh Mak, and Koh Kood are operating peacefully, smoothly, and at full festive capacity.',
            'Provincial authorities and hospitality groups are working steadily to ensure broad advisories aimed at remote border zones are not misapplied to offshore islands dozens of kilometres away. Over 90 percent occupancy proves that international tour operators and seasoned travellers understand the geography well, and highway transfers from Bangkok to Laem Ngop piers continue running smoothly.',
            'Maintaining that clear distinction between attentive inland border management and warm coastal hospitality underpins Trat’s recovery, letting residents and holidaymakers focus squarely on orchards, fresh seafood, and serene Gulf sunsets.',
          ],
        },
        {
          id: 'chang-4',
          kicker: 'Marine Park & Snorkelling',
          headline: 'Crisp Easterly Breeze and Clear Water: Koh Rang Snorkel Trips Thrive Under Dry High-Pressure Skies',
          subheadline:
            'In contrast to rougher lower-Gulf waters, Mu Ko Chang National Park enjoys inviting reef conditions as rangers enforce strict mooring and coral rules',
          location: 'Koh Chang / Koh Rang',
          byline: 'By our Environment Desk',
          paragraphs: [
            'While two-to-three-metre monsoon swells keep small craft docked around Koh Samui and Koh Phangan, geography hands the upper Eastern Gulf a winning card this week. Sheltered by the mainland and bathed in dry northern high-pressure air, Koh Chang’s western bays and the protected coral reefs around Koh Rang are offering inviting clarity for snorkellers, divers, and kayakers, topped off by crisp, glowing December sunsets.',
            'Rangers from Mu Ko Chang National Park are pairing the high-season rush with diligent conservation checks. Tour boats must tie exclusively to designated mooring buoys rather than dropping anchors onto fragile hard corals, and single-use plastics and reef-harming sunscreens remain prohibited inside protected waters. Local captains and dive masters increasingly champion the rules, knowing healthy reefs secure their livelihoods for decades to come.',
            'Anyone boarding a morning boat from Bang Bao pier this Christmas week can expect vivid marine life alongside reassuring marine stewardship — plus one friendly tip from skippers: pack a light long-sleeve shirt for the brisk easterly breeze on the ride back.',
          ],
        },
        {
          id: 'chang-5',
          kicker: 'Ferries & Travel Tips',
          headline: 'Holiday Ferry Timetable Alert: Trat Pier Operators Warn of Peak Queues on 24 and 31 December',
          subheadline:
            'Drivers and minivan passengers from Bangkok are advised to reach Ao Thammachat before 10 a.m. as extra shuttle sailings brace for the festive exodus',
          location: 'Laem Ngop / Koh Chang',
          byline: 'By our Travel Desk',
          paragraphs: [
            'Every Koh Chang regular knows the mild suspense of approaching Laem Ngop: how long is today’s car queue at Ao Thammachat pier? Entering Christmas week, ferry operators and Trat transport officials are urging drivers and van travellers to plan ahead, especially for 24 December and the long New Year weekend. Alongside overseas tourists arriving via Trat Airport or Suvarnabhumi transfers, thousands of Bangkok families will soon drive east in private vehicles.',
            'To keep waiting times manageable, large vehicle ferries switch to frequent continuous departures whenever decks fill. Even so, experienced transfer drivers advise arriving before 10 a.m. and never cutting it close for the final early-evening sailing. Foot passengers enjoy far greater agility, stepping smoothly into waiting songthaew trucks upon reaching the island.',
            'The same golden rule applies to the post-New Year return on 2 and 3 January: grab an early morning coffee and catch one of the first two boats rather than idling in an afternoon traffic queue, carrying that relaxed island calm all the way back to the mainland.',
          ],
        },
      ],
    },
    {
      id: 'phuket',
      title: 'PHUKET',
      subtitle: 'Andaman Coast, Airport, Roads, Justice & Marine Conservation',
      editionPage: 'Page 7',
      weather: {
        regionKey: 'phuket',
        regionName: 'Phuket & Andaman Sea',
        currentC: 32,
        summary:
          'Stable, bright high-season weather on the Andaman coast: generous sunshine, 32 °C afternoons, and dry breezes, with mariners advised to note regional wind shifts.',
        days: [
          { dayLabel: 'Mon 21.12.', conditionKey: 'sun', conditionText: 'Sunny, pleasant breeze', highC: 32, lowC: 25, rainPct: 10 },
          { dayLabel: 'Tue 22.12.', conditionKey: 'sun', conditionText: 'Bright sun, warm nights', highC: 32, lowC: 24, rainPct: 10 },
          { dayLabel: 'Wed 23.12.', conditionKey: 'partly-cloudy', conditionText: 'Fair, brief passing clouds', highC: 32, lowC: 25, rainPct: 15 },
        ],
      },
      articles: [
        {
          id: 'phuket-1',
          kicker: 'Economy & Infrastructure',
          headline: '5.6 Billion Baht Boost: After EDC Thailand Wraps Up, Phuket Focuses on Airport E-Gates and Chalong–Patong Road',
          subheadline:
            'The music mega-festival leaves a hefty economic windfall, 33-nation automated e-gates speed up arrivals, and the stalled mountain road budget rises by 33 million baht',
          location: 'Phuket',
          byline: 'By our Andaman Desk',
          spanTwoColumns: true,
          photoSlotId: 'photo_phuket_traffic',
          photoCaption: 'High-season momentum on Thailand’s largest island: Riding a 5.6-billion-baht festival boost, Phuket welcomes peak Christmas arrivals.',
          pullQuote:
            '“Billions from a global festival and slick automated gates at the airport — now Phuket’s mountain asphalt needs to catch up.”',
          paragraphs: [
            'As the final basslines of EDC Thailand 2026 fade across Phuket, business owners and tourism officials are tallying a sparkling December windfall. According to The Thaiger, the massive music festival drew huge crowds and generated an anticipated economic boost of around 5.6 billion baht across hotels, beach clubs, restaurants, and local transport. Arrivals are also getting a welcome upgrade under newly published Tourism Authority of Thailand (TAT) rules permitting eligible visa-exempt travellers from 33 nations — with completed TDAC forms and registered biometrics — to breeze through automated e-gates at Phuket International Airport.',
            'Road infrastructure, however, continues demanding patience. As The Phuket News reports, authorities have increased the budget for the long-stalled Chalong–Patong road project by 33 million baht after an earlier tender failed to attract bidders. Rising construction material prices and tricky hillside terrain had deterred contractors at the previous ceiling, even as daily bottlenecks over Patong’s hills test commuters and holiday shuttles alike.',
            'Together, the two developments sum up modern Phuket in a nutshell: world-class events and booming hospitality revenues on one hand, and road capacity constantly racing to keep pace on the other. Residents hope the extra budget finally brings reliable earthmovers onto the hillside before another record season arrives.',
          ],
        },
        {
          id: 'phuket-2',
          kicker: 'Justice & Anti-Corruption',
          headline: 'Graft Probe in Kamala: NACC Finds Grounds for Criminal Charges Against Former Local Officials',
          subheadline:
            'Thailand’s National Anti-Corruption Commission targets former Kamala OrBorTor figures over allegedly unlawful building permits issued on public land',
          location: 'Kamala / Phuket',
          byline: 'By our National Desk',
          paragraphs: [
            'Where coastal hillside plots fetch eye-watering prices, temptation around building permits rarely lingers far away. As The Phuket News reports, the National Anti-Corruption Commission (NACC) has found grounds to pursue criminal charges against former officials of the Kamala subdistrict administration (OrBorTor) over the allegedly unlawful issuance of construction permits on public land.',
            'The ruling strikes a raw nerve across Phuket, where civic groups, environmentalists, and legitimate buyers have long raised alarms over murky land titles, aggressive hillside clearing, and shrinking public beach access along the west coast. Past heavy downpours and landslides have repeatedly demonstrated the real-world dangers when construction encroaches on protected slopes. Seeing the NACC step in sends a pointed reminder across local councils island-wide.',
            'While the former officials remain presumed innocent pending court proceedings, the broader message resonates clearly across Phuket’s property market: a friendly local stamp offers no lasting shield once national anti-graft investigators open the archive.',
          ],
        },
        {
          id: 'phuket-3',
          kicker: 'Police & Order',
          headline: 'Dine-and-Dash on CCTV and Street-Racing Crackdown: Phuket Police Busy on Two Fronts',
          subheadline:
            'Officers track two foreign diners filmed skipping a restaurant tab while nocturnal traffic sweeps log twelve minors involved in illegal street racing',
          location: 'Phuket',
          byline: 'By our Crime Desk',
          paragraphs: [
            'Phuket’s police stations are juggling two very different types of headline-grabbing misconduct this Christmas week. In the hospitality sector, The Thaiger reports that local authorities are tracking two foreign men caught clearly on CCTV skipping out on their bill at a Phuket restaurant. Given razor-sharp camera footage and the island’s tight network of hotels and scooter rentals, vanishing after an unpaid dinner tends to prove far harder than dine-and-dash culprits expect.',
            'Far more dangerous to public safety is the second front. According to the Bangkok Post, Phuket police have intensified their crackdown on illegal street racing, logging twelve minors in ongoing nocturnal operations. Modified motorbikes roaring down bypass roads without helmets or lights endanger both teen riders and unsuspecting motorists; alongside fines and bike seizures, police are increasingly holding parents accountable.',
            'Whether chasing brazen restaurant bill-skippers or silencing reckless midnight racers, the firm enforcement draws warm applause from Phuket business owners and families eager to keep the island’s peak season welcoming and safe.',
          ],
        },
        {
          id: 'phuket-4',
          kicker: 'Fire Safety & Accountability',
          headline: 'Unanswered Questions Over Patong Blaze: Public Demands Transparency After Fire Claimed Eleven Lives',
          subheadline:
            'More than a month after the deadly tragedy, critics press authorities to release clear findings on the exact cause and tighten venue fire inspections',
          location: 'Patong / Phuket',
          byline: 'By our Andaman Desk',
          paragraphs: [
            'Beneath Patong’s festive holiday lights and busy beach promenades, a sombre question refuses to fade. As The Phuket News reports, authorities face mounting public pressure and sharp criticism for remaining silent on the precise cause of the devastating Patong fire that claimed eleven lives more than a month ago. Bereaved relatives, residents, and safety advocates are calling for transparent forensic findings rather than prolonged silence.',
            'In a dense coastal district where thousands of visitors and staff sleep and work in tightly packed shophouses, guesthouses, and entertainment venues, pinpointing what went wrong is far more than a procedural footnote. Fire-safety specialists want clear answers on whether faulty wiring, blocked exits, missing alarms, or lax inspections compounded the disaster — because only honest diagnosis drives enforceable upgrades elsewhere.',
            'Observers expect provincial leaders to deliver concrete findings promptly once the holiday rush subsides. Lasting hospitality safety begins not with polished brochures, but with the courage to confront hard lessons so such a tragedy never strikes again.',
          ],
        },
        {
          id: 'phuket-5',
          kicker: 'Wildlife & Andaman Coast',
          headline: 'Beacon of Hope North of Phuket: Third Leatherback Turtle Nest of the Season Discovered in Phang Nga',
          subheadline:
            'Marine biologists celebrate fresh nesting tracks of the endangered sea giants as dedicated beach patrols guard the eggs around the clock',
          location: 'Phang Nga / Phuket',
          byline: 'By our Environment Desk',
          paragraphs: [
            'Amid stories of holiday congestion and courtroom probes, a heartening dispatch arrives from the quiet sandy beaches just north of Phuket. As Pattaya Mail reports citing environmental officials, coastal monitors in neighbouring Phang Nga province have discovered the third leatherback sea turtle nest of the current season. The world’s largest sea turtles are critically endangered and return only to clean, quiet, dimly lit beaches to bury their clutches deep in warm sand.',
            'Spotting the unmistakable wide flipper tracks at dawn, marine biologists and local volunteers swiftly marked and fenced the nest against stray dogs, curious beachgoers, and high tides. Over the coming weeks, rangers will monitor sand temperatures until tiny hatchlings emerge for their famed midnight dash into the Andaman surf.',
            'For Phuket and Phang Nga alike, the third nest is more than charming wildlife news: it is tangible proof that quieter coastal conservation zones and litter-free shores pay off — arguably the finest Christmas gift the Andaman coast could ask for.',
          ],
        },
      ],
    },
    {
      id: 'chiang-mai',
      title: 'CHIANG MAI',
      subtitle: 'Northern Thailand, Environment, Culture, Winter Chill & Border',
      editionPage: 'Page 8',
      weather: {
        regionKey: 'chiang-mai',
        regionName: 'Chiang Mai & Northern Thailand',
        currentC: 28,
        summary:
          'Crisp northern winter magic: refreshing 15–17 °C valley mornings, biting 5–15 °C chills on high mountain peaks like Doi Inthanon, patches of morning mist, and sunny 28–29 °C afternoons.',
        days: [
          { dayLabel: 'Mon 21.12.', conditionKey: 'cool-clear', conditionText: 'Cool morning, very cold peaks', highC: 29, lowC: 16, rainPct: 10 },
          { dayLabel: 'Tue 22.12.', conditionKey: 'cool-clear', conditionText: 'Clear, crisp 15 °C dawn', highC: 29, lowC: 15, rainPct: 5 },
          { dayLabel: 'Wed 23.12.', conditionKey: 'sun', conditionText: 'Sunny, dry & comfortable', highC: 30, lowC: 16, rainPct: 5 },
        ],
      },
      articles: [
        {
          id: 'cm-1',
          kicker: 'Environment & Smog Prevention',
          headline: '50,000-Baht Reward for Zero Fires: Chiang Mai Launches Early Offensive Against 2027 Super El Niño Smog',
          subheadline:
            'Officials offer forest-edge villages cash incentives alongside live hotspot tracking to keep dry-season smoke at bay before burning season begins',
          location: 'Chiang Mai',
          byline: 'By our Northern Desk',
          spanTwoColumns: true,
          photoSlotId: 'photo_cm_doitung',
          photoCaption: 'Prevention over smoke: Forest-edge communities around Chiang Mai can earn 50,000-baht incentives by staying completely fire-free.',
          pullQuote:
            '“Far wiser to reward a smoke-free village with 50,000 baht than pay billions in health and tourism losses once the haze rolls in.”',
          paragraphs: [
            'While travellers currently sip pour-over coffee in Chiang Mai’s Old City under clear 16 °C morning skies, provincial planners are already looking months ahead with urgent realism. Meteorologists warn that a predicted super El Niño could leave northern forests and farmland dangerously parched in 2027. As The Thaiger reports, Chiang Mai officials have launched a proactive 2027 wildfire mitigation strategy well ahead of schedule, offering forest-edge villages a 50,000-baht incentive if they maintain zero fires through the dry season.',
            'Backing up the community reward is newly launched real-time hotspot tracking data that combines satellite alerts with local ranger networks, helping village fire teams snuff out small flare-ups in steep hill country before they explode into hillside blazes. The shift from top-down scolding to tangible local rewards reflects a pragmatic lesson: rural communities that cut firebreaks and manage forest litter deserve concrete partnership rather than blame.',
            'Hoteliers, cafés, and clean-air advocates across Chiang Mai warmly applaud the early push. Keeping the “Rose of the North” breathable well into spring is vital for residents and visitors alike — and pairing cash incentives with real-time monitoring gives 2027 a much brighter starting chance.',
          ],
        },
        {
          id: 'cm-2',
          kicker: 'Environment & Diplomacy',
          headline: 'Arsenic 28 Times Above Safe Limit: Thailand Presses China to Investigate 50 Myanmar Mines',
          subheadline:
            'Alarming Sai River readings along the Chiang Rai border spark diplomatic pressure while Thailand and the UN FAO launch soil remediation across 30 northern sites',
          location: 'Chiang Rai / Chiang Mai',
          byline: 'By our Northern Desk',
          paragraphs: [
            'While northern skies shine crystal clear this week, an invisible threat in border rivers is commanding urgent attention from Chiang Rai to Bangkok. According to The Thaiger and Bangkok Post, Thailand has officially pressed China to investigate investors and buyers linked to roughly 50 mining operations across the border in northern Myanmar. The diplomatic push follows troubling test data showing arsenic levels in the Sai River along the Chiang Rai frontier reaching 28 times the safe threshold.',
            'For riverside farmers, fishers, and families, water security is no abstract debate. To shield local farmland, Thailand is simultaneously partnering with the United Nations Food and Agriculture Organization (FAO) on a pilot soil-remediation programme spanning roughly 30 sites across Chiang Mai and Chiang Rai, testing sustainable techniques to neutralize heavy metals and safeguard crops.',
            'Environmental scientists emphasize, however, that domestic clean-up alone cannot solve the crisis while untreated effluent from unregulated upstream mines flows unchecked downstream. Bangkok’s direct call on Beijing underscores a simple truth of geography: rivers recognize neither visas nor border fences.',
          ],
        },
        {
          id: 'cm-3',
          kicker: 'City Beat & Expat Community',
          headline: 'Lifetime Ban Over Quesadilla Dispute and San Kamphaeng House Fire Stir Chiang Mai',
          subheadline:
            'A popular Mexican eatery permanently bars a foreign diner caught shoving staff on CCTV, while rescuers pull an injured couple from a two-storey home fire',
          location: 'Chiang Mai',
          byline: 'By our Northern Desk',
          paragraphs: [
            'Chiang Mai’s normally tranquil Old City and expat cafés buzzed with several sharp local dispatches over the weekend. As The Thaiger reports, Miguel’s Mexican Restaurant permanently banned a foreign customer after CCTV footage captured him shoving a staff member into a pillar during an argument over an extra pork charge on his quesadilla. Online reaction rallied firmly behind the restaurant team: losing your temper over a handful of baht for extra toppings has no welcome in Thailand’s gentlest major city.',
            'Far more distressing was a residential fire in San Kamphaeng district east of town, where flames severely damaged a two-storey home, leaving a bedridden foreign man and his wife with burns and injuries. Neighbours and firefighters battled dense smoke to assist the couple while investigators examine the cause. Separately, immigration police cracked down on an illegal Myanmar-run nominee business ring in Chiang Mai, arresting several suspects.',
            'Together, the stories highlight how closely neighbourly care, legal compliance, and everyday courtesy shape life in a growing international hub. While the community sends warm wishes to the injured couple in San Kamphaeng, hospitality hosts have drawn a crisp line against rude behaviour at the dining table.',
          ],
        },
        {
          id: 'cm-4',
          kicker: 'Mae Hong Son & Pai',
          headline: 'Homeward Bound on Four Paws: Runaway Capybara in Pai Calmly Walks Itself Back Home',
          subheadline:
            'An adorable northern wildlife tale delights Thailand — while nearby in Mae Hong Son, police detain a Swiss traveller over a one-day visa overstay',
          location: 'Pai / Mae Hong Son',
          byline: 'By our Society Desk',
          paragraphs: [
            'Amid heavy news on global markets, border rivers, and cold snaps, the laid-back mountain valley of Pai in Mae Hong Son delivered Monday’s most endearing headline. As the Bangkok Post reports, local residents and wildlife rescuers launched a lively search after two capybaras — those perpetually zen South American rodents beloved across social media — slipped out of their enclosure. While rescuers promptly retrieved one escapee, a runaway capybara delighted locals by casually finding its own way straight back home without a map or collar.',
            'Residents joked online that after sampling the chilly northern morning air and downtown coffee prices, the world’s chillest mammal simply decided home comforts beat freelance adventure. A few kilometres away in Mae Hong Son, a human brush with authorities proved far less whimsical: according to The Thaiger, police detained a 38-year-old Swiss man at a hotel following a convenience-store dispute, with subsequent passport checks revealing a single-day visa overstay.',
            'In northern Thailand’s misty valleys, gentle comedy and strict paperwork often live just one bend apart. The capybara can expect an upgraded garden latch — and travellers have a friendly reminder to check passport stamps before heading to the shops.',
          ],
        },
        {
          id: 'cm-5',
          kicker: 'Winter & Tourism',
          headline: 'Five Degrees on Mountain Peaks, 16 in Town: Cold Surge Turns the North into Thailand’s Winter Wonderland',
          subheadline:
            'Crisp dawns on Doi Inthanon and misty mornings across Chiang Mai and Chiang Rai keep flower gardens, hill cafés, and night markets packed for Christmas week',
          location: 'Chiang Mai / Doi Inthanon',
          byline: 'By our Travel Desk',
          paragraphs: [
            'For hundreds of thousands of domestic travellers from Bangkok and southern provinces, Thailand’s most cherished seasonal wish has arrived right on cue: genuine winter air without needing a passport. According to the Thai Meteorological Department (TMD), the Chinese high-pressure surge has pushed northern mountaintops down to a brisk 5 to 15 °C, while valleys across Chiang Mai, Chiang Rai, and Lampang wake to refreshing 15 to 22 °C mornings draped in delicate mist. Pre-dawn crowds atop Doi Inthanon happily bundle into knit beanies just to watch their breath steam beside the official thermometer sign.',
            'Down in town, festive energy spills onto every lane. Winter flower gardens bloom brightly, cafés along Nimmanhaemin Road pour endless mugs of locally grown northern Arabica, and night markets around Tha Phae Gate glow with sizzling skewers and hot soup stalls. With TMD forecasting cool conditions lingering into mid-week before easing slightly around 23–24 December, guesthouses, boutique resorts, and highland campsites are nearly booked solid.',
            'Motorists and riders heading into mountain bends toward Mae Rim, Chiang Dao, or Pai should watch for early mist and actually pack a warm sweater alongside sunglasses — late December in northern Thailand is the one tropical spot where a proper jacket earns its keep at sunrise.',
          ],
        },
      ],
    },
    {
      id: 'isaan',
      title: 'ISAAN',
      subtitle: 'Northeast Thailand, Cold Snap, Railways, Mekong & Daily Life',
      editionPage: 'Page 9',
      weather: {
        regionKey: 'isaan',
        regionName: 'Isaan (Northeast Thailand)',
        currentC: 27,
        summary:
          'Sharpest temperature plunge in the Kingdom: strong winds and cold surges drop Isaan readings by 4–6 °C to 14–17 °C at dawn, with cold-weather alerts active in every province.',
        days: [
          { dayLabel: 'Mon 21.12.', conditionKey: 'cool-clear', conditionText: 'Cold alert, 14 °C, windy', highC: 27, lowC: 14, rainPct: 5 },
          { dayLabel: 'Tue 22.12.', conditionKey: 'cool-clear', conditionText: 'Dry, brisk & crystal clear', highC: 28, lowC: 15, rainPct: 5 },
          { dayLabel: 'Wed 23.12.', conditionKey: 'sun', conditionText: 'Sunny, slightly milder', highC: 29, lowC: 16, rainPct: 5 },
        ],
      },
      articles: [
        {
          id: 'isaan-1',
          kicker: 'Weather & Alerts',
          headline: '14 Degrees and Biting Gusts: Cold Front Hits Isaan Full Force with Alerts Across Every Province',
          subheadline:
            'The TMD reports a four-to-six-degree plunge across the Northeast — communities distribute blankets and warn against dry-wind brush fires',
          location: 'Khon Kaen / Nakhon Ratchasima',
          byline: 'By our Isaan Desk',
          spanTwoColumns: true,
          photoSlotId: 'photo_isaan_expo',
          photoCaption: 'Winter bite across the Northeast: Morning lows near 14 °C and brisk winds bring out jackets and scarves across Isaan.',
          pullQuote:
            '“A four-to-six-degree overnight plunge and whistling northeast gusts — Isaan is feeling its sharpest December chill in years.”',
          paragraphs: [
            'No part of Thailand feels the arriving Chinese cold surge more keenly this Monday than the sweeping plains of the Northeast. As the Thai Meteorological Department (TMD), The Thaiger, and The Star report, temperatures across Isaan have tumbled four to six degrees, plunging early-morning thermometers to 14–17 °C from Loei, Nong Khai, and Udon Thani down to Khon Kaen, Ubon Ratchathani, and Nakhon Ratchasima. Gusty dry winds make dawn feel even sharper, keeping cold-weather alerts active in every province of the region.',
            'For elderly villagers, young children, and households living in airy timber homes without indoor heating, sudden winter snaps are far more than charming seasonal novelty. Local charities and provincial officials are distributing blankets and warm jackets while warning residents never to light charcoal braziers inside closed bedrooms or attempt to warm up with heavy alcohol — both recurring winter hazards. Fire brigades also flag heightened brushfire danger as parched air and strong gusts can whip tiny roadside sparks into fast-moving field blazes.',
            'At dawn markets from Khon Kaen to Korat, however, spirits stay lively: steaming bowls of rice porridge, grilled sticky rice, and hot soy milk sell out in record time. Forecasters expect high pressure to soften gently around 23–24 December, leaving Isaan officially the chilliest living room in Thailand for a couple more mornings.',
          ],
        },
        {
          id: 'isaan-2',
          kicker: 'Rail & Cross-Border Trade',
          headline: 'Dedicated Mekong Railway Bridge Set for 2030: Thailand, Laos and China Seal Cross-Border Rail Plan',
          subheadline:
            'Trilateral talks lock in a rail-only Nong Khai–Vientiane crossing with dual-gauge tracks as Bangkok–Korat high-speed rail reaches 59 percent completion',
          location: 'Nong Khai / Korat',
          byline: 'By our Business Desk',
          paragraphs: [
            'Even as winter winds rattle tin roofs across Isaan, transport planners are cementing one of Southeast Asia’s most consequential infrastructure links. According to Lao news agency KPL and The Nation reporting from the second Trilateral Joint Working Group meeting in Vientiane, Thailand, Laos, and China formally agreed to target 2030 for completing a dedicated rail-only bridge across the Mekong River between Nong Khai and Vientiane. The span will finally relieve bottlenecks at the First Thai-Lao Friendship Bridge, where trains currently share space with trucks and cars.',
            'Engineered for seamless regional trade, the bridge will carry both standard-gauge (1.435m) and metre-gauge (1.0m) tracks, directly linking Thailand’s future high-speed rail line with the existing Laos–China Railway. On the Thai side, the Ministry of Transport reported that Phase 1 of the Bangkok–Nakhon Ratchasima high-speed railway is now roughly 59 percent complete, while double-track upgrades pushing north from Korat through Khon Kaen to Nong Khai advance steadily ahead of Phase 2 bidding expected in 2027.',
            'For northeastern farmers, fruit exporters, and logistics hubs, a direct rail corridor toward southern China unlocks transformative speed for durians, mangoes, and manufactured goods — while letting passengers dream of boarding one sleek train from Bangkok through Isaan straight to Luang Prabang and Kunming.',
          ],
        },
        {
          id: 'isaan-3',
          kicker: 'Mobility & Cross-Border Travel',
          headline: '“Bus to Air” Rolls Out: AirAsia and Transport Co. Link Isaan Straight to Laos from 2,500 Baht',
          subheadline:
            'State bus operator BKS and the budget carrier launch a single through-ticket connecting northeastern provinces with cross-border Laos routes ahead of peak travel',
          location: 'Udon Thani / Nong Khai',
          byline: 'By our Travel Desk',
          paragraphs: [
            'Travellers across the Northeast do not need to wait until 2030 for smoother cross-border connections. As Khaosod English reports, AirAsia and state coach operator Transport Co. (BKS) have rolled out their new “Bus to Air” service linking Isaan provinces seamlessly with Laos starting at 2,500 baht. The combined ticket eliminates the awkward juggling of separate flights, terminal taxis, and cross-border bus counters.',
            'The integrated route fills a practical gap for residents of provinces without major airports as well as independent tourists keen to pair a Thai holiday with a few days in Vientiane or northern Laos. Synchronized departure schedules reduce missed-connection headaches right as Christmas and New Year crowds pack bus terminals across Udon Thani, Khon Kaen, and Nong Khai.',
            'Upper-Isaan tourism boards also hope smoother transit persuades more international visitors to pause along the way for ancient Khmer sanctuaries, winter lotus lakes, and fiery local cuisine before crossing the Mekong.',
          ],
        },
        {
          id: 'isaan-4',
          kicker: 'Health & Local Festivals',
          headline: 'Buriram Festival Piercing Warning: Doctors Caution Against Unhygienic Fairground Stalls',
          subheadline:
            'After a local teenager faces serious ear-cartilage infection risks following a winter fair piercing, physicians urge families to stick to sterile clinics',
          location: 'Buriram',
          byline: 'By our Health Desk',
          paragraphs: [
            'December and January turn Isaan into a vibrant parade of temple fairs and winter festivals complete with Ferris wheels, Mor Lam concerts, and bustling night stalls. Behind the festive neon, however, doctors are flagging an easily overlooked health hazard. As The Thaiger reports, a cautionary case in Buriram drew regional attention after a young teenager suffered severe cartilage infection risks following an unhygienic ear piercing at a local festival stall.',
            'Physicians explain that upper-ear cartilage carries far less blood flow than soft earlobes. Once bacteria enter via unsterilized piercing guns, reused needles, or dusty fairground surfaces, painful abscesses can escalate quickly, threatening lasting deformity and requiring prolonged antibiotics or minor surgery. Pop-up market booths almost never maintain hospital-grade sterilization equipment or clean running water.',
            'Provincial health offices across Isaan are urging parents and teens never to gamble on a spur-of-the-moment 50-baht piercing between cotton-candy stands and loudspeakers — keeping Buriram’s winter fair memories filled with festival photos rather than emergency-room visits.',
          ],
        },
        {
          id: 'isaan-5',
          kicker: 'Holidays & Homecoming',
          headline: 'Quiet Winter Days from Korat to Udon Thani: How the Northeast Prepares for the New Year Homecoming Wave',
          subheadline:
            'Rest stops along Mittraphap Highway, regional coach hubs, and village communities gear up for hundreds of thousands returning from Bangkok and eastern factories',
          location: 'Nakhon Ratchasima / Udon Thani',
          byline: 'By our Isaan Desk',
          paragraphs: [
            'A peaceful post-harvest hush still rests over Isaan’s villages on Monday, yet anticipation is already building for Thailand’s greatest annual family reunion. Within days, hundreds of thousands of sons, daughters, and grandchildren from Bangkok offices, Rayong factories, and Phuket resorts will stream homeward along Mittraphap Road (Highway 2) in packed pickups, express buses, and trains. Highway agencies and police have begun setting up extra rest tents, free coffee stops, and safety patrols along steep climbs near Pak Chong.',
            'Provincial centres like Nakhon Ratchasima, Khon Kaen, Udon Thani, and Ubon Ratchathani are already seeing lively early shopping across local markets and repair shops. Meanwhile, growing numbers of overseas long-stay travellers are discovering Isaan’s quiet winter charm: crystal-clear cool mornings, welcoming towns, sweeping parks like Khao Yai, and honest street-food prices far removed from coastal holiday surcharges.',
            'When families gather next weekend around steaming outdoor Moo Krata grills beneath clear starry skies with warm blankets draped over their shoulders, Isaan’s true character shines brightest — warm-hearted, grounded, and entirely unbothered by a crisp December wind.',
          ],
        },
      ],
    },
  ],
};
