import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Signup = () => {
  const navigate = useNavigate();
  const { signup } = useAuth();

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username || !email || !password) {
      toast.error('Please fill out all registration fields.');
      return;
    }

    if (password.length < 6) {
      toast.error('Password must be at least 6 characters long.');
      return;
    }

    try {
      setSubmitting(true);
      const res = await signup(username, email, password);
      toast.success(res.message || 'Welcome to BookMyStay!');
      navigate('/');
    } catch (err) {
      console.error('Signup error:', err);
      toast.error(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="glass-card">
        <div className="text-center mb-4">
          <div className="avatar-circle mx-auto mb-3" style={{ width: '56px', height: '56px' }}>
            <i className="fa-solid fa-user-plus fs-4"></i>
          </div>
          <h2 className="fw-bold text-dark mb-1">Create Account</h2>
          <p className="text-muted small">Join thousands of travelers exploring top stays</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="modern-label" htmlFor="signupUsername">
              Username
            </label>
            <div className="input-group">
              <span className="input-group-text bg-white border-end-0">
                <i className="fa-solid fa-user text-muted"></i>
              </span>
              <input
                id="signupUsername"
                type="text"
                className="form-control modern-input border-start-0"
                placeholder="Choose a username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="mb-3">
            <label className="modern-label" htmlFor="signupEmail">
              Email Address
            </label>
            <div className="input-group">
              <span className="input-group-text bg-white border-end-0">
                <i className="fa-solid fa-envelope text-muted"></i>
              </span>
              <input
                id="signupEmail"
                type="email"
                className="form-control modern-input border-start-0"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="modern-label" htmlFor="signupPassword">
              Password
            </label>
            <div className="input-group">
              <span className="input-group-text bg-white border-end-0">
                <i className="fa-solid fa-lock text-muted"></i>
              </span>
              <input
                id="signupPassword"
                type="password"
                className="form-control modern-input border-start-0"
                placeholder="Create a strong password (min 6 chars)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="btn btn-auth"
          >
            {submitting ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                Creating account...
              </>
            ) : (
              <>
                Sign Up <i className="fa-solid fa-user-check ms-1"></i>
              </>
            )}
          </button>
        </form>

        <div className="text-center mt-4">
          <p className="text-muted small mb-0">
            Already have an account?{' '}
            <Link to="/login" className="text-success fw-bold text-decoration-none">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
