import { Link } from 'react-router-dom';
import LazyImage from './LazyImage';

export default function ProductCard({ product }) {
  return (
    <Link
      to={`/product/${product.id}`}
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--line)',
        borderRadius: 'var(--radius)',
        overflow: 'hidden',
        display: 'block',
        transition: 'border-color 0.15s ease, transform 0.15s ease',
      }}
      className="product-card"
    >
      <LazyImage src={product.image} alt={product.name} width={600} height={600} />
      <div style={{ padding: '14px 16px 18px' }}>
        <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--teal)', marginBottom: 4 }}>
          {product.category}
        </div>
        <h3 style={{ fontSize: 16, marginBottom: 4 }}>{product.name}</h3>
        <p style={{ fontSize: 13, color: 'var(--text-dim)', margin: '0 0 10px' }}>{product.tagline}</p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 17, color: 'var(--amber)' }}>
            ${product.price}
          </span>
          <span style={{ fontSize: 12, color: 'var(--text-dim)' }}>★ {product.rating}</span>
        </div>
      </div>
    </Link>
  );
}
