import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { items, removeItem, setQty, totalPrice, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="container" style={{ padding: '64px 24px', textAlign: 'center' }}>
        <h1 style={{ marginBottom: 12 }}>Your cart is empty</h1>
        <p style={{ color: 'var(--text-dim)', marginBottom: 24 }}>Nothing here yet — the catalog is waiting.</p>
        <Link to="/catalog" className="btn btn-primary" style={{ display: 'inline-flex' }}>
          Browse catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '48px 24px 80px', maxWidth: 760 }}>
      <h1 style={{ fontSize: 28, marginBottom: 28 }}>Your cart</h1>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 32 }}>
        {items.map((item) => (
          <div
            key={item.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              padding: 14,
              background: 'var(--bg-card)',
              border: '1px solid var(--line)',
              borderRadius: 'var(--radius)',
            }}
          >
            <img src={item.image} alt={item.name} width={64} height={64} style={{ borderRadius: 8, objectFit: 'cover' }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: 15 }}>{item.name}</div>
              <div style={{ color: 'var(--text-dim)', fontSize: 13 }}>${item.price} each</div>
            </div>
            <input
              type="number"
              min={1}
              value={item.qty}
              onChange={(e) => setQty(item.id, Number(e.target.value))}
              style={{ width: 52, background: 'var(--bg-raised)', border: '1px solid var(--line)', borderRadius: 6, color: 'var(--text)', padding: '6px 8px', textAlign: 'center' }}
              aria-label={`Quantity for ${item.name}`}
            />
            <div style={{ width: 70, textAlign: 'right', fontFamily: 'var(--font-display)', color: 'var(--amber)' }}>
              ${(item.qty * item.price).toFixed(0)}
            </div>
            <button onClick={() => removeItem(item.id)} className="btn btn-ghost" style={{ padding: '6px 10px', fontSize: 12 }} aria-label={`Remove ${item.name}`}>
              Remove
            </button>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--line)', paddingTop: 20 }}>
        <button onClick={clearCart} className="btn btn-ghost" style={{ fontSize: 13 }}>Clear cart</button>
        <div style={{ textAlign: 'right' }}>
          <div style={{ color: 'var(--text-dim)', fontSize: 13, marginBottom: 4 }}>Total</div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 600, color: 'var(--amber)' }}>
            ${totalPrice.toFixed(0)}
          </div>
        </div>
      </div>

      <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 24, padding: '14px' }}>
        Checkout
      </button>
    </div>
  );
}
