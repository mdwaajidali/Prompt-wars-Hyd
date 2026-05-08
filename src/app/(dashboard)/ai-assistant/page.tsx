export default function AiAssistant() {
  return (
    <div className="animate-fade-in flex-col gap-6 h-full">
      <h1 style={{ fontSize: '2rem', fontWeight: 600 }}>AI Travel Assistant</h1>
      <p style={{ color: 'var(--text-muted)' }}>Ask me anything about your trip.</p>
      
      <div className="glass-panel flex-col" style={{ flex: 1, minHeight: '500px', display: 'flex', padding: '24px' }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ alignSelf: 'flex-start', background: 'var(--bg-card)', padding: '16px', borderRadius: '16px', borderTopLeftRadius: '4px', maxWidth: '80%' }}>
            Hello! I am your TripGenie assistant. How can I help you customize your travel plans today?
          </div>
        </div>
        
        <div className="flex gap-4 mt-4">
          <input type="text" className="input-field" placeholder="Ask about weather, places to eat, or itinerary changes..." />
          <button className="btn-primary" style={{ padding: '0 24px' }}>Send</button>
        </div>
      </div>
    </div>
  );
}
