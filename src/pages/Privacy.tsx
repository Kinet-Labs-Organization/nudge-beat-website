import { Link } from 'react-router-dom';
import { LegalPage } from '../components/LegalPage';
import { company, mailto } from '../config';

export function Privacy() {
  return (
    <LegalPage
      title="Privacy policy"
      intro={`This policy covers the Nudge Beat website, the Studio for creators and the page viewers open by scanning a code. ${company.legalName} decides how your data is used and is responsible for it.`}
    >
      <section>
        <h2>In short</h2>
        <ul>
          <li>We act on YouTube only when you tap a button, and only for that action.</li>
          <li>We don’t keep the text of your comments.</li>
          <li>We don’t sell personal data or use it for advertising.</li>
          <li>You can <Link to="/data-deletion">ask us to delete your data</Link> at any time.</li>
        </ul>
      </section>
      <section>
        <h2>What we collect</h2>
        <h3>Creators</h3>
        <ul>
          <li>From your Google account: account ID, name, email address and profile picture.</li>
          <li>From YouTube, read only: your channel’s ID, name and picture, and the title, thumbnail and settings of videos you add.</li>
          <li>What you make in the Studio: QR codes, short links, on-screen text and settings.</li>
          <li>What you put on your personal page. That page is public, so anyone can see it.</li>
          <li>If you pay: your plan, payment status and invoice records. The payment provider takes your card or bank details. We never see the full number.</li>
        </ul>
        <h3>Viewers</h3>
        <ul>
          <li>When you scan a code, or open a short link or personal page: the time, the code or link, the type of device and a scrambled visitor ID. The ID is made from your IP address and device type with a key that changes daily, so it can’t follow you from day to day. The app does not store your IP address.</li>
          <li>If you sign in: your Google account ID, name, email address and profile picture.</li>
          <li>If you use a button: which action it was and whether it worked. A comment goes straight to YouTube. We keep only its length.</li>
        </ul>
        <h3>Everyone</h3>
        <ul>
          <li>Messages you send us, with your contact details.</li>
          <li>If you request free access: the email address you give and the text of your email. An automated AI system reads them to create your access code. This website doesn’t store what you type in the request form.</li>
          <li>Our hosting provider logs technical data such as IP address, browser type and time of request, to run and protect the service.</li>
        </ul>
      </section>
      <section>
        <h2>YouTube and Google data</h2>
        <p>Nudge Beat uses YouTube API Services. By using it you also agree to the <a href="https://www.youtube.com/t/terms" target="_blank" rel="noopener">YouTube Terms of Service</a>, and Google handles your data under the <a href="https://www.google.com/policies/privacy" target="_blank" rel="noopener">Google Privacy Policy</a>.</p>
        <p>We ask Google for as little as each person’s use needs:</p>
        <ul>
          <li><strong>Creators:</strong> permission to view your YouTube account, so we can confirm that the channel and video are yours. We use it once and don’t keep the access key.</li>
          <li><strong>Viewers:</strong> permission to manage your YouTube account. Google offers no narrower one that covers subscribing, liking and commenting. We use it only for the button you tap. The access key is encrypted, stays on our server and is deleted when your session ends, after 30 minutes at most.</li>
        </ul>
        <p>Our use and transfer of information received from Google APIs follows the <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener">Google API Services User Data Policy</a>, including its Limited Use requirements.</p>
        <p>You can remove our access at any time on <a href="https://security.google.com/settings/security/permissions" target="_blank" rel="noopener">Google’s permissions page</a>.</p>
      </section>
      <section>
        <h2>Why we use it</h2>
        <ul>
          <li>To provide the service you asked for: sign you in, make and open codes, and carry out your taps.</li>
          <li>To show creators totals for each code. Creators see counts, not the names or email addresses of viewers.</li>
          <li>To prevent abuse, fix faults, answer messages and meet legal duties.</li>
        </ul>
        <p>Depending on the law where you live, we rely on your consent, on our contract with you, on our legitimate interest in running a safe service, or on a legal duty. You can withdraw consent at any time.</p>
      </section>
      <section>
        <h2>Who receives it</h2>
        <ul>
          <li>Google and YouTube, to sign you in and carry out your actions.</li>
          <li>Companies that provide our hosting, database and email, under our instructions.</li>
          <li>Payment providers: Razorpay for payments from India, and Dodo Payments, the seller of record, for purchases from outside India.</li>
          <li>Authorities, where the law requires it.</li>
        </ul>
        <p>Some of them work outside your country. Where the law requires extra safeguards for that, such as standard contractual clauses, we use them.</p>
      </section>
      <section>
        <h2>How long we keep it</h2>
        <ul>
          <li>Viewer access to YouTube: 30 minutes at most.</li>
          <li>Individual scan and page records: 90 days. After that only totals remain.</li>
          <li>YouTube channel and video details: refreshed or deleted at least every 30 days.</li>
          <li>Account data: until you ask us to delete it.</li>
          <li>Enquiries and free access requests: up to 12 months.</li>
          <li>Invoices and tax records: as long as the law requires.</li>
        </ul>
      </section>
      <section>
        <h2>Your rights</h2>
        <p>You can ask to see, correct, copy or delete your data, object to or limit its use, withdraw consent, or name someone to act for you. These rights come from laws such as India’s Digital Personal Data Protection Act, the EU and UK GDPR, and California law. Write to <a href={mailto('Nudge Beat privacy')}>{company.email}</a>.</p>
        <p>Our privacy and grievance contact is {company.grievanceContact}, at the same address and on {company.phone}. You can also complain to your data protection authority.</p>
      </section>
      <section>
        <h2>Children</h2>
        <p>Nudge Beat is meant for adults. We don’t knowingly collect data from anyone under 18 without verifiable consent from a parent. If you think we have, write to us and we will delete it.</p>
      </section>
      <section>
        <h2>Security and changes</h2>
        <p>Data is encrypted on its way to us and access is limited to people who need it. No system is perfectly safe. If a breach affects you, we will tell you and the authorities as the law requires.</p>
        <p>If we change this policy we will update the date at the top. If a change matters to how we use your Google data, we will ask you again first.</p>
      </section>
    </LegalPage>
  );
}
