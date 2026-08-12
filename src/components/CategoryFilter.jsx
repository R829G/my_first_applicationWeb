import { CATEGORIES } from '../data/products';

export default function CategoryFilter({ active, onChange }) {
  return (
    <div role="group" aria-label="Filter by category" style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      {CATEGORIES.map((cat) => {
        const isActive = cat === active;
        return (
          <button
            key={cat}
            onClick={() => onChange(cat)}
            aria-pressed={isActive}
            className="btn"
            style={{
              background: isActive ? 'var(--amber)' : 'transparent',
              color: isActive ? '#15171c' : 'var(--text-dim)',
              border: `1px solid ${isActive ? 'var(--amber)' : 'var(--line)'}`,
              padding: '8px 16px',
              fontSize: 13,
            }}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}
