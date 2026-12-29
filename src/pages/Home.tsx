import { useState } from 'react';
import { Link } from 'react-router-dom';
import { legal, pricing } from '../config';
import { Growth } from '../components/Growth';
import { Hero } from '../components/Hero';
import { PhoneDemo } from '../components/PhoneDemo';
import { Pricing } from '../components/Pricing';
import { PromptEditor, actionNames } from '../components/PromptEditor';
import type { Action } from '../components/PromptEditor';
import { Why } from '../components/Why';

const [month, sixMonths, year] = pricing.periods;

const steps = [
  { title: 'Link your channel', text: 'Sign in to Studio with Google and paste the address of a video on your own channel.' },
  { title: 'Add the code to your edit', text: 'Download your QR code as PNG (1024 or 2048 px) or SVG. Place it for a few seconds in your usual video editor.' },
  { title: 'See what got used', text: 'Scans, sign-ins and actions are counted for each code, so you can compare one video with another.' },
];

const promises = [
  { title: 'One tap, one action', text: 'Signing in posts nothing. Subscribe, like and comment are separate buttons, and each does only what it says.' },
  { title: 'Your own words', text: 'The comment box starts empty. We never suggest or fill in a comment, and we don’t keep a copy of yours.' },
  { title: 'Access that ends', text: 'Permission to act on YouTube lasts 30 minutes at most. You can remove it sooner in your Google account.' },
  { title: 'Always a way round', text: 'Don’t want to sign in? Open the video in YouTube instead. A video’s code only ever leads to that video.' },
];

/** Why a code helps even though YouTube can pair a phone with the TV. Keep it in step with YouTube's help pages. */
const differences = [
  { title: 'Everyone on the sofa, with their own account', text: 'YouTube’s phone connection works only when the phone is signed in to the same account as the TV, so a like or a subscribe goes to the TV’s account. Family, friends and guests watching together use their own accounts. With Nudge Beat, each of them scans and acts from their own.' },
  { title: 'Works on a shared or signed-out TV', text: 'Many TVs are signed in to one family account, or to none. A Nudge Beat code doesn’t depend on whose account the TV uses.' },
  { title: 'Nothing to pair first', text: 'No connecting the phone to the TV and no app to open. Point the camera at the code, sign in once and tap.' },
  { title: 'Your moment, your numbers', text: 'You choose when the code appears and what it asks for, and you see how many viewers scanned and acted for each code.' },
];

/** What Nudge Beat asks Google for, and why. The same as the Privacy Policy and the /rules page. */
const permissions = [
  { title: 'Sign-in, for everyone who signs in', text: 'Your Google account ID, name, email address and picture, so we know who you are.' },
  { title: '“View your YouTube account”, for creators', text: 'Used once, when you sign in, to read your own channel, so we can check that each video you make a code for is on that channel. We keep no Google token for creators.' },
  { title: '“Manage your YouTube account”, for viewers', text: 'Used only to show whether you already subscribe or like, and to do the action you tap. The token is encrypted and kept for 30 minutes at most.' },
];

