import React, { useEffect, useState } from 'react';
import { companiesAPI, jobsAPI, applicationsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import ApplyModal from './ApplyModal';

const BENEFIT_ICONS = {
  'Health Insurance': '🏥',
  'Stock Options': '📈',
  'Remote Work': '🏠',
  'Gym Membership': '💪',
  'Annual Learning Budget': '📚',
  'Team Retreats': '✈️',
  'Flexible Hours': '⏰',
  'Company Laptop': '💻',
  'Training Budget': '🎓',
  'Free Lunch': '🍱',
  'Equity Package': '💰',
  'Flexible Working': '🔄',
  'Travel Allowance': '🚂',
  'Team Events': '🎉',
  'Modern Office': '🏢',
  'Pension Plan': '🏦',
  'Cafeteria': '☕',
  'Company Car': '🚗',
  'Bonus Program': '🎁',
  'International Transfers': '🌍',
  'Design Conferences': '🎨',
  'Creative Environment': '🖌️',
  'Free Coffee': '☕',
  'Patent Bonuses': '🔬',
  'Innovation Days': '💡',
  'Performance Bonuses': '🏆',
  'International Travel': '✈️',
  'Partner Track': '🤝',
  'Conference Budget': '🎤',
  'Flexible Work': '🔄',
};

const CompanyModal = ({ companyId, onClose }) => {
  const { user } = useAuth();
  const [company, setCompany] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [appliedIds, setAppliedIds] = useState([]);
  const [activeJob, setActiveJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('about');

  useEffect(() => {
    Promise.all([
      companiesAPI.getById(companyId),
      jobsAPI.getAll({ companyId }),
    ])
      .then(([cRes, jRes]) => {
        setCompany(cRes.data);
        setJobs(jRes.data);
      })
      .finally(() => setLoading(false));
  }, [companyId]);

  useEffect(() => {
    if (user?.role === 'student') {
      applicationsAPI.getMyJobIds()
        .then((res) => setAppliedIds(res.data))
        .catch(() => {});
    }
  }, [user]);

  const handleApplied = (jobId) => setAppliedIds((prev) => [...prev, jobId]);

  if (loading) {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="jf-modal-box" onClick={(e) => e.stopPropagation()} style={{ padding: '3rem', textAlign: 'center' }}>
          <p className="loading-text">Loading company details...</p>
        </div>
      </div>
    );
  }

  if (!company) return null;

  const benefits = Array.isArray(company.benefits) ? company.benefits : [];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="jf-modal-box" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>

        {/* Hero banner */}
        <div className="co-hero">
          <img
            src={company.logo_url || `https://picsum.photos/seed/${company.name}/96/96`}
            alt={company.name}
            className="co-logo"
          />
          <div>
            <h2 style={{ margin: '0 0 0.2rem' }}>{company.name}</h2>
            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <span className="industry-badge">{company.industry}</span>
              {company.location && <span style={{ fontSize: '0.85rem', color: '#6b7280' }}>📍 {company.location}</span>}
            </div>
          </div>
        </div>

        {/* Quick stats bar */}
        <div className="co-stats-bar">
          {company.founded_year && (
            <div className="co-stat-item">
              <span>🏛️</span>
              <div><strong>Founded</strong><p>{company.founded_year}</p></div>
            </div>
          )}
          {company.company_size && (
            <div className="co-stat-item">
              <span>👥</span>
              <div><strong>Employees</strong><p>{company.company_size}</p></div>
            </div>
          )}
          {company.salary_range && (
            <div className="co-stat-item">
              <span>💰</span>
              <div><strong>Salary Range</strong><p>{company.salary_range}</p></div>
            </div>
          )}
          {jobs.length > 0 && (
            <div className="co-stat-item">
              <span>💼</span>
              <div><strong>Open Jobs</strong><p>{jobs.length}</p></div>
            </div>
          )}
        </div>

        <div className="jf-modal-body" style={{ paddingTop: '0' }}>
          {/* Tabs */}
          <div className="jf-tabs">
            <button className={`jf-tab ${tab === 'about' ? 'active' : ''}`} onClick={() => setTab('about')}>About</button>
            <button className={`jf-tab ${tab === 'benefits' ? 'active' : ''}`} onClick={() => setTab('benefits')}>
              Benefits {benefits.length ? `(${benefits.length})` : ''}
            </button>
            <button className={`jf-tab ${tab === 'jobs' ? 'active' : ''}`} onClick={() => setTab('jobs')}>
              Open Jobs {jobs.length ? `(${jobs.length})` : ''}
            </button>
          </div>

          {/* About tab */}
          {tab === 'about' && (
            <div>
              <p style={{ color: '#374151', lineHeight: 1.75, marginBottom: '1.5rem' }}>{company.description}</p>

              <div className="co-info-grid">
                {company.location && (
                  <div className="co-info-row">
                    <span className="co-info-label">📍 Headquarters</span>
                    <span>{company.location}</span>
                  </div>
                )}
                {company.industry && (
                  <div className="co-info-row">
                    <span className="co-info-label">🏭 Industry</span>
                    <span>{company.industry}</span>
                  </div>
                )}
                {company.founded_year && (
                  <div className="co-info-row">
                    <span className="co-info-label">🏛️ Founded</span>
                    <span>{company.founded_year}</span>
                  </div>
                )}
                {company.company_size && (
                  <div className="co-info-row">
                    <span className="co-info-label">👥 Company size</span>
                    <span>{company.company_size} employees</span>
                  </div>
                )}
                {company.salary_range && (
                  <div className="co-info-row">
                    <span className="co-info-label">💰 Salary range</span>
                    <span style={{ color: '#059669', fontWeight: 600 }}>{company.salary_range}</span>
                  </div>
                )}
                {company.website && (
                  <div className="co-info-row">
                    <span className="co-info-label">🌐 Website</span>
                    <span style={{ color: '#2563eb' }}>{company.website}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Benefits tab */}
          {tab === 'benefits' && (
            <div>
              {benefits.length === 0 ? (
                <p style={{ color: '#6b7280' }}>No benefits listed yet.</p>
              ) : (
                <>
                  <p style={{ color: '#6b7280', fontSize: '0.88rem', marginBottom: '1rem' }}>
                    What {company.name} offers to its employees:
                  </p>
                  <div className="co-benefits-grid">
                    {benefits.map((b, i) => (
                      <div key={i} className="co-benefit-card">
                        <span className="co-benefit-icon">{BENEFIT_ICONS[b] || '✨'}</span>
                        <span className="co-benefit-label">{b}</span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}

          {/* Jobs tab */}
          {tab === 'jobs' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {jobs.length === 0 ? (
                <p style={{ color: '#6b7280' }}>No open positions right now.</p>
              ) : (
                jobs.map((job) => {
                  const isApplied = appliedIds.includes(job.id);
                  const reqs = Array.isArray(job.requirements) ? job.requirements.slice(0, 3) : [];
                  return (
                    <div key={job.id} className={`jf-job-row ${isApplied ? 'job-card-applied' : ''}`}>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                          <p style={{ fontWeight: 600, margin: 0 }}>{job.title}</p>
                          {isApplied && <span className="badge-applied">✓ Applied</span>}
                          <span className="badge-fulltime">{job.employment_type || 'Full-time'}</span>
                        </div>
                        <div className="card-meta" style={{ margin: '0.25rem 0' }}>
                          {job.location && <span>📍 {job.location}</span>}
                          {job.salary && <span style={{ color: '#059669', fontWeight: 500 }}>💰 {job.salary}</span>}
                        </div>
                        <p className="card-description" style={{ marginTop: '0.25rem', marginBottom: reqs.length ? '0.4rem' : 0 }}>
                          {job.description}
                        </p>
                        {reqs.length > 0 && (
                          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                            {reqs.map((r, i) => (
                              <span key={i} className="co-req-chip">{r}</span>
                            ))}
                          </div>
                        )}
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

export default CompanyModal;
