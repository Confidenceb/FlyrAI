'use client';

import React from 'react';
import { useTheme } from '@/components/ThemeProvider';

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { theme, toggleTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <div 
        className={`mobile-menu-overlay ${isMobileMenuOpen ? 'active' : ''}`} 
        onClick={() => setIsMobileMenuOpen(false)}
      />
      
      <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <a href="/" onClick={() => setIsMobileMenuOpen(false)}>Home</a>
          <a href="/dashboard" onClick={() => setIsMobileMenuOpen(false)}>Dashboard</a>
          <a href="/editor" onClick={() => setIsMobileMenuOpen(false)}>Design Editor</a>
          <a href="/auth" className="btn btn-primary" style={{ width: '100%' }}>Sign In</a>
        </div>
      </div>

      <nav className="glass-nav">
        <div className="nav-content">
          <a href="/" className="logo">FlyrAI</a>
          <ul className="nav-links">
            <li><a href="/">Home</a></li>
            <li><a href="/dashboard">Dashboard</a></li>
            <li><a href="/editor">Design Editor</a></li>
          </ul>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
              style={{
                background: 'var(--input-bg)',
                border: '1px solid var(--glass-border)',
                borderRadius: '50%',
                width: '36px', height: '36px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', color: 'var(--text-main)', transition: 'all 0.2s'
              }}
            >
              {theme === 'dark' ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
              )}
            </button>
            <div className="nav-links">
              <a href="/auth" className="btn btn-primary" style={{ padding: '0.6rem 1.25rem', fontSize: '0.9rem' }}>Sign In</a>
            </div>
            
            <button 
              className="hamburger" 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle Menu"
            >
              <span style={{ transform: isMobileMenuOpen ? 'translateY(7px) rotate(45deg)' : 'none' }}></span>
              <span style={{ opacity: isMobileMenuOpen ? 0 : 1 }}></span>
              <span style={{ transform: isMobileMenuOpen ? 'translateY(-7px) rotate(-45deg)' : 'none' }}></span>
            </button>
          </div>
        </div>
      </nav>

      <main style={{ paddingTop: '8rem', flex: 1 }}>
        {children}
      </main>

      <footer style={{ borderTop: '1px solid var(--glass-border)', padding: '4rem 2rem 2rem 2rem', marginTop: '6rem', background: 'var(--bg-secondary)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
          <a href="/" className="logo" style={{ fontSize: '2rem', marginBottom: '1rem', display: 'inline-block' }}>FlyrAI</a>
          <p style={{ color: 'var(--text-muted)', maxWidth: '400px', margin: '0.5rem auto 2rem auto' }}>
            The default design platform for small businesses globally. Designer-quality tools scaled with AI.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '3rem' }}>
            <a href="#" style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Privacy Policy</a>
            <a href="#" style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Terms of Service</a>
            <a href="#" style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Contact</a>
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', opacity: 0.6 }}>© {new Date().getFullYear()} FlyrAI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
