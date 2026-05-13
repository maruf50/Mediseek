import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PartyPopper, Stethoscope, Star } from 'lucide-react';
import './Rating.css';

const RATING_LABELS = ['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'];

function Rating() {
  const navigate = useNavigate();
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (score === 0) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <main className="rating-page">
        <div className="rating-success">
          <span className="rating-success-icon"><PartyPopper size={40} /></span>
          <h2>Thank You!</h2>
          <p>Your feedback helps improve MediSeek</p>
          <button className="btn btn-primary btn-lg" onClick={() => navigate('/')} id="home-after-rating">
            Back to Home
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="rating-page">
      <section className="rating-header">
        <div className="rating-avatar"><Stethoscope size={32} /></div>
        <h1>Rate Your Guide</h1>
        <p>How was your session with Md. Ariful Islam?</p>
      </section>

      <div className="stars-container">
        {[1, 2, 3, 4, 5].map(star => (
          <button
            key={star}
            className={`star-btn ${star <= score ? 'active' : ''}`}
            onClick={() => setScore(star)}
            id={`star-${star}`}
            aria-label={`${star} star`}
          >
            <Star size={28} fill={star <= score ? 'currentColor' : 'none'} />
          </button>
        ))}
      </div>

      {score > 0 && (
        <span className="rating-label">{RATING_LABELS[score]}</span>
      )}

      <div className="feedback-section">
        <label htmlFor="feedback-input">Feedback (optional)</label>
        <textarea
          className="feedback-textarea"
          id="feedback-input"
          placeholder="Share your experience..."
          value={feedback}
          onChange={e => setFeedback(e.target.value)}
        />
      </div>

      <div className="rating-actions">
        <button
          className="btn btn-primary btn-lg"
          onClick={handleSubmit}
          disabled={score === 0}
          id="submit-rating-btn"
        >
          Submit Rating
        </button>
        <button
          className="btn btn-ghost"
          onClick={() => navigate('/')}
          id="skip-rating-btn"
        >
          Skip
        </button>
      </div>
    </main>
  );
}

export default Rating;
