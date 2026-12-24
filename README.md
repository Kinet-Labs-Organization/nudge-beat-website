# Nudge Beat website

Landing page and legal pages for Nudge Beat, a brand of Kinet Labs Work (https://www.kinetlabswork.com/).
React, TypeScript and Vite. No backend, no cookies, no analytics.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # output in dist/
```

`npm run build` type-checks, builds the site, then runs `scripts/prerender.js`. That writes a real HTML file for every page (`dist/privacy.html` and so on), plus `dist/404.html`, `dist/sitemap.xml` and a Sitemap line in `robots.txt`, so search engines and link previews see each page's own content and title. In the browser, React then takes over the page. `vite preview` doesn't show 404s the way the live site does, because it sends the home page for every address.

Needs Node 22.12 or newer.

## Change it

| What | Where |
|---|---|
| Company name, address, email, phone, Kinet Labs social links | `company` in `src/config.ts` |
| Nudge Beat social links (footer, contact page and the search-engine profile list) | `social` in `product` in `src/config.ts` |
| Prices and what the plan includes | `pricing` in `src/config.ts` |
| Which country gets which price, and its RPM | `countries` in `src/config.ts` |
| Free access button, email text and notice | `access` in `src/config.ts` |
| TV figures and their sources, the TV viewers calculator and RPM by niche, personal page text | `why`, `growth` and `beyond` in `src/config.ts` |
| Site address and Studio address | `.env` (public values only) |
| Home page words | `src/pages/Home.tsx` |
| Page titles and descriptions (search results, link previews, sitemap) | `src/routes.ts` |
| A new page | `src/routes.ts` and a `<Route>` in `src/App.tsx` |
| Security headers and caching | `vercel.json` |
| Legal pages | `src/pages/Privacy.tsx`, `Terms.tsx`, `Refunds.tsx`, `Cookies.tsx`, `DataDeletion.tsx` |
| Date on the legal pages | `legalDate` in `src/config.ts` |
| Colors and layout | `src/styles.css` |

While `VITE_STUDIO_URL` is empty, Login shows a short "opens soon" message. Fill it in and Login goes straight to the Studio.

The free access button only prepares an email. The visitor sends it from their own email app to `access.to`.
The pop-up says an AI system reads that email and creates the code, so that system must be running on that inbox before launch.
It can match on the subject and on the lines "Send the code to:" and "Request type: FREE-ACCESS".
Send the code only to the address the email came from, or check that the two match, so nobody can request codes for someone else.

The page suggests the visitor's own country from the browser's time zone. Countries without a row in `countries` get the standard price and a worldwide average RPM. That is only a convenience: the checkout must set the price from the billing country.

## Put it online

Upload the project to Vercel. `vercel.json` sets the build command (`npm run build`) and output folder (`dist`), so the prerender step always runs, whatever the dashboard says.
Addresses such as `/privacy` are real files. `/privacy.html` and `/privacy/` redirect to `/privacy`, and unknown addresses get `404.html` with status 404.

Set `VITE_SITE_URL` to the live address, without a trailing slash. Canonical addresses, link previews, the sitemap and the QR codes on the home page use it.
On Vercel, if it is empty, the build uses the project's production domain instead. Elsewhere it builds without canonical addresses, `og:url`, `og:image` and the sitemap, and prints a warning.

Netlify and Cloudflare Pages also serve `dist` as it is, but the headers in `vercel.json` would need copying into their own `_headers` file.

The Content-Security-Policy in `vercel.json` allows only the site's own scripts, styles, fonts and images. There are no inline scripts, so it pins no script hashes. If you add an inline script, analytics or a form service, add it to the policy, or the browser will block it.

## Promises the app must keep

The privacy and deletion pages describe how the app will behave. Before launch, check that it really does this:

1. Viewer access to YouTube is deleted when the session ends, after 30 minutes at most.
2. Comment text is never stored or logged.
3. Individual scan records are deleted after 90 days.
4. Stored channel and video details are refreshed or deleted at least every 30 days.
5. YouTube data is deleted within 7 days of a request, and everything else within 30 days.
6. IP addresses are not stored by the app.

Points 4 and 5 come from the YouTube API Services Developer Policies.
Have a lawyer read the legal pages before launch.
