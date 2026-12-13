// Norwegian text for the whole site. en.ts has the same keys in English.
// Keep the two files in step: TypeScript flags a missing key in en.ts.

export const nb = {
  lang: 'nb',
  htmlLang: 'nb',
  locale: 'nb-NO',
  ogLocale: 'nb_NO',
  base: '/',

  meta: {
    title: 'Verdan Medical | Mindre tid på dokumentasjon av forflytning',
    description:
      'En sensormatte under 5 mm i rullestol og seng logger forflytninger automatisk, viser tiden siden siste forflytning og minner personalet om forflytning etter planen, gjennom pasientvarslingen de allerede har. Data lagres lokalt.',
  },

  header: {
    toTop: 'Verdan Medical, til toppen',
    menu: 'Hovedmeny',
    nav: [
      ['Slik virker det', '#slik-virker-det'],
      ['Produktet', '#produkt'],
      ['Tid spart', '#tid'],
      ['Personvern', '#personvern'],
      ['Pilot', '#pilot'],
    ],
    download: 'Last ned',
    cta: 'Snakk med oss',
    switchLabel: 'Språk',
    switchTo: 'Read in English',
  },

  footer: {
    tagline: 'Sensormatter for stol og seng som sparer personalet tid på forflytning og dokumentasjon. Utviklet i Norge.',
    contact: 'Kontakt',
    forUsers: 'For brukere',
    downloadLink: 'Last ned programvare og brukerveiledning',
    regTitle: 'Regulatorisk status',
    reg: 'Produktet er under utvikling. CE-merking som medisinsk utstyr etter EU MDR er under forberedelse. Løsningen stiller ikke diagnose og erstatter ikke faglig vurdering.',
  },

  hero: {
    eyebrow: 'SmartMat · sensormatte for rullestol og seng',
    title1: 'Mindre tid på dokumentasjon.',
    title2: 'Mer tid til brukerne.',
    lead: 'SmartMat er en trykksensor tynnere enn 5 mm som legges oppå puten i rullestolen eller madrassen i sengen. Den logger hver forflytning automatisk og minner personalet etter planen sykepleieren har satt.',
    ctaPilot: 'Bli med i en pilot',
    ctaHow: 'Slik virker det',
    facts: [
      ['< 5 mm', 'tynn matte'],
      ['Stol og seng', 'én oversikt'],
      ['Lokalt', 'ingen sky'],
    ],
  },

  how: {
    eyebrow: 'Slik virker det',
    title: 'Tre oppgaver, gjort i bakgrunnen',
    lead: 'Personalet har ansvaret. Matten holder oversikten.',
    steps: [
      { title: 'Måle', text: '400 målepunkter registrerer trykket i setet kontinuerlig.' },
      { title: 'Varsle', text: 'Påminnelse etter planen sykepleieren har satt, i pasientvarslingen dere allerede har.' },
      { title: 'Logge', text: 'Hver forflytning registreres automatisk, og AI skriver vaktoppsummeringen.' },
    ],
  },

  product: {
    eyebrow: 'Produktet',
    title: 'En tekstilsensor i fem lag, i stolen og i sengen',
    lead: 'Legges oppå rullestolputen, komfortstolen eller madrassen dere allerede har.',
    layers: [
      ['Toppstoff', 'Pustende tekstil, RoHS'],
      ['Y-elektroder', '20 ledende baner'],
      ['Sensorfilm', '0,8–200 kPa'],
      ['X-elektroder', '400 målepunkter'],
      ['Bunnstoff', 'Limt eller sydd'],
    ],
    chips: ['Montert høyde under 5 mm', 'Rullestol, komfortstol og seng', 'Selvtest varsler ved sensorfeil'],
    imageAlt: 'Eksplodert visning av sensormattens fem lag ved siden av en rullestol',
  },

  ai: {
    eyebrow: 'AI som rapporterer fakta',
    title: 'Programvaren gjør registreringen, personalet tar beslutningene',
    lead: 'Programvaren kjenner igjen stillingsendringer og forflytninger og oppsummerer vakten. Den beregner ikke risiko og stiller ingen diagnose.',
    cardTitle: 'Vaktoppsummering, natt',
    badge: 'Skrevet av AI',
    rows: [
      ['Rom 14', '3 forflytninger registrert. Lengste tid i samme stilling: 2 t 10 min.'],
      ['Rom 09', 'Endret stilling selv 4 ganger mellom 23:00 og 05:00.'],
      ['Rom 22', 'Ingen bruker i sengen mellom 02:40 og 03:05.'],
    ],
  },

  time: {
    eyebrow: 'Hva dere sparer',
    title: 'Bygget for å gi personalet tid tilbake',
    lead: 'Matten tar seg av registreringen. Hvor mye tid det sparer, måler vi i pilotene.',
    cards: [
      ['Dokumentasjon uten ekstra klikk', 'Ingen snuskjema å fylle ut i etterkant.'],
      ['Bedre grunnlag om natten', 'Med sengeversjonen ser nattevakten om brukeren har endret stilling selv.'],
      ['Ett system å følge med på', 'Påminnelser i pasientvarslingen, ikke i en ny app.'],
    ],
  },

  privacy: {
    eyebrow: 'Personvern og datasikkerhet',
    title: 'Dataene forlater ikke deres nettverk',
    lead: 'Personvern er en del av designet, ikke et tillegg.',
    items: [
      { title: 'Data blir på deres nettverk', text: 'I pilotoppsettet sendes ingenting til skytjenester.' },
      { title: 'Minst mulig personopplysninger', text: 'Vi samler bare det som trengs for formålet.' },
      { title: 'DPIA og databehandleravtale', text: 'Utarbeides sammen med hver kommune.' },
      { title: 'Tre oppkoblingsvalg', text: 'Kabel til PC, trådløst i rommet eller én lokal hub.' },
    ],
  },

  pilot: {
    eyebrow: 'Pilot',
    title: 'Liten innsats for avdelingen',
    lead: 'Vi starter med noen få brukere. Fagsykepleier og pleiere er med fra første dag.',
    dialog: 'I dialog med kommuner og sykehus i Midt-Norge og Innlandet',
    steps: [
      ['Oppstartsdag', 'Montering, oppkobling og avtaler sammen med dere.'],
      ['Rutinene først', 'Personalet jobber som før mens vi lærer rutinene.'],
      ['Omtrent en time i uka', 'Kort oppfølging med fagsykepleier.'],
      ['Felles evaluering', 'Vi måler tidsbruk, dokumentasjon og erfaringer sammen.'],
    ],
  },

  faq: {
    eyebrow: 'Spørsmål',
    title: 'Det vi ofte blir spurt om',
    items: [
      ['Merker brukeren matten?', 'Målet er at den ikke skal merkes. Matten er under 5 mm, og komfort følger vi opp i hver pilot.'],
      [
        'Er dette medisinsk utstyr?',
        'Verdan Medical forbereder CE-merking etter EU MDR. Produktet er under utvikling og brukes i pilotprosjekter. Løsningen stiller ikke diagnose og erstatter ikke faglig vurdering.',
      ],
      [
        'Må vi ta i bruk et nytt system?',
        'Nei. Varsler og logg skal inn i systemene dere har fra før, for eksempel pasientvarsling via velferdsteknologisk knutepunkt.',
      ],
      ['Hvor lagres dataene?', 'Lokalt på kommunens eget nettverk. I pilotoppsettet sendes ingenting til skyen.'],
      ['Fungerer den i både stol og seng?', 'Matten er laget for rullestoler og komfortstoler. En versjon for seng er under utvikling.'],
      ['Bruker løsningen AI?', 'Ja, til å rapportere fakta. Den beregner ikke risiko, stiller ikke diagnose og tar ingen beslutninger for personalet.'],
    ],
  },

  contact: {
    title: 'Vil dere teste det på egen avdeling?',
    lead: 'Ta kontakt, så sender vi konseptet og setter opp et møte med dere, IT-ansvarlig og personvernombud.',
    cta: 'Bli med i en pilot',
    mailSubject: 'Pilot med Verdan Medical',
  },

  // On-screen demos
  simulated: 'Illustrasjon med simulerte data',
  stage: {
    focus: [
      { title: '400 målepunkter', text: 'Trykkbildet i setet' },
      { title: 'Påminnelse', text: 'Etter planen sykepleieren har satt' },
      { title: 'Forflytning logget', text: 'Automatisk, med tidspunkt' },
    ],
    summaryTitle: 'Vaktoppsummering',
    badge: 'Skrevet av AI',
    writing: 'AI skriver fra loggen …',
    written: 'AI har oppsummert vakten fra loggen',
    summary: [
      '4 forflytninger registrert: 05:12, 07:04, 09:10 og 11:15.',
      'Lengste tid i samme stilling: 2 t 05 min.',
      'Påminnelse sendt 1 gang, etter planen.',
    ],
  },
  seat: {
    room: 'Rom 22 · Stol A',
    title: 'Trykkbilde i setet',
    front: 'Front',
    low: 'Lavt',
    high: 'Høyt',
    since: 'Tid siden forflytning',
    plan: 'Plan satt av sykepleier: hver 2. time',
    now: 'Stilling nå',
    log: 'Logg (automatisk)',
    logged: 'Forflytning registrert',
    loggedShort: 'Forflytning',
    canvasLabel: 'Simulert trykkbilde, stilling:',
    hourUnit: 't',
    postures: ['Sentrert', 'Lent mot venstre', 'Lent mot høyre', 'Fremoverlent'],
    overdue: 'Tid for forflytning',
    soon: 'Nærmer seg planlagt tid',
    ok: 'Innenfor planen',
  },

  download: {
    meta: {
      title: 'Last ned SmartMat | Verdan Medical',
      description: 'Last ned SmartMat-programvaren for Windows og brukerveiledningen på norsk og engelsk.',
    },
    eyebrow: 'SmartMat · programvare',
    title: 'Last ned SmartMat',
    lead: 'Programmet for Windows som viser trykkbildet fra matten, og brukerveiledningen på norsk og engelsk.',
    appTitle: 'SmartMat for Windows',
    version: 'Versjon',
    button: 'Last ned (.zip)',
    noInstall: 'Ingen installasjon.',
    older: 'Tidligere versjoner',
    notYet: 'Nedlastingen er ikke lagt ut ennå. Fikk dere matten i en pilotkasse, ligger programmet på USB-pinnen i esken.',
    usb: 'Kopier mappen SmartMat fra USB-pinnen til skrivebordet.',
    request: 'Be om programmet',
    requestSubject: 'SmartMat programvare',
    guidesTitle: 'Brukerveiledning',
    guides: [
      { label: 'Brukerveiledning', lang: 'Norsk', hrefLang: 'nb', href: '/smartmat/SmartMat-brukerveiledning.pdf' },
      { label: 'User guide', lang: 'English', hrefLang: 'en', href: '/smartmat/SmartMat-user-guide-EN.pdf' },
    ],
    stepsTitle: 'Slik kommer du i gang',
    steps: [
      ['Pakk ut', 'Høyreklikk zip-filen, velg «Pakk ut alle», og legg mappen SmartMat på skrivebordet.'],
      ['Start', 'Åpne mappen og dobbeltklikk SmartMat.exe. Programmet trenger ingen installasjon.'],
      ['Hvis Windows advarer', 'Står det «Windows beskyttet PC-en», klikk Mer info og så Kjør likevel. Programmet er ennå ikke kodesignert.'],
      ['Koble til', 'Plugg inn matten, klikk Connect, og trykk Tare mens matten er tom.'],
    ],
    driver:
      'Dukker ikke matten opp i listen etter et minutt? Windows henter vanligvis USB-driveren (CH340) selv. Gjør den ikke det, ta kontakt så hjelper vi dere.',
    statusTitle: 'Pilotversjon.',
    status: 'Ikke CE-merket som medisinsk utstyr. CE-merking etter EU MDR er under forberedelse. Stiller ikke diagnose og erstatter ikke faglig vurdering.',
    helpTitle: 'Spørsmål eller problemer?',
    helpText: 'Skriv til',
  },
}

export type Dict = typeof nb
