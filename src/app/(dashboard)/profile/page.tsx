export default function Profile() {
  return (
    <div className="animate-fade-in flex-col gap-6 max-w-2xl">
      <h1 style={{ fontSize: '2rem', fontWeight: 600 }}>Profile</h1>
      <p style={{ color: 'var(--text-muted)' }}>Manage your personal information and preferences.</p>
      
      <div className="glass-panel" style={{ padding: '32px' }}>
        <div className="flex items-center gap-6 mb-8">
          <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=150&auto=format&fit=crop" alt="Arjun Reddy" style={{ width: 80, height: 80, borderRadius: '50%', objectFit: 'cover' }} />
          <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Arjun Reddy</h2>
            <p style={{ color: 'var(--primary-light)' }}>Premium Member</p>
          </div>
        </div>
        
        <form className="flex-col gap-6">
          <div className="flex gap-4">
            <div style={{ flex: 1 }}>
              <label className="input-label">First Name</label>
              <input type="text" className="input-field" defaultValue="Arjun" />
            </div>
            <div style={{ flex: 1 }}>
              <label className="input-label">Last Name</label>
              <input type="text" className="input-field" defaultValue="Reddy" />
            </div>
          </div>
          <div>
            <label className="input-label">Email</label>
            <input type="email" className="input-field" defaultValue="arjun.reddy@example.com" />
          </div>
          <button className="btn-primary" style={{ alignSelf: 'flex-start' }}>Save Changes</button>
        </form>
      </div>
    </div>
  );
}
