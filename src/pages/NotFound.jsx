import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="container" style={{ padding: '96px 24px', textAlign: 'center' }}>
      <h1 style={{ fontSize: 64, color: 'var(--line)', marginBottom: 8 }}>404</h1>
      <p style={{ color: 'var(--text-dim)', marginBottom: 24 }}>This page dropped out of the mix.</p>
      <Link to="/" className="btn btn-primary" style={{ display: 'inline-flex' }}>Back to home</Link>
    </div>
  );
}
