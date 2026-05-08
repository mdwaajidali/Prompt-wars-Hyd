export default function Itinerary() {
  return (
    <div className="animate-fade-in flex-col gap-6">
      <h1 style={{ fontSize: '2rem', fontWeight: 600 }}>Your Itinerary</h1>
      <p style={{ color: 'var(--text-muted)' }}>Here is your active travel plan.</p>
      
      <div className="glass-panel" style={{ padding: '24px', borderLeft: '4px solid var(--primary)' }}>
        <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Day 1: Arrival & Exploration</h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Check into hotel, relax, and explore the local neighborhood.</p>
      </div>
      
      <div className="glass-panel" style={{ padding: '24px', borderLeft: '4px solid var(--primary-light)' }}>
        <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Day 2: Guided Tours</h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Visit the main attractions and enjoy a local culinary experience.</p>
      </div>
    </div>
  );
}
