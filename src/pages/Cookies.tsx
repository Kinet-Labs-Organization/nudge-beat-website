import { LegalPage } from '../components/LegalPage';

export function Cookies() {
  return (
    <LegalPage title="Cookies" intro="This website sets no cookies. The Nudge Beat app uses only what it needs to keep you signed in.">
      <section>
        <h2>This website</h2>
        <p>These pages set no cookies and store nothing in your browser. They have no advertising, analytics or tracking tools. Fonts and images come from our own address. The page reads your browser’s time zone to suggest your country for prices. That stays in your browser.</p>
      </section>
      <section>
        <h2>The Nudge Beat app</h2>
        <ul>
          <li><strong>Creators:</strong> one sign-in cookie keeps you logged in to the Studio on the web. It is removed when you sign out.</li>
          <li><strong>Viewers:</strong> your session ends after 30 minutes at most. We set no cookie to follow you between videos or websites.</li>
        </ul>
        <p>These are strictly necessary, so there is no banner to accept.</p>
      </section>
      <section>
        <h2>Other companies</h2>
        <p>Google may set its own cookies on its sign-in pages, and a payment provider may do so on its checkout page. Our hosting provider may set a cookie that is needed for security. Their own policies apply.</p>
      </section>
      <section>
        <h2>Changes</h2>
        <p>If we add analytics or any other cookie, we will update this page first and ask for consent where the law requires it.</p>
      </section>
    </LegalPage>
  );
}
