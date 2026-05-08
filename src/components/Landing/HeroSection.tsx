import Link from 'next/link';
import styles from './Landing.module.css';

export default function HeroSection() {
  return (
    <section className={`animate-fade-in ${styles.hero}`} aria-labelledby="hero-heading">
      <div className={styles.aiBadge}>
        ✨ AI-Powered Travel Planning
      </div>
      
      <h1 id="hero-heading" className={styles.heroTitle}>
        Travel that <br/>
        <span className="text-gradient">adapts</span> to you
      </h1>
      
      <p className={styles.heroDesc}>
        Plan intelligent trips with real-time updates, personalized recommendations, and an AI travel companion that's with you every step of the way.
      </p>
      
      <div className="flex items-center gap-6">
        <Link href="/plan" style={{ textDecoration: 'none' }} tabIndex={-1}>
          <button className="btn-primary" style={{ padding: '16px 32px', fontSize: '1.1rem' }}>
            ✨ Plan Your Trip
          </button>
        </Link>
        
        <button className="flex items-center gap-3" aria-label="Watch how it works video" style={{ background: 'transparent', border: 'none', color: 'inherit', cursor: 'pointer', textAlign: 'left' }}>
          <div className={styles.playCircle}>
            <span style={{ marginLeft: '4px' }}>▶</span>
          </div>
          <div className="flex-col">
            <span style={{ fontWeight: 500, fontSize: '1rem' }}>See How It Works</span>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>2 min video</span>
          </div>
        </button>
      </div>

      {/* Weather Widget */}
      <div className={`glass-panel animate-fade-in-delayed ${styles.widget}`} aria-hidden="true">
        <div className="flex justify-between items-center mb-2">
          <span className={styles.temp}>23°C</span>
          <span style={{ fontSize: '1.5rem' }}>⛅</span>
        </div>
        <div style={{ fontSize: '0.9rem', marginBottom: '4px' }}>Partly Cloudy</div>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Apr 24 • 10:30 AM</div>
        <div style={{ fontSize: '0.85rem', marginTop: '8px' }}>Manali, India</div>
      </div>
    </section>
  );
}
