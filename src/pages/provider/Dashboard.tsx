import { useState, useEffect, useCallback } from 'react';
import './Dashboard.css';

const MOCK_SESSIONS = [
  { id: '1', patient: 'Rahim K.', symptoms: 'Headache, Fever', duration: '8m 23s', earned: 45, date: 'Today' },
  { id: '2', patient: 'Fatima B.', symptoms: 'Chest Pain', duration: '5m 10s', earned: 30, date: 'Today' },
  { id: '3', patient: 'Kamal H.', symptoms: 'Back Pain, Numbness', duration: '12m 05s', earned: 65, date: 'Yesterday' },
];

function ProviderDashboard() {
  const [isOnline, setIsOnline] = useState(false);
  const [showIncoming, setShowIncoming] = useState(false);
  const [incomingTimer, setIncomingTimer] = useState(30);

  // Simulate incoming call when online
  useEffect(() => {
    if (!isOnline) return;
    const t = setTimeout(() => setShowIncoming(true), 5000);
    return () => clearTimeout(t);
  }, [isOnline]);

  // Incoming call countdown
  useEffect(() => {
    if (!showIncoming) { setIncomingTimer(30); return; }
    const interval = setInterval(() => {
      setIncomingTimer(prev => {
        if (prev <= 1) { setShowIncoming(false); return 30; }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [showIncoming]);

  const handleAccept = useCallback(() => {
    setShowIncoming(false);
    alert('Session started! (In full build, this navigates to provider session screen)');
  }, []);

  return (
    <main className="provider-dashboard">
      <div className="page-header">
        <h1>Provider Dashboard</h1>
        <p>Manage your sessions and earnings</p>
      </div>

      {/* Online/Offline Toggle */}
      <div className="status-toggle-card">
        <div className="status-info">
          <h2>{isOnline ? '🟢 Online' : '⚫ Offline'}</h2>
          <p>{isOnline ? 'You are available for sessions' : 'Toggle to start receiving sessions'}</p>
        </div>
        <label className="toggle-switch" id="online-toggle">
          <input type="checkbox" checked={isOnline} onChange={e => setIsOnline(e.target.checked)} />
          <span className="toggle-track" />
          <span className="toggle-thumb" />
        </label>
      </div>

      {/* Stats */}
      <div className="provider-stats">
        <div className="provider-stat">
          <span className="provider-stat-value">12</span>
          <span className="provider-stat-label">Today's Sessions</span>
        </div>
        <div className="provider-stat">
          <span className="provider-stat-value">4.8</span>
          <span className="provider-stat-label">Avg Rating</span>
        </div>
        <div className="provider-stat">
          <span className="provider-stat-value">156</span>
          <span className="provider-stat-label">Total Sessions</span>
        </div>
      </div>

      {/* Earnings */}
      <div className="earnings-card">
        <div className="earnings-row">
          <div>
            <span className="earnings-label">Today's Earnings</span>
            <span className="earnings-amount">৳540</span>
          </div>
          <div style={{ textAlign: 'right' }}>
            <span className="earnings-label">This Month</span>
            <span className="earnings-amount">৳12,450</span>
          </div>
        </div>
      </div>

      {/* Recent Sessions */}
      <section className="recent-sessions">
        <h2>📋 Recent Sessions</h2>
        {MOCK_SESSIONS.map(s => (
          <div className="session-item" key={s.id}>
            <div className="session-item-avatar">👤</div>
            <div className="session-item-info">
              <span className="session-item-name">{s.patient}</span>
              <span className="session-item-meta">{s.symptoms} • {s.duration} • {s.date}</span>
            </div>
            <span className="session-item-earning">+৳{s.earned}</span>
          </div>
        ))}
      </section>

      {/* Incoming Call Modal */}
      {showIncoming && (
        <div className="incoming-call-overlay">
          <div className="incoming-call-modal">
            <div className="incoming-avatar">👤</div>
            <h2>Incoming Session</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>A user needs guidance</p>
            <div className="incoming-symptoms">
              <span className="incoming-symptom-tag">Headache</span>
              <span className="incoming-symptom-tag">Fever</span>
              <span className="incoming-symptom-tag">Dizziness</span>
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Severity: Moderate • Duration: Days
            </p>
            <div className="incoming-actions">
              <button className="incoming-btn incoming-reject" onClick={() => setShowIncoming(false)} id="reject-call">
                ✕
              </button>
              <button className="incoming-btn incoming-accept" onClick={handleAccept} id="accept-call">
                ✓
              </button>
            </div>
            <p className="incoming-timer">Auto-reject in {incomingTimer}s</p>
          </div>
        </div>
      )}
    </main>
  );
}

export default ProviderDashboard;
