import React, { useEffect, useState } from 'react';
import { meetingsAPI, companiesAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const STATUS_COLORS = {
  pending: '#f59e0b',
  confirmed: '#10b981',
  cancelled: '#ef4444',
};

const Meetings = () => {
  const { user } = useAuth();
  const [meetings, setMeetings] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [form, setForm] = useState({ companyId: '', date: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const loadMeetings = () => {
    meetingsAPI.getAll()
      .then((res) => setMeetings(res.data))
      .catch(() => setError('Failed to load meetings'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadMeetings();
    if (user?.role === 'student') {
      companiesAPI.getAll().then((res) => setCompanies(res.data));
    }
  }, [user]);

  const handleSchedule = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      await meetingsAPI.create({ companyId: form.companyId, date: form.date });
      setSuccess('Meeting scheduled successfully!');
      setForm({ companyId: '', date: '' });
      loadMeetings();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to schedule meeting');
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      await meetingsAPI.updateStatus(id, status);
      loadMeetings();
    } catch {
      setError('Failed to update status');
    }
  };

  return (
    <div>
      <h1>Meetings</h1>

      {user?.role === 'student' && (
        <div className="card" style={{ marginBottom: '2rem' }}>
          <h3>Schedule a Meeting</h3>
          {error && <p className="error">{error}</p>}
          {success && <p className="success">{success}</p>}
          <form onSubmit={handleSchedule} className="auth-form">
            <label>Company</label>
            <select
              value={form.companyId}
              onChange={(e) => setForm({ ...form, companyId: e.target.value })}
              required
            >
              <option value="">Select a company</option>
              {companies.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
            <label>Date & Time</label>
            <input
              type="datetime-local"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              required
            />
            <button type="submit" className="btn-primary">Schedule Meeting</button>
          </form>
        </div>
      )}

      <h2>Your Meetings</h2>
      {loading && <p>Loading meetings...</p>}

      {meetings.length === 0 && !loading ? (
        <p>No meetings yet.</p>
      ) : (
        <div className="job-list">
          {meetings.map((meeting) => (
            <div key={meeting.id} className="job-card">
              <div className="job-card-header">
                <div>
                  <h3>{meeting.company_name || meeting.student_name}</h3>
                  <span>📅 {new Date(meeting.date).toLocaleString()}</span>
                </div>
                <span
                  className="badge"
                  style={{ backgroundColor: STATUS_COLORS[meeting.status], color: '#fff' }}
                >
                  {meeting.status}
                </span>
              </div>
              {(user?.role === 'company' || user?.role === 'organizer') && meeting.status === 'pending' && (
                <div className="job-actions" style={{ marginTop: '0.75rem' }}>
                  <button
                    className="btn-primary"
                    onClick={() => handleStatusUpdate(meeting.id, 'confirmed')}
                  >
                    Confirm
                  </button>
                  <button
                    className="btn-secondary"
                    onClick={() => handleStatusUpdate(meeting.id, 'cancelled')}
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Meetings;
