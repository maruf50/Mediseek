import { useLocation, useNavigate, Navigate } from 'react-router-dom';
import { useState } from 'react';
import { AlertTriangle, Phone, Building2, ClipboardList, Search, ArrowLeft, ShieldPlus } from 'lucide-react';
import type { TriageResult as TriageResultType } from '../types';
import { symptoms as symptomList } from '../data/symptoms';
import DeptIcon from '../components/DeptIcon';
import Disclaimer from '../components/Disclaimer';
import './TriageResult.css';

function TriageResult() {
  const location = useLocation();
  const navigate = useNavigate();
  const [showDisclaimer, setShowDisclaimer] = useState(false);

  const result = (location.state as { result?: TriageResultType })?.result;

  if (!result) {
    return <Navigate to="/" replace />;
  }

  const selectedSymptomNames = result.input.symptoms
    .map(id => symptomList.find(s => s.id === id)?.name || id);

  const urgencyLabels = {
    low: { text: 'Low Urgency', desc: 'You can visit a doctor at your convenience', dot: '#22c55e' },
    medium: { text: 'Medium Urgency', desc: 'Try to see a doctor within a few days', dot: '#eab308' },
    high: { text: 'High Urgency', desc: 'Please seek medical attention as soon as possible', dot: '#ef4444' },
  };

  const handleStartGuidance = () => {
    setShowDisclaimer(true);
  };

  return (
    <main className="triage-page">
      {/* Emergency Red Flag */}
      {result.redFlag && (
        <section className="emergency-alert" role="alert">
          <span className="emergency-icon" aria-hidden="true"><AlertTriangle size={28} /></span>
          <h2>Emergency — জরুরি অবস্থা!</h2>
          <p>{result.redFlagMessage}</p>
          <div className="emergency-numbers">
            <a href="tel:999" className="emergency-number"><Phone size={14} /> 999</a>
            <a href="tel:01711111111" className="emergency-number"><Building2 size={14} /> Hospital</a>
          </div>
        </section>
      )}

      {/* Urgency Level */}
      <section className="urgency-header">
        <div className={`urgency-badge-large ${result.urgencyLevel}`}>
          <span className="urgency-dot" style={{ background: urgencyLabels[result.urgencyLevel].dot }} />
          {urgencyLabels[result.urgencyLevel].text}
        </div>
        <h1>Triage Result — বিশ্লেষণ ফলাফল</h1>
        <p>{urgencyLabels[result.urgencyLevel].desc}</p>
      </section>

      {/* Recommended Departments */}
      <section className="departments-section">
        <h2><Building2 size={18} style={{ verticalAlign: 'middle', marginRight: 6 }} />Recommended Specialists</h2>
        {result.departments.map((dept, index) => (
          <div className="department-card" key={dept.id}>
            <div className="department-icon"><DeptIcon name={dept.icon} size={24} /></div>
            <div className="department-info">
              <h3>{dept.name}</h3>
              <span className="dept-bn">{dept.nameBn}</span>
              <p>{dept.description}</p>
            </div>
            <span className="department-rank" aria-label={`Rank ${index + 1}`}>
              #{index + 1}
            </span>
          </div>
        ))}
      </section>

      {/* Input Summary */}
      <section className="input-summary">
        <h3><ClipboardList size={16} style={{ verticalAlign: 'middle', marginRight: 6 }} />Your Inputs</h3>
        <div className="summary-grid">
          <div className="summary-item">
            <span className="summary-item-label">Symptoms</span>
            <span className="summary-item-value">{selectedSymptomNames.length}</span>
          </div>
          <div className="summary-item">
            <span className="summary-item-label">Duration</span>
            <span className="summary-item-value">{result.input.duration}</span>
          </div>
          <div className="summary-item">
            <span className="summary-item-label">Severity</span>
            <span className="summary-item-value">{result.input.severity}</span>
          </div>
          <div className="summary-item">
            <span className="summary-item-label">Urgency</span>
            <span className="summary-item-value">{result.urgencyLevel}</span>
          </div>
        </div>
      </section>

      {/* Actions */}
      <div className="triage-actions">
        {!result.redFlag && (
          <button
            className="btn btn-primary btn-lg"
            onClick={handleStartGuidance}
            id="start-guidance-btn"
          >
            <Phone size={16} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            Start Guidance Session — গাইডেন্স শুরু করুন
          </button>
        )}
        <button
          className="btn btn-secondary"
          onClick={() => navigate('/')}
          id="check-again-btn"
        >
          <ArrowLeft size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} />
          Check Again — আবার পরীক্ষা করুন
        </button>
      </div>

      {/* Disclaimer Bar */}
      <div className="disclaimer-bar">
        <ShieldPlus size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} />
        MediSeek provides guidance only. It does not diagnose, prescribe, or treat.
        Always consult a qualified healthcare professional.
      </div>

      {/* Disclaimer Modal */}
      {showDisclaimer && (
        <Disclaimer
          onAccept={() => {
            setShowDisclaimer(false);
            navigate('/session', { state: { triageResult: result } });
          }}
          onCancel={() => setShowDisclaimer(false)}
        />
      )}
    </main>
  );
}

export default TriageResult;
