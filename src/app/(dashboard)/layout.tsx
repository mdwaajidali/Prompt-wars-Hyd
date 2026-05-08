import Sidebar from '@/components/Dashboard/Sidebar';
import styles from '@/components/Dashboard/Dashboard.module.css';

export default function PlanLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.layout}>
      <Sidebar />
      <main className={styles.mainContent}>
        {children}
      </main>
    </div>
  );
}
