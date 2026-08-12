export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--line)', marginTop: 80 }}>
      <div className="container" style={{ padding: '32px 24px', display: 'flex', justifyContent: 'space-between', color: 'var(--text-dim)', fontSize: 13 }}>
        <span>&copy; {new Date().getFullYear()} Wavelength Audio Co.</span>
        <span>Built as a Web Development Capstone Project</span>
      </div>
    </footer>
  );
}
