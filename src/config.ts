// Everything you are likely to change lives in this file:
// company details, legal values, brand line, links and pricing.

// ---------- Company (shown on the legal and contact pages, and in the copyright line) ----------
export const company = {
  legalName: 'Kinet Labs Work',
  brandName: 'Kinet Labs',
  entityType: 'A sole proprietorship operating as Kinet Labs',
  url: 'https://www.kinetlabswork.com/',
  addressLines: [
    'Kinet Labs Work Building',
    'Plot No. 141/1, Ramkrishna Road',
    'North 24 Parganas, Dum Dum',
    'Kolkata 700 079',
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
    { label: 'LinkedIn', url: 'https://www.linkedin.com/company/kinet-labs-work' },
  ],
} as const;

export const copyrightYear = 2026;

// ---------- Legal: the same values as the app (packages/shared/src/legal.ts in the app repo) ----------
// The app's Privacy Policy and Terms are the master text. Change them in the app first,
// then copy the words to src/pages/Privacy.tsx and Terms.tsx, and these values here, with the new date.
export const legal = {
  operator: 'Kinet Labs Work',
  operatorType: 'a sole proprietorship operating as Kinet Labs',
  operatorWebsite: 'https://www.kinetlabswork.com',
  address:
    'Kinet Labs Work Building, Plot No. 141/1, Ramkrishna Road, North 24 Parganas, Dum Dum, Kolkata 700 079, West Bengal, India',
  contactEmail: 'team@kinetlabswork.com',
  country: 'India',
  /** YYYY-MM-DD. Shown as "Effective 28 December 2026" on every legal page. */
  effectiveDate: '2026-12-28',
  /** Everyone who signs in, creators and viewers, must be this old (no parental-consent exception). */
  minimumAge: 18,
  youtubeTermsUrl: 'https://www.youtube.com/t/terms',
  googlePrivacyUrl: 'https://policies.google.com/privacy',
  googleUserDataPolicyUrl: 'https://developers.google.com/terms/api-services-user-data-policy',
  googlePermissionsUrl: 'https://security.google.com/settings/security/permissions',
} as const;

const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const [year, month, day] = legal.effectiveDate.split('-').map(Number);
/** "28 December 2026" */
export const legalDate = `${day} ${months[month - 1]} ${year}`;

// ---------- Product ----------
const siteUrl: string = import.meta.env.VITE_SITE_URL ?? '';

export const product = {
  name: 'Nudge Beat',
  tagline: 'Let TV viewers subscribe from their phone.',
  siteUrl,
  /** Where "Login" and "Get started" go: Studio sign-in. Set VITE_STUDIO_URL in .env; this is the only place it is read. */
  studioUrl: (import.meta.env.VITE_STUDIO_URL ?? '') as string,
  /** True while Studio is the development one (studio-dev): every page then shows a [DEV MODE] note. */
  studioIsDev: /\/\/studio-dev\./.test(import.meta.env.VITE_STUDIO_URL ?? ''),
  /** What the QR codes on the home page open. */
  demoUrl: siteUrl || 'https://nudgebeat.kinetlabswork.com',
  /** Nudge Beat's own profiles. Shown in the footer and on the contact page, and listed for search engines (sameAs). */
  social: [
    { label: 'Instagram', url: 'https://www.instagram.com/nudgebeat' },
    { label: 'Facebook', url: 'https://www.facebook.com/nudgebeat' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/showcase/nudge-beat' },
  ],
};

// ---------- Pricing: one plan, Pro, the same price everywhere (the app's plan config) ----------
export const pricing = {
  currency: 'USD',
  symbol: '$',
  /** Pro, billed three ways. Keep these equal to the products in Dodo Payments. */
  periods: [
    { key: 'month', label: 'Monthly', price: 10, per: 'month', months: 1 },
    { key: 'six_months', label: 'Every 6 months', price: 45, per: '6 months', months: 6 },
    { key: 'year', label: 'Yearly', price: 72, per: 'year', months: 12 },
  ],
  taxNote: 'Prices in USD. Tax is added at checkout where it applies.',
  trialNote: 'No free trial. You can make and preview codes as drafts for free; they work for viewers while you have Pro.',
  merchantNote: 'Dodo Payments sells Pro as merchant of record and processes the payment.',
  /** Only what the app does today. */
  includes: [
    'As many live QR codes as you need, for videos on your own channel',
    'Pick Subscribe, Like and Comment for each code',
    'Change the video, the actions or the prompt, or pause a code, without a new code',
    'Download as PNG (1024 or 2048 px) or SVG',
    'Scans, sign-ins and actions counted for each code',
  ],
} as const;

/** The yearly price, used by the TV viewers calculator. */
export const yearlyPrice = pricing.periods[2].price;

// ---------- Countries: RPM by where the viewers are (used only by the TV viewers calculator) ----------
export type Country = {
  name: string;
  region: string;
  /** Typical RPM in US dollars per 1,000 views on long videos, by where the viewers are. */
  rpm: [low: number, high: number];
  /** Two-letter country code, used to suggest the visitor's own country. */
  code: string;
};

export const countries: Country[] = [
  { name: 'Canada', region: 'Americas', rpm: [3, 8], code: 'CA' },
  { name: 'United States', region: 'Americas', rpm: [3, 11], code: 'US' },
  { name: 'Egypt', region: 'Africa', rpm: [0.4, 1.4], code: 'EG' },
  { name: 'Nigeria', region: 'Africa', rpm: [0.3, 1.2], code: 'NG' },
  { name: 'South Africa', region: 'Africa', rpm: [0.8, 2.2], code: 'ZA' },
  { name: 'Australia', region: 'Asia and Pacific', rpm: [4, 9], code: 'AU' },
  { name: 'India', region: 'Asia and Pacific', rpm: [0.5, 2], code: 'IN' },
  { name: 'Pakistan', region: 'Asia and Pacific', rpm: [0.2, 1.5], code: 'PK' },
  { name: 'Philippines', region: 'Asia and Pacific', rpm: [0.4, 1.5], code: 'PH' },
  { name: 'Germany', region: 'Europe', rpm: [2, 5], code: 'DE' },
  { name: 'Norway', region: 'Europe', rpm: [3, 7], code: 'NO' },
  { name: 'United Kingdom', region: 'Europe', rpm: [3, 8], code: 'GB' },
  // A general worldwide average, for everyone not listed above.
  { name: 'Another country', region: 'Elsewhere', rpm: [2, 4], code: '' },
];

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
    'An example, not a forecast. How many TV viewers subscribe is our assumption, and nobody can promise it. QR codes in TV ads get far less than 1 scan per 1,000 views, so measure yours once your first code is live.',
  cautionSource: 'EMARKETER, 2025',
  cautionUrl: 'https://www.emarketer.com/content/industry-kpis--ctv-qr-code-scan-rates-fell-sharply-q4-2025',
};

// ---------- Helpers ----------
export const mailto = (subject: string, body = '', to: string = company.email) =>
  `mailto:${to}?subject=${encodeURIComponent(subject)}` +
  (body ? `&body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}` : '');

