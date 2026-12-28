import { LegalPage, Section } from '../components/LegalPage';
import { legal, mailto } from '../config';

export function Refunds() {
  return (
    <LegalPage title="Refunds and cancellation" intro="These rules apply to Nudge Beat Pro, whichever way you pay: monthly, every 6 months or yearly. They are the same as section 5 of our Terms of Service.">
      <Section title="Stopping the renewal">
        <p>Pro renews automatically at the end of each period until you stop the renewal. You can stop it at any time, in Studio under Plan or in the billing portal.</p>
        <p>When you stop the renewal, Pro keeps working until the end of the period you paid for. A period cannot be ended early.</p>
      </Section>
      <Section title="Refunds">
        <p>The rest of a period is not refunded, except where the law requires it.</p>
      </Section>
      <Section title="Who sells Pro">
        <p>Dodo Payments sells Pro to you as merchant of record and processes the payment; its terms apply to the purchase. Prices are shown before checkout, with tax added where it applies. There is no free trial.</p>
      </Section>
      <Section title="Questions">
        <p>Write to <a href={mailto('Nudge Beat billing')}>{legal.contactEmail}</a> with your name and your invoice or order number.</p>
      </Section>
      <Section title="Your legal rights">
        <p>Nothing here takes away refund or cancellation rights you have under the law of your country.</p>
      </Section>
    </LegalPage>
  );
}
