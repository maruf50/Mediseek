import { useState, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Clock, BarChart3 } from 'lucide-react';
import { symptoms, symptomCategories } from '../data/symptoms';
import { runTriage } from '../engine/triage';
import type { Duration, Severity, TriageResult } from '../types';
import './Home.css';

function Home() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [duration, setDuration] = useState<Duration>('days');
  const [severity, setSeverity] = useState<Severity>('moderate');

  // Filter symptoms based on search and category
  const filteredSymptoms = useMemo(() => {
    return symptoms.filter(s => {
      const matchesCategory = activeCategory === 'All' || s.category === activeCategory;
      const matchesSearch = !searchQuery ||
        s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.nameBn.includes(searchQuery);
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, activeCategory]);

  const toggleSymptom = useCallback((symptomId: string) => {
    setSelectedSymptoms(prev =>
      prev.includes(symptomId)
        ? prev.filter(id => id !== symptomId)
        : [...prev, symptomId]
    );
  }, []);

  const removeSymptom = useCallback((symptomId: string) => {
    setSelectedSymptoms(prev => prev.filter(id => id !== symptomId));
  }, []);

  const handleSubmit = useCallback(() => {
    if (selectedSymptoms.length === 0) return;

    const result: TriageResult = runTriage({
      symptoms: selectedSymptoms,
      duration,
      severity,
    });

    // Navigate to triage result with state
    navigate('/triage', { state: { result } });
  }, [selectedSymptoms, duration, severity, navigate]);

  const selectedSymptomDetails = useMemo(() => {
    return selectedSymptoms.map(id => symptoms.find(s => s.id === id)!).filter(Boolean);
  }, [selectedSymptoms]);

  return (
    <main className="home-page">
      {/* Hero Section */}
      <section className="home-hero">
        <h1>
          আপনার লক্ষণ জানান,<br />
          <span>সঠিক ডাক্তার খুঁজুন</span>
        </h1>
        <p>Tell us your symptoms. We'll guide you to the right specialist.</p>
      </section>

      {/* Quick Stats */}
      <section className="home-stats">
        <div className="stat-card">
          <span className="stat-value">48+</span>
          <span className="stat-label">Symptoms</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">14</span>
          <span className="stat-label">Departments</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">24/7</span>
          <span className="stat-label">Guidance</span>
        </div>
      </section>

      {/* Search Bar */}
      <div className="symptom-search">
        <span className="symptom-search-icon" aria-hidden="true"><Search size={18} /></span>
        <input
          className="input"
          type="text"
          placeholder="Search symptoms... (লক্ষণ খুঁজুন)"
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          id="symptom-search"
          aria-label="Search symptoms"
        />
      </div>

      {/* Selected Symptoms Tags */}
      {selectedSymptomDetails.length > 0 && (
        <div className="selected-symptoms" aria-label="Selected symptoms">
          {selectedSymptomDetails.map(s => (
            <span key={s.id} className={`symptom-tag ${s.isRedFlag ? 'red-flag' : ''}`}>
              {s.name}
              <button
                className="symptom-tag-remove"
                onClick={() => removeSymptom(s.id)}
                aria-label={`Remove ${s.name}`}
              >
                ✕
              </button>
            </span>
          ))}
        </div>
      )}

      {/* Category Tabs */}
      <div className="category-tabs" role="tablist">
        <button
          className={`category-tab ${activeCategory === 'All' ? 'active' : ''}`}
          onClick={() => setActiveCategory('All')}
          role="tab"
          aria-selected={activeCategory === 'All'}
        >
          All
        </button>
        {symptomCategories.map(cat => (
          <button
            key={cat}
            className={`category-tab ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
            role="tab"
            aria-selected={activeCategory === cat}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Symptom Grid */}
      <div className="symptom-grid" role="group" aria-label="Available symptoms">
        {filteredSymptoms.length === 0 ? (
          <div className="empty-symptoms">
            <span><Search size={24} /></span>
            No symptoms found for "{searchQuery}"
          </div>
        ) : (
          filteredSymptoms.map(s => (
            <button
              key={s.id}
              className={`symptom-option ${selectedSymptoms.includes(s.id) ? 'selected' : ''} ${s.isRedFlag ? 'red-flag-option' : ''}`}
              onClick={() => toggleSymptom(s.id)}
              id={`symptom-${s.id}`}
              aria-pressed={selectedSymptoms.includes(s.id)}
            >
              {s.name}
              <span className="symptom-bn">{s.nameBn}</span>
            </button>
          ))
        )}
      </div>

      {/* Duration & Severity */}
      <div className="control-row">
        <div className="control-card">
          <h3><Clock size={16} style={{ verticalAlign: 'middle', marginRight: 6 }} />Duration</h3>
          <div className="control-options">
            {(['hours', 'days', 'weeks', 'months'] as Duration[]).map(d => (
              <button
                key={d}
                className={`control-option ${duration === d ? 'active' : ''}`}
                onClick={() => setDuration(d)}
                id={`duration-${d}`}
              >
                {d.charAt(0).toUpperCase() + d.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="control-card">
          <h3><BarChart3 size={16} style={{ verticalAlign: 'middle', marginRight: 6 }} />Severity</h3>
          <div className="control-options">
            {(['mild', 'moderate', 'severe'] as Severity[]).map(s => (
              <button
                key={s}
                className={`control-option severity-${s} ${severity === s ? 'active' : ''}`}
                onClick={() => setSeverity(s)}
                id={`severity-${s}`}
              >
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Submit */}
      <div className="submit-area">
        <button
          className="btn btn-primary btn-lg"
          onClick={handleSubmit}
          disabled={selectedSymptoms.length === 0}
          id="check-now-btn"
        >
          <Search size={16} style={{ verticalAlign: 'middle', marginRight: 6 }} />
          Check Now — লক্ষণ বিশ্লেষণ করুন
        </button>
        <p className="submit-hint">
          {selectedSymptoms.length === 0
            ? 'Select at least one symptom to continue'
            : `${selectedSymptoms.length} symptom${selectedSymptoms.length > 1 ? 's' : ''} selected`}
        </p>
      </div>
    </main>
  );
}

export default Home;