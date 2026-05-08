'use client';
import { useEffect, useState } from 'react';

export default function SplashScreen() {
  const [isVisible, setIsVisible] = useState(true);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    // Start fade out after 2 seconds
    const fadeTimer = setTimeout(() => {
      setIsFadingOut(true);
    }, 2000);

    // Completely remove from DOM after 2.6 seconds (allowing 0.6s for transition)
    const removeTimer = setTimeout(() => {
      setIsVisible(false);
    }, 2600);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div 
      className="fixed inset-0 flex items-center justify-center z-50 transition-opacity duration-700 ease-in-out"
      style={{ 
        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 9999,
        background: '#0B0C10',
        opacity: isFadingOut ? 0 : 1,
        pointerEvents: isFadingOut ? 'none' : 'auto'
      }}
      aria-label="Loading TripGenie"
    >
      <div className="flex-col items-center justify-center relative">
        {/* Glowing aura */}
        <div 
          style={{ 
            position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
            width: '150px', height: '150px', 
            background: 'radial-gradient(circle, rgba(124,58,237,0.6) 0%, rgba(124,58,237,0) 70%)',
            borderRadius: '50%', filter: 'blur(20px)',
            animation: 'pulse 2s infinite ease-in-out'
          }}
        />
        
        {/* Logo Mark */}
        <div 
          style={{ 
            width: 80, height: 80, background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
            borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
            position: 'relative', zIndex: 1, boxShadow: '0 0 30px rgba(124,58,237,0.5)',
            animation: 'scaleIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards'
          }}
        >
          <span style={{ color: 'white', fontWeight: 'bold', fontSize: '2rem' }}>TG</span>
        </div>
        
        {/* Text */}
        <div style={{ marginTop: '32px', textAlign: 'center', animation: 'fadeInUp 0.8s ease-out 0.3s forwards', opacity: 0 }}>
          <h1 style={{ fontSize: '2rem', fontWeight: 700, letterSpacing: '1px', marginBottom: '8px' }}>TripGenie</h1>
          <p style={{ color: 'var(--primary-light)', fontSize: '0.95rem', fontWeight: 500, letterSpacing: '0.5px' }}>
            Initializing AI Assistant...
          </p>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes pulse {
          0% { transform: translate(-50%, -50%) scale(1); opacity: 0.5; }
          50% { transform: translate(-50%, -50%) scale(1.5); opacity: 0.8; }
          100% { transform: translate(-50%, -50%) scale(1); opacity: 0.5; }
        }
        @keyframes scaleIn {
          from { transform: scale(0.5); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        @keyframes fadeInUp {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}} />
    </div>
  );
}
