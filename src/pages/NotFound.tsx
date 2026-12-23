import { Link } from 'react-router-dom';

export function NotFound() {
  return (
    <div className="legal wrap">
      <header>
        <h1>This page doesn’t exist</h1>
        <p className="intro">The address may have changed. <Link to="/">Go to the home page</Link></p>
      </header>
    </div>
  );
}
