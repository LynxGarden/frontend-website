// ---------------------------------------------------------------------------
// Delta Studio — content source of truth (EN + SL)
// Edit copy / business data here, then run `node build.mjs` to regenerate HTML.
// Open items (missing data, Brevo setup) are tracked in docs/todo.md.
// ---------------------------------------------------------------------------

// Global, language-independent configuration ------------------------------
export const site = {
  // Canonical origin + base path. The site is served from GitHub Pages under
  // the custom domain deltastudio.si at the root (CNAME file in repo root).
  baseUrl: 'https://deltastudio.si',
  basePath: '/',

  brand: 'Delta Studio',
  tagline: { sl: 'vadbeni center · fizioterapija · pilates', en: 'training centre · physiotherapy · pilates' },

  // Address (real) — Bežigrad, Ljubljana.
  street: 'Mašera-Spasićeva ulica 8',
  postalCode: '1000',
  city: 'Ljubljana',
  district: 'Bežigrad',
  region: 'Osrednjeslovenska',
  country: 'SI',
  countryName: 'Slovenia',
  latitude: 46.07611,
  longitude: 14.50866,

  openingYear: '2027',
  copyrightYear: '2026',

  // Brevo hosted forms (Brevo → Contacts → Forms → Share → "Use the form URL").
  // Paste each form's URL, e.g. https://xxxx.sibforms.com/serve/MUIFA... — the
  // site posts straight to it, so no secret key is needed. While empty, the
  // forms show a "not connected yet" message. See docs/brevo-setup.md.
  brevo: {
    waitlistFormUrl: 'https://977721e9.sibforms.com/serve/MUIFACpYtEjMq51trurH3hPor41RRZZhD8MDWT6uvq4mrcFr1sgoq32TQcjc7H72_LIkHwoFXWPCAX4b-GTPIWJMn_HEF-7OZdwkqyVPeKvz2tNdWrPtefMIIzc6vob1pCEtleaFVI2Gic3GPf7MZkychoPFTTpT5MBbiW9iPF9eSsgnJ-_3HYTq72XYbM1Bnga8gWDadyPjhJ4-2w==',
    contactFormUrl: 'https://977721e9.sibforms.com/serve/MUIFAEZrX_poZJCNgasVQaalZ_hsUNNTy-bFxq7Ni5tw50udr28YOhG3pt8ANR2aUuOkyckWYCZp1MKwGOgcsA7SdYySvBlAPQ6bBQMD3WCJ7ffDyPTNJQik9qKqoB7llEyx0Y1oidyqTa6iRIr645ZY55_XB88ECbQkDyxAQQwfTDUBl7kd5Gm-bQKhroAL1wP9It0zNhwnYFQciA==',
  },
};

// The interactive story carousels. Icons map to src/icons.mjs keys.
const JOURNEY_ICONS = [
  ['flame', 'dumbbell', 'handshake', 'wind', 'arrow'],
  ['reformer', 'waves', 'springs', 'core', 'arrow'],
  ['clipboard', 'hands', 'target', 'calendar', 'arrow'],
];

// Which carousel step uses a real video (path relative to the site root asset
// prefix). null = no video for that step.
const JOURNEY_VIDEOS = [
  ['media/delta-pullup.mp4', null, null, null, null],
  [null, null, null, null, null],
  [null, null, null, null, null],
];

