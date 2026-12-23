import { LegalPage } from '../components/LegalPage';
import { mailto, company } from '../config';

export function Refunds() {
  return (
    <LegalPage title="Refunds and cancellation" intro="These rules apply to every paid Nudge Beat plan, monthly or yearly, in every country.">
      <section>
        <h2>Cancelling</h2>
        <p>You can cancel a subscription at any time to stop future charges. Your plan stays active until the end of the period you have paid for.</p>
      </section>
      <section>
        <h2>Refunds</h2>
        <p>Ask within 14 days of a purchase. If you bought through the Apple App Store or Google Play, that store handles the refund under its own rules.</p>
      </section>
      <section>
        <h2>How to ask</h2>
        <p>Write to <a href={mailto('Nudge Beat refund')}>{company.email}</a> with your name and your invoice or order number. We reply within two business days.</p>
        <p>An approved refund goes back to the original payment method within 7 business days of approval. Your bank may take longer to show it.</p>
      </section>
      <section>
        <h2>Your legal rights</h2>
        <p>Nothing here takes away refund or cancellation rights you have under the law of your country.</p>
      </section>
    </LegalPage>
  );
}
