import React from 'react';
import { Link } from 'react-router-dom';
import '../App.css';

function Navbar() {
  return (
    <nav style={styles.nav}>
      <div style={styles.brand}>
        <Link to="/" style={styles.brandLink} aria-label="Notes Home">
          📝 Notes
        </Link>
      </div>
      <div style={styles.actions}>
        <Link to="/new" style={styles.button} className="btn">
          + New
        </Link>
      </div>
    </nav>
  );
}

// PUBLIC_INTERFACE
export default function Layout({ children }) {
  /** Page layout with top navbar */
  return (
    <div className="App" style={{ minHeight: '100vh', background: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
      <Navbar />
      <main style={styles.main}>{children}</main>
    </div>
  );
}

const styles = {
  nav: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '12px 20px',
    background: 'var(--bg-secondary)',
    borderBottom: '1px solid var(--border-color)',
    position: 'sticky',
    top: 0,
    zIndex: 10,
  },
  brand: { fontWeight: 700, fontSize: 18 },
  brandLink: { color: 'var(--text-primary)', textDecoration: 'none' },
  actions: {},
  button: {
    display: 'inline-block',
    background: 'var(--button-bg)',
    color: 'var(--button-text)',
    padding: '8px 12px',
    borderRadius: 8,
    textDecoration: 'none',
    fontWeight: 600,
  },
  main: {
    maxWidth: 960,
    margin: '0 auto',
    padding: 16,
  },
};
