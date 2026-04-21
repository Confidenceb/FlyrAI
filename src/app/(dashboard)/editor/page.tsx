'use client';

import { useState, useRef } from 'react';
import CustomSelect from '@/components/CustomSelect';

const TYPE_OPTIONS = [
  { value: 'Instagram Post', label: 'Instagram Post' },
  { value: 'Flyer', label: 'Flyer' },
  { value: 'Promo Banner', label: 'Promo Banner' },
];

const BIZ_OPTIONS = [
  { value: 'Food', label: 'Food' },
  { value: 'Fashion', label: 'Fashion' },
  { value: 'Tech', label: 'Tech' },
  { value: 'Beauty', label: 'Beauty' },
];

const THEME_CARDS = [
  { id: 'Minimalist Beige', desc: 'Clean, spaced, organic' },
  { id: 'Cyberpunk Noir', desc: 'Dark, neon, high energy' },
  { id: 'Corporate Clean', desc: 'Professional, structured, techy' },
  { id: 'Neon Retro', desc: 'Playful, 80s, bold' }
];
const COLORS = ['#FF3B30', '#7C3AED', '#007AFF', '#1C1C1E'];

export default function Editor() {
  const [designType, setDesignType] = useState('Instagram Post');
  const [businessType, setBusinessType] = useState('Food');
  const [textContent, setTextContent] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [removeBackground, setRemoveBackground] = useState(true);
  const [activeTheme, setActiveTheme] = useState('Minimalist Beige');
  const [colorPref, setColorPref] = useState('#7C3AED');
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [loadingText, setLoadingText] = useState('');
  const [errors, setErrors] = useState<{ textContent?: boolean }>({});
  const textContentRef = useRef<HTMLDivElement>(null);

  const handleGenerate = async () => {
    // Validate required fields
    const newErrors: { textContent?: boolean } = {};
    if (!textContent.trim()) newErrors.textContent = true;
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      // Scroll to the first error field
      if (newErrors.textContent && textContentRef.current) {
        textContentRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }
    setErrors({});
    
    setIsGenerating(true);
    setResultImage(null);

    // Fake API delay simulating engine operation
    try {
      const msgs = [
        'Syncing with Global Trends...',
        ...(uploadedFiles.length > 0 && removeBackground ? ['✨ Removing image background...'] : []),
        'Matching template logic...',
        'Applying configurations...'
      ];
      
      for (const msg of msgs) {
        setLoadingText(msg);
        await new Promise(res => setTimeout(res, 900));
      }
      
      let mockImageUrl = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80';
      if (activeTheme === 'Minimalist Beige') mockImageUrl = 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=800&q=80';
      if (activeTheme === 'Cyberpunk Noir') mockImageUrl = 'https://images.unsplash.com/photo-1557682250-33bd709cbe85?auto=format&fit=crop&w=800&q=80';
      if (activeTheme === 'Corporate Clean') mockImageUrl = 'https://images.unsplash.com/photo-1556761175-5973dc0f32b7?auto=format&fit=crop&w=800&q=80';
      if (activeTheme === 'Neon Retro') mockImageUrl = 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80';
      
      setResultImage(mockImageUrl);
    } catch(err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', width: '100%' }}>
       
       {!resultImage && !isGenerating && (
          <div style={{ animation: 'fadeIn 0.5s ease-out' }}>
             <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '2rem', textAlign: 'center' }}>Create a new design</h2>
             
             <div className="glass-card" style={{ padding: '3rem 4rem' }}>
                
                <CustomSelect 
                  label="1. What are you creating?"
                  options={TYPE_OPTIONS}
                  value={designType}
                  onChange={setDesignType}
                />

                <CustomSelect 
                  label="2. Business Type"
                  options={BIZ_OPTIONS}
                  value={businessType}
                  onChange={setBusinessType}
                />

                <div style={{ marginBottom: '2rem' }} ref={textContentRef}>
                   <label className="form-label">3. Text Content</label>
                   <textarea 
                     className="form-input"
                     value={textContent}
                     onChange={(e) => {
                       setTextContent(e.target.value);
                       if (e.target.value.trim()) setErrors(prev => ({ ...prev, textContent: false }));
                     }}
                     placeholder="e.g. '50% OFF all items this weekend'"
                     rows={4}
                     style={{
                       resize: 'vertical',
                       borderColor: errors.textContent ? '#EF4444' : undefined,
                       boxShadow: errors.textContent ? '0 0 0 3px rgba(239,68,68,0.15)' : undefined,
                       transition: 'border-color 0.2s, box-shadow 0.2s'
                     }}
                   />
                   {errors.textContent && (
                     <p style={{ color: '#EF4444', fontSize: '0.85rem', marginTop: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                       <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                       Text content is required to generate your design.
                     </p>
                   )}
                </div>

                {/* FILE UPLOAD COMPONENT */}
                <div style={{ marginBottom: '2rem' }}>
                  <label className="form-label">4. Visual Context (Upload Logos/Images) - Optional</label>
                  <label 
                    htmlFor="file-upload"
                    style={{
                      display: 'block',
                      border: '2px dashed var(--glass-border)',
                      borderRadius: '8px',
                      padding: '2.5rem 2rem',
                      textAlign: 'center',
                      background: 'var(--input-bg)',
                      cursor: 'pointer',
                      transition: 'border-color 0.2s ease'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--accent-color)'}
                    onMouseOut={(e) => e.currentTarget.style.borderColor = 'var(--glass-border)'}
                  >
                    <input 
                      type="file" 
                      multiple 
                      accept="image/*" 
                      style={{ display: 'none' }} 
                      id="file-upload" 
                      onChange={(e) => {
                        if (e.target.files) {
                          setUploadedFiles(Array.from(e.target.files));
                        }
                      }}
                    />
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ margin: '0 auto 1rem auto', display: 'block' }}>
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                      <polyline points="17 8 12 3 7 8"></polyline>
                      <line x1="12" y1="3" x2="12" y2="15"></line>
                    </svg>
                    <p style={{ color: 'var(--text-main)', fontWeight: 500, marginBottom: '0.25rem' }}>Click to upload or drag & drop</p>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>SVG, PNG, JPG (Max 5MB)</p>
                    
                    {uploadedFiles.length > 0 && (
                      <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }} onClick={(e) => e.stopPropagation()}>
                        <div style={{ background: 'rgba(124, 58, 237, 0.1)', border: '1px solid var(--accent-color)', borderRadius: '4px', padding: '0.5rem', display: 'inline-block' }}>
                          <p style={{ color: 'var(--text-main)', fontSize: '0.85rem', fontWeight: 600 }}>{uploadedFiles.length} file(s) attached constraints</p>
                        </div>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', background: 'var(--input-bg)', padding: '0.5rem 1rem', borderRadius: '8px', border: '1px solid var(--glass-border)' }}>
                          <input 
                            type="checkbox" 
                            checked={removeBackground} 
                            onChange={(e) => setRemoveBackground(e.target.checked)}
                            style={{ accentColor: 'var(--accent-color)', cursor: 'pointer', width: '16px', height: '16px' }} 
                          />
                          <span style={{ fontSize: '0.9rem', color: 'var(--text-main)', fontWeight: 500 }}>✨ AI Background Removal</span>
                        </label>
                      </div>
                    )}
                  </label>
                </div>

                {/* STYLE SELECTION CARDS */}
                <div style={{ marginBottom: '2rem' }}>
                   <label className="form-label">5. Design Concept Theme Ecosystem</label>
                   <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                      {THEME_CARDS.map(theme => (
                         <div 
                           key={theme.id}
                           onClick={() => setActiveTheme(theme.id)}
                           style={{
                             padding: '1rem 1.5rem', textAlign: 'left', borderRadius: '8px', cursor: 'pointer', transition: 'all 0.2s',
                             border: activeTheme === theme.id ? '2px solid var(--accent-color)' : '1px solid var(--glass-border)',
                             background: activeTheme === theme.id ? 'rgba(124, 58, 237, 0.1)' : 'var(--input-bg)'
                           }}
                         >
                            <p style={{ fontWeight: 600, color: activeTheme === theme.id ? 'var(--text-main)' : 'var(--text-muted)' }}>{theme.id}</p>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>{theme.desc}</p>
                         </div>
                      ))}
                   </div>
                </div>

                {/* COLOR THEME CIRCLES */}
                <div style={{ marginBottom: '3rem' }}>
                   <label className="form-label">6. Color Theme</label>
                   <div style={{ display: 'flex', gap: '1rem' }}>
                      {COLORS.map(c => (
                         <div 
                           key={c}
                           onClick={() => setColorPref(c)}
                           style={{
                             width: '40px', height: '40px', borderRadius: '50%', background: c, cursor: 'pointer',
                             border: colorPref === c ? '3px solid var(--text-main)' : '3px solid transparent',
                             boxShadow: colorPref === c ? `0 0 15px ${c}` : 'none',
                             transition: 'all 0.2s'
                           }}
                         />
                      ))}
                   </div>
                </div>

                <button 
                  className="btn btn-primary" 
                  style={{ width: '100%', padding: '1.25rem', fontSize: '1.2rem', borderRadius: '12px' }}
                  onClick={handleGenerate}
                >
                  Generate Design
                </button>
             </div>
          </div>
       )}

       {isGenerating && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
             <div style={{ 
               width: '60px', height: '60px', border: '4px solid rgba(255,255,255,0.1)', borderTopColor: 'var(--accent-color)', 
               borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto 1.5rem auto'
             }}></div>
             <h3 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Designing your {designType.toLowerCase()}...</h3>
             <p style={{ color: 'var(--accent-color)', fontWeight: 500, marginTop: '0.5rem', animation: 'pulse 1.5s infinite' }}>{loadingText}</p>
             <style>{`
               @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
               @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
             `}</style>
          </div>
       )}

       {resultImage && !isGenerating && (
          <div style={{ animation: 'fadeIn 0.5s ease-out', textAlign: 'center' }}>
             
             <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '2rem' }}>🖼️ Your Generated Asset</h2>

             <div style={{ background: '#111', padding: '1rem', borderRadius: '16px', border: '1px solid var(--glass-border)', display: 'inline-block', marginBottom: '2rem' }}>
                <img 
                  src={resultImage} 
                  alt="Output" 
                  style={{ maxWidth: '100%', maxHeight: '60vh', borderRadius: '8px', boxShadow: '0 20px 50px rgba(0,0,0,0.8)' }}
                />
             </div>

             <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
                <button className="btn btn-primary btn-large">Download High-Res</button>
                <button className="btn btn-secondary btn-large" onClick={() => setResultImage(null)}>Try Another</button>
             </div>

          </div>
       )}

    </div>
  );
}
