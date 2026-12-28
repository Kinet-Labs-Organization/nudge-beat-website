import { Link } from 'react-router-dom';
import { product } from '../config';
import { Logo } from './Logo';

export function Header() {
  return (
    <header className="site-header">
      <div className="bar">
        <Link to="/" aria-label="Nudge Beat home"><Logo /></Link>
        <nav aria-label="Main">
          <Link to="/#editor">For creators</Link>
          <Link to="/#viewers">For viewers</Link>
          <Link to="/#why">Why it matters</Link>
          <Link to="/#pricing">Pricing</Link>
          <Link to="/#questions">Questions</Link>
        </nav>
        <a className="text-button" href={product.studioUrl}>Login</a>
        <a className="button small" href={product.studioUrl}>Get started</a>
      </div>
    </header>
  );
}
