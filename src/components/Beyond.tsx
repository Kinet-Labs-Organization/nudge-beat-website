import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { beyond } from '../config';

const slug = (s: string) =>
  s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'you';

const asLink = (s: string) => {
  const text = s.trim();
  if (!text) return null;
  try {
    const url = new URL(/^[a-z][a-z0-9+.-]*:/i.test(text) ? text : `https://${text}`);
    return /^https?:$/.test(url.protocol) && url.hostname.includes('.') ? url.href : null;
  } catch {
    return null;
  }
};

/** Personal page, short link and QR code, all made live from two fields. The QR code is real. */
export function Beyond() {
  const [name, setName] = useState('Asha Rao');
  const [link, setLink] = useState('https://example.com');
  const shown = name.trim() || 'Your name';
  const url = asLink(link);

  return (
    <section id="beyond" className="beyond">
      <div className="band">
        <div>
          <h2>Not just for YouTube</h2>
          <p className="lead">The same account gives you the everyday sharing tools too, so your links, codes and page live in one place.</p>
          <dl>{beyond.map((b) => <div key={b.title}><dt>{b.title}</dt><dd>{b.text}</dd></div>)}</dl>
        </div>
        <div className="kit">
          <form onSubmit={(e) => e.preventDefault()}>
            <div>
              <label htmlFor="kit-name">Your name</label>
              <input id="kit-name" type="text" maxLength={28} autoComplete="off" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div>
              <label htmlFor="kit-link">Any link</label>
              <input id="kit-link" type="text" inputMode="url" maxLength={200} autoComplete="off" value={link} onChange={(e) => setLink(e.target.value)} />
            </div>
          </form>
          <div className="kit-made">
            <div className="kit-page">
              <span className="avatar">{Array.from(shown)[0].toUpperCase()}</span>
              <strong>{shown}</strong>
              <i>Latest video</i><i>Shop</i><i>Work with me</i>
            </div>
            <div className="kit-side">
              <div className="kit-qr">
                {url
                  ? <QRCodeSVG value={url} size={140} level="M" fgColor="#0B1220" bgColor="#FFFFFF" title="QR code for your link" />
                  : <p>Enter a web address, such as example.com</p>}
              </div>
              <p className="kit-short"><span>go/</span>{slug(name)}</p>
            </div>
          </div>
          <p className="hint">Preview. The QR code opens your link, the page and short link are examples.</p>
        </div>
      </div>
    </section>
  );
}
