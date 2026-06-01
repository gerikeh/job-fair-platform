import React, { useState, useEffect } from 'react';
import { applicationsAPI, meetingSlotsAPI, meetingsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const groupByDate = (slots) => {
  const map = {};
  slots.forEach((slot) => {
    const day = new Date(slot.start_time).toLocaleDateString('en-US', {
      weekday: 'long', month: 'short', day: 'numeric',
    });
    if (!map[day]) map[day] = [];
    map[day].push(slot);
  });
  return map;
};

const ApplyModal = ({ job, onClose, onApplied }) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [coverLetter, setCoverLetter] = useState('');
  const [slots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [loading, setLoading] = useState(false);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [error, setError] = useState('');
  const [meetingBooked, setMeetingBooked] = useState(false);

  useEffect(() => {
    if (step === 2) {
      setSlotsLoading(true);
      meetingSlotsAPI.getByCompany(job.company_id)
        .then((res) => setSlots(res.data))
        .catch(() => setSlots([]))
        .finally(() => setSlotsLoading(false));
    }
  }, [step, job.company_id]);

  if (!user) {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-box" onClick={(e) => e.stopPropagation()}>
          <button className="modal-close" onClick={onClose}>✕</button>
          <div className="modal-section" style={{ textAlign: 'center', padding: '2rem 0' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔒</div>
            <h3 style={{ marginBottom: '0.5rem' }}>Login Required</h3>
            <p style={{ color: '#6b7280', marginBottom: '1.5rem' }}>
              You need to be logged in as a student to apply.
            </p>
            <button className="btn-dark" onClick={() => navigate('/login')}>Go to Login</button>
          </div>
        </div>
      </div>
    );
  }

  if (user.role !== 'student') {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-box" onClick={(e) => e.stopPropagation()}>
          <button className="modal-close" onClick={onClose}>✕</button>
          <div className="modal-section" style={{ textAlign: 'center', padding: '2rem 0' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚠️</div>
            <p style={{ color: '#6b7280' }}>Only students can apply for jobs.</p>
          </div>
        </div>
      </div>
    );
  }

  const handleApply = async () => {
    if (!coverLetter.trim()) {
      setError('Please write a cover letter.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      await applicationsAPI.apply({ jobId: job.id, coverLetter });
      if (onApplied) onApplied(job.id);
      setStep(2);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to apply');
    } finally {
      setLoading(false);
    }
  };

  const handleBookMeeting = async () => {
    if (!selectedSlot) return;
    setLoading(true);
    try {
      await meetingsAPI.create({
        companyId: job.company_id,
        date: selectedSlot.start_time,
        slotId: selectedSlot.id,
      });
      setMeetingBooked(true);
      setStep(3);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to book meeting');
    } finally {
      setLoading(false);
    }
  };

  const slotsByDate = groupByDate(slots);

  const formatTime = (ts) =>
    new Date(ts).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>

        {/* Step indicator */}
        <div className="steps">
          <div className={`step-dot ${step >= 1 ? (step > 1 ? 'done' : 'active') : ''}`}>
            {step > 1 ? '✓' : '1'}
          </div>
          <div className={`step-line ${step > 1 ? 'done' : ''}`} />
          <div className={`step-dot ${step >= 2 ? (step > 2 ? 'done' : 'active') : ''}`}>
            {step > 2 ? '✓' : '2'}
          </div>
          <div className={`step-line ${step > 2 ? 'done' : ''}`} />
          <div className={`step-dot ${step === 3 ? 'done' : ''}`}>
            {step === 3 ? '✓' : '3'}
          </div>
        </div>

        {/* ── Step 1: Cover Letter ── */}
        {step === 1 && (
          <>
            <h2 style={{ marginBottom: '0.25rem' }}>Apply for {job.title}</h2>
            <p style={{ color: '#2563eb', fontWeight: 500, marginBottom: '1.25rem' }}>
              {job.company_name}
            </p>

            <div className="modal-section">
              <label className="modal-label">Cover Letter</label>
              <textarea
                className="modal-textarea"
                placeholder={`Tell ${job.company_name} why you're a great fit for this role...`}
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
                rows={7}
              />
              <p className="char-count">{coverLetter.length} characters</p>
            </div>

            {error && <p className="error">{error}</p>}

            <div className="modal-actions">
              <button className="btn-secondary" onClick={onClose}>Cancel</button>
              <button className="btn-dark" onClick={handleApply} disabled={loading}>
                {loading ? 'Submitting...' : 'Submit Application →'}
              </button>
            </div>
          </>
        )}

        {/* ── Step 2: Schedule Meeting ── */}
        {step === 2 && (
          <>
            <h2 style={{ marginBottom: '0.25rem' }}>Schedule a Meeting</h2>
            <p style={{ color: '#6b7280', marginBottom: '1.25rem' }}>
              Pick an available slot with <strong>{job.company_name}</strong> (optional)
            </p>

            {slotsLoading && <p className="loading-text">Loading available slots...</p>}

            {!slotsLoading && slots.length === 0 && (
              <div className="no-slots">
                <span>📭</span>
                <p>No available slots right now. You can schedule later from Meetings.</p>
              </div>
            )}

            {!slotsLoading && slots.length > 0 && (
              <div className="slots-grid">
                {Object.entries(slotsByDate).map(([day, daySlots]) => (
                  <div key={day} className="slot-day">
                    <p className="slot-day-title">📅 {day}</p>
                    <div className="slot-times">
                      {daySlots.map((slot) => (
                        <button
                          key={slot.id}
                          className={`slot-btn ${selectedSlot?.id === slot.id ? 'selected' : ''}`}
                          onClick={() => setSelectedSlot(slot)}
                        >
                          🕐 {formatTime(slot.start_time)} – {formatTime(slot.end_time)}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {error && <p className="error" style={{ marginTop: '0.75rem' }}>{error}</p>}

            <div className="modal-actions" style={{ marginTop: '1.25rem' }}>
              <button className="btn-secondary" onClick={() => setStep(3)}>
                Skip for now
              </button>
              <button
                className="btn-dark"
                onClick={handleBookMeeting}
                disabled={!selectedSlot || loading}
              >
                {loading ? 'Booking...' : '📅 Book Selected Slot'}
              </button>
            </div>
          </>
        )}

        {/* ── Step 3: Done ── */}
        {step === 3 && (
          <div className="success-animation">
            <div className="success-icon">🎉</div>
            <h2>Application Submitted!</h2>
            <p style={{ color: '#6b7280', marginTop: '0.5rem', marginBottom: '0.5rem' }}>
              You've successfully applied for <strong>{job.title}</strong> at{' '}
              <strong>{job.company_name}</strong>.
            </p>
            {meetingBooked && selectedSlot && (
              <div className="meeting-confirmed">
                <span>📅</span>
                <div>
                  <p><strong>Meeting booked!</strong></p>
                  <p style={{ color: '#6b7280', fontSize: '0.88rem' }}>
                    {new Date(selectedSlot.start_time).toLocaleString('en-US', {
                      weekday: 'long', month: 'long', day: 'numeric',
                      hour: '2-digit', minute: '2-digit',
                    })}
                  </p>
                </div>
              </div>
            )}
            <div className="modal-actions" style={{ justifyContent: 'center', marginTop: '1.5rem' }}>
              <button className="btn-dark" onClick={onClose}>Done</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ApplyModal;
