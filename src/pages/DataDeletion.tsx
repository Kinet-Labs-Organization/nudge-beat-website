import { LegalPage } from '../components/LegalPage';
import { company, mailto } from '../config';

export function DataDeletion() {
  return (
    <LegalPage title="Delete your data" intro={`You can ask ${company.legalName} to delete your Nudge Beat account and data at any time, whether you are a creator or a viewer.`}>
      <section>
        <h2>How to ask</h2>
        <ol>
          <li>Write to <a href={mailto('Delete my data')}>{company.email}</a> with the subject “Delete my data”.</li>
          <li>Send it from the Google account email you used with Nudge Beat, and mention Nudge Beat in the message.</li>
          <li>We check that the account is yours, delete the data and tell you when it is done.</li>
        </ol>
      </section>
      <section>
        <h2>How long it takes</h2>
        <ul>
          <li>Data that came from YouTube, such as your channel details: within 7 days of your request.</li>
          <li>Everything else: within 30 days.</li>
        </ul>
      </section>
      <section>
        <h2>What is deleted</h2>
        <ul>
          <li>Your name, email address and profile picture.</li>
          <li>Your linked channel, personal page, short links, QR codes and their statistics, if you are a creator.</li>
          <li>The record of which buttons you used, if you are a viewer.</li>
        </ul>
        <p>Codes already placed in your videos stay visible in those videos, but they will stop opening a Nudge Beat page.</p>
      </section>
      <section>
        <h2>What we may keep</h2>
        <p>Records the law requires, such as invoices and tax records, and information needed to prevent fraud or settle a dispute. We delete these when the required period ends.</p>
      </section>
      <section>
        <h2>Remove access in your Google account</h2>
        <p>You can cut off our access yourself on <a href="https://security.google.com/settings/security/permissions" target="_blank" rel="noopener">Google’s permissions page</a>. Subscriptions, likes and comments you made stay on YouTube, where you can undo them.</p>
      </section>
    </LegalPage>
  );
}
