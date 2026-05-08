import styles from './Landing.module.css';

const destinations = [
  { name: 'Maldives', price: '₹45,000', days: '5D / 4N', img: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=600&auto=format&fit=crop' },
  { name: 'Switzerland', price: '₹1,20,000', days: '6D / 5N', img: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=600&auto=format&fit=crop' },
  { name: 'Bali', price: '₹55,000', days: '5D / 4N', img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=600&auto=format&fit=crop' },
  { name: 'Dubai', price: '₹65,000', days: '4D / 3N', img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=600&auto=format&fit=crop' },
  { name: 'Iceland', price: '₹1,10,000', days: '6D / 5N', img: 'https://images.unsplash.com/photo-1476610182048-b716b8518aae?q=80&w=600&auto=format&fit=crop' },
];

export default function DestinationCarousel() {
  return (
    <section className={`animate-fade-in-delayed ${styles.carouselSection}`} aria-labelledby="popular-destinations">
      <div className="flex justify-between items-center mb-6">
        <h2 id="popular-destinations" style={{ fontSize: '1.25rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ width: 4, height: 20, background: 'var(--primary)', borderRadius: '2px' }}></span>
          Popular Destinations
        </h2>
        <button style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', fontSize: '0.9rem', cursor: 'pointer' }}>View all →</button>
      </div>

      <div className="flex gap-4 hide-scrollbar" style={{ overflowX: 'auto', paddingBottom: '20px' }} role="region" aria-label="Destinations carousel">
        {destinations.map((dest, i) => (
          <article key={i} className={styles.destCard} tabIndex={0}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={dest.img} alt={`Scenic view of ${dest.name}`} className={styles.destImg} loading="lazy" />
            <div className={styles.destOverlay}>
              <div className="flex justify-between items-end">
                <div>
                  <h3 className={styles.destName}>{dest.name}</h3>
                  <div className={styles.destPrice}>{dest.price}</div>
                </div>
                <div className={styles.destDays} aria-label={`Duration: ${dest.days}`}>
                  {dest.days}
                </div>
              </div>
            </div>
          </article>
        ))}
        
        <div style={{ minWidth: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <button className={styles.arrowCircle} aria-label="Next destinations">
            →
          </button>
        </div>
      </div>
    </section>
  );
}
