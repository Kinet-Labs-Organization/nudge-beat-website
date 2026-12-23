import { Link } from 'react-router-dom';
import { access } from '../config';
import { useDialogs } from './Dialogs';
import { Logo } from './Logo';

export function Header() {
  const { openAccess, login } = useDialogs();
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
        <button className="text-button" onClick={login}>Login</button>
        <button className="button small" onClick={openAccess}>{access.buttonLabel}</button>
      </div>
    </header>
  );
}
