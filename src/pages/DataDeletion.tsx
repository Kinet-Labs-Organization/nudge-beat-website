import { A, Bullets, LegalPage, Section } from '../components/LegalPage';
import { legal, mailto } from '../config';

export function DataDeletion() {
  return (
    <LegalPage title="Delete your data" intro="Creators delete their own account in Nudge Beat Studio. Viewers write to us. These are the same steps as in our Privacy Policy.">
      <Section title="Creators">
        <p>Delete your account in Nudge Beat Studio under Account. You will be asked to sign in again first. Then, at once:</p>
        <Bullets
          items={[
            'Your email, name and picture are removed.',
            'Your sessions end.',
            'Any Google token we hold is revoked at Google.',
            'Your codes stop offering actions. A scan opens a page that says “This creator no longer uses Nudge Beat”, with an “Open in YouTube” button.',
            'A renewing plan is stopped.',
          ]}
        />
        <p>Counts that identify no one are kept.</p>
      </Section>
      <Section title="Viewers">
        <p>Write to <a href={mailto('Delete my Nudge Beat data')}>{legal.contactEmail}</a> from the Google account email you used with Nudge Beat. We delete your account within 7 days.</p>
      </Section>
      <Section title="What we may keep">
        <Bullets
          items={[
            'Billing records: as long as the law requires.',
            'Backup copies of our database: up to 8 days, then deleted. A restore from a backup does not bring back an account you deleted.',
          ]}
        />
      </Section>
      <Section title="Remove access in your Google account">
        <p>Remove our access to your Google account at any time on <A href={legal.googlePermissionsUrl}>Google’s permissions page</A>. We can then no longer act for you. To remove the data we hold as well, delete your account or write to us.</p>
        <p>Deleting your data here does not change what is on YouTube, such as a subscription, a like or a comment. Change those on YouTube.</p>
      </Section>
    </LegalPage>
  );
}
