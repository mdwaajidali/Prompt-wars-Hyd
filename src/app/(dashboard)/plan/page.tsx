'use client';
import { useState } from 'react';
import Link from 'next/link';
import PlanForm from '@/components/Dashboard/PlanForm';
import TripPreview from '@/components/Dashboard/TripPreview';
import styles from '@/components/Dashboard/Dashboard.module.css';

export default function PlanTrip() {
  const [aiData, setAiData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (preferences: any) => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(preferences)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to generate plan');
      setAiData(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex-col h-full animate-fade-in">
      {/* Top Header */}
      <header className={styles.formHeader}>
        <Link href="/" style={{ textDecoration: 'none' }} tabIndex={-1}>
          <button className={`btn-secondary flex items-center gap-2 ${styles.backBtn}`} aria-label="Go back">
            <span aria-hidden="true">←</span> Back
          </button>
        </Link>
        
        {/* Progress Bar */}
        <nav aria-label="Progress" className="flex items-center gap-12" style={{ position: 'relative' }}>
          <div className={styles.progressBar}></div>
          {[
            { num: '1', label: 'Trip Details', active: true },
            { num: '2', label: 'Preferences', active: false },
            { num: '3', label: 'Review & Generate', active: false }
          ].map((step, i) => (
            <div key={i} className="flex-col items-center gap-2" style={{ zIndex: 1, position: 'relative' }} aria-current={step.active ? 'step' : undefined}>
              <div className={`${styles.stepCircle} ${step.active ? styles.stepCircleActive : styles.stepCircleInactive}`}>
                {step.num}
              </div>
              <span style={{ fontSize: '0.85rem', fontWeight: step.active ? 600 : 500, color: step.active ? 'var(--text-main)' : 'var(--text-muted)' }}>
                {step.label}
              </span>
            </div>
          ))}
        </nav>

        <div className="flex gap-4">
          <button className={styles.stepCircleInactive} aria-label="Toggle Dark Mode">☾</button>
          <button className={styles.stepCircleInactive} aria-label="Notifications" style={{ position: 'relative' }}>
            🔔
            <div style={{ position: 'absolute', top: 8, right: 8, width: 8, height: 8, background: '#ef4444', borderRadius: '50%' }}></div>
          </button>
        </div>
      </header>

      {/* Main Content Grid */}
      <div className={styles.gridCols2}>
        <PlanForm onGenerate={handleGenerate} isLoading={isLoading} />
        <TripPreview aiData={aiData} error={error} />
      </div>
    </div>
  );
}
