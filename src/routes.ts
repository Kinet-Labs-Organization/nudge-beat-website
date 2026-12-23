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
    title: 'Privacy policy | Nudge Beat',
    description: 'What the Nudge Beat website, Studio and viewer page collect, why, who receives it, how long it is kept and how to use your rights.',
  },
  {
    path: '/terms',
    title: 'Terms of use | Nudge Beat',
    description: 'The agreement for using Nudge Beat: rules for creators and viewers, paid plans, liability and disputes.',
  },
  {
    path: '/refunds',
    title: 'Refunds and cancellation | Nudge Beat',
    description: 'How to cancel a Nudge Beat plan at any time, and how to ask for a refund within 14 days of a purchase.',
  },
  {
    path: '/cookies',
    title: 'Cookies | Nudge Beat',
    description: 'This website sets no cookies. What the Nudge Beat app needs to keep you signed in, and what other companies may set.',
  },
  {
    path: '/data-deletion',
    title: 'Delete your data | Nudge Beat',
    description: 'How to ask for your Nudge Beat account and data to be deleted, how long it takes and what is deleted.',
  },
  {
    path: '/contact',
    title: 'Contact and company details | Nudge Beat',
    description: 'Email, phone, address and company details for Nudge Beat, a brand of Kinet Labs Work.',
  },
];

export const notFound: PageMeta = {
  path: '/404',
  title: 'Page not found | Nudge Beat',
  description: 'This page doesn’t exist. The address may have changed.',
};

export const metaFor = (pathname: string) => routes.find((r) => r.path === pathname) ?? notFound;
