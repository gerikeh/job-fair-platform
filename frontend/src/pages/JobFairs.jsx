import React, { useEffect, useState } from 'react';
import { jobFairsAPI } from '../services/api';
import JobFairModal from '../components/JobFairModal';

const JobFairs = () => {
  const [jobFairs, setJobFairs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedFair, setSelectedFair] = useState(null);

  useEffect(() => {
    jobFairsAPI.getAll()
      .then((res) => setJobFairs(res.data))
      .catch(() => setError('Failed to load job fairs'))
      .finally(() => setLoading(false));
  }, []);

  const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

  if (loading) return <p className="loading-text">Loading job fairs...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div>
      <h1>Upcoming Job Fairs</h1>
      {jobFairs.length === 0 ? (
        <p>No job fairs available.</p>
      ) : (
        <div className="jobfair-grid">
          {jobFairs.map((fair) => (
            <div key={fair.id} className="jobfair-card" onClick={() => setSelectedFair(fair)} style={{ cursor: 'pointer' }}>
              {fair.image_url && (
                <img src={fair.image_url} alt={fair.title} className="jobfair-image" />
              )}
              <div className="jobfair-body">
                <div className="jobfair-title-row">
                  <h3>{fair.title}</h3>
                  <span className="badge-upcoming">upcoming</span>
                </div>
                <p className="card-description">{fair.description}</p>
                <div className="jobfair-meta">
                  <span>📅 {formatDate(fair.date)}</span>
                  <span>📍 {fair.location}</span>
                </div>
                {(fair.companies_count > 0 || fair.attendees_count > 0) && (
                  <div className="jobfair-stats">
                    <span>🏢 {fair.companies_count} companies</span>
                    <span>👥 {Number(fair.attendees_count).toLocaleString()} attendees</span>
                  </div>
                )}
                <button className="btn-dark" onClick={(e) => { e.stopPropagation(); setSelectedFair(fair); }}>
                  View Details →
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedFair && (
        <JobFairModal fair={selectedFair} onClose={() => setSelectedFair(null)} />
      )}
    </div>
  );
};

export default JobFairs;
