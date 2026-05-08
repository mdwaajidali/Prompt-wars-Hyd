export default function Bookings() {
  return (
    <div className="animate-fade-in flex-col gap-6">
      <h1 style={{ fontSize: '2rem', fontWeight: 600 }}>Your Bookings</h1>
      <p style={{ color: 'var(--text-muted)' }}>Manage your flights, hotels, and experiences.</p>
      
      <div className="glass-panel" style={{ padding: '24px' }}>
        <div className="flex justify-between items-center mb-4 pb-4" style={{ borderBottom: '1px solid var(--border)' }}>
          <div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 600 }}>Flight to Bali</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>June 10, 2025 • AI-847</p>
          </div>
          <span style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', padding: '4px 12px', borderRadius: '12px', fontSize: '0.85rem' }}>Confirmed</span>
        </div>
        
        <div className="flex justify-between items-center pb-4" style={{ borderBottom: '1px solid var(--border)' }}>
          <div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 600 }}>Luxury Resort Stay</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>June 10 - June 15, 2025</p>
          </div>
          <span style={{ background: 'rgba(245, 158, 11, 0.1)', color: '#f59e0b', padding: '4px 12px', borderRadius: '12px', fontSize: '0.85rem' }}>Processing</span>
        </div>
      </div>
    </div>
  );
}
