import { A, Bullets, LegalPage, Section } from '../components/LegalPage';
import { legal, product } from '../config';

/**
 * The app's Terms of Service, word for word (frontend/viewer/src/features/legal/terms-screen.tsx
 * in the app repo, the master text). Change the app first, then copy the words here with the new date.
 */
export function Terms() {
  const name = product.name;
  return (
    <LegalPage title="Terms of Service" contact={false}>
      <Section title="1. Agreement">
        <p>
          These terms are an agreement between you and{' '}
          <A href={legal.operatorWebsite}>{legal.operator}</A>, {legal.operatorType}{' '}
          (&quot;we&quot;). {name} is our brand: {name} Studio for creators and the page viewers
          open after scanning a code. By using {name} you agree to these terms and to our{' '}
          <A href="/privacy">Privacy Policy</A>.
        </p>
        <p>
          {name} uses YouTube API Services. By using {name} you agree to be bound by the{' '}
          <A href={legal.youtubeTermsUrl}>YouTube Terms of Service</A>.
        </p>
      </Section>

      <Section title="2. Your account">
        <p>
          You sign in with your Google account and are responsible for what is done with it here.
          Creators may link one YouTube channel, which must be their own. You must be at least{' '}
          {legal.minimumAge} years old to sign in, as a creator or as a viewer. Anyone can open a video
          on YouTube from our page without signing in.
        </p>
      </Section>

      <Section title="3. Rules for creators">
        <Bullets
          items={[
            'Make QR codes only for videos on your own channel. Each code opens our page or that video, nothing else.',
            'Keep prompt text honest. It may not hold links, email addresses or phone numbers.',
            'Never offer viewers money, prizes, rewards or anything else for subscribing, liking or commenting, and never ask for fake or paid engagement. YouTube forbids it, and so do we.',
            "Follow YouTube's Terms of Service, Community Guidelines and spam policies.",
          ]}
        />
        <p>We may pause a code or an account that breaks these rules.</p>
      </Section>

      <Section title="4. Viewers">
        <p>
          Nothing is done on YouTube until you tap it. A comment is your own words, posted publicly
          on YouTube under your account, exactly as you typed it, and you are responsible for it.
          You can always open the video on YouTube instead.
        </p>
      </Section>

      <Section title="5. Plans and payment">
        <Bullets
          items={[
            'Free lets you set up QR codes as drafts. Codes work for viewers only while you have Pro; without it, a scan shows that the creator is not active.',
            'Prices are shown before checkout, with tax added where it applies. Dodo Payments sells Pro to you as merchant of record and processes the payment; its terms apply to the purchase.',
            'Pro renews automatically at the end of each period until you stop the renewal, in Studio under Plan or in the billing portal.',
            'When you stop the renewal, Pro keeps working until the end of the period you paid for. A period cannot be ended early, and the rest of a period is not refunded, except where the law requires it.',
            'We may change prices for future periods. We tell you before a renewal at a new price.',
          ]}
        />
      </Section>

      <Section title="6. Availability">
        <p>
          {name} depends on Google and YouTube. Their limits or outages can make actions unavailable
          for a while; the page then offers to open the video on YouTube. We provide {name} as it is
          and as available, without promises beyond those the law requires.
        </p>
      </Section>

      <Section title="7. Liability">
        <p>
          As far as the law allows, we are not liable for indirect or consequential losses, and our
          total liability to you is limited to what you paid us in the 12 months before the claim.
          Nothing in these terms limits liability that the law does not allow to be limited.
        </p>
      </Section>

      <Section title="8. Ending">
        <p>
          You can stop at any time by deleting your account. We may suspend or end an account that
          breaks these terms, telling you why unless the law or safety prevents it.
        </p>
      </Section>

      <Section title="9. Law, changes and contact">
        <p>
          The law of {legal.country} governs these terms. When they change we publish the new text
          here with a new date; using {name} after that means you accept it. Questions and reports
          of misuse: {legal.contactEmail}. Post: {legal.operator}, {legal.address}.
        </p>
      </Section>
    </LegalPage>
  );
}
