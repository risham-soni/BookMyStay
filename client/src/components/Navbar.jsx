import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/?q=${encodeURIComponent(searchTerm.trim())}`);
    } else {
      navigate('/');
    }
  };

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully!');
    navigate('/');
  };

  return (
    <nav className="navbar navbar-expand-md custom-navbar sticky-top">
      <div className="container-fluid px-3 px-md-5">
        <Link className="navbar-brand" to="/">
          <i className="fa-solid fa-hotel"></i>
          <span>BookMyStay</span>
        </Link>

        <button
          className="navbar-toggler border-0 shadow-none"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarMain"
          aria-controls="navbarMain"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarMain">
          {/* Explore Link */}
          <ul className="navbar-nav me-auto mb-2 mb-md-0 ms-md-3">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                Explore
              </Link>
            </li>
          </ul>

          {/* Search Bar */}
          <div className="d-flex justify-content-center my-2 my-md-0 mx-auto">
            <form className="search-container" onSubmit={handleSearch}>
              <input
                className="form-control search-inp"
                type="search"
                placeholder="Search destinations, villas..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button className="search-btn" type="submit" aria-label="Search">
                <i className="fa-solid fa-magnifying-glass"></i>
              </button>
            </form>
          </div>

          {/* Right Action Links */}
          <div className="navbar-nav ms-auto align-items-md-center gap-2">
            <Link className="nav-link" to="/listings/new">
              <span className="fw-semibold">Rent Home</span>
            </Link>

            {isAuthenticated ? (
              <div className="d-flex align-items-center gap-3 ms-md-2 mt-2 mt-md-0">
                <div className="d-flex align-items-center gap-2">
                  <div
                    className="avatar-circle"
                    style={{ width: '36px', height: '36px', fontSize: '0.9rem' }}
                  >
                    {user?.username?.charAt(0)?.toUpperCase() || 'U'}
                  </div>
                  <span className="fw-semibold text-dark d-none d-lg-inline">
                    {user?.username}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="btn btn-sm btn-outline-danger rounded-pill px-3 py-1 fw-semibold"
                >
                  <i className="fa-solid fa-arrow-right-from-bracket me-1"></i> Logout
                </button>
              </div>
            ) : (
              <div className="d-flex align-items-center gap-2 mt-2 mt-md-0">
                <Link to="/signup" className="nav-link fw-bold">
                  Sign Up
                </Link>
                <Link
                  to="/login"
                  className="btn btn-sm btn-primary-custom rounded-pill px-4 py-1.5"
                >
                  Login
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
