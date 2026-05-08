import Navbar from '@/components/Landing/Navbar';
import HeroSection from '@/components/Landing/HeroSection';
import DestinationCarousel from '@/components/Landing/DestinationCarousel';
import FeaturesBar from '@/components/Landing/FeaturesBar';
import SplashScreen from '@/components/SplashScreen';
import styles from '@/components/Landing/Landing.module.css';

export default function LandingPage() {
  return (
    <main className={styles.main}>
      <SplashScreen />
      <div className={styles.bgImage} aria-hidden="true"></div>
      <div className={styles.overlay} aria-hidden="true"></div>

      <Navbar />
      <HeroSection />
      <DestinationCarousel />
      <FeaturesBar />
    </main>
  );
}
