import styles from './Landing.module.css';

const features = [
  { icon: '🧠', title: 'AI-Powered Itineraries', desc: 'Smart plans tailored to your preferences and style.' },
  { icon: '⏱️', title: 'Real-time Adaptation', desc: 'Plans update instantly with weather, delays, and changes.' },
  { icon: '❤️', title: 'Personalized Experiences', desc: 'Discover places, activities and moments you\'ll love.' },
  { icon: '💳', title: 'Budget Friendly', desc: 'Optimize your trip with smart budgeting and savings.' }
];

export default function FeaturesBar() {
  return (
    <section className={styles.featuresSection} aria-label="Core Features">
      <div className={`glass-panel flex justify-between ${styles.featuresPanel}`}>
        {features.map((feature, i) => (
          <article 
            key={i} 
            className={`flex items-center gap-4 ${styles.featureItem}`} 
            style={{ 
              borderRight: i < 3 ? '1px solid var(--border)' : 'none', 
              paddingRight: i < 3 ? '20px' : 0, 
              paddingLeft: i > 0 ? '20px' : 0 
            }}
          >
            <div className="icon-wrapper" style={{ fontSize: '1.5rem' }} aria-hidden="true">{feature.icon}</div>
            <div>
              <h3 className={styles.featureTitle}>{feature.title}</h3>
              <p className={styles.featureDesc}>{feature.desc}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
