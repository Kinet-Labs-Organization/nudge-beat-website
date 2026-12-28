import { A, Bullets, LegalPage, Section } from '../components/LegalPage';

export function Cookies() {
  return (
    <LegalPage title="Cookies" intro="This website sets no cookies. The Nudge Beat app uses only what it needs to keep you signed in, and no advertising or tracking cookies.">
      <Section title="This website">
        <p>These pages set no cookies and store nothing in your browser. They have no advertising, analytics or tracking tools. Fonts and images come from our own address. The page reads your browser’s time zone to suggest where your viewers are in the TV viewers calculator. That stays in your browser.</p>
        <p>This website is hosted by Vercel, which keeps technical logs of requests, such as IP address, browser type and time, to deliver and protect the pages.</p>
      </Section>
      <Section title="The Nudge Beat app">
        <p>The same list as in our <A href="/privacy">Privacy Policy</A>:</p>
        <Bullets
          items={[
            'Creators on the web: a secure cookie that keeps you signed in (up to 30 days without use, and never more than 90 days after you last signed in with Google).',
            'Everyone who signs in: a short-lived cookie that protects the Google sign-in (10 minutes).',
            'Viewers: during sign-in the page keeps the code you scanned and a one-time sign-in check in this browser tab, until the tab closes.',
            'The Studio app on a phone keeps its sign-in in the secure storage of your device.',
          ]}
        />
        <p>We use no advertising or tracking cookies. These are strictly necessary, so there is no banner to accept.</p>
      </Section>
      <Section title="Other companies">
        <p>Google may set its own cookies on its sign-in pages, and Dodo Payments may do so on its checkout page. Their own policies apply.</p>
      </Section>
      <Section title="Changes">
        <p>If we add analytics or any other cookie, we will update this page and our Privacy Policy first, and ask for consent where the law requires it.</p>
      </Section>
    </LegalPage>
  );
}
