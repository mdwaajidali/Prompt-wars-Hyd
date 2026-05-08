'use client';
import { useState } from 'react';
import styles from './Dashboard.module.css';

interface PlanFormProps {
  onGenerate: (data: any) => void;
  isLoading: boolean;
}

export default function PlanForm({ onGenerate, isLoading }: PlanFormProps) {
  const [travelers, setTravelers] = useState(2);
  const [purpose, setPurpose] = useState('Leisure');
  const [destination, setDestination] = useState('Bali, Indonesia');
  const [duration, setDuration] = useState('6 Days');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate({ destination, duration, travelers, purpose, budget: 'Moderate' });
  };

  return (
    <section className={`glass-panel ${styles.panelLeft}`} aria-labelledby="form-heading">
      <h1 id="form-heading" style={{ fontSize: '1.75rem', fontWeight: 600, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span aria-hidden="true" style={{ color: 'var(--primary-light)' }}>✨</span> Plan Your Trip
      </h1>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '32px', lineHeight: 1.5 }}>
        Tell us your preferences, and our AI will craft the perfect experience for you.
      </p>

      <form className="flex-col gap-6" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="destination" className="input-label flex items-center gap-2">
            <span aria-hidden="true">📍</span> Where do you want to go?
          </label>
          <div style={{ position: 'relative' }}>
            <input 
              id="destination"
              type="text" 
              className="input-field" 
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              required
            />
            <button type="button" aria-label="Clear destination" onClick={() => setDestination('')} style={{ position: 'absolute', right: '16px', top: '14px', background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>×</button>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="flex-1">
            <label htmlFor="start-date" className="input-label flex items-center gap-2">
              <span aria-hidden="true">🗓️</span> Start Date
            </label>
            <input id="start-date" type="text" className="input-field" defaultValue="10 Jun 2025" />
          </div>
          <div className="flex-1">
            <label htmlFor="duration" className="input-label flex items-center gap-2">
              <span aria-hidden="true">⏱️</span> Duration
            </label>
            <select id="duration" className="input-field" value={duration} onChange={e => setDuration(e.target.value)} style={{ appearance: 'none' }}>
              <option>6 Days</option>
              <option>7 Days</option>
              <option>10 Days</option>
            </select>
          </div>
        </div>

        <div>
          <label className="input-label flex items-center gap-2" id="travelers-label">
            <span aria-hidden="true">👥</span> Travelers
          </label>
          <div className="flex items-center justify-between input-field" aria-labelledby="travelers-label">
            <span aria-live="polite">{travelers} Adults</span>
            <div className="flex items-center gap-4">
              <button type="button" aria-label="Decrease travelers" style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '1.2rem', color: 'var(--text-muted)' }} onClick={() => setTravelers(Math.max(1, travelers - 1))}>−</button>
              <button type="button" aria-label="Increase travelers" style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '1.2rem', color: 'white' }} onClick={() => setTravelers(travelers + 1)}>+</button>
            </div>
          </div>
        </div>

        <div>
          <label className="input-label flex items-center gap-2">
            <span aria-hidden="true">💳</span> Budget Range (per person)
          </label>
          <div className={`input-field ${styles.sliderContainer}`}>
            <div className="flex justify-between mb-2" style={{ fontSize: '0.9rem', fontWeight: 600 }}>
              <span>₹30,000 - ₹60,000</span>
            </div>
            {/* Semantic Slider representation */}
            <div className={styles.sliderTrack} role="slider" aria-valuemin={10000} aria-valuemax={100000} aria-valuenow={45000} aria-label="Budget Range">
              <div className={styles.sliderFill}></div>
              <div className={styles.sliderThumb} style={{ left: '20%', transform: 'translateX(-50%)' }}></div>
              <div className={styles.sliderThumb} style={{ right: '40%', transform: 'translateX(50%)' }}></div>
            </div>
            <div className="flex justify-between" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }} aria-hidden="true">
              <span>₹10,000</span>
              <span>₹1,00,000+</span>
            </div>
          </div>
        </div>

        <fieldset style={{ border: 'none', padding: 0, margin: 0 }}>
          <legend className="input-label flex items-center gap-2">
            <span aria-hidden="true">🏳️</span> Travel Purpose
          </legend>
          <div className="flex flex-wrap gap-3 mt-2" role="radiogroup" aria-label="Travel Purpose Options">
            {[
              { icon: '🏖️', label: 'Leisure' },
              { icon: '⛰️', label: 'Adventure' },
              { icon: '❤️', label: 'Honeymoon' },
              { icon: '💼', label: 'Work' },
              { icon: '👨‍👩‍👧‍👦', label: 'Family' },
            ].map(p => (
              <button
                key={p.label}
                type="button"
                role="radio"
                aria-checked={purpose === p.label}
                onClick={() => setPurpose(p.label)}
                className={`${styles.purposeBadge} ${purpose === p.label ? styles.purposeActive : styles.purposeInactive}`}
              >
                <span aria-hidden="true">{p.icon}</span> {p.label}
              </button>
            ))}
          </div>
        </fieldset>

        <button type="submit" className="btn-primary w-full mt-4" style={{ padding: '16px', fontSize: '1.05rem', borderRadius: '12px' }} disabled={isLoading}>
          {isLoading ? 'Generating Plan...' : 'Next: Generate with AI →'}
        </button>
      </form>
    </section>
  );
}
