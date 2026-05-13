import { useLocation, useNavigate, Navigate } from 'react-router-dom';
import { Check, Building2, Zap, Building, Stethoscope, Star, ArrowLeft } from 'lucide-react';
import type { TriageResult } from '../types';
import DeptIcon from '../components/DeptIcon';
import './SessionSummary.css';

interface SummaryState {
  triageResult?: TriageResult;
  duration?: number;
  cost?: number;
}

function SessionSummary() {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as SummaryState | undefined;

  if (!state?.triageResult) {
    return <Navigate to="/" replace />;
  }

  const { triageResult, duration = 0, cost = 0 } = state;
  const topDept = triageResult.departments[0];

  const formatDuration = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}m ${s}s`;
  };

  const facilityMap = {
    low: 'Local Clinic / Chamber',
    medium: 'District Hospital / Specialized Clinic',
    high: 'Medical College Hospital / Emergency',
  };

  return (
    <main className="summary-page">
      {/* Success Header */}
      <section className="summary-header">
        <div className="summary-check"><Check size={32} /></div>
        <h1>Session Complete</h1>
        <p>Here's your guidance summary</p>
      </section>

      {/* Summary Cards */}
      <div className="summary-cards">
        <div className="summary-card">
          <div className="summary-card-icon"><Building2 size={22} /></div>
          <div className="summary-card-content">
            <span className="summary-card-label">Recommended Specialist</span>
            <span className="summary-card-value">
              {topDept ? (
                <><DeptIcon name={topDept.icon} size={16} /> {topDept.name}</>
              ) : 'General Medicine'}
            </span>
            <span className="summary-card-sub">
              {topDept?.nameBn || 'মেডিসিন'}
            </span>
          </div>
        </div>

        <div className="summary-card">
          <div className="summary-card-icon"><Zap size={22} /></div>
          <div className="summary-card-content">
            <span className="summary-card-label">Urgency Level</span>
            <span className="summary-card-value" style={{
              color: triageResult.urgencyLevel === 'high' ? '#dc2626' :
                     triageResult.urgencyLevel === 'medium' ? '#a16207' : '#15803d'
            }}>
              {triageResult.urgencyLevel.charAt(0).toUpperCase() + triageResult.urgencyLevel.slice(1)} Priority
            </span>
          </div>
        </div>

        <div className="summary-card">
          <div className="summary-card-icon"><Building size={22} /></div>
          <div className="summary-card-content">
            <span className="summary-card-label">Suggested Facility</span>
            <span className="summary-card-value">
              {facilityMap[triageResult.urgencyLevel]}
            </span>
          </div>
        </div>

        <div className="summary-card">
          <div className="summary-card-icon"><Stethoscope size={22} /></div>
          <div className="summary-card-content">
            <span className="summary-card-label">Guide</span>
            <span className="summary-card-value">Md. Ariful Islam</span>
            <span className="summary-card-sub">Medical Student, BSMMU</span>
          </div>
        </div>
      </div>

      {/* Session Meta */}
      <div className="session-meta">
        <div className="meta-item">
          <span className="meta-item-value">{formatDuration(duration)}</span>
          <span className="meta-item-label">Duration</span>
        </div>
        <div className="meta-item">
          <span className="meta-item-value">৳{cost}</span>
          <span className="meta-item-label">Session Cost</span>
        </div>
      </div>

      {/* Actions */}
      <div className="summary-actions">
        <button
          className="btn btn-primary btn-lg"
          onClick={() => navigate('/rating', { state })}
          id="rate-provider-btn"
        >
          <Star size={16} style={{ verticalAlign: 'middle', marginRight: 6 }} />
          Rate Your Guide
        </button>
        <button
          className="btn btn-secondary"
          onClick={() => navigate('/')}
          id="back-home-btn"
        >
          <ArrowLeft size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} />
          Back to Home
        </button>
      </div>
    </main>
  );
}

export default SessionSummary;
