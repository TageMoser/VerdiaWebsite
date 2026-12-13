import type { Dict } from './nb'

// English text for the whole site. Same keys as nb.ts.
// Regulatory wording (CE/MDR, no diagnosis, no risk scoring) must say exactly what the Norwegian says.

export const en: Dict = {
  lang: 'en',
  htmlLang: 'en',
  locale: 'en-GB',
  ogLocale: 'en_GB',
  base: '/en',

  meta: {
    title: 'Verdan Medical | Less time documenting repositioning',
    description:
      'A sensor mat under 5 mm thick for wheelchairs and beds logs repositioning automatically, shows the time since the last repositioning and reminds staff according to the care plan, through the nurse call system they already have. Data is stored locally.',
  },

  header: {
    toTop: 'Verdan Medical, back to top',
    menu: 'Main menu',
    nav: [
      ['How it works', '#slik-virker-det'],
      ['Product', '#produkt'],
      ['Time saved', '#tid'],
      ['Privacy', '#personvern'],
      ['Pilot', '#pilot'],
    ],
    download: 'Download',
    cta: 'Talk to us',
    switchLabel: 'Language',
    switchTo: 'Les på norsk',
  },

  footer: {
    tagline: 'Sensor mats for chairs and beds that save care staff time on repositioning and documentation. Developed in Norway.',
    contact: 'Contact',
    forUsers: 'For users',
    downloadLink: 'Download software and user guide',
    regTitle: 'Regulatory status',
    reg: 'The product is under development. CE marking as a medical device under the EU MDR is in preparation. The solution does not diagnose and does not replace clinical judgement.',
  },

  hero: {
    eyebrow: 'SmartMat · sensor mat for wheelchairs and beds',
    title1: 'Less time on documentation.',
    title2: 'More time for residents.',
    lead: 'SmartMat is a pressure sensor thinner than 5 mm that sits on top of the wheelchair cushion or the mattress. It logs every repositioning automatically and reminds staff according to the plan set by the nurse.',
    ctaPilot: 'Join a pilot',
    ctaHow: 'How it works',
    facts: [
      ['< 5 mm', 'thin mat'],
      ['Chair and bed', 'one overview'],
      ['Local', 'no cloud'],
    ],
  },

  how: {
    eyebrow: 'How it works',
    title: 'Three tasks, done in the background',
    lead: 'Staff stay in charge. The mat keeps track.',
    steps: [
      { title: 'Measure', text: '400 sensing points record the pressure in the seat continuously.' },
      { title: 'Remind', text: 'A reminder according to the plan set by the nurse, in the nurse call system you already have.' },
      { title: 'Log', text: 'Every repositioning is recorded automatically, and AI writes the shift summary.' },
    ],
  },

  product: {
    eyebrow: 'The product',
    title: 'A five-layer textile sensor, for chair and bed',
    lead: 'Placed on top of the wheelchair cushion, comfort chair or mattress you already have.',
    layers: [
      ['Top fabric', 'Breathable textile, RoHS'],
      ['Y electrodes', '20 conductive tracks'],
      ['Sensor film', '0.8–200 kPa'],
      ['X electrodes', '400 sensing points'],
      ['Base fabric', 'Bonded or sewn'],
    ],
    chips: ['Fitted height under 5 mm', 'Wheelchair, comfort chair and bed', 'Self-test alerts on sensor faults'],
    imageAlt: 'Exploded view of the five layers of the sensor mat next to a wheelchair',
  },

  ai: {
    eyebrow: 'AI that reports facts',
    title: 'The software does the recording, staff make the decisions',
    lead: 'The software recognises changes in position and repositioning, and summarises the shift. It does not calculate risk and does not diagnose.',
    cardTitle: 'Shift summary, night',
    badge: 'Written by AI',
    rows: [
      ['Room 14', '3 repositionings recorded. Longest time in one position: 2 h 10 min.'],
      ['Room 09', 'Changed position unaided 4 times between 23:00 and 05:00.'],
      ['Room 22', 'No one in bed between 02:40 and 03:05.'],
    ],
  },

  time: {
    eyebrow: 'What you save',
    title: 'Built to give staff time back',
    lead: 'The mat takes care of the recording. How much time it saves is what we measure in the pilots.',
    cards: [
      ['Documentation without extra clicks', 'No turning chart to fill in afterwards.'],
      ['Better information at night', 'With the bed version, the night shift can see whether the resident has changed position unaided.'],
      ['One system to keep an eye on', 'Reminders in the nurse call system, not in a new app.'],
    ],
  },

  privacy: {
    eyebrow: 'Privacy and data security',
    title: 'Your data stays on your network',
    lead: 'Privacy is part of the design, not an add-on.',
    items: [
      { title: 'Data stays on your network', text: 'In the pilot setup, nothing is sent to cloud services.' },
      { title: 'As little personal data as possible', text: 'We only collect what the purpose requires.' },
      { title: 'DPIA and data processing agreement', text: 'Prepared together with each municipality.' },
      { title: 'Three connection options', text: 'Cable to a PC, wireless in the room, or one local hub.' },
    ],
  },

  pilot: {
    eyebrow: 'Pilot',
    title: 'A small effort for the ward',
    lead: 'We start with a few residents. The nurse lead and care staff are involved from day one.',
    dialog: 'In talks with municipalities and hospitals in Central Norway and Innlandet',
    steps: [
      ['Kick-off day', 'Installation, setup and agreements together with you.'],
      ['Routines first', 'Staff work as usual while we learn the routines.'],
      ['About an hour a week', 'A short follow-up with the nurse lead.'],
      ['Joint evaluation', 'Together we measure time spent, documentation and experiences.'],
    ],
  },

  faq: {
    eyebrow: 'Questions',
    title: 'What we are often asked',
    items: [
      ['Does the resident notice the mat?', 'The goal is that they do not. The mat is under 5 mm, and we follow up on comfort in every pilot.'],
      [
        'Is this a medical device?',
        'Verdan Medical is preparing CE marking under the EU MDR. The product is under development and is used in pilot projects. The solution does not diagnose and does not replace clinical judgement.',
      ],
      [
        'Do we have to adopt a new system?',
        'No. Alerts and the log are meant to go into the systems you already have, for example the nurse call system via the national welfare technology hub.',
      ],
      ['Where is the data stored?', "Locally, on the municipality's own network. In the pilot setup, nothing is sent to the cloud."],
      ['Does it work in both chairs and beds?', 'The mat is made for wheelchairs and comfort chairs. A version for beds is under development.'],
      ['Does the solution use AI?', 'Yes, to report facts. It does not calculate risk, does not diagnose and makes no decisions for staff.'],
    ],
  },

  contact: {
    title: 'Want to try it on your own ward?',
    lead: 'Get in touch, and we will send you the concept and set up a meeting with you, your IT lead and your data protection officer.',
    cta: 'Join a pilot',
    mailSubject: 'Pilot with Verdan Medical',
  },

  simulated: 'Illustration with simulated data',
  stage: {
    focus: [
      { title: '400 sensing points', text: 'The pressure map of the seat' },
      { title: 'Reminder', text: 'According to the plan set by the nurse' },
      { title: 'Repositioning logged', text: 'Automatically, with a timestamp' },
    ],
    summaryTitle: 'Shift summary',
    badge: 'Written by AI',
    writing: 'AI is writing from the log …',
    written: 'AI has summarised the shift from the log',
    summary: [
      '4 repositionings recorded: 05:12, 07:04, 09:10 and 11:15.',
      'Longest time in one position: 2 h 05 min.',
      'Reminder sent once, according to plan.',
    ],
  },
  seat: {
    room: 'Room 22 · Chair A',
    title: 'Seat pressure map',
    front: 'Front',
    low: 'Low',
    high: 'High',
    since: 'Time since repositioning',
    plan: 'Plan set by nurse: every 2 hours',
    now: 'Current position',
    log: 'Log (automatic)',
    logged: 'Repositioned',
    loggedShort: 'Repositioned',
    canvasLabel: 'Simulated pressure map, position:',
    hourUnit: 'h',
    postures: ['Centred', 'Leaning left', 'Leaning right', 'Leaning forward'],
    overdue: 'Time to reposition',
    soon: 'Approaching planned time',
    ok: 'Within plan',
  },

  download: {
    meta: {
      title: 'Download SmartMat | Verdan Medical',
      description: 'Download the SmartMat software for Windows and the user guide in English and Norwegian.',
    },
    eyebrow: 'SmartMat · software',
    title: 'Download SmartMat',
    lead: 'The Windows program that shows the pressure map from the mat, and the user guide in English and Norwegian.',
    appTitle: 'SmartMat for Windows',
    version: 'Version',
    button: 'Download (.zip)',
    noInstall: 'No installation needed.',
    older: 'Earlier versions',
    notYet: 'The download is not available yet. If you received the mat in a pilot box, the program is on the USB stick in the box.',
    usb: 'Copy the SmartMat folder from the USB stick to the desktop.',
    request: 'Request the program',
    requestSubject: 'SmartMat software',
    guidesTitle: 'User guide',
    guides: [
      { label: 'User guide', lang: 'English', hrefLang: 'en', href: '/smartmat/SmartMat-user-guide-EN.pdf' },
      { label: 'Brukerveiledning', lang: 'Norsk', hrefLang: 'nb', href: '/smartmat/SmartMat-brukerveiledning.pdf' },
    ],
    stepsTitle: 'Getting started',
    steps: [
      ['Extract', 'Right-click the zip file, choose "Extract All", and put the SmartMat folder on the desktop.'],
      ['Start', 'Open the folder and double-click SmartMat.exe. No installation is needed.'],
      ['If Windows warns you', 'If it says "Windows protected your PC", click More info and then Run anyway. The program is not code-signed yet.'],
      ['Connect', 'Plug in the mat, click Connect, and press Tare while the mat is empty.'],
    ],
    driver:
      'Mat not showing up in the list after a minute? Windows usually fetches the USB driver (CH340) by itself. If it does not, get in touch and we will help.',
    statusTitle: 'Pilot version.',
    status: 'Not CE-marked as a medical device. CE marking under EU MDR is in preparation. Does not diagnose and does not replace clinical judgement.',
    helpTitle: 'Questions or problems?',
    helpText: 'Write to',
  },
}
