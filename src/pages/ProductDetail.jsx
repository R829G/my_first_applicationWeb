import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getProductById } from '../data/products';
import LazyImage from '../components/LazyImage';
import { useCart } from '../context/CartContext';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = getProductById(id);
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  if (!product) {
    return (
      <div className="container" style={{ padding: '64px 24px', textAlign: 'center' }}>
        <h1>Product not found</h1>
        <p style={{ color: 'var(--text-dim)' }}>That listing may have been removed.</p>
        <Link to="/catalog" className="btn btn-ghost" style={{ marginTop: 16, display: 'inline-flex' }}>
          Back to catalog
        </Link>
      </div>
    );
  }

  const handleAdd = () => {
    addItem(product, qty);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <div className="container" style={{ padding: '40px 24px 80px' }}>
      <button onClick={() => navigate(-1)} className="btn btn-ghost" style={{ marginBottom: 28, fontSize: 13 }}>
        ← Back
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 440px) 1fr', gap: 48 }}>
        <LazyImage src={product.image} alt={product.name} width={600} height={600} />

        <div>
          <div style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--teal)', marginBottom: 8 }}>
            {product.category}
          </div>
          <h1 style={{ fontSize: 32, marginBottom: 8 }}>{product.name}</h1>
          <p style={{ color: 'var(--text-dim)', fontSize: 15, marginBottom: 20 }}>{product.tagline}</p>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 600, color: 'var(--amber)', marginBottom: 20 }}>
            ${product.price}
          </div>
          <p style={{ lineHeight: 1.6, color: 'var(--text)', marginBottom: 24, maxWidth: 480 }}>{product.description}</p>

          <div style={{ fontSize: 13, color: product.stock > 5 ? 'var(--teal)' : 'var(--danger)', marginBottom: 20 }}>
            {product.stock > 5 ? `In stock (${product.stock} available)` : `Only ${product.stock} left`}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--line)', borderRadius: 999 }}>
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                style={{ background: 'transparent', border: 'none', color: 'var(--text)', padding: '8px 14px', fontSize: 16 }}
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span style={{ minWidth: 24, textAlign: 'center' }}>{qty}</span>
              <button
                onClick={() => setQty((q) => q + 1)}
                style={{ background: 'transparent', border: 'none', color: 'var(--text)', padding: '8px 14px', fontSize: 16 }}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
            <button onClick={handleAdd} className="btn btn-primary">
              {justAdded ? 'Added ✓' : 'Add to cart'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
