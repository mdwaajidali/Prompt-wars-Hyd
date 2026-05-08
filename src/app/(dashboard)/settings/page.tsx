export default function Settings() {
  return (
    <div className="animate-fade-in flex-col gap-6 max-w-2xl">
      <h1 style={{ fontSize: '2rem', fontWeight: 600 }}>Settings</h1>
      <p style={{ color: 'var(--text-muted)' }}>Adjust your app preferences.</p>
      
      <div className="glass-panel flex-col gap-6" style={{ padding: '32px' }}>
        
        <div className="flex justify-between items-center pb-4" style={{ borderBottom: '1px solid var(--border)' }}>
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 500 }}>Push Notifications</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Receive updates about your trip.</p>
          </div>
          <div style={{ width: '48px', height: '24px', background: 'var(--primary)', borderRadius: '12px', position: 'relative', cursor: 'pointer' }}>
            <div style={{ position: 'absolute', right: '4px', top: '4px', width: '16px', height: '16px', background: 'white', borderRadius: '50%' }}></div>
          </div>
        </div>
        
        <div className="flex justify-between items-center pb-4" style={{ borderBottom: '1px solid var(--border)' }}>
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 500 }}>Dark Mode</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>TripGenie looks best in dark mode.</p>
          </div>
          <div style={{ width: '48px', height: '24px', background: 'var(--primary)', borderRadius: '12px', position: 'relative', cursor: 'pointer' }}>
            <div style={{ position: 'absolute', right: '4px', top: '4px', width: '16px', height: '16px', background: 'white', borderRadius: '50%' }}></div>
          </div>
        </div>

        <button className="btn-secondary" style={{ alignSelf: 'flex-start', color: '#ef4444', borderColor: 'rgba(239,68,68,0.5)' }}>Log Out</button>

      </div>
    </div>
  );
}
