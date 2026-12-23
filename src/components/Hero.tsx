import type { CSSProperties, PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { access, product } from '../config';
import { useDialogs } from './Dialogs';
import { Scene } from './Scene';

const headline = 'Let people watching on a TV subscribe from their phone';

/** The first screen is the TV: a rounded screen, open at one corner, with the prompt card in the gap. Same idea as the logo. */
export function Hero() {
  const { openAccess, login } = useDialogs();

  const drift = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--dx', String((e.clientX - box.left) / box.width - 0.5));
    e.currentTarget.style.setProperty('--dy', String((e.clientY - box.top) / box.height - 0.5));
  };

  return (
    <section className="hero" onPointerMove={drift}>
      <Scene />
      <div className="hero-copy">
        <h1>
          {headline.split(' ').map((word, i) => (
            <span key={i}><span className="word" style={{ '--i': i } as CSSProperties}>{word}</span> </span>
          ))}
        </h1>
        <p>Put a QR code in your YouTube video. Viewers scan it from the sofa, then subscribe, like or comment.</p>
        <div className="actions">
          <button className="button" onClick={openAccess}>{access.buttonLabel}</button>
          <button className="button outline" onClick={login}>Login</button>
        </div>
      </div>
      <div className="now-playing" aria-hidden="true">
        <span>Three days on the ridge</span>
        <i />
      </div>
      <div className="notch">
        <i className="wave" /><i className="wave late" />
        <Link to="/#viewers" className="prompt-card" aria-label="See what viewers get after they scan">
          <span className="qr">
            <QRCodeSVG value={product.demoUrl} size={132} level="M" fgColor="#0B1220" bgColor="#FFFFFF" />
          </span>
          <strong>Scan me, it works</strong>
        </Link>
      </div>
    </section>
  );
}
