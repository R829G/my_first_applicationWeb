import { Link } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const featured = PRODUCTS.slice(0, 3);

  return (
    <div>
      <section className="container" style={{ padding: '96px 24px 64px', textAlign: 'center' }}>
        <div className="waveform" style={{ justifyContent: 'center', height: 32, marginBottom: 24 }} aria-hidden="true">
          {Array.from({ length: 9 }).map((_, i) => (
            <span key={i} style={{ animationDuration: `${0.8 + (i % 4) * 0.15}s` }} />
          ))}
        </div>
        <h1 style={{ fontSize: 'clamp(32px, 6vw, 56px)', maxWidth: 720, margin: '0 auto 18px', lineHeight: 1.08 }}>
          Gear that gets out of the way of the sound.
        </h1>
        <p style={{ color: 'var(--text-dim)', fontSize: 17, maxWidth: 520, margin: '0 auto 32px' }}>
          Headphones, turntables, and studio monitors, chosen for how honestly they reproduce a signal — not how loud the marketing is.
        </p>
        <Link to="/catalog" className="btn btn-primary">Browse the catalog</Link>
      </section>

      <section className="container" style={{ paddingBottom: 80 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 20 }}>
          <h2 style={{ fontSize: 22 }}>Featured this week</h2>
          <Link to="/catalog" style={{ fontSize: 13, color: 'var(--teal)' }}>View all →</Link>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 20 }}>
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
