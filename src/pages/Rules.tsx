import { A, Bullets, LegalPage, Section } from '../components/LegalPage';
import { legal } from '../config';

/**
 * For viewers, creators and Google and YouTube reviewers. Every statement must match what the app
 * does today: change this page whenever the app changes.
 */
export function Rules() {
  return (
    <LegalPage
      title="How Nudge Beat follows Google and YouTube rules"
      contact={false}
      intro="Nudge Beat helps YouTube creators reach viewers who watch on a TV. A creator shows a QR code from Nudge Beat in their own video. A viewer scans it with a phone and can choose to subscribe, like or comment from their own Google account. This page explains how Nudge Beat uses Google and YouTube services, for viewers, creators and reviewers."
    >
      <Section title="The Google permissions we ask for">
        <div className="table-scroll">
          <table className="scopes">
            <thead>
              <tr><th>Permission</th><th>Who is asked</th><th>What we use it for</th><th>What we keep</th></tr>
            </thead>
            <tbody>
              <tr>
                <td data-label="Permission">Sign-in (<code>openid</code>, <code>email</code>, <code>profile</code>)</td>
                <td data-label="Who is asked">Everyone who signs in</td>
                <td data-label="What we use it for">To know who you are</td>
                <td data-label="What we keep">Your Google account ID, name, email and picture, until you delete your account</td>
              </tr>
              <tr>
                <td data-label="Permission">View your YouTube account (<code>youtube.readonly</code>)</td>
                <td data-label="Who is asked">Creators</td>
                <td data-label="What we use it for">Once, at sign-in, to read your own channel, so we can check that each video you make a code for is on that channel</td>
                <td data-label="What we keep">Your channel’s ID, name and picture. The access token is used during sign-in only and is not stored</td>
              </tr>
              <tr>
                <td data-label="Permission">Manage your YouTube account (<code>youtube.force-ssl</code>)</td>
                <td data-label="Who is asked">Viewers</td>
                <td data-label="What we use it for">To show whether you already subscribe or like, and to do only the action you tap: subscribe, like or post your comment</td>
                <td data-label="What we keep">The access token, encrypted, for at most 30 minutes. It is also revoked at Google when you sign out. We never ask for a token that lasts longer</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>Viewers need the “manage” permission because YouTube’s comment feature accepts only that permission. We use it for nothing else.</p>
      </Section>

      <Section title="Every action is the viewer’s own">
        <Bullets
          items={[
            'Signing in does nothing on YouTube. Subscribe, Like and Post comment are separate buttons, each named for the YouTube action it takes, and each needs its own tap.',
            'The comment box starts empty. We never suggest, fill in or template a comment. The card says where the comment goes and which account posts it.',
            'We offer no rewards, points, prizes or thank-you for any action, and we show no count of actions done.',
            'Before sign-in, the page shows the channel and the video and says that nothing is posted until you tap.',
            '“Open in YouTube” is always there, for viewers who prefer not to sign in.',
            'On videos made for kids, comments are never offered.',
          ]}
        />
      </Section>

      <Section title="Codes lead only to the creator’s own videos">
        <p>A Nudge Beat code opens only our page for a YouTube video on the channel of the creator who made it. Nudge Beat checks this when the code is made and every time it is changed, and refuses any other video or link.</p>
      </Section>

      <Section title="How we handle YouTube and Google data">
        <Bullets
          items={[
            'We never store a viewer’s refresh token, and we never store the text of a comment. A comment is sent to YouTube once, exactly as typed.',
            'Channel and video details from YouTube are refreshed or deleted at least every 30 days.',
            'Scan and page records are kept 90 days. We do not store IP addresses.',
            'Creators see counts for their codes (scans, sign-ins and actions), never who scanned or acted.',
            'We do not sell data, show ads or use data for advertising.',
            <>Nudge Beat’s use and transfer to any other app of information received from Google APIs will adhere to the <A href={legal.googleUserDataPolicyUrl}>Google API Services User Data Policy</A>, including the Limited Use requirements.</>,
          ]}
        />
      </Section>

      <Section title="Removing access and deleting data">
        <Bullets
          items={[
            <>Remove Nudge Beat’s access at any time on <A href={legal.googlePermissionsUrl}>Google’s permissions page</A>.</>,
            'Creators delete their account in Studio under Account. Their data is removed at once and their Google access is revoked.',
            `Viewers write to ${legal.contactEmail} and their data is deleted within 7 days.`,
          ]}
        />
      </Section>

      <Section title="YouTube’s daily limits">
        <p>Every request to YouTube passes through a counter that stops Nudge Beat before YouTube’s daily limit. When the limit is reached, viewers are offered “Open in YouTube” instead. Nudge Beat runs one Google Cloud project for production and one for development, and never uses extra projects to get more quota.</p>
      </Section>

      <Section title="What creators pay for">
        <p>Creators pay for Nudge Beat’s own tools: making and managing QR codes, and the counts for each code. Viewers never pay. Subscribing, liking and commenting stay free YouTube actions that the viewer takes on their own account. We do not sell access to YouTube or to YouTube data.</p>
      </Section>

      <Section title="Terms and policies">
        <p>
          By using Nudge Beat you agree to the <A href={legal.youtubeTermsUrl}>YouTube Terms of Service</A>.
          Google’s handling of your data is described in the <A href={legal.googlePrivacyUrl}>Google Privacy Policy</A>.
          See also our <A href="/privacy">Privacy Policy</A> and <A href="/terms">Terms of Service</A>.
          Nudge Beat uses YouTube API Services and is not made, sponsored or endorsed by YouTube or Google.
          Questions: {legal.contactEmail}.
        </p>
      </Section>
    </LegalPage>
  );
}
