import Link from 'next/link';
import styles from './Landing.module.css';

export default function Navbar() {
  return (
    <nav className={`flex justify-between items-center ${styles.nav}`} aria-label="Main Navigation">
      <div className="flex items-center gap-2">
        <div className={styles.logoCircle}>
          <span className={styles.logoText}>TG</span>
        </div>
        <span className={styles.brand}>TripGenie</span>
      </div>
      
      <div className={`flex gap-8 ${styles.navLinks}`}>
        <Link href="/" style={{ textDecoration: 'none' }} className={styles.navLinkActive} aria-current="page">Home</Link>
        <Link href="/features" style={{ textDecoration: 'none', color: 'inherit' }}>Features</Link>
        <Link href="/how-it-works" style={{ textDecoration: 'none', color: 'inherit' }}>How It Works</Link>
        <Link href="/popular-trips" style={{ textDecoration: 'none', color: 'inherit' }}>Popular Trips</Link>
        <Link href="/about" style={{ textDecoration: 'none', color: 'inherit' }}>About Us</Link>
      </div>

      <div className="flex items-center gap-4">
        <button className={styles.iconBtn} aria-label="Toggle Dark Mode">☾</button>
        <Link href="/login" style={{ textDecoration: 'none' }} tabIndex={-1}>
          <button className="btn-secondary">Sign In</button>
        </Link>
        <Link href="/signup" style={{ textDecoration: 'none' }} tabIndex={-1}>
          <button className={`btn-primary ${styles.navSignUpBtn}`}>Sign Up</button>
        </Link>
      </div>
    </nav>
  );
}
