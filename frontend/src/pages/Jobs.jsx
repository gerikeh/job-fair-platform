import React, { useEffect, useState, useCallback } from 'react';
import { jobsAPI, applicationsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import ApplyModal from '../components/ApplyModal';

const timeAgo = (dateStr) => {
  const days = Math.floor((Date.now() - new Date(dateStr)) / 86400000);
  if (days === 0) return 'Today';
  if (days === 1) return '1 day ago';
  return `${days} days ago`;
};

const getSaved = () => JSON.parse(localStorage.getItem('savedJobs') || '[]');
const setSaved = (ids) => localStorage.setItem('savedJobs', JSON.stringify(ids));

const Jobs = () => {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [appliedIds, setAppliedIds] = useState([]);
  const [savedIds, setSavedIds] = useState(getSaved());
  const [activeModal, setActiveModal] = useState(null);

  const loadAppliedIds = useCallback(() => {
    if (user?.role === 'student') {
      applicationsAPI.getMyJobIds()
        .then((res) => setAppliedIds(res.data))
        .catch(() => {});
    }
  }, [user]);

  useEffect(() => {
    jobsAPI.getAll()
      .then((res) => setJobs(res.data))
      .catch(() => setError('Failed to load jobs'))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { loadAppliedIds(); }, [loadAppliedIds]);

  const toggleSave = (jobId) => {
    const updated = savedIds.includes(jobId)
      ? savedIds.filter((id) => id !== jobId)
      : [...savedIds, jobId];
    setSavedIds(updated);
    setSaved(updated);
  };

  const handleApplied = (jobId) => {
    setAppliedIds((prev) => [...prev, jobId]);
  };

  if (loading) return <p className="loading-text">Loading jobs...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div>
      <h1>Job Opportunities</h1>
      {jobs.length === 0 ? (
        <p>No jobs available.</p>
      ) : (
        <div className="job-list">
          {jobs.map((job) => {
            const isApplied = appliedIds.includes(job.id);
            const isSaved = savedIds.includes(job.id);
            const reqs = Array.isArray(job.requirements) ? job.requirements : [];
            const visible = reqs.slice(0, 3);
            const extra = reqs.length - 3;

            return (
              <div key={job.id} className={`job-card ${isApplied ? 'job-card-applied' : ''}`}>
                <div className="job-card-header">
                  <div>
                    <h3 className="job-title">{job.title}</h3>
                    <span className="company-link">{job.company_name}</span>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    {isApplied && <span className="badge-applied">✓ Applied</span>}
                    <span className="badge-fulltime">{job.employment_type || 'Full-time'}</span>
                  </div>
                </div>

                <div className="card-meta" style={{ margin: '0.5rem 0' }}>
                  {job.location && <span>📍 {job.location}</span>}
                  {job.salary && <span>💰 {job.salary}</span>}
                  <span>⏱ Posted {timeAgo(job.created_at)}</span>
                </div>

                <p className="card-description">{job.description}</p>

                {visible.length > 0 && (
                  <div className="requirements">
                    <p className="req-title">Key Requirements:</p>
                    <ul>
                      {visible.map((req, i) => <li key={i}>{req}</li>)}
                      {extra > 0 && <li className="req-extra">+{extra} more requirements</li>}
                    </ul>
                  </div>
                )}

                <div className="job-actions">
                  {isApplied ? (
                    <button className="btn-applied" disabled>✓ Already Applied</button>
                  ) : (
                    <button className="btn-dark" onClick={() => setActiveModal(job)}>
                      Apply Now
                    </button>
                  )}
                  <button
                    className={`btn-save ${isSaved ? 'saved' : ''}`}
                    onClick={() => toggleSave(job.id)}
                    title={isSaved ? 'Unsave job' : 'Save job'}
                  >
                    {isSaved ? '🔖 Saved' : '🔖 Save Job'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {activeModal && (
        <ApplyModal
          job={activeModal}
          onClose={() => setActiveModal(null)}
          onApplied={handleApplied}
        />
      )}
    </div>
  );
};

export default Jobs;
