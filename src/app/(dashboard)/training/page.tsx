'use client';

import { useState } from 'react';

export default function TrainingHub() {
  const [stagedFiles, setStagedFiles] = useState<File[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analyzedAssets, setAnalyzedAssets] = useState<any[]>([]);
  
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSync, setLastSync] = useState<string | null>(null);

  // System Registry currently in the engine
  const [registry, setRegistry] = useState([
    { id: 'trk-01', title: 'Minimal Corporate', format: 'Instagram Post', industry: 'Tech', style: 'Clean', img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=400&q=80' },
    { id: 'trk-02', title: 'Neon Urban', format: 'Promo Banner', industry: 'Fashion', style: 'Bold', img: 'https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?auto=format&fit=crop&w=400&q=80' },
  ]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setStagedFiles(Array.from(e.target.files));
      setAnalyzedAssets([]); 
    }
  };

  const handleAIAnalyze = async () => {
    if (stagedFiles.length === 0) return;
    setIsAnalyzing(true);
    
    setTimeout(() => {
      const mockAnalysis = stagedFiles.map((file, idx) => ({
        id: `gen-${Math.random().toString(36).substr(2, 5)}`,
        name: file.name,
        format: idx % 2 === 0 ? 'Flyer' : 'Instagram Post',
        industry: idx % 2 === 0 ? 'Food' : 'Beauty',
        style: idx % 2 === 0 ? 'Playful' : 'Luxury',
        status: 'Ready to Commit'
      }));
      setAnalyzedAssets(mockAnalysis);
      setIsAnalyzing(false);
    }, 2500);
  };

  const handleCommit = () => {
    const newRegistryItems = analyzedAssets.map(asset => ({
      id: asset.id,
      title: asset.name.split('.')[0],
      format: asset.format,
      industry: asset.industry,
      style: asset.style,
      img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80'
    }));

    setRegistry([...newRegistryItems, ...registry]);
    setStagedFiles([]);
    setAnalyzedAssets([]);
  };

  const handleLiveSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      setLastSync(new Date().toLocaleTimeString());
    }, 3500);
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', paddingBottom: '4rem' }}>
       
      {/* Header */}
      <div style={{ marginBottom: '3rem', borderBottom: '1px solid var(--divider)', paddingBottom: '2rem' }}>
        <p style={{ color: 'var(--accent-color)', fontSize: '0.85rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>ADMIN ONLY</p>
        <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '0.5rem' }}>Designer Training Hub</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Upload native templates or sync global design data to expand the engine vocabulary.</p>
      </div>

      {/* Global Trend Ingestion */}
      <div className="glass-card" style={{ marginBottom: '3rem', padding: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
         <div style={{ flex: 1, paddingRight: '2rem' }}>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
               <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-color)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
               Global Trend Analyzer
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
               FlyrAI continuously maps live macro-trends from Pinterest and Behance. 
               We analyze color velocities and styling dimensions strictly for data mapping, never pirating templates directly to guarantee brand-safe output.
            </p>
         </div>

         <div style={{ minWidth: '250px', textAlign: 'center' }}>
            {isSyncing ? (
               <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div style={{ width: '30px', height: '30px', border: '3px solid rgba(255,255,255,0.1)', borderTopColor: 'var(--accent-color)', borderRadius: '50%', animation: 'spin 1s linear infinite', marginBottom: '1rem' }}></div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--accent-color)' }}>Scraping UI nodes...</p>
               </div>
            ) : lastSync ? (
               <div style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid #10B981', padding: '1rem', borderRadius: '8px' }}>
                  <p style={{ color: '#10B981', fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.5rem' }}>✓ System Synchronized</p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Analyzed 42,000 references at {lastSync}. Adjusted template variables towards Bold Typography.</p>
               </div>
            ) : (
               <button className="btn btn-secondary" style={{ width: '100%', borderColor: 'var(--accent-color)' }} onClick={handleLiveSync}>
                  Sync Live Trend Maps
               </button>
            )}
         </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(400px, 1fr) 1fr', gap: '2.5rem', marginBottom: '4rem' }}>
        
        {/* Dropzone */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem' }}>1. Framework Ingestion Vector</h3>
          
          <label 
            htmlFor="training-upload"
            style={{
              flex: 1,
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              border: '2px dashed var(--glass-border)',
              borderRadius: '12px',
              padding: '3rem 2rem',
              textAlign: 'center',
              background: 'var(--card-bg)',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              minHeight: '300px'
            }}
            onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--accent-color)'}
            onMouseOut={(e) => e.currentTarget.style.borderColor = 'var(--glass-border)'}
          >
            <input 
              type="file" 
              multiple 
              accept="image/*" 
              style={{ display: 'none' }} 
              id="training-upload" 
              onChange={handleFileUpload}
            />
            
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: '1rem' }}>
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="17 8 12 3 7 8"></polyline>
              <line x1="12" y1="3" x2="12" y2="15"></line>
            </svg>
            <p style={{ color: 'var(--text-main)', fontWeight: 600, fontSize: '1.1rem', marginBottom: '0.5rem' }}>Import Origin Frameworks</p>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Drag & drop Figma exports or Canva templates to map structural endpoints.</p>
            
            {stagedFiles.length > 0 && (
              <div style={{ marginTop: '2rem', padding: '0.75rem 1.5rem', background: 'rgba(124, 58, 237, 0.1)', border: '1px solid var(--accent-color)', borderRadius: '8px' }}>
                <p style={{ color: 'var(--accent-color)', fontWeight: 600 }}>{stagedFiles.length} framework(s) loaded into queue</p>
              </div>
            )}
          </label>
        </div>

        {/* AI Analysis Mapping Box */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem' }}>2. AI Template Classification</h3>
          
          <div className="glass-card" style={{ flex: 1, padding: '2rem', display: 'flex', flexDirection: 'column' }}>
            
            {stagedFiles.length === 0 ? (
               <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', opacity: 0.5 }}>
                 <p style={{ color: 'var(--text-muted)' }}>Load files into the ingestion vector to trigger automatic classification logic.</p>
               </div>
            ) : isAnalyzing ? (
               <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                  <div style={{ width: '40px', height: '40px', border: '3px solid rgba(255,255,255,0.1)', borderTopColor: 'var(--accent-color)', borderRadius: '50%', animation: 'spin 1s linear infinite', marginBottom: '1.5rem' }}></div>
                  <h4 style={{ fontWeight: 600, marginBottom: '0.5rem' }}>Running Vision Analysis...</h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', textAlign: 'center' }}>Scanning dimensions, identifying font hierarchies, and extracting core styles...</p>
               </div>
            ) : analyzedAssets.length > 0 ? (
               <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                  <p style={{ color: '#10B981', fontWeight: 600, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    Analysis Complete
                  </p>
                  
                  <div style={{ flex: 1, overflowY: 'auto', marginBottom: '2rem' }}>
                     {analyzedAssets.map(asset => (
                       <div key={asset.id} style={{ background: 'var(--input-bg)', padding: '1rem', borderRadius: '8px', marginBottom: '1rem', border: '1px solid var(--glass-border)' }}>
                          <p style={{ fontWeight: 600, marginBottom: '0.75rem' }}>{asset.name}</p>
                          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', fontSize: '0.85rem' }}>
                            <div style={{ background: 'var(--bg-secondary)', padding: '0.4rem 0.8rem', borderRadius: '4px', color: 'var(--text-main)' }}><strong>Format:</strong> {asset.format}</div>
                            <div style={{ background: 'var(--bg-secondary)', padding: '0.4rem 0.8rem', borderRadius: '4px', color: 'var(--text-main)' }}><strong>Industry:</strong> {asset.industry}</div>
                            <div style={{ background: 'var(--bg-secondary)', padding: '0.4rem 0.8rem', borderRadius: '4px', color: 'var(--text-main)' }}><strong>Style:</strong> {asset.style}</div>
                          </div>
                       </div>
                     ))}
                  </div>

                  <button className="btn btn-primary" onClick={handleCommit} style={{ width: '100%', padding: '1rem' }}>
                    Commit Frameworks to Registry
                  </button>
               </div>
            ) : (
               <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                 <p style={{ color: 'var(--text-main)', fontWeight: 600, marginBottom: '1.5rem', textAlign: 'center' }}>{stagedFiles.length} framework(s) standing by.</p>
                 <button className="btn btn-primary" onClick={handleAIAnalyze} style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>
                   Auto-Analyze Frameworks
                 </button>
               </div>
            )}
            <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>

          </div>
        </div>
      </div>

      {/* Registry Grid */}
      <div>
        <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1.5rem' }}>Current Template Registry</h3>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Origin frameworks actively available to the end-user generator logic.</p>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
          {registry.map(item => (
            <div key={item.id} className="glass-card hover-card" style={{ padding: '0.75rem', overflow: 'hidden' }}>
              <div style={{ 
                width: '100%', height: '180px', backgroundImage: `url(${item.img})`, 
                backgroundSize: 'cover', backgroundPosition: 'center', borderRadius: '8px', marginBottom: '1rem' 
              }} />
              <div>
                <p style={{ fontFamily: 'monospace', fontSize: '0.75rem', color: 'var(--accent-color)', marginBottom: '0.25rem' }}>{item.id}</p>
                <h4 style={{ fontWeight: 600, marginBottom: '0.75rem' }}>{item.title}</h4>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '0.75rem', background: 'var(--bg-secondary)', color: 'var(--text-muted)', padding: '0.2rem 0.5rem', borderRadius: '4px', border: '1px solid var(--glass-border)' }}>{item.format}</span>
                  <span style={{ fontSize: '0.75rem', background: 'var(--bg-secondary)', color: 'var(--text-muted)', padding: '0.2rem 0.5rem', borderRadius: '4px', border: '1px solid var(--glass-border)' }}>{item.industry}</span>
                  <span style={{ fontSize: '0.75rem', background: 'var(--bg-secondary)', color: 'var(--text-muted)', padding: '0.2rem 0.5rem', borderRadius: '4px', border: '1px solid var(--glass-border)' }}>{item.style}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
