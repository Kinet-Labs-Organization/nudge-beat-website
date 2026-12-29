import { A, Bullets, LegalPage, Section } from '../components/LegalPage';
import { legal, product } from '../config';

/**
 * The app's Privacy Policy, word for word (frontend/viewer/src/features/legal/privacy-screen.tsx
 * in the app repo, the master text). Change the app first, then copy the words here with the new date.
 */
export function Privacy() {
  const name = product.name;
  return (
    <LegalPage
      title="Privacy Policy"
      contact={false}
      intro={
        <>
          <p>
            {name} is a brand of <A href={legal.operatorWebsite}>{legal.operator}</A>,{' '}
            {legal.operatorType} (&quot;we&quot;). {name} Studio lets YouTube creators make QR codes for
            their videos. A viewer who scans one opens a page on which they can subscribe, like or
            comment on YouTube. This policy explains what we collect, why, how long we keep it and the
            choices you have.
          </p>
          <p>
            {name} uses YouTube API Services. By using {name} you also agree to the{' '}
            <A href={legal.youtubeTermsUrl}>YouTube Terms of Service</A>. How Google handles
            your data is explained in the{' '}
            <A href={legal.googlePrivacyUrl}>Google Privacy Policy</A>.
          </p>
        </>
      }
    >
      <Section title="What we collect from creators">
        <Bullets
          items={[
            'From your Google sign-in: your Google account ID, email address, name and profile picture.',
            "From YouTube, with your permission to view your YouTube account: your channel's ID, name and picture, and the title and thumbnail of each video you make a QR code for. We use them to check that the channel and the videos are yours. We read your channel with your permission when you sign in and keep no Google tokens for creators; video details and later updates come from YouTube's public data.",
            'What you make: your QR codes, their settings and their prompt text.',
            'Your plan and the state of your subscription. Payments are handled by Dodo Payments, our merchant of record. They send us the payer name, email and subscription details; we never see card or bank details.',
          ]}
        />
      </Section>

      <Section title="What we collect from viewers">
        <Bullets
          items={[
            'From your Google sign-in: your Google account ID, email address, name and profile picture.',
            'With your permission to manage your YouTube account: a Google access token. We use it only to show whether you already subscribe to the channel or like the video, and to do the actions you tap. It is kept encrypted on our server for at most 30 minutes, then deleted; when you sign out it is also revoked at Google. We never ask for or keep a token that lasts longer.',
            'The outcome of each action you tap (for example "subscribed", "liked", "comment posted" or the error YouTube gave), and the length of a comment. We never store the text of your comment: it is sent to YouTube once, exactly as you typed it.',
          ]}
        />
      </Section>

      <Section title="What we collect when anyone scans a code">
        <p>
          Which code was scanned and when, which page steps followed (page opened, sign-in started
          or finished, YouTube opened), the kind of device (iOS, Android, computer, other) and a
          visitor code. The visitor code is made from your IP address and kind of device with a
          secret key that changes every day, so it cannot be turned back into your address or used
          to follow you from one day to the next. We do not store IP addresses or your
          browser&apos;s full user agent.
        </p>
      </Section>

      <Section title="How we use it">
        <Bullets
          items={[
            'To sign you in and keep you signed in.',
            'To check that creators make codes only for videos on their own channel.',
            'To show viewers the page for a code and to do, on YouTube, only the actions they tap.',
            'To show creators counts for their codes: scans, sign-ins and actions. Creators see numbers, never who scanned or acted.',
            'To bill creators who choose a paid plan.',
            'To keep the service safe: rate limits, abuse checks and error reports.',
          ]}
        />
        <p>
          We do not sell your data, show ads or use your data for advertising. We do not use it for
          anything this policy does not describe.
        </p>
        <p>
          {name}&apos;s use and transfer to any other app of information received from Google APIs
          will adhere to the{' '}
          <A href={legal.googleUserDataPolicyUrl}>
            Google API Services User Data Policy
          </A>
          , including the Limited Use requirements.
        </p>
      </Section>

      <Section title="Who we share it with">
        <Bullets
          items={[
            'Google and YouTube: to sign you in and to do the actions you ask for.',
            'Dodo Payments: to process payments for creators, as merchant of record under its own terms and privacy policy.',
            "The companies that run the service for us, only to do that: Render (our servers and the app's web pages), Vercel (the Nudge Beat website, which keeps short technical logs of requests, such as IP address, browser type and time), MongoDB Atlas (our database) and Sentry (error reports, which never include tokens or comment text).",
            'Authorities, when the law requires it.',
          ]}
        />
      </Section>

      <Section title="Cookies and storage on your device">
        <Bullets
          items={[
            'Creators on the web: a secure cookie that keeps you signed in (up to 30 days without use, and never more than 90 days after you last signed in with Google).',
            'Everyone who signs in: a short-lived cookie that protects the Google sign-in (10 minutes).',
            'Viewers: during sign-in the page keeps the code you scanned and a one-time sign-in check in this browser tab, until the tab closes.',
            'When you use the Studio app on a phone, it keeps its sign-in in the secure storage of your device.',
          ]}
        />
        <p>We use no advertising or tracking cookies.</p>
      </Section>

      <Section title="How long we keep it">
        <Bullets
          items={[
            'Scan, page and action records: 90 days.',
            "A viewer's Google access token: at most 30 minutes, and revoked at Google when you sign out.",
            'Your account, channel details and QR codes: until you delete your account. Channel and video details are refreshed from YouTube at least every 30 days.',
            'Billing records: as long as the law requires.',
            'Backup copies of our database: up to 8 days, then deleted. A restore from a backup does not bring back an account you deleted.',
          ]}
        />
      </Section>

      <Section title="Your choices">
        <Bullets
          items={[
            <>
              Remove our access to your Google account at any time on{' '}
              <A href={legal.googlePermissionsUrl}>Google&apos;s permissions page</A>. We
              can then no longer act for you. To remove the data we hold as well, delete your
              account or write to us.
            </>,
            `Creators: delete your account in ${name} Studio under Account (you will be asked to sign in again first). Your email, name and picture are removed at once, your sessions end, any Google token we hold is revoked at Google, your codes stop offering actions and a renewing plan is stopped. Counts that identify no one are kept.`,
            `Viewers: write to ${legal.contactEmail} to delete your account. We do it within 7 days.`,
            'Deleting your data here does not change what is on YouTube, such as a subscription, a like or a comment. Change those on YouTube.',
          ]}
        />
      </Section>

      <Section title="Children">
        <p>
          {name} is for people {legal.minimumAge} or older. Signing in, as a creator or as a viewer,
          means confirming that you are. We do not knowingly collect data from anyone younger: if we
          learn that someone under {legal.minimumAge} has an account, we delete it. Without signing in,
          anyone can still open the video on YouTube from our page, and we keep only the anonymous
          scan record described above. Comments are never offered on videos made for kids.
        </p>
      </Section>

      <Section title="Security">
        <p>
          Everything travels over encrypted connections. Viewer tokens are encrypted on our server.
          We collect as little as the service needs.
        </p>
      </Section>

      <Section title="Contact and changes">
        <p>
          Questions, complaints, deletion requests and reports of a code that is misused:{' '}
          {legal.contactEmail}, or by post to {legal.operator}, {legal.address}. When this policy
          changes we publish the new text here with a new date. Using {name} is also subject to our{' '}
          <A href="/terms">Terms of Service</A>.
        </p>
      </Section>
    </LegalPage>
  );
}
