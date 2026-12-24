import { company, mailto, product } from '../config';

export function Contact() {
  return (
    <article className="legal wrap">
      <header>
        <h1>Contact and company details</h1>
        <p className="intro">
          Nudge Beat is a brand of {company.legalName}. Write to us about the product, your account, your data or a code you want to report.
        </p>
      </header>
      <dl className="company">
        <div><dt>Email</dt><dd><a href={mailto('Nudge Beat')}>{company.email}</a><br />We aim to reply within two business days.</dd></div>
        <div><dt>Phone</dt><dd><a href={company.phoneHref}>{company.phone}</a><br />{company.hours}</dd></div>
        <div><dt>Company</dt><dd>{company.legalName}<br />{company.brandName} is a brand name of {company.legalName}.</dd></div>
        <div><dt>Type of business</dt><dd>{company.entityType}</dd></div>
        <div><dt>Address</dt><dd>{company.addressLines.map((l) => <span key={l}>{l}<br /></span>)}</dd></div>
        <div><dt>Privacy and grievance contact</dt><dd>{company.grievanceContact}<br /><a href={mailto('Nudge Beat privacy')}>{company.email}</a></dd></div>
        <div><dt>Website</dt><dd><a href={company.url} target="_blank" rel="noopener">kinetlabswork.com</a></dd></div>
        <div><dt>Nudge Beat online</dt><dd>{product.social.map((s) => <span key={s.label}><a href={s.url} target="_blank" rel="me noopener">{s.label}</a><br /></span>)}</dd></div>
        <div><dt>{company.legalName} online</dt><dd>{company.social.map((s) => <span key={s.label}><a href={s.url} target="_blank" rel="noopener">{s.label}</a><br /></span>)}</dd></div>
      </dl>
    </article>
  );
}
