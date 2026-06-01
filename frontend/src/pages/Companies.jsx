import React, { useEffect, useState } from 'react';
import { companiesAPI } from '../services/api';
import CompanyModal from '../components/CompanyModal';

const INDUSTRIES = ['All Industries', 'Technology', 'Finance', 'Creative', 'Consulting'];

const Companies = () => {
  const [companies, setCompanies] = useState([]);
  const [search, setSearch] = useState('');
  const [industry, setIndustry] = useState('All Industries');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedId, setSelectedId] = useState(null);

  const fetchCompanies = () => {
    setLoading(true);
    const params = {};
    if (search) params.search = search;
    if (industry !== 'All Industries') params.industry = industry;
    companiesAPI.getAll(params)
      .then((res) => setCompanies(res.data))
      .catch(() => setError('Failed to load companies'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchCompanies(); }, [industry]);

  const handleSearch = (e) => { e.preventDefault(); fetchCompanies(); };

  return (
    <div>
      <form onSubmit={handleSearch} className="search-bar">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Search companies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </form>

      <div className="filter-tabs">
        {INDUSTRIES.map((ind) => (
          <button
            key={ind}
            className={`filter-btn ${industry === ind ? 'active' : ''}`}
            onClick={() => setIndustry(ind)}
          >
            {ind}
          </button>
        ))}
      </div>

      {loading && <p className="loading-text">Loading companies...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && (
        <p className="result-count">Showing {companies.length} of {companies.length} companies</p>
      )}

      <div className="company-grid">
        {companies.map((company) => (
          <div
            key={company.id}
            className="company-card"
            style={{ cursor: 'pointer' }}
            onClick={() => setSelectedId(company.id)}
          >
            <div className="company-card-top">
              <img
                src={company.logo_url || `https://picsum.photos/seed/${company.id}/80/80`}
                alt={company.name}
                className="company-logo"
              />
              <div className="company-info">
                <h3 className="company-name">{company.name}</h3>
                <span className="industry-badge">{company.industry}</span>
              </div>
            </div>
            <p className="card-description">{company.description}</p>
            {company.location && (
              <p style={{ fontSize: '0.82rem', color: '#6b7280', margin: '0.25rem 0' }}>📍 {company.location}</p>
            )}
            {company.salary_range && (
              <p style={{ fontSize: '0.82rem', color: '#059669', fontWeight: 500, margin: '0.2rem 0' }}>💰 {company.salary_range}</p>
            )}
            <div className="company-positions">
              <span>🏢 {company.open_positions || 0} open positions</span>
            </div>
            <div className="company-actions">
              <button
                className="btn-dark company-btn"
                onClick={(e) => { e.stopPropagation(); setSelectedId(company.id); }}
              >
                View Details
              </button>
              <button className="btn-icon-square" onClick={(e) => e.stopPropagation()}>↗</button>
            </div>
          </div>
        ))}
      </div>

      {selectedId && (
        <CompanyModal companyId={selectedId} onClose={() => setSelectedId(null)} />
      )}
    </div>
  );
};

export default Companies;