const questions = [
  { q: 'Do viewers need to install an app?', a: 'No. The phone camera opens a web page.' },
  { q: 'Can I change a code after the video is live?', a: 'Yes. The code holds a short link that never changes, so you can change its video (another one on your own channel), its actions or its prompt, or pause it, at any time. Where it sits on screen is part of your video edit, so settle that before you export.' },
  { q: 'How is this different from YouTube’s own phone connection?', a: 'YouTube can pair a phone with the TV, but only when both are signed in to the same account, so actions go to the TV’s account. Nudge Beat lets anyone watching act from their own Google account, whatever account the TV uses or if it uses none, and with nothing to pair first.' },
  { q: 'Which videos can I use it on?', a: 'Videos on your own YouTube channel. Nudge Beat checks this when you make or change a code, and refuses any other video or link.' },
  { q: 'Does YouTube allow this?', a: 'YouTube allows creators to ask for likes, comments and subscriptions. It does not allow rewards in return, so Nudge Beat has no points, prizes or automatic actions.' },
  { q: 'What about videos made for kids?', a: 'Comments are never offered on videos made for kids.' },
  { q: 'Who can sign in?', a: `Everyone who signs in, creators and viewers, must be ${legal.minimumAge} or older. Anyone can open the video on YouTube from our page without signing in.` },
  {
    q: 'What does it cost?',
    a: `Pro costs ${pricing.symbol}${month.price} a month, ${pricing.symbol}${sixMonths.price} every 6 months or ${pricing.symbol}${year.price} a year, in ${pricing.currency}, the same in every country. Tax is added at checkout where it applies. Viewers never pay.`,
  },
  { q: 'Is there a free trial?', a: 'No. Without Pro you have Free, which lets you set up QR codes as drafts. Codes work for viewers only while you have Pro; without it, a scan shows that the creator is not active.' },
  { q: 'Can I get a refund?', a: 'You can stop the renewal at any time, and Pro keeps working until the end of the period you paid for. The rest of a period is not refunded, except where the law requires it.' },
  { q: 'Is there an iPhone or Android app?', a: 'Studio runs on the web. Apps in the App Store and Google Play are planned.' },
];

export function Home() {
  const [actions, setActions] = useState<Action[]>([...actionNames]);
  const [prompt, setPrompt] = useState('Enjoyed the video? Say so from here.');
  return (
    <>
      <Hero />

      <section id="editor" className="band wrap">
        <div className="section-head">
          <h2>Make the Nudge fit your video</h2>
          <p>Pick the corner where the code will sit, write the prompt viewers see on their phone, and choose the actions.</p>
        </div>
        <PromptEditor actions={actions} onActions={setActions} prompt={prompt} onPrompt={setPrompt} />
        <ol className="steps">
          {steps.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p></li>)}
        </ol>
      </section>

      <section id="viewers" className="viewers">
        <div className="band">
          <PhoneDemo actions={actions} prompt={prompt} />
          <div>
            <h2>What viewers get after the scan</h2>
            <p className="lead">The channel and the video first, then only the buttons you chose.</p>
            <dl className="promises">
              {promises.map((p) => <div key={p.title}><dt>{p.title}</dt><dd>{p.text}</dd></div>)}
            </dl>
            <p><Link to="/privacy">Read the Privacy Policy</Link></p>
          </div>
        </div>
      </section>

      <section id="different" className="band wrap">
        <div className="section-head wide">
          <h2>Why not just use YouTube’s phone connection?</h2>
          <p>YouTube can pair a phone with the TV, but only for the account the TV is signed in to. The people watching with you usually have accounts of their own.</p>
        </div>
        <dl className="promises">
          {differences.map((d) => <div key={d.title}><dt>{d.title}</dt><dd>{d.text}</dd></div>)}
        </dl>
        <p className="hint">As YouTube describes its phone connection for TVs in December 2026. Nudge Beat is not made, sponsored or endorsed by YouTube or Google.</p>
      </section>

      <section id="google" className="band wrap">
        <div className="section-head wide">
          <h2>What Nudge Beat asks Google for, and why</h2>
          <p>Nudge Beat uses YouTube API Services. Signing in with Google lets viewers act on YouTube from their phone and lets creators prove a video is theirs. Everyone who signs in must be {legal.minimumAge} or older.</p>
        </div>
        <dl className="promises">
          {permissions.map((p) => <div key={p.title}><dt>{p.title}</dt><dd>{p.text}</dd></div>)}
        </dl>
        <p>
          We never sell data or use it for advertising. Read our <Link to="/privacy">Privacy Policy</Link> and{' '}
          <Link to="/rules">how Nudge Beat follows Google and YouTube rules</Link>.
        </p>
      </section>

      <Why />
      <Growth />
      <Pricing />

      <section id="questions" className="wrap questions">
        <h2>Questions</h2>
        <div>
          {questions.map(({ q, a }) => (
            <details key={q}><summary>{q}</summary><p>{a}</p></details>
          ))}
        </div>
      </section>
    </>
  );
}
