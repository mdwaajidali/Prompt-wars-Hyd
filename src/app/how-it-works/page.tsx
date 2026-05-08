import Link from 'next/link';

export default function HowItWorks() {
  return (
    <main className="flex items-center justify-center min-h-screen" style={{ background: 'var(--bg-main)' }}>
      <div className="flex-col items-center justify-center text-center animate-fade-in" style={{ maxWidth: '600px', padding: '40px' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: 700, marginBottom: '16px', color: 'var(--primary-light)' }}>How It Works</h1>
        <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '32px', lineHeight: 1.6 }}>Our AI engine analyzes millions of data points to craft the perfect itinerary tailored exclusively for you.</p>
        <Link href="/" style={{ textDecoration: 'none' }}>
          <button className="btn-secondary flex items-center gap-2"><span>←</span> Return Home</button>
        </Link>
      </div>
    </main>
  );
}
