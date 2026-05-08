'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function Login() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Security / Validation
    if (!email.includes('@') || password.length < 6) {
      setError('Please enter a valid email and password (min 6 chars).');
      return;
    }

    setError('');
    setIsLoading(true);

    // Simulate Auth flow
    setTimeout(() => {
      setIsLoading(false);
      router.push('/plan');
    }, 1500);
  };

  return (
    <main className="flex items-center justify-center min-h-screen" style={{ position: 'relative' }}>
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
        backgroundImage: 'url("https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=2574&auto=format&fit=crop")',
        backgroundSize: 'cover', backgroundPosition: 'center', zIndex: -2
      }} aria-hidden="true"></div>
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
        background: 'linear-gradient(135deg, rgba(11,12,16,0.8) 0%, rgba(11,12,16,0.95) 100%)', zIndex: -1
      }} aria-hidden="true"></div>

      <div className="glass-panel animate-fade-in" style={{ padding: '40px', width: '100%', maxWidth: '420px', border: '1px solid rgba(124,58,237,0.3)' }}>
        <div className="flex items-center justify-center gap-2 mb-6">
          <div style={{ width: 32, height: 32, background: 'var(--primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ color: 'white', fontWeight: 'bold', fontSize: '0.85rem' }}>TG</span>
          </div>
          <span style={{ fontSize: '1.25rem', fontWeight: 600 }}>TripGenie</span>
        </div>

        <h1 style={{ fontSize: '1.5rem', fontWeight: 600, textAlign: 'center', marginBottom: '8px' }}>Welcome back</h1>
        <p style={{ color: 'var(--text-muted)', textAlign: 'center', fontSize: '0.9rem', marginBottom: '32px' }}>
          Sign in to access your intelligent travel plans.
        </p>

        {error && (
          <div style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#fca5a5', padding: '12px', borderRadius: '8px', marginBottom: '20px', fontSize: '0.85rem', border: '1px solid #ef4444' }}>
            {error}
          </div>
        )}

        <form className="flex-col gap-4" onSubmit={handleLogin}>
          <div>
            <label htmlFor="email" className="input-label">Email address</label>
            <input 
              id="email" type="email" className="input-field" placeholder="you@example.com" 
              value={email} onChange={e => setEmail(e.target.value)} required
            />
          </div>
          <div>
            <label htmlFor="password" className="input-label">Password</label>
            <input 
              id="password" type="password" className="input-field" placeholder="••••••••" 
              value={password} onChange={e => setPassword(e.target.value)} required
            />
          </div>

          <div className="flex justify-between items-center mt-2" style={{ fontSize: '0.85rem' }}>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" /> <span style={{ color: 'var(--text-muted)' }}>Remember me</span>
            </label>
            <span style={{ color: 'var(--primary-light)', cursor: 'pointer' }}>Forgot password?</span>
          </div>

          <button type="submit" className="btn-primary w-full mt-4" style={{ padding: '14px' }} disabled={isLoading}>
            {isLoading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div style={{ margin: '24px 0', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ flex: 1, height: '1px', background: 'var(--border)' }}></div>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>OR</span>
          <div style={{ flex: 1, height: '1px', background: 'var(--border)' }}></div>
        </div>

        <button type="button" className="btn-secondary w-full flex items-center justify-center gap-3" style={{ padding: '12px' }}>
          <span aria-hidden="true" style={{ fontSize: '1.2rem' }}>🌐</span> Continue with Google
        </button>

        <p style={{ textAlign: 'center', marginTop: '32px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
          Don't have an account? <Link href="/signup" style={{ color: 'var(--primary-light)', textDecoration: 'none', fontWeight: 600 }}>Sign up</Link>
        </p>
      </div>
    </main>
  );
}
