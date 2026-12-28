import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { company, legal, legalDate, mailto } from '../config';

/** A link in running text: our own pages stay in the tab, other sites open in a new one. */
export function A({ href, children }: { href: string; children: ReactNode }) {
  return /^https?:\/\//.test(href)
    ? <a href={href} target="_blank" rel="noopener">{children}</a>
    : <Link to={href}>{children}</Link>;
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return <section><h2>{title}</h2>{children}</section>;
}

export function Bullets({ items }: { items: ReactNode[] }) {
  // Static text: the position is a stable key.
  return <ul>{items.map((item, i) => <li key={i}>{item}</li>)}</ul>;
}

type Props = {
  title: string;
  /** Paragraphs under the title. A string becomes one paragraph. */
  intro?: ReactNode;
  /**
   * Adds our contact details at the end. Off for the Privacy Policy and Terms,
   * which publish the app's text word for word and already end with them.
   */
  contact?: boolean;
  children: ReactNode;
};

export function LegalPage({ title, intro, contact = true, children }: Props) {
  return (
    <article className="legal wrap">
      <header>
        <h1>{title}</h1>
        <p className="effective">Effective {legalDate}</p>
        {intro && <div className="intro">{typeof intro === 'string' ? <p>{intro}</p> : intro}</div>}
      </header>
      <div className="legal-body">
        {children}
        {contact && (
          <section>
            <h2>Contact</h2>
            <p>
              {legal.operator}, {legal.address}.<br />
              <a href={mailto('Nudge Beat')}>{legal.contactEmail}</a> · <a href={company.phoneHref}>{company.phone}</a>
            </p>
          </section>
        )}
      </div>
    </article>
  );
}
