export default function Discover() {
  return (
    <div className="animate-fade-in flex-col gap-6">
      <h1 style={{ fontSize: '2rem', fontWeight: 600 }}>Discover</h1>
      <p style={{ color: 'var(--text-muted)' }}>Trending places and experiences based on your preferences.</p>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
        {[1,2,3,4].map(i => (
          <div key={i} className="glass-panel" style={{ height: '200px', display: 'flex', alignItems: 'flex-end', padding: '20px', backgroundImage: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent), url("https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=800&auto=format&fit=crop")', backgroundSize: 'cover' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 600 }}>Hidden Gems {i}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}
