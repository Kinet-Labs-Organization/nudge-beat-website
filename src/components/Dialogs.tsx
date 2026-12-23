import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { access, gmailCompose, mailto, product } from '../config';

type Name = 'access' | 'login';
const DialogContext = createContext({ openAccess: () => {}, login: () => {} });

/** openAccess() opens the free access pop-up. login() goes to the Studio, or explains that it isn't open yet. */
export const useDialogs = () => useContext(DialogContext);

export function DialogProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState<Name | null>(null);
  const actions = useMemo(
    () => ({
      openAccess: () => setOpen('access'),
      login: () => (product.studioUrl ? window.location.assign(product.studioUrl) : setOpen('login')),
    }),
    [],
  );
  return (
    <DialogContext.Provider value={actions}>
      {children}
      {open && (
        <Modal key={open} titleId={`${open}-title`} onClose={() => setOpen(null)}>
          {open === 'access' ? <AccessForm /> : <LoginNotice onRequest={() => setOpen('access')} />}
        </Modal>
      )}
    </DialogContext.Provider>
  );
}

export function Modal({ titleId, onClose, wide, children }: { titleId: string; onClose: () => void; wide?: boolean; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);
  return (
    <dialog
      ref={ref}
      className={wide ? 'wide' : undefined}
      aria-labelledby={titleId}
      onClose={onClose}
      onPointerDown={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="dialog-body">
        <button className="dialog-close" onClick={onClose} aria-label="Close">×</button>
        {children}
      </div>
    </dialog>
  );
}

function AccessForm() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState('');
  const sentRef = useRef<HTMLDivElement>(null);
  useEffect(() => { if (sent) sentRef.current?.scrollIntoView({ block: 'end' }); }, [sent]);
  const address = email.trim();
  const body = access.body(address || 'your email address');

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const link = document.createElement('a');
    link.href = mailto(access.subject, access.body(address), access.to);
    link.click();
    setSent(true);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`To: ${access.to}\nSubject: ${access.subject}\n\n${body}`);
      setCopied('Copied');
    } catch {
      setCopied('Couldn’t copy. Select the text above instead.');
    }
  };

  return (
    <form onSubmit={submit}>
      <h2 id="access-title">{access.buttonLabel}</h2>
      <p>Enter your email address. We’ll write the email for you, and you send it from your own email app.</p>

      <div>
        <label htmlFor="access-email">Your email address</label>
        <input
          id="access-email" type="email" required autoFocus autoComplete="email" placeholder="you@example.com"
          value={email} onChange={(e) => { setEmail(e.target.value); setSent(false); }}
        />
      </div>

      <div className="mail" role="group" aria-label="The email that will be sent">
        <p><span>To</span>{access.to}</p>
        <p><span>Subject</span>{access.subject}</p>
        <pre>{body}</pre>
      </div>

      <p className="notice">{access.notice}</p>

      <button className="button full">{access.sendLabel}</button>

      {sent && (
        <div className="sent" role="status" ref={sentRef}>
          <p><strong>Now press Send in your email app.</strong> Nothing opened? Use one of these instead.</p>
          <div className="actions">
            <a className="button outline small" href={gmailCompose(access.to, access.subject, access.body(address))} target="_blank" rel="noreferrer">Open in Gmail</a>
            <button type="button" className="button outline small" onClick={copy}>Copy the email</button>
          </div>
          {copied && <p className="hint">{copied}</p>}
        </div>
      )}
    </form>
  );
}

function LoginNotice({ onRequest }: { onRequest: () => void }) {
  return (
    <>
      <h2 id="login-title">Login opens soon</h2>
      <p>The Nudge Beat Studio isn’t open yet. Request free access now, and use your code to log in when it is.</p>
      <button className="button full" onClick={onRequest}>{access.buttonLabel}</button>
    </>
  );
}
