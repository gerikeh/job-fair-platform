import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => { logout(); navigate('/login'); };

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/jobfairs">
          <div className="navbar-brand-icon">💼</div>
          JobFair Connect
        </Link>
      </div>

      <div className="navbar-links">
        <Link to="/jobfairs" className={isActive('/jobfairs')}>📋 Job Fairs</Link>
        <Link to="/companies" className={isActive('/companies')}>🏢 Companies</Link>
        <Link to="/jobs" className={isActive('/jobs')}>💼 Jobs</Link>
        {user && <Link to="/meetings" className={isActive('/meetings')}>📅 Meetings</Link>}
        {user?.role === 'student' && (
          <Link to="/my-applications" className={isActive('/my-applications')}>📨 My Applications</Link>
        )}
      </div>

      <div className="navbar-auth">
        {user ? (
          <>
            <span className="navbar-user">{user.name} ({user.role})</span>
            <button className="btn-dark" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn-secondary">Login</Link>
            <Link to="/register" className="btn-primary">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
