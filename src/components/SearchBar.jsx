export default function SearchBar({ value, onChange }) {
  return (
    <div style={{ position: 'relative', flex: '1 1 260px', maxWidth: 340 }}>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search the catalog…"
        aria-label="Search products"
        style={{
          width: '100%',
          background: 'var(--bg-raised)',
          border: '1px solid var(--line)',
          borderRadius: 999,
          padding: '10px 16px',
          color: 'var(--text)',
          fontSize: 14,
        }}
      />
    </div>
  );
}
