import { useState } from 'react';
import type { PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import { legal } from '../config';
import { prefersLessMotion } from '../motion';
import type { Action } from './PromptEditor';
import { Scene } from './Scene';

const Tick = () => (
  <svg className="tick" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5 L10 17.5 L19 7" pathLength="1" /></svg>
);

/** Leans the phone gently towards the mouse. */
const lean = (e: PointerEvent<HTMLDivElement>) => {
  if (e.pointerType !== 'mouse' || prefersLessMotion()) return;
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--ry', `${((e.clientX - box.left) / box.width - 0.5) * 12}deg`);
  e.currentTarget.style.setProperty('--rx', `${((e.clientY - box.top) / box.height - 0.5) * -8}deg`);
};
const settle = (e: PointerEvent<HTMLDivElement>) => {
  e.currentTarget.style.setProperty('--ry', '0deg');
  e.currentTarget.style.setProperty('--rx', '0deg');
};

/** A working sketch of the viewer page. It shows the actions picked in the editor and sends nothing. */
export function PhoneDemo({ actions, prompt }: { actions: Action[]; prompt: string }) {
  const [signedIn, setSignedIn] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [liked, setLiked] = useState(false);
  const [comment, setComment] = useState('');
  const [posted, setPosted] = useState(false);

  const reset = () => {
    setSignedIn(false); setSubscribed(false); setLiked(false); setComment(''); setPosted(false);
  };

  return (
    <div className="phone-wrap" onPointerMove={lean} onPointerLeave={settle}>
      <div className="phone" role="group" aria-label="Demo of the page a viewer sees">
        <div className="thumb"><Scene /></div>
        <div className="phone-body">
          <p className="phone-title">Three days on the ridge</p>
          <p className="phone-channel">Slow Trails</p>

          {actions.length === 0 ? (
            <p>This code opens the video in YouTube. Pick an action in the editor to see buttons here.</p>
          ) : !signedIn ? (
            <>
              {prompt.trim() && <p className="phone-prompt">{prompt.trim()}</p>}
              <p>Nothing is posted until you tap.</p>
              <button className="button full" onClick={() => setSignedIn(true)}>Sign in with Google</button>
              <p className="phone-note">
                By continuing you confirm you are {legal.minimumAge} or older and agree to our <Link to="/terms">Terms</Link> and{' '}
                <Link to="/privacy">Privacy Policy</Link>, and to the <a href={legal.youtubeTermsUrl} target="_blank" rel="noopener">YouTube Terms of Service</a>.
              </p>
              <p className="phone-note">On the real page you can also skip this and open the video in YouTube.</p>
            </>
          ) : (
            <>
              {actions.includes('Subscribe') && (
                <button className="button full tap" aria-pressed={subscribed} onClick={() => setSubscribed(!subscribed)}>
                  {subscribed && <Tick />}{subscribed ? 'Subscribed' : 'Subscribe to Slow Trails'}
                </button>
              )}
              {actions.includes('Like') && (
                <button className="button outline full tap" aria-pressed={liked} onClick={() => setLiked(!liked)}>
                  {liked && <Tick />}{liked ? 'Liked' : 'Like this video'}
                </button>
              )}
              {actions.includes('Comment') && (posted ? (
                <p className="posted" role="status">Comment posted: “{comment.trim()}”</p>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); if (comment.trim()) setPosted(true); }}>
                  <label htmlFor="demo-comment">Your comment</label>
                  <textarea id="demo-comment" rows={2} maxLength={200} value={comment} onChange={(e) => setComment(e.target.value)} />
                  <button className="button outline full" disabled={!comment.trim()}>Post comment</button>
                </form>
              ))}
            </>
          )}
        </div>
      </div>
      <p className="demo-note">
        Demo only, nothing is sent.{' '}
        {signedIn && <button className="text-button" onClick={reset}>Start again</button>}
      </p>
    </div>
  );
}
