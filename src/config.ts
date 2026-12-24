// Everything you are likely to change lives in this file:
// company details, brand line, links, pricing and the free access email.

// ---------- Company (shown on the legal and contact pages, and in the copyright line) ----------
export const company = {
  legalName: 'Kinet Labs Work',
  brandName: 'Kinet Labs',
  entityType: 'Sole proprietorship',
  url: 'https://www.kinetlabswork.com/',
  addressLines: [
    'Kinet Labs Work Building',
    'Plot No. 141/1, Ramkrishna Road',
    'North 24 Parganas, Dum Dum',
    'Kolkata, 700 079',
    'West Bengal, India',
  ],
  courts: 'Kolkata, West Bengal, India',
  email: 'team@kinetlabswork.com',
  phone: '+91 6290061251',
  phoneHref: 'tel:+916290061251',
  hours: 'Monday to Saturday, 10:00 AM to 8:00 PM India time',
  grievanceContact: 'Suman Mandal',
  /** Kinet Labs Work's own profiles, shown on the contact page. */
  social: [
    { label: 'Instagram', url: 'https://www.instagram.com/kinetlabswork' },
    { label: 'Facebook', url: 'https://www.facebook.com/kinetlabswork' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/company/kinet-labs-works' },
  ],
} as const;

export const copyrightYear = 2026;

/** Shown on every legal page. Change it whenever you change the wording of one. */
export const legalDate = '22 December 2026';

// ---------- Product ----------
const siteUrl: string = import.meta.env.VITE_SITE_URL ?? '';

export const product = {
  name: 'Nudge Beat',
  tagline: 'Let TV viewers subscribe from their phone.',
  siteUrl,
  /** Where Login goes. While it is empty, Login explains that the Studio isn't open yet. */
  studioUrl: (import.meta.env.VITE_STUDIO_URL ?? '') as string,
  /** What the QR codes on the home page open. */
  demoUrl: siteUrl || 'https://nudgebeat.kinetlabswork.com',
  /** Nudge Beat's own profiles. Shown in the footer and on the contact page, and listed for search engines (sameAs). */
  social: [
    { label: 'Instagram', url: 'https://www.instagram.com/nudgebeat' },
    { label: 'Facebook', url: 'https://www.facebook.com/nudgebeat' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/showcase/nudge-beat' },
  ],
};

// ---------- Pricing ----------
export const pricing = {
  currency: 'USD',
  symbol: '$',
  /** Both plans have the same features. The country list below says who gets which price. */
  plans: {
    standard: { monthly: 12, yearly: 120 },
    regional: { monthly: 3, yearly: 30 },
  },
  taxNote: 'Your billing country sets the price. Tax may be added at checkout.',
  includes: [
    'Unlimited active QR codes',
    'Export as PNG, SVG or transparent overlay',
    'Change or pause what a code offers at any time',
    'Scans, sign-ins and actions for every code',
    'Your own branding on the viewer page',
    'CSV export of your numbers',
    'Personal page, short links and QR codes for any link',
  ],
} as const;

// ---------- Countries: price and RPM ----------
export type Country = {
  name: string;
  region: string;
  plan: keyof typeof pricing.plans;
  /** Typical RPM in US dollars per 1,000 views on long videos, by where the viewers are. */
  rpm: [low: number, high: number];
  /** Two-letter country code, used to suggest the visitor's own country. */
  code: string;
};

export const countries: Country[] = [
  { name: 'Canada', region: 'Americas', plan: 'standard', rpm: [3, 8], code: 'CA' },
  { name: 'United States', region: 'Americas', plan: 'standard', rpm: [3, 11], code: 'US' },
  { name: 'Egypt', region: 'Africa', plan: 'regional', rpm: [0.4, 1.4], code: 'EG' },
  { name: 'Nigeria', region: 'Africa', plan: 'regional', rpm: [0.3, 1.2], code: 'NG' },
  { name: 'South Africa', region: 'Africa', plan: 'regional', rpm: [0.8, 2.2], code: 'ZA' },
  { name: 'Australia', region: 'Asia and Pacific', plan: 'standard', rpm: [4, 9], code: 'AU' },
  { name: 'India', region: 'Asia and Pacific', plan: 'regional', rpm: [0.5, 2], code: 'IN' },
  { name: 'Pakistan', region: 'Asia and Pacific', plan: 'regional', rpm: [0.2, 1.5], code: 'PK' },
  { name: 'Philippines', region: 'Asia and Pacific', plan: 'regional', rpm: [0.4, 1.5], code: 'PH' },
  { name: 'Germany', region: 'Europe', plan: 'standard', rpm: [2, 5], code: 'DE' },
  { name: 'Norway', region: 'Europe', plan: 'standard', rpm: [3, 7], code: 'NO' },
  { name: 'United Kingdom', region: 'Europe', plan: 'standard', rpm: [3, 8], code: 'GB' },
  // A general worldwide average, for everyone not listed above.
  { name: 'Another country', region: 'Elsewhere', plan: 'standard', rpm: [2, 4], code: '' },
];

const names = countries.filter((c) => c.plan === 'regional').map((c) => (c.name === 'Philippines' ? 'the Philippines' : c.name));
/** For sentences: "Egypt, Nigeria, ... and the Philippines" */
export const regionalCountries = `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`;

// ---------- Why it matters: check the sources again before you change a figure ----------
export const why = {
  stats: [
    {
      figure: '1 billion hours',
      text: 'of YouTube are watched on TVs every day, on average.',
      source: 'YouTube’s CEO, via 9to5Google, 2025',
      sourceUrl: 'https://9to5google.com/2025/02/11/youtube-2025-goals/',
    },
    {
      figure: 'No. 1 screen',
      text: 'TV has passed the phone as the main way to watch YouTube in the US.',
      source: 'YouTube’s CEO, via 9to5Google, 2025',
      sourceUrl: 'https://9to5google.com/2025/02/11/youtube-2025-goals/',
    },
    {
      figure: '70% of people',
      text: 'told YouTube they use another device while the TV is on. The phone is already in their hand.',
      source: 'YouTube research, reported by Next TV',
      sourceUrl: 'https://nexttv.com/news/youtube-adds-interactivity-for-ctv-users-watching-on-tv-screens',
    },
  ],
  chain: [
    { title: 'One subscriber fewer', text: 'They liked it, but nothing brings them back to you.' },
    { title: 'Fewer return visits', text: 'Your next video has to find that person from scratch.' },
    { title: 'Fewer views', text: 'Each upload starts with a smaller audience than it earned.' },
    { title: 'Less income', text: 'Lower ad earnings, and a weaker case when a sponsor asks about your audience.' },
  ],
} as const;

// ---------- TV viewers calculator: example starting values, slider steps and RPM by niche ----------
type Slider = { label: string; suffix: string; start: number; steps: number[] };
const slider = (label: string, start: number, steps: number[], suffix = ''): Slider => ({ label, start, steps, suffix });
const people = [500, 1000, 2500, 5000, 10000, 25000, 50000, 100000, 250000, 500000, 1000000];

export const growth = {
  inputs: {
    subscribers: slider('Your subscribers', 10000, people),
    videos: slider('Videos you post a month', 8, [1, 2, 3, 4, 6, 8, 10, 12, 16, 20]),
    watch: slider('Subscribers who watch each video', 25, [2, 4, 8, 10, 14, 20, 25, 30, 40], '%'),
    tv: slider('TV viewers a month who don’t subscribe', 10000, people),
    join: slider('TV viewers who subscribe each month with Nudge Beat', 2, [0.01, 0.05, 0.1, 0.25, 0.5, 1, 1.5, 2, 3, 4, 5], '%'),
    keep: slider('Still watching a year later', 70, [30, 40, 50, 60, 70, 80, 90], '%'),
  },
  /** RPM in US dollars per 1,000 views on long videos, for mostly US, UK and Canadian viewers. */
  niches: [
    { name: 'Finance and investing', rpm: [8, 20] },
    { name: 'Business and software', rpm: [6, 14] },
    { name: 'Tech reviews', rpm: [4, 8] },
    { name: 'Education and tutorials', rpm: [2.75, 5.5] },
    { name: 'Health and fitness', rpm: [2.2, 4.4] },
    { name: 'Gaming', rpm: [1, 3] },
    { name: 'Entertainment and vlogs', rpm: [0.8, 2.75] },
    { name: 'Music', rpm: [0.75, 1.65] },
  ] satisfies { name: string; rpm: [number, number] }[],
  /** Average of the US, UK and Canada mid-range RPMs above (7, 5.5 and 5.5). Used to adjust a niche to another country. */
  nicheTableCountryRpm: 6,
  startNiche: 'Tech reviews',
  /** Shown under the chart and in the pop-up. */
  honesty: {
    title: 'Your content does the real work',
    text: 'These numbers always depend on the quality of your content and how serious you are about making it. That part is yours, and we have no hand in it. Nudge Beat just gives an extra push to the numbers you are missing for no good reason.',
  },
  rpmSource: 'RPM: InstantMonetize, 2026',
  rpmUrl: 'https://www.instantmonetize.com/blog/youtube-rpm-by-country-and-niche',
  watchSource: 'Views: YT Shark',
  watchUrl: 'https://ytshark.com/youtube-views-to-subscriber-ratio/',
  caution:
    'An example, not a forecast. How many TV viewers subscribe is our assumption, and nobody can promise it. QR codes in TV ads get far less than 1 scan per 1,000 views, so measure yours with free access first.',
  cautionSource: 'EMARKETER, 2025',
  cautionUrl: 'https://www.emarketer.com/content/industry-kpis--ctv-qr-code-scan-rates-fell-sharply-q4-2025',
};

// ---------- Beyond YouTube ----------
export const beyond = [
  { title: 'Personal page', text: 'One web page with your photo, your links and your latest work. Put it in every bio.' },
  { title: 'Short links', text: 'Turn a long address into one people can remember, and see how often it is opened.' },
  { title: 'QR codes for anything', text: 'Menus, posters, packaging, business cards, events. Change where the code leads without printing it again.' },
] as const;

// ---------- Free access email ----------
export const access = {
  buttonLabel: 'Request free access',
  sendLabel: 'Send the email to get my free access code',
  to: company.email,
  subject: 'Nudge Beat free access request',
  notice:
    'Please don’t change the text of the email. Our AI system reads it and creates your access code from what it says.',
  body: (email: string) =>
    [
      'Hello Nudge Beat team,',
      '',
      'Please send me a free access code for Nudge Beat.',
      '',
      `Send the code to: ${email}`,
      'Request type: FREE-ACCESS',
      '',
      'Thank you.',
    ].join('\n'),
};

// ---------- Helpers ----------
export const mailto = (subject: string, body = '', to: string = company.email) =>
  `mailto:${to}?subject=${encodeURIComponent(subject)}` +
  (body ? `&body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}` : '');

export const gmailCompose = (to: string, subject: string, body: string) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
