import { useNavigate } from 'react-router-dom';

const MOCK_HISTORY = [
  { id: '1', date: '10 May 2026', specialist: 'Neurology', urgency: 'medium' as const, provider: 'Md. Ariful Islam', cost: 45, duration: '8m 23s' },
  { id: '2', date: '7 May 2026', specialist: 'Cardiology', urgency: 'high' as const, provider: 'Dr. Sarah K.', cost: 30, duration: '5m 10s' },
  { id: '3', date: '3 May 2026', specialist: 'Orthopedics', urgency: 'low' as const, provider: 'Tanvir Ahmed', cost: 65, duration: '12m 05s' },
];

const urgencyColors = {
  low: { bg: 'var(--urgency-low-bg)', color: '#15803d', label: 'Low' },
  medium: { bg: 'var(--urgency-medium-bg)', color: '#a16207', label: 'Medium' },
  high: { bg: 'var(--urgency-high-bg)', color: '#dc2626', label: 'High' },
};

function History() {
  const navigate = useNavigate();

  return (
    <main style={{ flex: 1, padding: '24px 20px 100px', maxWidth: '700px', margin: '0 auto', width: '100%' }}>
      <div className="page-header" style={{ animation: 'fadeInUp 500ms var(--ease)' }}>
        <h1>Session History</h1>
        <p>Your past guidance sessions</p>
      </div>

      {MOCK_HISTORY.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-muted)' }}>
          <span style={{ fontSize: '3rem', display: 'block', marginBottom: '12px' }}>📋</span>
          <p>No sessions yet</p>
        </div>
      ) : (
        MOCK_HISTORY.map((session, i) => (
          <div
            key={session.id}
            className="card"
            style={{
              padding: '18px', marginBottom: '12px', cursor: 'pointer',
              animation: `fadeInUp 500ms var(--ease) ${80 + i * 80}ms both`
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
              <div>
                <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '1rem', color: 'var(--text-heading)', display: 'block' }}>
                  🏥 {session.specialist}
                </span>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{session.date}</span>
              </div>
              <span className="badge" style={{
                background: urgencyColors[session.urgency].bg,
                color: urgencyColors[session.urgency].color,
              }}>
                {urgencyColors[session.urgency].label}
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.83rem', color: 'var(--text-muted)' }}>
              <span>👨‍⚕️ {session.provider}</span>
              <span>⏱️ {session.duration}</span>
              <span style={{ fontWeight: 600, color: 'var(--text-heading)' }}>৳{session.cost}</span>
            </div>
          </div>
        ))
      )}

      <button
        className="btn btn-secondary"
        style={{ width: '100%', marginTop: '12px', animation: 'fadeInUp 500ms var(--ease) 400ms both' }}
        onClick={() => navigate('/')}
        id="back-to-home"
      >
        ← Back to Home
      </button>
    </main>
  );
}

export default History;