// Stand-in photos (absolute URLs) for steps without a video. All are free
// Unsplash License photos (no attribution required) — swap for the studio's
// own shots when they exist. Unsplash page IDs, for reference:
//   Fitness: Pv97-3sdjdY, Il9YbhIBiOA, EP7jkMOnUcE, a1IhqqW8JQE
//   Pilates: OzALplac19o, cZ0WYsBFHhs, Lmt68LRP71s, MlqAFS1JSV0, 5S40ixhBK-I
//   Physio:  Nt5eeIKH-1s, QBzckSn4fpo, PBdLYkML-b0, IDM3n0LfNCY, Il9YbhIBiOA
const unsplash = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1920&q=80`;
const JOURNEY_IMAGES = [
  [
    null,
    unsplash('photo-1704223523449-ca3925f89dcc'), // dumbbell press
    unsplash('photo-1741156229623-da94e6d7977d'), // dumbbell rack
    unsplash('photo-1717500252747-7fb0d76be34f'), // mat class with instructor
    unsplash('photo-1717500251997-80b234166d00'), // reformer studio
  ],
  [
    unsplash('photo-1792410803877-45cd67b1488c'), // reformer, black & white
    unsplash('photo-1747238415033-b74eec07eb59'), // reformer studio
    unsplash('photo-1754257319747-df51c384c0fa'), // cadillac
    unsplash('photo-1717500250576-5ffefc5cfb93'), // cadillac, core
    unsplash('photo-1545463913-5083aa7359a6'),    // hands-on treatment
  ],
  [
    unsplash('photo-1540205895360-4ad4cffb3aa8'), // hands-on back treatment
    unsplash('photo-1768508236664-3f294aaf7d41'), // heel treatment
    unsplash('photo-1772122028843-9139d23af4fb'), // shockwave on forearm
    unsplash('photo-1758691461935-202e2ef6b69f'), // consultation
    unsplash('photo-1741156229623-da94e6d7977d'), // back to the gym floor
  ],
];

// How many steps of each carousel have real content. Steps beyond this stay
// clickable but show a default "Coming soon" image and a "Soon" tag in the
// selector.
const JOURNEY_UNLOCKED = [1, 1, 1];

export const journeyMeta = {
  icons: JOURNEY_ICONS, videos: JOURNEY_VIDEOS, images: JOURNEY_IMAGES, ready: JOURNEY_UNLOCKED,
};

// Photo next to the waitlist form (same stand-in set as above).
export const waitlistImage = unsplash('photo-1717500251997-80b234166d00'); // reformer studio

// ---------------------------------------------------------------------------
// English
// ---------------------------------------------------------------------------
export const en = {
  lang: 'en',
  dir: 'ltr',
  localeTag: 'en',

  seoTitle: 'Delta Studio — Strength Training, Pilates & Physiotherapy in Bežigrad, Ljubljana',
  seoDescription:
    'Delta Studio brings strength training, pilates and physiotherapy under one roof in Bežigrad, Ljubljana. Opening March 2027 — join the waitlist.',
  ogImageAlt: 'Delta Studio — strength training, pilates and physiotherapy in Ljubljana',

  navHome: 'Home', navFitness: 'Strength training', navPilates: 'Pilates', navPhysio: 'Physiotherapy',
  navStart: 'How we start', navContacts: 'Contact', waitlistCta: 'Join the waitlist',
  skipToContent: 'Skip to content',

  heroBadge: 'Bežigrad · opening March 2027',
  heroTitle: 'Three disciplines, one change.',
  heroBody:
    'Strength training, pilates and physiotherapy under one roof. A programme built around you, and a team that knows you by name.',
  scroll: 'Scroll to enter',
  stepHint: 'Swipe sideways or tap a step',
  comingSoon: 'Coming soon!',
  comingSoonShort: 'Soon',
  stepWord: 'Step',
  of: 'of',

  loopKicker: 'Three disciplines', loopTitle: 'Three disciplines, one plan.',
  loop: [
    { title: 'Strength training', body: 'Structured training that fits your schedule and your needs. An onboarding month with a dedicated coach and an individual programme built for you.' },
    { title: 'Mat and reformer pilates', body: 'Classical pilates on the mat and on the reformer — for a strong core, better posture and mobility, and as a natural next step after physiotherapy.' },
    { title: 'Physiotherapy', body: 'Assessment, treatment and a safe return to movement with an experienced physiotherapy team. Your physio and your coach work together, so nobody starts from scratch.' },
  ],

  startKicker: 'How we start', startTitle: 'Not just a membership card — a plan.',
  startBody: 'We guide everyone step by step, from the first conversation to training safely on your own.',
  start: [
    { title: 'First conversation', body: 'We get to know you and assess how you move.' },
    { title: 'Onboarding programme', body: 'A month with your own dedicated coach.' },
    { title: 'Guided training', body: 'A programme built around your schedule and your needs.' },
    { title: 'Independent and healthy', body: 'And if an injury comes, physiotherapy and pilates are in the same building.' },
  ],

  memberKicker: 'Membership', memberTitle: 'Prices are announced before presale.',
  memberBody: 'People on the waitlist hear them first.',
  memberPerks: [
    'Onboarding month with individual sessions',
    'A dedicated coach and an individual programme',
    'Memberships for 1, 3, 6 or 12 months, no joining fee',
    'Discount when you combine services',
    'Locker and towel included',
  ],

  waitKicker: 'Waitlist', waitTitle: 'Be among the first.',
  waitBody: 'Join the waitlist and be the first to hear about the presale and our opening date.',
  waitImageAlt: 'Reformer pilates studio',
  form: {
    name: 'Name', email: 'Email', message: 'Message',
    interests: 'What are you interested in?',
    interestOptions: [
      { value: 'vadba', label: 'Strength training' },
      { value: 'pilates', label: 'Pilates' },
      { value: 'fizioterapija', label: 'Physiotherapy' },
    ],
    waitConsent: 'I agree that Delta Studio may email me about the opening and the presale. I can unsubscribe at any time.',
    waitSubmit: 'Join the list',
    waitDoneTitle: 'Thank you! Please check your email.',
    waitDoneBody: 'We’ve sent you a link to confirm your sign-up. Once you click it, you’re on the list — and when the presale opens, you’ll be the first to hear from us.',
    contactConsent: 'I agree that Delta Studio may use my details to reply to this message.',
    contactSubmit: 'Send message',
    contactDoneTitle: 'Thank you, your message is on its way.',
    contactDoneBody: 'We’ll get back to you by email.',
    sending: 'Sending…',
    errRequired: 'Please fill in the highlighted fields.',
    errEmail: 'Please enter a valid email address.',
    errConsent: 'Please tick the consent box.',
    errSend: 'Something went wrong. Please try again in a moment.',
    errSetup: 'This form isn’t connected yet. Please try again soon.',
    errDuplicateWait: 'This email is already signed up. Check your inbox for the confirmation email (and the spam folder too).',
    errDuplicateContact: 'We’ve already received a message from this email today. We’ll get back to you soon.',
    errWait: 'Please wait a minute before sending again.',
    errLimit: 'You’ve reached today’s limit for this form. Please try again tomorrow.',
  },

  faqKicker: 'Questions', faqTitle: 'Before you come in.',
  faq: [
    { q: 'When do you open?', a: 'We open in March 2027. People on the waitlist will hear the exact date first.' },
    { q: 'Where are you?', a: 'At Mašera-Spasićeva ulica 8 in Bežigrad, a 2-minute walk from Dunajska cesta.' },
    { q: 'How does getting started work?', a: 'Everyone starts with a first conversation and an onboarding month with their own dedicated coach. Then you choose the membership that suits you.' },
    { q: 'Can I use just one service?', a: 'Yes. Every service can be booked on its own, and combining them costs less.' },
  ],

  contactKicker: 'Contact', contactTitle: 'Around the corner, 2 minutes from Dunajska.',
  addressLabel: 'Address', writeLabel: 'Write to us',
  directions: 'Open in Google Maps',
  mapTitle: 'Map: Delta Studio, Mašera-Spasićeva ulica 8, Ljubljana',

  footerLine: 'Strength training. Pilates. Physiotherapy.',

  journeys: [
    {
      id: 'fitness', label: 'Strength training',
      steps: [
        { title: 'Warm up', body: 'Ten minutes on the bike, then mobility. Nothing heroic — you are just telling your body what comes next.', hint: 'POV: warming up on the mat, 06:40' },
        { title: 'The main lift', body: "Squat, press, pull. Your coach wrote today's session last week, and the weight goes up when your technique allows it.", hint: 'POV: hands on the barbell, rack in front' },
        { title: 'A nod from the floor', body: 'Someone stops, checks your setup and moves one foot two centimetres. You feel the difference on the next rep.', hint: 'POV: coach walking past, giving a nod' },
        { title: 'Wind down', body: 'Five minutes of breathing and easy stretching before you leave the room. This is where the session really settles.', hint: 'POV: sitting on the floor, cooling down' },
        { title: 'Next door: pilates', body: 'Hips tight after the squats. The pilates studio is through the next door, and the instructor already knows what you lifted.', hint: 'POV: walking toward the pilates studio door' },
      ],
    },
    {
      id: 'pilates', label: 'Pilates',
      steps: [
        { title: 'Set up on the reformer', body: 'Feet on the bar, shoulders against the blocks. The instructor sets your springs before you do anything else.', hint: 'POV: lying on the reformer, looking up' },
        { title: 'Find the breath', body: 'Four counts in, six out. Everything after this depends on it, which is why nobody rushes this part.', hint: 'POV: ribcage rising, hands on stomach' },
        { title: 'Load the springs', body: 'Footwork first, then long stretch. The carriage moves slowly on purpose — slow is where the control lives.', hint: 'POV: hands on the straps, carriage moving' },
        { title: 'Deliberate core work', body: 'Six people in the room, so the correction comes to you by name. Ten good repetitions beat thirty rushed ones.', hint: 'POV: instructor correcting your position' },
        { title: 'Once a week: physiotherapy', body: 'Something in the left hip is not tracking. The physio room is at the end of the corridor, and Thursday is free.', hint: 'POV: walking down the corridor to physio' },
      ],
    },
    {
      id: 'physio', label: 'Physiotherapy',
      steps: [
        { title: 'The assessment', body: 'Twenty minutes of questions and movement tests. You describe the pain once, and your coach can read the notes too.', hint: 'POV: physio testing your shoulder range' },
        { title: 'Hands on', body: 'Soft tissue work and joint mobilisation on the table. Uncomfortable in places, but never a surprise.', hint: 'POV: on the treatment table, ceiling above' },
        { title: 'Corrective loading', body: 'The same movement that hurt, rebuilt with less load and a better order. Three exercises, not fifteen.', hint: 'POV: doing corrective work with a band' },
        { title: 'Your week, written down', body: 'What to train, what to leave alone and when to come back. It all goes into the same plan as your training.', hint: 'POV: reading the plan on the tablet' },
        { title: 'Back to the floor', body: 'Cleared to squat, with a lighter top set. The loop closes where it started — one week wiser.', hint: 'POV: walking back onto the gym floor' },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Slovenian (copy from the Delta Studio reference page)
// ---------------------------------------------------------------------------
export const sl = {
  lang: 'sl',
  dir: 'ltr',
  localeTag: 'sl',

  seoTitle: 'Delta Studio — vadba za moč, pilates in fizioterapija na Bežigradu',
  seoDescription:
    'Delta Studio združuje vadbo za moč, pilates in fizioterapijo pod eno streho na Bežigradu v Ljubljani. Odpiramo marca 2027 — prijavite se na seznam čakajočih.',
  ogImageAlt: 'Delta Studio — vadba za moč, pilates in fizioterapija v Ljubljani',

  navHome: 'Domov', navFitness: 'Vadba za moč', navPilates: 'Pilates', navPhysio: 'Fizioterapija',
  navStart: 'Kako začnemo', navContacts: 'Kontakt', waitlistCta: 'Na seznam čakajočih',
  skipToContent: 'Preskoči na vsebino',

  heroBadge: 'Bežigrad · odpiramo marca 2027',
  heroTitle: 'Tri stroke, ena sprememba.',
  heroBody:
    'Vadba za moč, pilates in fizioterapija pod eno streho. Program po meri in ekipa, ki vas pozna po imenu.',
  scroll: 'Podrsajte za vstop',
  stepHint: 'Podrsajte vstran ali izberite korak',
  comingSoon: 'Kmalu!',
  comingSoonShort: 'Kmalu',
  stepWord: 'Korak',
  of: 'od',

  loopKicker: 'Tri stroke', loopTitle: 'Tri stroke, en načrt.',
  loop: [
    { title: 'Vadba za moč', body: 'Strukturiran trening, prilagojen vašemu urniku in potrebam. Uvajalni mesec s trenerjem – skrbnikom in individualni program po meri.' },
    { title: 'Pilates na blazini in reformerju', body: 'Klasični pilates na blazini in na reformerju – za močno jedro, boljšo držo in gibljivost, tudi kot nadaljevanje fizioterapije.' },
    { title: 'Fizioterapija', body: 'Ocena, terapija in varna vrnitev v gibanje z izkušeno fizioterapevtsko ekipo. Fizioterapevt in trener sodelujeta, zato nihče ne začenja znova.' },
  ],

  startKicker: 'Kako začnemo', startTitle: 'Ne dobite samo karte, ampak načrt.',
  startBody: 'Vsakega vodimo korak za korakom – od prvega pogovora do samostojne, varne vadbe.',
  start: [
    { title: 'Uvodni pogovor', body: 'Spoznamo vas in ocenimo vaše gibanje.' },
    { title: 'Uvajalni program', body: 'Mesec dni s svojim trenerjem – skrbnikom.' },
    { title: 'Vodena vadba', body: 'Program po meri, prilagojen vašemu urniku in potrebam.' },
    { title: 'Samostojni in zdravi', body: 'Ko pride poškodba, sta fizioterapija in pilates v isti stavbi.' },
  ],

  memberKicker: 'Članstvo', memberTitle: 'Cene objavimo pred predprodajo.',
  memberBody: 'Prijavljeni na seznam čakajočih jih izvedo prvi.',
  memberPerks: [
    'Uvajalni mesec z individualnimi treningi',
    'Trener – skrbnik in individualni program',
    'Karte za 1, 3, 6 ali 12 mesecev, brez vpisnine',
    'Popust ob kombinaciji storitev',
    'Omarica in brisača vključeni',
  ],

  waitKicker: 'Seznam čakajočih', waitTitle: 'Bodite med prvimi.',
  waitBody: 'Prijavite se na seznam čakajočih in prvi izveste za predprodajo in datum odprtja.',
  waitImageAlt: 'Studio za pilates z reformerji',
  form: {
    name: 'Ime', email: 'E-pošta', message: 'Sporočilo',
    interests: 'Kaj vas zanima?',
    interestOptions: [
      { value: 'vadba', label: 'Vadba za moč' },
      { value: 'pilates', label: 'Pilates' },
      { value: 'fizioterapija', label: 'Fizioterapija' },
    ],
    waitConsent: 'Strinjam se, da mi Delta Studio pošilja obvestila o odprtju in predprodaji. Odjava je možna kadar koli.',
    waitSubmit: 'Prijava na seznam',
    waitDoneTitle: 'Hvala! Preverite e-pošto.',
    waitDoneBody: 'Poslali smo vam povezavo za potrditev prijave. Ko jo kliknete, ste na seznamu – in ko odpremo predprodajo, vam pišemo prvim.',
    contactConsent: 'Strinjam se, da Delta Studio moje podatke uporabi za odgovor na to sporočilo.',
    contactSubmit: 'Pošlji sporočilo',
    contactDoneTitle: 'Hvala, sporočilo je poslano.',
    contactDoneBody: 'Odgovorili vam bomo po e-pošti.',
    sending: 'Pošiljam …',
    errRequired: 'Izpolnite označena polja.',
    errEmail: 'Vnesite veljaven e-poštni naslov.',
    errConsent: 'Označite polje s soglasjem.',
    errSend: 'Nekaj je šlo narobe. Poskusite znova čez trenutek.',
    errSetup: 'Obrazec še ni povezan. Poskusite znova kmalu.',
    errDuplicateWait: 'Ta e-naslov je že prijavljen. Potrditveno e-sporočilo poiščite v nabiralniku (tudi med neželeno pošto).',
    errDuplicateContact: 'S tega e-naslova smo danes že prejeli sporočilo. Odgovorili vam bomo kmalu.',
    errWait: 'Pred ponovnim pošiljanjem počakajte minuto.',
    errLimit: 'Za danes ste dosegli omejitev pošiljanja. Poskusite znova jutri.',
  },

  faqKicker: 'Vprašanja', faqTitle: 'Preden pridete.',
  faq: [
    { q: 'Kdaj odprete?', a: 'Odpiramo marca 2027. Natančen datum najprej sporočimo prijavljenim na seznam čakajočih.' },
    { q: 'Kje ste?', a: 'Na Mašera-Spasićevi ulici 8 na Bežigradu, 2 minuti peš z Dunajske ceste.' },
    { q: 'Kako poteka začetek?', a: 'Vsak začne z uvodnim pogovorom in uvajalnim mesecem s svojim trenerjem – skrbnikom. Nato izberete karto, ki vam ustreza.' },
    { q: 'Lahko obiskujem samo eno storitev?', a: 'Da. Vsako storitev lahko obiskujete posebej, ob kombinaciji pa je cena nižja.' },
  ],

  contactKicker: 'Kontakt', contactTitle: 'Za vogalom, 2 minuti z Dunajske.',
  addressLabel: 'Naslov', writeLabel: 'Pišite nam',
  directions: 'Odpri v Google Zemljevidih',
  mapTitle: 'Zemljevid: Delta Studio, Mašera-Spasićeva ulica 8, Ljubljana',

  footerLine: 'Vadba za moč. Pilates. Fizioterapija.',

  journeys: [
    {
      id: 'fitness', label: 'Vadba za moč',
      steps: [
        { title: 'Ogrevanje', body: 'Deset minut na kolesu, nato gibljivost. Nič junaškega – telesu samo poveste, kaj sledi.', hint: 'POV: ogrevanje na blazini, 06:40' },
        { title: 'Glavni dvig', body: 'Počep, potisk, poteg. Trener je današnji trening napisal prejšnji teden, teža pa naraste, ko to dopusti tehnika.', hint: 'POV: roke na drogu, stojalo pred vami' },
        { title: 'Prikimavanje s parketa', body: 'Nekdo se ustavi, pogleda postavitev in premakne stopalo za dva centimetra. Razliko začutite pri naslednji ponovitvi.', hint: 'POV: trener gre mimo in prikima' },
        { title: 'Umirjanje', body: 'Pet minut dihanja in lahkega raztezanja, preden zapustite dvorano. Tu se trening zares usede.', hint: 'POV: sedenje na tleh, ohlajanje' },
        { title: 'Naslednja vrata: pilates', body: 'Kolki so po počepih tesni. Pilates studio je za naslednjimi vrati, inštruktorica pa že ve, kaj ste dvigovali.', hint: 'POV: hoja proti vratom pilates studia' },
      ],
    },
    {
      id: 'pilates', label: 'Pilates',
      steps: [
        { title: 'Namestitev na reformerju', body: 'Stopala na drog, rame ob blazine. Inštruktorica nastavi vzmeti, preden naredite karkoli drugega.', hint: 'POV: ležanje na reformerju, pogled navzgor' },
        { title: 'Poiščite dih', body: 'Štiri štetja vdih, šest izdih. Vse nadaljnje je odvisno od tega, zato nihče ne hiti.', hint: 'POV: prsni koš se dviga, roke na trebuhu' },
        { title: 'Obremenite vzmeti', body: 'Najprej stopala, nato dolgi razteg. Voziček se premika počasi z namenom – v počasnem je nadzor.', hint: 'POV: roke na jermenih, voziček se premika' },
        { title: 'Premišljeno delo s trupom', body: 'V prostoru je šest ljudi, zato popravek dobite po imenu. Deset dobrih ponovitev prekosi trideset naglih.', hint: 'POV: inštruktorica popravi vaš položaj' },
        { title: 'Enkrat na teden: fizioterapija', body: 'V levem kolku nekaj ne teče prav. Ordinacija je na koncu hodnika, četrtek pa je prost.', hint: 'POV: hoja po hodniku do fizioterapije' },
      ],
    },
    {
      id: 'physio', label: 'Fizioterapija',
      steps: [
        { title: 'Ocena stanja', body: 'Dvajset minut vprašanj in gibalnih testov. Bolečino opišete enkrat, zapis pa lahko prebere tudi vaš trener.', hint: 'POV: fizioterapevt testira gibljivost rame' },
        { title: 'Ročno delo', body: 'Delo z mehkimi tkivi in mobilizacija sklepov na mizi. Mestoma neprijetno, nikoli pa presenečenje.', hint: 'POV: na terapevtski mizi, strop nad vami' },
        { title: 'Korektivna obremenitev', body: 'Isti gib, ki je bolel, sestavljen znova z manjšo obremenitvijo in boljšim vrstnim redom. Tri vaje, ne petnajst.', hint: 'POV: korektivne vaje z elastiko' },
        { title: 'Vaš teden, zapisan', body: 'Kaj trenirati, česa ne in kdaj se vrniti. Vse pride v isti načrt kot vaši treningi.', hint: 'POV: branje načrta na tablici' },
        { title: 'Nazaj v dvorano', body: 'Dovoljenje za počep z lažjo končno serijo. Krog se sklene tam, kjer se je začel – teden pametnejši.', hint: 'POV: vrnitev v dvorano' },
      ],
    },
  ],
};

export const languages = { en, sl };
