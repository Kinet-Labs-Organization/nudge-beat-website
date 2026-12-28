import { Link } from 'react-router-dom';
import { product } from '../config';
import { Logo } from './Logo';

/** Shown while Login and Get started open the development Studio. Goes away when VITE_STUDIO_URL is the prod address. */
function DevModeNote() {
  if (!product.studioIsDev) return null;
  return (
    <p className="dev-mode" role="note">
      <b>[DEV MODE]</b> Login and Get started open the development version of Nudge Beat Studio. Production mode is coming soon.
    </p>
  );
}

export function Header() {
  return (
    <>
      <DevModeNote />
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
    </>
  );
}
