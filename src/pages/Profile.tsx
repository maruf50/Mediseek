import { useNavigate } from 'react-router-dom';

function Profile() {
  const navigate = useNavigate();

  return (
    <main style={{ flex: 1, padding: '24px 20px 100px', maxWidth: '600px', margin: '0 auto', width: '100%' }}>
      <div className="page-header" style={{ animation: 'fadeInUp 500ms var(--ease)' }}>
        <h1>Profile</h1>
        <p>Manage your account</p>
      </div>

      {/* Profile Card */}
      <div className="card" style={{ padding: '28px', textAlign: 'center', marginBottom: '20px', animation: 'fadeInUp 500ms var(--ease) 80ms both' }}>
        <div style={{
          width: '72px', height: '72px', borderRadius: '50%', margin: '0 auto 14px',
          background: 'linear-gradient(135deg, var(--primary-light), var(--primary))',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '1.8rem', color: 'white',
          boxShadow: '0 8px 24px rgba(13, 148, 136, 0.25)'
        }}>
          👤
        </div>
        <h2 style={{ fontSize: '1.2rem', marginBottom: '4px' }}>MediSeek User</h2>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>+880 1XXXXXXXXX</p>
      </div>

      {/* Menu Items */}
      {[
        { icon: '💰', label: 'Wallet', desc: 'Balance: ৳250', path: '/wallet' },
        { icon: '📋', label: 'Session History', desc: 'View past sessions', path: '/history' },
        { icon: '👨‍⚕️', label: 'Provider Mode', desc: 'Switch to provider dashboard', path: '/provider' },
        { icon: '🌐', label: 'Language', desc: 'English / বাংলা', path: '' },
        { icon: '📞', label: 'Support', desc: 'Get help', path: '' },
        { icon: '📄', label: 'Terms & Privacy', desc: 'Read our policies', path: '' },
      ].map((item, i) => (
        <button
          key={item.label}
          className="card card-interactive"
          style={{
            width: '100%', display: 'flex', alignItems: 'center', gap: '14px',
            padding: '16px 18px', marginBottom: '8px', border: '1px solid var(--border)',
            cursor: 'pointer', textAlign: 'left', fontFamily: 'var(--font-sans)',
            background: 'var(--bg-card)',
            animation: `fadeInUp 500ms var(--ease) ${160 + i * 60}ms both`
          }}
          onClick={() => item.path && navigate(item.path)}
          id={`profile-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
        >
          <span style={{ fontSize: '1.3rem' }}>{item.icon}</span>
          <div style={{ flex: 1 }}>
            <span style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-heading)', display: 'block' }}>{item.label}</span>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{item.desc}</span>
          </div>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>→</span>
        </button>
      ))}

      {/* Logout */}
      <button
        className="btn btn-danger"
        style={{ width: '100%', marginTop: '16px', animation: 'fadeInUp 500ms var(--ease) 520ms both' }}
        onClick={() => navigate('/login')}
        id="logout-btn"
      >
        Logout
      </button>
    </main>
  );
}

export default Profile;
