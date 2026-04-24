'use client';

import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';

const HIGHLIGHT_WORDS = [
  "Zero effort.",
  "Absolute consistency.",
  "Smart templates.",
  "Guided design."
];

export default function Home() {
  const router = useRouter();
  const [wordIndex, setWordIndex] = useState(0);
  const [fadeClass, setFadeClass] = useState('fade-in');

  useEffect(() => {
    const interval = setInterval(() => {
      setFadeClass('fade-out');
      setTimeout(() => {
        setWordIndex((prev) => (prev + 1) % HIGHLIGHT_WORDS.length);
        setFadeClass('fade-in');
      }, 500); // 500ms delay for fade transition
    }, 4000); // changes every 4 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <style dangerouslySetInnerHTML={{__html: `
        .fade-in { opacity: 1; transition: opacity 0.5s ease-in; }
        .fade-out { opacity: 0; transition: opacity 0.5s ease-out; }
        
        .step-card {
          flex: 1 1 250px; 
          padding: 2rem 1.5rem; 
          border-radius: 12px;
          border: 1px solid transparent;
          transition: all 0.3s ease;
        }
        .step-card:hover {
          background: var(--card-bg);
          border: 1px solid var(--glass-border);
          transform: translateY(-5px);
        }
        .step-number {
          width: 60px; height: 60px; border-radius: 50%;
          border: 1px solid var(--glass-border);
          background: var(--input-bg);
          display: flex; align-items: center; justify-content: center;
          font-size: 1.5rem; font-weight: bold;
          margin: 0 auto 1.5rem auto;
          color: var(--text-main);
        }
      `}} />

      {/* Hero Section */}
      <section style={{ 
        maxWidth: '1200px', margin: '0 auto', padding: 'clamp(4rem, 10vh, 8rem) 1.5rem', 
        textAlign: 'center', position: 'relative' 
      }}>
        <div style={{
          position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
          width: 'min(600px, 90vw)', height: 'min(600px, 90vw)', background: 'radial-gradient(circle, rgba(121, 40, 202, 0.15) 0%, rgba(0,0,0,0) 70%)',
          zIndex: -1, pointerEvents: 'none'
        }} />

        <span style={{ 
          background: 'rgba(124, 58, 237, 0.1)', border: '1px solid rgba(124, 58, 237, 0.3)', 
          padding: '0.5rem 1.25rem', borderRadius: '100px', color: 'var(--accent-color)', fontSize: 'clamp(0.8rem, 2vw, 0.9rem)',
          display: 'inline-block', marginBottom: '2rem'
        }}>
          🚀 Guided Design Platform Live
        </span>

        <h2 style={{ fontSize: 'clamp(2.2rem, 8vw, 4.5rem)', fontWeight: 800, lineHeight: 1.1, marginBottom: '1.5rem', minHeight: 'clamp(80px, 15vh, 120px)' }}>
          Designer-quality graphics.<br/>
          <span className={`gradient-text ${fadeClass}`}>{HIGHLIGHT_WORDS[wordIndex]}</span>
        </h2>
        <p style={{ fontSize: 'clamp(1rem, 3vw, 1.25rem)', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto 3rem auto' }}>
          Log in to FlyrAI to harness a smart template engine that guides you into great design outcomes—all in seconds. Avoid the generic AI look.
        </p>
        
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginBottom: '4rem', flexWrap: 'wrap' }}>
          <button 
            className="btn btn-primary btn-large"
            style={{ width: 'min(400px, 100%)' }}
            onClick={() => router.push('/auth')}
          >
            Start Creating Now
          </button>
          <button 
            className="btn btn-secondary btn-large"
            style={{ width: 'min(400px, 100%)' }}
            onClick={() => router.push('/dashboard')}
          >
            See Sneak Peek Dashboard
          </button>
        </div>
      </section>

      {/* How it Works / The Solution Section */}
      <section style={{ background: 'var(--bg-secondary)', padding: 'clamp(4rem, 8vh, 6rem) 0', position: 'relative' }}>
        <div style={{
          position: 'absolute', top: '0', left: '0', width: 'clamp(200px, 30vw, 400px)', height: 'clamp(200px, 30vw, 400px)',
          background: 'radial-gradient(circle, rgba(255, 0, 128, 0.08) 0%, rgba(0,0,0,0) 70%)',
          pointerEvents: 'none'
        }} />
        <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center', padding: '0 1.5rem' }}>
          <h3 style={{ fontSize: 'clamp(1.8rem, 5vw, 2.5rem)', fontWeight: 800, marginBottom: '1rem' }}>The FlyrAI Solution</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: 'clamp(1rem, 2.5vw, 1.1rem)', maxWidth: '600px', margin: '0 auto 4rem auto' }}>
             A guided design generator powered by high-converting templates + light AI to effortlessly produce ready-to-use marketing graphics.
          </p>
          
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
            <div className="step-card" style={{ flex: '1 1 280px' }}>
              <div className="step-number">1</div>
              <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--text-main)' }}>Describe Subject</h4>
              <p style={{ color: 'var(--text-muted)' }}>Tell the system exactly what you need promoting, e.g. "Weekend Coffee Sale"</p>
            </div>
            
            <div className="step-card" style={{ flex: '1 1 280px' }}>
              <div className="step-number">2</div>
              <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--text-main)' }}>Provide Context</h4>
              <p style={{ color: 'var(--text-muted)' }}>Supply details like text content, preferred colors, and a clean style.</p>
            </div>

            <div className="step-card" style={{ flex: '1 1 280px' }}>
              <div className="step-number" style={{ background: 'var(--accent-color)', color: '#fff', border: 'none' }}>3</div>
              <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--text-main)' }}>Engine Matches</h4>
              <p style={{ color: 'var(--text-muted)' }}>Our engine picks the perfect pre-created template and applies your data instantly.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Target Market / Features */}
      <section style={{ maxWidth: '1200px', margin: 'clamp(4rem, 8vh, 6rem) auto', padding: '0 1.5rem' }}>
         <h3 style={{ fontSize: 'clamp(1.8rem, 5vw, 2.5rem)', fontWeight: 800, marginBottom: '3rem', textAlign: 'center' }}>Platform Mechanics</h3>
         <div className="grid-2-col" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(clamp(280px, 100%, 350px), 1fr))', gap: '2rem' }}>
            <div className="glass-card hover-card" style={{ padding: 'clamp(1.5rem, 4vw, 2.5rem)', display: 'flex', flexDirection: 'column' }}>
              <h4 style={{ fontSize: '1.5rem', color: 'var(--text-main)', marginBottom: '1rem' }}>Smart Template Engine</h4>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.6', flex: 1 }}>Our system doesn't rely on messy prompt engineering. We match your needs precisely to pre-created, high-converting templates built by real human design professionals.</p>
            </div>
            <div className="glass-card hover-card" style={{ padding: 'clamp(1.5rem, 4vw, 2.5rem)', display: 'flex', flexDirection: 'column' }}>
              <h4 style={{ fontSize: '1.5rem', color: 'var(--text-main)', marginBottom: '1rem' }}>Instant Velocity</h4>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.6', flex: 1 }}>Stop spending 3 hours tweaking a Canva template. From typing your requirement to receiving your final marketing asset takes absolute seconds.</p>
            </div>
            <div className="glass-card hover-card" style={{ padding: 'clamp(1.5rem, 4vw, 2.5rem)', display: 'flex', flexDirection: 'column' }}>
               <h4 style={{ fontSize: '1.5rem', color: 'var(--text-main)', marginBottom: '1rem' }}>Absolute Simplicity</h4>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.6', flex: 1 }}>Say goodbye to random UI bloat. We replace "prompt engineering" with structured, simple fields so you get exactly what you need without a learning curve.</p>
            </div>
         </div>
      </section>
      {/* Pricing Models */}
      <section style={{ background: 'var(--card-bg)', borderTop: '1px solid var(--glass-border)', padding: '6rem 0' }}>
         <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center', padding: '0 2rem' }}>
            <h3 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem' }}>Simple, Predictable Pricing</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '4rem' }}>Pay for access, not per design. Generate what you need.</p>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
               
               <div className="glass-panel hover-card" style={{ padding: '3rem 2rem', textAlign: 'left', borderTop: '4px solid var(--text-muted)' }}>
                  <h4 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>Basic</h4>
                  <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>For growing creators.</p>
                  <h2 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '2rem' }}>$19<span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>/mo</span></h2>
                  
                  <ul style={{ listStyle: 'none', marginBottom: '3rem', color: 'var(--text-muted)' }}>
                     <li style={{ marginBottom: '1rem' }}>✓ Limited designs per month</li>
                     <li style={{ marginBottom: '1rem' }}>✓ Standard export quality</li>
                     <li style={{ marginBottom: '1rem' }}>✓ Basic template access</li>
                  </ul>
                  <button className="btn btn-secondary" style={{ width: '100%' }}>Start Free Trial</button>
               </div>

               <div className="glass-panel hover-card" style={{ padding: '3rem 2rem', textAlign: 'left', borderTop: '4px solid var(--accent-color)', transform: 'scale(1.05)' }}>
                  <span style={{ background: 'var(--accent-color)', color: '#fff', fontSize: '0.8rem', padding: '0.2rem 0.6rem', borderRadius: '4px', fontWeight: 'bold' }}>MOST POPULAR</span>
                  <h4 style={{ fontSize: '1.5rem', fontWeight: 700, margin: '1rem 0 0.5rem 0' }}>Pro Creator</h4>
                  <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>For active businesses and agencies.</p>
                  <h2 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '2rem', color: 'var(--text-main)' }}>$49<span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>/mo</span></h2>
                  
                  <ul style={{ listStyle: 'none', marginBottom: '3rem', color: 'var(--text-main)' }}>
                     <li style={{ marginBottom: '1rem' }}>✓ <strong>Unlimited</strong> generations</li>
                     <li style={{ marginBottom: '1rem' }}>✓ Priority Queue</li>
                     <li style={{ marginBottom: '1rem' }}>✓ Premium Templates & Brand Customization</li>
                  </ul>
                  <button className="btn btn-primary" style={{ width: '100%' }}>Upgrade to Pro</button>
               </div>

            </div>
         </div>
      </section>

    </div>
  );
}
