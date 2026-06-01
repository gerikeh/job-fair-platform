import React, { useEffect, useState } from 'react';
import { jobFairsAPI, jobsAPI, applicationsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import ApplyModal from './ApplyModal';

const timeAgo = (dateStr) => {
  const days = Math.floor((Date.now() - new Date(dateStr)) / 86400000);
  if (days === 0) return 'Today';
  if (days === 1) return '1 day ago';
  return `${days} days ago`;
};

const JobFairModal = ({ fair, onClose }) => {
  const { user } = useAuth();
  const [detail, setDetail] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [appliedIds, setAppliedIds] = useState([]);
  const [activeJob, setActiveJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('overview');

  useEffect(() => {
    Promise.all([
      jobFairsAPI.getById(fair.id),
      jobsAPI.getAll({ jobFairId: fair.id }),
    ])
      .then(([detailRes, jobsRes]) => {
        setDetail(detailRes.data);
        setJobs(jobsRes.data);
      })
      .finally(() => setLoading(false));
  }, [fair.id]);

  useEffect(() => {
    if (user?.role === 'student') {
      applicationsAPI.getMyJobIds()
        .then((res) => setAppliedIds(res.data))
        .catch(() => {});
    }
  }, [user]);

  const handleApplied = (jobId) => setAppliedIds((prev) => [...prev, jobId]);

  const formatDate = (d) =>
    new Date(d).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="jf-modal-box" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>

        {/* Hero image */}
        {fair.image_url && (
          <img src={fair.image_url} alt={fair.title} className="jf-modal-hero" />
        )}

        <div className="jf-modal-body">
          {/* Header */}
          <div className="jf-modal-header">
            <div>
              <span className="badge-upcoming">upcoming</span>
              <h2 style={{ margin: '0.4rem 0 0.2rem' }}>{fair.title}</h2>
              <div className="card-meta">
                <span>📅 {formatDate(fair.date)}</span>
                <span>📍 {fair.location}</span>
              </div>
            </div>
            <div className="jf-modal-stats">
              {fair.companies_count > 0 && (
                <div className="jf-stat"><span>{fair.companies_count}</span><small>Companies</small></div>
              )}
              {fair.attendees_count > 0 && (
                <div className="jf-stat"><span>{Number(fair.attendees_count).toLocaleString()}</span><small>Attendees</small></div>
              )}
              {jobs.length > 0 && (
                <div className="jf-stat"><span>{jobs.length}</span><small>Open Jobs</small></div>
              )}
            </div>
          </div>

          {/* Tabs */}
          <div className="jf-tabs">
            <button className={`jf-tab ${tab === 'overview' ? 'active' : ''}`} onClick={() => setTab('overview')}>Overview</button>
            <button className={`jf-tab ${tab === 'companies' ? 'active' : ''}`} onClick={() => setTab('companies')}>
              Companies {detail?.companies?.length ? `(${detail.companies.length})` : ''}
            </button>
            <button className={`jf-tab ${tab === 'jobs' ? 'active' : ''}`} onClick={() => setTab('jobs')}>
              Jobs {jobs.length ? `(${jobs.length})` : ''}
            </button>
          </div>

          {loading && <p className="loading-text" style={{ margin: '2rem 0' }}>Loading...</p>}

          {/* Overview tab */}
          {!loading && tab === 'overview' && (
            <div>
              <p style={{ color: '#374151', lineHeight: 1.7, marginBottom: '1.5rem' }}>{fair.description}</p>
              {detail?.companies?.length > 0 && (
                <>
                  <h3 style={{ fontSize: '1rem', marginBottom: '0.75rem' }}>Participating Companies</h3>
                  <div className="jf-company-chips">
                    {detail.companies.map((c) => (
                      <div key={c.id} className="jf-company-chip">
                        <img
                          src={c.logo_url || `https://picsum.photos/seed/${c.name}/32/32`}
                          alt={c.name}
                          className="jf-chip-logo"
                        />
                        <span>{c.name}</span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}

          {/* Companies tab */}
          {!loading && tab === 'companies' && (
            <div className="jf-companies-list">
              {(!detail?.companies || detail.companies.length === 0) ? (
                <p style={{ color: '#6b7280' }}>No companies listed yet.</p>
              ) : (
                detail.companies.map((c) => (
                  <div key={c.id} className="jf-company-row">
                    <img
                      src={c.logo_url || `https://picsum.photos/seed/${c.name}/48/48`}
                      alt={c.name}
                      className="app-company-logo"
                    />
                    <div style={{ flex: 1 }}>
                      <p style={{ fontWeight: 600, margin: 0 }}>{c.name}</p>
                      {c.industry && <p style={{ fontSize: '0.82rem', color: '#6b7280', margin: 0 }}>{c.industry}</p>}
                    </div>
                    {c.open_positions > 0 && (
                      <span className="badge-upcoming" style={{ background: '#eff6ff', color: '#2563eb' }}>
                        {c.open_positions} open
                      </span>
                    )}
                  </div>
                ))
              )}
            </div>
          )}

          {/* Jobs tab */}
          {!loading && tab === 'jobs' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {jobs.length === 0 ? (
                <p style={{ color: '#6b7280' }}>No jobs listed for this fair yet.</p>
              ) : (
                jobs.map((job) => {
                  const isApplied = appliedIds.includes(job.id);
                  return (
                    <div key={job.id} className={`jf-job-row ${isApplied ? 'job-card-applied' : ''}`}>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                          <p style={{ fontWeight: 600, margin: 0 }}>{job.title}</p>
                          {isApplied && <span className="badge-applied">✓ Applied</span>}
                          <span className="badge-fulltime">{job.employment_type || 'Full-time'}</span>
                        </div>
                        <p style={{ fontSize: '0.82rem', color: '#2563eb', margin: '0.1rem 0' }}>{job.company_name}</p>
                        <div className="card-meta" style={{ margin: '0.25rem 0' }}>
                          {job.location && <span>📍 {job.location}</span>}
                          {job.salary && <span>💰 {job.salary}</span>}
                          <span>⏱ {timeAgo(job.created_at)}</span>
                        </div>
                        <p className="card-description" style={{ marginTop: '0.3rem' }}>{job.description}</p>
                      </div>
                      <div style={{ flexShrink: 0 }}>
                        {isApplied ? (
                          <button className="btn-applied" disabled>✓ Applied</button>
                        ) : (
                          <button className="btn-dark" onClick={() => setActiveJob(job)}>Apply →</button>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}
        </div>
      </div>

      {activeJob && (
        <ApplyModal
          job={activeJob}
          onClose={() => setActiveJob(null)}
          onApplied={handleApplied}
        />
      )}
    </div>
  );
};

export default JobFairModal;
