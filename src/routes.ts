// Every page of the site, with the title and description search engines and link previews show.
// The build writes one HTML file per path, and the sitemap, from this list. Add a page here and in App.tsx.

export type PageMeta = { path: string; title: string; description: string };

export const routes: PageMeta[] = [
  {
    path: '/',
    title: 'Nudge Beat: let TV viewers subscribe from their phone',
    description: 'Put a QR code in your YouTube video. People watching on a TV scan it, then subscribe, like or comment from their phone.',
  },
  {
    path: '/privacy',
    title: 'Privacy Policy | Nudge Beat',
    description: 'What Nudge Beat Studio and the viewer page collect from Google and YouTube, why, who receives it, how long it is kept and the choices you have.',
  },
  {
    path: '/terms',
    title: 'Terms of Service | Nudge Beat',
    description: 'The agreement for using Nudge Beat: your account, rules for creators and viewers, the Pro plan and payment, and the law that applies.',
  },
  {
    path: '/refunds',
    title: 'Refunds and cancellation | Nudge Beat',
    description: 'Stop the Nudge Beat Pro renewal at any time. Pro works until the end of the period you paid for; the rest of a period is not refunded.',
  },
  {
    path: '/cookies',
    title: 'Cookies | Nudge Beat',
    description: 'This website sets no cookies. The cookies the Nudge Beat app needs to keep you signed in, and no advertising or tracking cookies.',
  },
  {
    path: '/data-deletion',
    title: 'Delete your data | Nudge Beat',
    description: 'Creators delete their Nudge Beat account in Studio, at once. Viewers write to us and their account is deleted within 7 days.',
  },
  {
    path: '/contact',
    title: 'Contact and company details | Nudge Beat',
    description: 'Email, phone, address and company details for Nudge Beat, a brand of Kinet Labs Work.',
  },
  {
    path: '/rules',
    title: 'How Nudge Beat follows Google and YouTube rules | Nudge Beat',
    description: 'The Google permissions Nudge Beat asks for and why, how every YouTube action stays the viewer’s own, and how we handle YouTube data.',
  },
];

export const notFound: PageMeta = {
  path: '/404',
  title: 'Page not found | Nudge Beat',
  description: 'This page doesn’t exist. The address may have changed.',
};

export const metaFor = (pathname: string) => routes.find((r) => r.path === pathname) ?? notFound;
