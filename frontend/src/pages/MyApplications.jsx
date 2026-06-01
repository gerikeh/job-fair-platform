import React, { useEffect, useState } from 'react';
import { applicationsAPI } from '../services/api';

const STATUS_CONFIG = {
  pending:  { label: 'Pending',  bg: '#fef3c7', color: '#92400e', icon: '⏳' },
  reviewed: { label: 'Reviewed', bg: '#dbeafe', color: '#1d4ed8', icon: '👀' },
  accepted: { label: 'Accepted', bg: '#d1fae5', color: '#065f46', icon: '✅' },
  rejected: { label: 'Rejected', bg: '#fee2e2', color: '#991b1b', icon: '❌' },
};

const MyApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    applicationsAPI.getAll()
      .then((res) => setApplications(res.data))
      .catch(() => setError('Failed to load applications'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="loading-text">Loading your applications...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div>
      <h1>My Applications</h1>
      <p style={{ color: '#6b7280', marginBottom: '1.5rem' }}>
        {applications.length} application{applications.length !== 1 ? 's' : ''} submitted
      </p>

      {applications.length === 0 ? (
        <div className="empty-state">
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📋</div>
          <h3>No applications yet</h3>
          <p style={{ color: '#6b7280', marginTop: '0.5rem' }}>
            Browse jobs and hit "Apply Now" to get started.
          </p>
        </div>
      ) : (
        <div className="job-list">
          {applications.map((app) => {
            const cfg = STATUS_CONFIG[app.status] || STATUS_CONFIG.pending;
            return (
              <div key={app.id} className="application-card">
                <div className="app-card-left">
                  <img
                    src={app.logo_url || `https://picsum.photos/seed/${app.company_name}/48/48`}
                    alt={app.company_name}
                    className="app-company-logo"
                  />
                  <div>
                    <h3 className="job-title" style={{ fontSize: '1rem' }}>{app.job_title}</h3>
                    <span className="company-link">{app.company_name}</span>
                    <div className="card-meta" style={{ marginTop: '0.3rem' }}>
                      {app.location && <span>📍 {app.location}</span>}
                      {app.salary && <span>💰 {app.salary}</span>}
                      {app.employment_type && <span>💼 {app.employment_type}</span>}
                    </div>
                  </div>
                </div>

                <div className="app-card-right">
                  <span
                    className="status-badge"
                    style={{ background: cfg.bg, color: cfg.color }}
                  >
                    {cfg.icon} {cfg.label}
                  </span>
                  <p className="app-date">
                    Applied {new Date(app.created_at).toLocaleDateString('en-US', {
                      month: 'short', day: 'numeric', year: 'numeric',
                    })}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyApplications;
