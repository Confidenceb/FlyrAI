'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login directly to dashboard for now
    router.push('/dashboard');
  };

  return (
    <div style={{ maxWidth: '450px', margin: '4rem auto', padding: '0 1rem' }}>
      <div className="glass-card" style={{ padding: '3rem 2.5rem', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>
          {isLogin ? 'Welcome Back' : 'Join FlyrAI'}
        </h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem' }}>
          {isLogin ? 'Sign in to generate your next design.' : 'Create an account to start creating.'}
        </p>

        <form onSubmit={handleSubmit} style={{ textAlign: 'left' }}>
          {!isLogin && (
            <div style={{ marginBottom: '1.5rem' }}>
              <label className="form-label">Full Name</label>
              <input type="text" className="form-input" placeholder="Your Name" required />
            </div>
          )}

          <div style={{ marginBottom: '1.5rem' }}>
            <label className="form-label">Email Address</label>
            <input type="email" className="form-input" placeholder="you@domain.com" required />
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
              <label className="form-label" style={{ marginBottom: 0 }}>Password</label>
              {isLogin && <a href="#" style={{ fontSize: '0.85rem', color: 'var(--accent-color)' }}>Forgot password?</a>}
            </div>
            <input type="password" className="form-input" placeholder="••••••••" required />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1rem', fontSize: '1.05rem', marginBottom: '1.5rem' }}>
            {isLogin ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <div style={{ borderTop: '1px solid var(--glass-border)', margin: '1.5rem 0', paddingTop: '1.5rem' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <button 
              type="button" 
              onClick={() => setIsLogin(!isLogin)}
              style={{ background: 'none', border: 'none', color: 'var(--accent-color)', fontWeight: 600, marginLeft: '0.5rem', cursor: 'pointer', textDecoration: 'underline' }}
            >
              {isLogin ? 'Sign up' : 'Sign in'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
