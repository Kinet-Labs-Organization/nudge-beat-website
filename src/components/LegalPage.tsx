import type { ReactNode } from 'react';
import { company, legalDate, mailto } from '../config';

export function LegalPage({ title, intro, children }: { title: string; intro: ReactNode; children: ReactNode }) {
  return (
    <article className="legal wrap">
      <header>
        <h1>{title}</h1>
        <p className="intro">{intro}</p>
        <dl className="facts">
          <div><dt>Product</dt><dd>Nudge Beat</dd></div>
          <div><dt>Provided by</dt><dd><a href={company.url} target="_blank" rel="noopener">{company.legalName}</a></dd></div>
          <div><dt>Effective</dt><dd>{legalDate}</dd></div>
        </dl>
      </header>
      <div className="legal-body">
        {children}
        <section>
          <h2>Contact</h2>
          <p>
            {company.legalName}, {company.addressLines.slice(0).join(', ')}.<br />
            <a href={mailto('Nudge Beat')}>{company.email}</a> · <a href={company.phoneHref}>{company.phone}</a>
          </p>
        </section>
      </div>
    </article>
  );
}
