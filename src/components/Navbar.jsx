import { NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { totalItems } = useCart();

  return (
    <header style={{ borderBottom: '1px solid var(--line)', position: 'sticky', top: 0, background: 'rgba(21,23,28,0.92)', backdropFilter: 'blur(8px)', zIndex: 10 }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 68 }}>
        <NavLink to="/" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span className="waveform" aria-hidden="true">
            <span style={{ animationDuration: '0.9s' }} />
            <span style={{ animationDuration: '1.2s' }} />
            <span style={{ animationDuration: '1s' }} />
            <span style={{ animationDuration: '1.3s' }} />
          </span>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 19 }}>Wavelength</span>
        </NavLink>

        <nav style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
          <NavLink
            to="/catalog"
            style={({ isActive }) => ({
              fontSize: 14,
              fontWeight: 500,
              color: isActive ? 'var(--amber)' : 'var(--text-dim)',
            })}
          >
            Catalog
          </NavLink>
          <NavLink
            to="/cart"
            style={({ isActive }) => ({
              fontSize: 14,
              fontWeight: 500,
              color: isActive ? 'var(--amber)' : 'var(--text-dim)',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            })}
          >
            Cart
            {totalItems > 0 && (
              <span
                style={{
                  background: 'var(--teal)',
                  color: '#0b1614',
                  fontSize: 11,
                  fontWeight: 700,
                  borderRadius: 999,
                  padding: '2px 7px',
                }}
              >
                {totalItems}
              </span>
            )}
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
