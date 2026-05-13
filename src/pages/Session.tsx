import { useState, useEffect, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Stethoscope, Mic, MicOff, Phone, Volume2, VolumeX, ShieldPlus } from 'lucide-react';
import type { TriageResult } from '../types';
import './Session.css';

const RATE_PER_MINUTE = 5; // ৳5 per minute

function Session() {
  const navigate = useNavigate();
  const location = useLocation();
  const triageResult = (location.state as { triageResult?: TriageResult })?.triageResult;

  const [status, setStatus] = useState<'connecting' | 'active' | 'ended'>('connecting');
  const [seconds, setSeconds] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeaker, setIsSpeaker] = useState(false);

  // Simulate connection
  useEffect(() => {
    const timer = setTimeout(() => setStatus('active'), 3000);
    return () => clearTimeout(timer);
  }, []);

  // Timer
  useEffect(() => {
    if (status !== 'active') return;
    const interval = setInterval(() => setSeconds(s => s + 1), 1000);
    return () => clearInterval(interval);
  }, [status]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const currentCost = Math.ceil(seconds / 60) * RATE_PER_MINUTE;

  const handleEndCall = useCallback(() => {
    setStatus('ended');
    navigate('/session-summary', {
      state: {
        triageResult,
        duration: seconds,
        cost: currentCost,
      }
    });
  }, [navigate, triageResult, seconds, currentCost]);

  if (status === 'connecting') {
    return (
      <main className="session-page">
        <div className="connecting-state">
          <div className="provider-avatar-large"><Stethoscope size={32} /></div>
          <span className="provider-name" style={{ marginTop: '16px' }}>Finding a guide...</span>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '8px' }}>
            Connecting you with an available provider
          </p>
          <div className="connecting-dots">
            <div className="connecting-dot" />
            <div className="connecting-dot" />
            <div className="connecting-dot" />
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="session-page">
      {/* Provider Info */}
      <div className="session-provider-info">
        <div className="provider-avatar-large"><Stethoscope size={32} /></div>
        <span className="provider-name">Md. Ariful Islam</span>
        <span className="provider-title">Medical Student, BSMMU</span>
      </div>

      {/* Call Status */}
      <div className="call-status">
        <span className="call-status-dot" />
        <span>Connected</span>
      </div>

      {/* Timer */}
      <div className="session-timer">
        <span className="timer-display">{formatTime(seconds)}</span>
        <span className="timer-label">Session Duration</span>
      </div>

      {/* Cost Ticker */}
      <div className="cost-ticker">
        <span className="cost-ticker-value">৳{currentCost}</span>
        <span className="cost-ticker-label">• ৳{RATE_PER_MINUTE}/min</span>
      </div>

      {/* Call Controls */}
      <div className="call-controls">
        <button
          className={`call-btn call-btn-mute ${isMuted ? 'muted' : ''}`}
          onClick={() => setIsMuted(!isMuted)}
          id="mute-btn"
          aria-label={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted ? <MicOff size={22} /> : <Mic size={22} />}
        </button>

        <button
          className="call-btn call-btn-end"
          onClick={handleEndCall}
          id="end-call-btn"
          aria-label="End call"
        >
          <Phone size={22} />
        </button>

        <button
          className={`call-btn call-btn-speaker ${isSpeaker ? 'active' : ''}`}
          onClick={() => setIsSpeaker(!isSpeaker)}
          id="speaker-btn"
          aria-label={isSpeaker ? 'Speaker off' : 'Speaker on'}
        >
          {isSpeaker ? <Volume2 size={22} /> : <VolumeX size={22} />}
        </button>
      </div>

      {/* Disclaimer */}
      <div className="session-disclaimer">
        <ShieldPlus size={14} style={{ verticalAlign: 'middle', marginRight: 4, flexShrink: 0 }} />
        This is a guidance session only. The provider will not diagnose, prescribe,
        or recommend treatment. They can only suggest which specialist and facility to visit.
      </div>
    </main>
  );
}

export default Session;
