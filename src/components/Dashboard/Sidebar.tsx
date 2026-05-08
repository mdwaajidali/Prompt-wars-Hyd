'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Dashboard.module.css';

export default function Sidebar() {
  const pathname = usePathname();

  const navItems = [
    { icon: '🏠', label: 'Home', href: '/' },
    { icon: '✈️', label: 'Plan Trip', href: '/plan' },
    { icon: '📋', label: 'Itinerary', href: '/itinerary' },
    { icon: '🔍', label: 'Discover', href: '/discover' },
    { icon: '🤖', label: 'AI Assistant', href: '/ai-assistant' },
    { icon: '🎫', label: 'Bookings', href: '/bookings' },
    { icon: '👤', label: 'Profile', href: '/profile' },
    { icon: '⚙️', label: 'Settings', href: '/settings' },
  ];

  return (
    <aside className={styles.sidebar} aria-label="Dashboard Sidebar">
      {/* Logo */}
      <div className={styles.logoArea}>
        <div className={styles.logoCircle}>
          <span className={styles.logoText}>TG</span>
        </div>
        <div className="flex-col">
          <span className={styles.brandTitle}>TripGenie</span>
          <span className={styles.brandSubtitle}>AI Travel Companion</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className={styles.navArea} aria-label="Main menu">
        {navItems.map((item, i) => {
          const isActive = pathname === item.href;
          return (
            <Link key={i} href={item.href} style={{ textDecoration: 'none' }} aria-current={isActive ? 'page' : undefined}>
              <div className={`${styles.navItem} ${isActive ? styles.navItemActive : styles.navItemInactive}`}>
                <span className={styles.navIcon} aria-hidden="true">{item.icon}</span>
                {item.label}
              </div>
            </Link>
          )
        })}
      </nav>

      {/* Unlock Premium */}
      <section className={styles.premiumBox} aria-labelledby="premium-title">
        <div className="flex items-center gap-2 mb-2">
          <span aria-hidden="true" style={{ fontSize: '1.2rem' }}>👑</span>
          <h3 id="premium-title" className={styles.premiumTitle}>Unlock Premium</h3>
        </div>
        <p className={styles.premiumDesc}>
          Get access to exclusive experiences and smart rebooking.
        </p>
        <button className="btn-primary w-full" style={{ padding: '8px 16px', fontSize: '0.9rem', borderRadius: '8px' }}>
          Upgrade Now
        </button>
      </section>

      {/* User Profile */}
      <div className={styles.userProfile}>
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=100&auto=format&fit=crop" alt="Arjun Reddy" className={styles.userImg} />
          <div className="flex-col">
            <span className={styles.userName}>Arjun Reddy</span>
            <span className={styles.userStatus}>Premium Member</span>
          </div>
        </div>
        <button aria-label="Profile options" style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>▼</button>
      </div>
    </aside>
  );
}
