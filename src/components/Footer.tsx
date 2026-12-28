import { Link } from 'react-router-dom';
import { company, copyrightYear, legal, mailto, product } from '../config';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="maker">
            <Logo />
            <p>{product.tagline}</p>
          </div>
          <nav aria-label="Product">
            <h2>Product</h2>
            <Link to="/#editor">For creators</Link>
            <Link to="/#viewers">For viewers</Link>
            <Link to="/#why">Why it matters</Link>
            <Link to="/#pricing">Pricing</Link>
            <Link to="/#questions">Questions</Link>
          </nav>
          <nav aria-label="Legal">
            <h2>Legal</h2>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
            <Link to="/rules">Google and YouTube rules</Link>
            <Link to="/refunds">Refunds and cancellation</Link>
            <Link to="/cookies">Cookies</Link>
            <Link to="/data-deletion">Delete your data</Link>
          </nav>
          <nav aria-label="Help">
            <h2>Help</h2>
            <Link to="/contact">Contact</Link>
            <a href={mailto('Nudge Beat')}>Email us</a>
          </nav>
          <nav aria-label="Follow Nudge Beat">
            <h2>Follow</h2>
            {product.social.map((s) => <a key={s.label} href={s.url} target="_blank" rel="me noopener">{s.label}</a>)}
          </nav>
        </div>
        <div className="fine-print">
          <p>
            © {copyrightYear} <a href={company.url} target="_blank" rel="noopener">{company.legalName}</a>. All rights reserved. Nudge Beat is a brand of {company.legalName}.
          </p>
          <p>
            Nudge Beat uses YouTube API Services: see the{' '}
            <a href={legal.youtubeTermsUrl} target="_blank" rel="noopener">YouTube Terms of Service</a> and the{' '}
            <a href={legal.googlePrivacyUrl} target="_blank" rel="noopener">Google Privacy Policy</a>. It is not made, sponsored or endorsed
            by YouTube or Google. YouTube is a trademark of Google LLC.
          </p>
        </div>
      </div>
    </footer>
  );
}
