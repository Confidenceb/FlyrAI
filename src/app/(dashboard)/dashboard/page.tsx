'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function Dashboard() {
  const router = useRouter();
  const [selectedDesign, setSelectedDesign] = useState<any>(null);

  const recentDesigns = [
    { id: 1, title: 'Summer Coffee Blend', style: 'Clean', img: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=800&q=80', date: 'Oct 12, 2024', type: 'Instagram Post' },
    { id: 2, title: 'Flash Sale Instagram', style: 'Bold', img: 'https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?auto=format&fit=crop&w=800&q=80', date: 'Oct 10, 2024', type: 'Promo Banner' },
    { id: 3, title: 'New Menu Launch', style: 'Luxury', img: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80', date: 'Oct 08, 2024', type: 'Flyer' },
    { id: 4, title: 'Tech Startup Promo', style: 'Clean', img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80', date: 'Oct 05, 2024', type: 'Instagram Post' },
    { id: 5, title: 'Weekend DJ Set', style: 'Playful', img: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80', date: 'Oct 01, 2024', type: 'Flyer' },
    { id: 6, title: 'Real Estate Listing', style: 'Luxury', img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80', date: 'Sep 28, 2024', type: 'Promo Banner' }
  ];

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative' }}>
      
      {/* Top Header Flex Container */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4rem', paddingBottom: '2rem', borderBottom: '1px solid var(--divider)', flexWrap: 'wrap', gap: '1.5rem' }}>
        <div>
          <p style={{ color: 'var(--text-muted)', fontSize: 'clamp(1rem, 2vw, 1.2rem)', marginBottom: '0.25rem' }}>Welcome back 👋</p>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', fontWeight: 800 }}>Dashboard Overview</h2>
        </div>
        
        <button 
          className="btn btn-primary"
          style={{ padding: '1rem 2rem', fontSize: '1.1rem', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '0.75rem', width: 'auto' }}
          onClick={() => router.push('/editor')}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          <span style={{ whiteSpace: 'nowrap' }}>Create New Design</span>
        </button>
      </div>

      {/* Recent Designs Grid */}
      <div>
        <h3 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '1.5rem' }}>Recent Designs</h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(clamp(250px, 100%, 280px), 1fr))', gap: '2rem' }}>
          {recentDesigns.map((design) => (
            <div 
              key={design.id} 
              className="glass-card hover-card" 
              style={{ overflow: 'hidden', padding: '0.75rem', display: 'flex', flexDirection: 'column', cursor: 'pointer' }}
              onClick={() => setSelectedDesign(design)}
            >
              <div style={{ 
                width: '100%', 
                height: '240px', 
                backgroundImage: `url(${design.img})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                borderRadius: '8px',
                marginBottom: '1rem'
              }} />
              <div>
                <h4 style={{ fontWeight: 600, fontSize: '1.05rem', marginBottom: '0.25rem' }}>{design.title}</h4>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{design.style}</p>
                  <button 
                    style={{ background: 'none', border: 'none', color: 'var(--accent-color)', cursor: 'pointer' }}
                    onClick={(e) => { e.stopPropagation(); /* fast download mock */ }}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detail Overlay */}
      {selectedDesign && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.85)', zIndex: 9999,
          display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(10px)',
          padding: '1.5rem'
        }} onClick={() => setSelectedDesign(null)}>
          
          <div 
            className="glass-card" 
            style={{ 
              width: '900px', maxWidth: '100%', maxHeight: '90vh',
              display: 'flex', overflow: 'hidden', cursor: 'default',
              flexDirection: window.innerWidth < 768 ? 'column' : 'row'
            }}
            onClick={(e) => e.stopPropagation()}
          >
             <div style={{ flex: 1.5, minHeight: '250px' }}>
               <img src={selectedDesign.img} alt={selectedDesign.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
             </div>
             <div style={{ flex: 1, padding: 'clamp(1.5rem, 4vw, 3rem) clamp(1rem, 3vw, 2rem)', display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
                  <div>
                    <h2 style={{ fontSize: 'clamp(1.4rem, 3vw, 1.8rem)', fontWeight: 800, lineHeight: 1.2, marginBottom: '0.5rem' }}>{selectedDesign.title}</h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Created {selectedDesign.date}</p>
                  </div>
                  <button onClick={() => setSelectedDesign(null)} style={{ background: 'none', border: 'none', color: 'var(--text-main)', fontSize: '1.5rem', cursor: 'pointer', padding: '0.5rem' }}>×</button>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '3rem' }}>
                  <div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.25rem' }}>Format</p>
                    <p style={{ fontWeight: 500 }}>{selectedDesign.type}</p>
                  </div>
                  <div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.25rem' }}>Style Match</p>
                    <p style={{ fontWeight: 500 }}>{selectedDesign.style}</p>
                  </div>
                </div>

                <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                   {/* CSS Check for the row/column layout of the button container */}
                   <style dangerouslySetInnerHTML={{__html: `
                    .overlay-btns { display: flex; flex-direction: column; gap: 1rem; }
                    @media (min-width: 480px) {
                      .overlay-btns { flex-direction: row; }
                      .overlay-btns button { flex: 1; }
                    }
                   `}} />
                   <div className="overlay-btns">
                    <button className="btn btn-primary" style={{ flex: 1 }}>Download High-Res</button>
                    <button className="btn btn-secondary" style={{ flex: 1 }}>Edit Prompt Details</button>
                   </div>
                </div>
             </div>
          </div>

        </div>
      )}

    </div>
  );
}
