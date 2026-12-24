import { Link } from 'react-router-dom';
import { LegalPage } from '../components/LegalPage';
import { company, pricing, regionalCountries } from '../config';

const { standard, regional } = pricing.plans;

export function Terms() {
  return (
    <LegalPage
      title="Terms of use"
      intro={`These terms are an agreement between you and ${company.legalName}, which owns and runs Nudge Beat. By using Nudge Beat you accept them.`}
    >
      <section>
        <h2>What Nudge Beat does</h2>
        <p>Creators make QR codes for their own YouTube videos. Viewers scan a code and can subscribe, like or comment with their own Google account. Creators can also make a personal page, short links and QR codes that open other web pages. Some features are still in early access and may change.</p>
      </section>
      <section>
        <h2>YouTube</h2>
        <p>Nudge Beat uses YouTube API Services. By using Nudge Beat you agree to be bound by the <a href="https://www.youtube.com/t/terms" target="_blank" rel="noopener">YouTube Terms of Service</a>. Nudge Beat is not made, sponsored or endorsed by YouTube or Google.</p>
        <p>YouTube limits how many actions an app can carry out in a day, and it can change or withdraw its services. When we can’t complete an action, we offer a link to the video in YouTube instead.</p>
      </section>
      <section>
        <h2>Your account</h2>
        <p>You must be at least 18, or have consent from a parent or guardian that we can verify. Use your own Google account and keep it secure.</p>
      </section>
      <section>
        <h2>Rules for creators</h2>
        <ul>
          <li>Use subscribe, like and comment codes only with videos on a channel you own.</li>
          <li>Use short links, other QR codes and your personal page only for content you have the right to share. Never use them for scams, malware or pages that pretend to be someone else.</li>
          <li>Don’t offer money, prizes or anything else in return for a subscription, like or comment.</li>
          <li>Don’t mislead people about what happens when they scan.</li>
        </ul>
      </section>
      <section>
        <h2>Rules for everyone</h2>
        <ul>
          <li>Don’t automate actions, use fake accounts or post spam.</li>
          <li>Don’t break the law, harass people or infringe anyone’s rights.</li>
          <li>Don’t attack, overload or copy the service, or try to get round its limits.</li>
        </ul>
        <p>You are responsible for the comments you post. YouTube decides whether they stay up.</p>
      </section>
      <section>
        <h2>Ownership</h2>
        <p>Your videos, text and channel stay yours. You allow us to use them only to run Nudge Beat for you. Nudge Beat is a brand of {company.legalName}, which owns the product, its name, logo and software, and licenses it for your use. It is not sold to you. You may keep exported codes in your videos.</p>
      </section>
      <section>
        <h2>Paid plans</h2>
        <p>Nudge Beat for creators costs {standard.monthly} {pricing.currency} per month or {standard.yearly} {pricing.currency} per year. In {regionalCountries} it costs {regional.monthly} {pricing.currency} per month or {regional.yearly} {pricing.currency} per year, with the same features. Your billing country decides which price applies. Viewers don’t pay. You will see the final price, with any tax, before you pay. If you have a free access code, we don’t charge you unless you choose a paid plan. Subscriptions renew until you cancel. Razorpay handles payments from India. Dodo Payments is the reseller and merchant of record for purchases from outside India. See <Link to="/refunds">refunds and cancellation</Link>.</p>
      </section>
      <section>
        <h2>No promised results</h2>
        <p>We can’t promise how many people will scan, subscribe, like or comment, or that the service will never be interrupted. As far as the law allows, Nudge Beat is provided as it is.</p>
      </section>
      <section>
        <h2>Liability</h2>
        <p>As far as the law allows, we are not liable for indirect or consequential loss, and our total liability for a claim is limited to what you paid us for Nudge Beat in the 12 months before it. Nothing here limits rights that can’t be limited by law, including your rights as a consumer.</p>
      </section>
      <section>
        <h2>Ending the agreement</h2>
        <p>You can stop at any time and <Link to="/data-deletion">ask us to delete your data</Link>. We may pause a code or close an account that breaks these terms, or that puts others or the service at risk. Where we can, we will tell you why.</p>
      </section>
      <section>
        <h2>Law and disputes</h2>
        <p>Indian law applies. The courts in {company.courts}, have jurisdiction, subject to any consumer protections in your country that can’t be waived. Please write to us first, so we can try to settle it.</p>
      </section>
      <section>
        <h2>Changes</h2>
        <p>If we change these terms we will update the date at the top. We will tell account holders about important changes before they take effect. Our <Link to="/privacy">privacy policy</Link> explains how we use your data.</p>
      </section>
    </LegalPage>
  );
}
