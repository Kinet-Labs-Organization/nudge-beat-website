import { useState } from 'react';
import { Link } from 'react-router-dom';
import { access, pricing, regionalCountries } from '../config';
import type { Country } from '../config';
import { useVisitorCountry } from '../country';
import { Beyond } from '../components/Beyond';
import { Growth } from '../components/Growth';
import { Hero } from '../components/Hero';
import { PhoneDemo } from '../components/PhoneDemo';
import { Pricing } from '../components/Pricing';
import { PromptEditor, actionNames } from '../components/PromptEditor';
import type { Action } from '../components/PromptEditor';
import { Why } from '../components/Why';

const steps = [
  { title: 'Link your channel', text: 'Sign in with Google and paste the address of a video you own.' },
  { title: 'Add the code to your edit', text: 'Export the QR code as a PNG, an SVG or a transparent overlay. Place it for a few seconds in your usual video editor.' },
  { title: 'See what got used', text: 'Scans, sign-ins and actions are counted for each code, so you can compare one video with another.' },
];

const promises = [
  { title: 'One tap, one action', text: 'Signing in posts nothing. Subscribe, like and comment are separate buttons, and each does only what it says.' },
  { title: 'Your own words', text: 'The comment box starts empty. We never suggest or fill in a comment, and we don’t keep a copy of yours.' },
  { title: 'Access that ends', text: 'Permission to act on YouTube lasts 30 minutes at most. You can remove it sooner in your Google account.' },
  { title: 'Always a way round', text: 'Don’t want to sign in? Open the video in YouTube instead. A video’s code only ever leads to that video.' },
];

const questions = [
  { q: 'Do viewers need to install an app?', a: 'No. The phone camera opens a web page.' },
  { q: 'Can I change a code after the video is live?', a: 'Yes, in part. The code holds a short link, so you can change what the phone page offers, or pause it, at any time. The text and position on screen are part of the video itself, so settle those before you export.' },
  { q: 'Which videos can I use it on?', a: 'The subscribe, like and comment page works with YouTube videos on your own channel. Your separate QR codes and short links can open any page you have the right to share.' },
  { q: 'Does YouTube allow this?', a: 'YouTube allows creators to ask for likes, comments and subscriptions. It does not allow rewards in return, so Nudge Beat has no points, prizes or automatic actions.' },
  { q: 'What about videos made for kids?', a: 'YouTube turns comments off on those, so the comment button is hidden.' },
  {
    q: 'What does it cost?',
    a: `${pricing.symbol}${pricing.plans.standard.monthly} ${pricing.currency} per month, or ${pricing.symbol}${pricing.plans.standard.yearly} per year, for creators. In ${regionalCountries} it is ${pricing.symbol}${pricing.plans.regional.monthly} per month or ${pricing.symbol}${pricing.plans.regional.yearly} per year, with the same features. Viewers never pay.`,
  },
  { q: 'How do I get a free access code?', a: `Press “${access.buttonLabel}”, enter your email address and send the email we prepare for you. Leave its text as it is, because our system reads it to create your code.` },
  { q: 'Is there an iPhone or Android app?', a: 'Nudge Beat runs on the web first. iOS and Android apps for creators are planned.' },
];

export function Home() {
  const [actions, setActions] = useState<Action[]>([...actionNames]);
  const visitor = useVisitorCountry();
  const [picked, setCountry] = useState<Country | null>(null);
  const country = picked ?? visitor;
  return (
    <>
      <Hero />

      <section id="editor" className="band wrap">
        <div className="section-head">
          <h2>Make the Nudge fit your video</h2>
          <p>Drag the card to a corner, change the words, pick the actions.</p>
        </div>
        <PromptEditor actions={actions} onActions={setActions} />
        <ol className="steps">
          {steps.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p></li>)}
        </ol>
      </section>

      <section id="viewers" className="viewers">
        <div className="band">
          <PhoneDemo actions={actions} />
          <div>
            <h2>What viewers get after the scan</h2>
            <p className="lead">The channel and the video first, then only the buttons you chose.</p>
            <dl className="promises">
              {promises.map((p) => <div key={p.title}><dt>{p.title}</dt><dd>{p.text}</dd></div>)}
            </dl>
            <p><Link to="/privacy">Read the privacy policy</Link></p>
          </div>
        </div>
      </section>

      <Why />
      <Growth country={country} onCountry={setCountry} />
      <Beyond />
      <Pricing country={country} onCountry={setCountry} />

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
