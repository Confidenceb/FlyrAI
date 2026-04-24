'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from '@/components/ThemeProvider';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  const icons = {
    dashboard: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="9" rx="1"></rect><rect x="14" y="3" width="7" height="5" rx="1"></rect><rect x="14" y="12" width="7" height="9" rx="1"></rect><rect x="3" y="16" width="7" height="5" rx="1"></rect></svg>,
    create: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>,
    gallery: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>,
    settings: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>,
    train: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
  };

  const getNavItemStyle = (path: string) => {
    const isActive = pathname === path;
    return {
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      padding: '0.85rem 1rem',
      borderRadius: '8px',
      color: isActive ? 'var(--accent-color)' : 'var(--text-muted)',
      background: isActive ? 'rgba(124, 58, 237, 0.08)' : 'transparent',
      fontWeight: isActive ? 600 : 500,
      transition: 'all 0.2s'
    };
  };

  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-primary)', position: 'relative' }}>
      {/* Mobile Sidebar Toggle */}
      <button 
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        style={{
          position: 'fixed', bottom: '2rem', right: '2rem',
          width: '56px', height: '56px', borderRadius: '50%',
          background: 'var(--accent-color)', color: '#fff',
          border: 'none', boxShadow: '0 4px 20px var(--accent-glow)',
          zIndex: 1001, display: 'none', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer'
        }}
        className="mobile-sidebar-toggle"
      >
        {isSidebarOpen ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
        )}
      </button>

      {/* CSS for dashboard responsiveness */}
      <style dangerouslySetInnerHTML={{__html: `
        @media (max-width: 900px) {
          .mobile-sidebar-toggle { display: flex !important; }
          .dashboard-sidebar { 
            position: fixed !important; 
            transform: translateX(${isSidebarOpen ? '0' : '-100%'});
            z-index: 1000;
            box-shadow: ${isSidebarOpen ? '20px 0 50px rgba(0,0,0,0.2)' : 'none'};
          }
          .dashboard-main { padding: 5rem 1.5rem 2rem 1.5rem !important; }
          .sidebar-overlay {
            position: fixed; inset: 0; background: rgba(0,0,0,0.4);
            backdrop-filter: blur(4px); z-index: 999;
            display: ${isSidebarOpen ? 'block' : 'none'};
          }
        }
      `}} />

      <div className="sidebar-overlay" onClick={() => setIsSidebarOpen(false)} />

      {/* Sidebar - sticky with glass effect */}
      <aside className="dashboard-sidebar" style={{
        width: '250px',
        flexShrink: 0,
        background: 'var(--sidebar-bg)',
        backdropFilter: 'var(--glass-blur)',
        WebkitBackdropFilter: 'var(--glass-blur)',
        borderRight: '1px solid var(--sidebar-border)',
        padding: '2rem 1rem',
        display: 'flex',
        flexDirection: 'column',
        position: 'sticky',
        top: 0,
        height: '100vh',
        overflowY: 'auto',
        transition: 'transform 0.3s ease'
      }}>
        <div style={{ padding: '0 1rem', marginBottom: '3rem' }}>
          <Link href="/" className="logo" style={{ display: 'inline-block' }}>FlyrAI</Link>
        </div>

        <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <Link href="/dashboard" style={getNavItemStyle('/dashboard')} onClick={() => setIsSidebarOpen(false)}>
            {icons.dashboard} Dashboard
          </Link>
          <Link href="/editor" style={getNavItemStyle('/editor')} onClick={() => setIsSidebarOpen(false)}>
            {icons.create} Create Design
          </Link>
          <Link href="#" style={getNavItemStyle('/designs')} onClick={() => setIsSidebarOpen(false)}>
            {icons.gallery} My Designs
          </Link>
          <Link href="#" style={getNavItemStyle('/settings')} onClick={() => setIsSidebarOpen(false)}>
            {icons.settings} Settings
          </Link>

          {/* ADMIN ONLY SECTION */}
          <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px dashed var(--divider)' }}>
             <p style={{ color: 'var(--accent-color)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 800, padding: '0 1rem', marginBottom: '0.5rem' }}>Admin Tools</p>
             <Link href="/training" style={getNavItemStyle('/training')} onClick={() => setIsSidebarOpen(false)}>
               {icons.train} Training Hub
             </Link>
          </div>
        </nav>

        <div style={{ marginTop: 'auto', padding: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem', borderTop: '1px solid var(--glass-border)' }}>
           <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--accent-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: '#fff' }}>U</div>
           <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ fontSize: '0.9rem', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>User Profile</p>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Pro Plan</p>
           </div>
           <button 
             onClick={toggleTheme} 
             title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
             style={{ background: 'var(--input-bg)', border: '1px solid var(--glass-border)', borderRadius: '50%', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text-main)', transition: 'all 0.2s', flexShrink: 0 }}
             onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--accent-color)'}
             onMouseOut={(e) => e.currentTarget.style.borderColor = 'var(--glass-border)'}
           >
             {theme === 'dark' ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
             ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
             )}
           </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="dashboard-main" style={{ flex: 1, padding: 'clamp(1.5rem, 5vw, 3rem) clamp(1.5rem, 5vw, 4rem)', overflowY: 'auto', minWidth: 0 }}>
        {children}
      </main>
    </div>
  );
}
