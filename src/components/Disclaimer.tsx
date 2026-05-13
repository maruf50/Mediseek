import { ShieldPlus } from 'lucide-react';
import './Disclaimer.css';

interface DisclaimerProps {
  onAccept: () => void;
  onCancel?: () => void;
}

function Disclaimer({ onAccept, onCancel }: DisclaimerProps) {
  return (
    <div className="disclaimer-overlay" role="dialog" aria-modal="true" aria-label="Disclaimer">
      <div className="disclaimer-modal">
        <span className="disclaimer-icon" aria-hidden="true"><ShieldPlus size={32} /></span>
        <h2>Important Notice</h2>
        <p>Please read before proceeding</p>

        <div className="disclaimer-highlight">
          <strong>MediSeek provides guidance on where to seek care.</strong><br />
          It does <strong>not</strong> provide medical diagnosis, prescription, or treatment.<br /><br />
          MediSeek আপনাকে সঠিক ডাক্তার বা বিভাগ খুঁজে পেতে সাহায্য করে।
          এটি কোনো রোগ নির্ণয়, ওষুধ বা চিকিৎসা প্রদান করে না।
        </div>

        <p style={{ fontSize: '0.813rem', color: 'var(--text-muted)' }}>
          By continuing, you acknowledge that this is a guidance service only.
        </p>

        <div className="disclaimer-actions">
          <button className="btn btn-primary btn-lg" onClick={onAccept} id="disclaimer-accept">
            I Understand — Continue
          </button>
          {onCancel && (
            <button className="btn btn-ghost" onClick={onCancel} id="disclaimer-cancel">
              Cancel
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default Disclaimer;
