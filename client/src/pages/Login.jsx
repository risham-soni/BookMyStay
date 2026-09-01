import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const from = location.state?.from?.pathname || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username || !password) {
      toast.error('Please provide both username and password.');
      return;
    }

    try {
      setSubmitting(true);
      const res = await login(username, password);
      toast.success(res.message || 'Logged in successfully!');
      navigate(from, { replace: true });
    } catch (err) {
      console.error('Login error:', err);
      toast.error(err.response?.data?.message || 'Invalid username or password.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="glass-card">
        <div className="text-center mb-4">
          <div className="avatar-circle mx-auto mb-3" style={{ width: '56px', height: '56px' }}>
            <i className="fa-solid fa-hotel fs-4"></i>
          </div>
          <h2 className="fw-bold text-dark mb-1">Welcome Back</h2>
          <p className="text-muted small">Sign in to manage your stays and bookings</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="modern-label" htmlFor="loginUsername">
              Username
            </label>
            <div className="input-group">
              <span className="input-group-text bg-white border-end-0">
                <i className="fa-solid fa-user text-muted"></i>
              </span>
              <input
                id="loginUsername"
                type="text"
                className="form-control modern-input border-start-0"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="modern-label" htmlFor="loginPassword">
              Password
            </label>
            <div className="input-group">
              <span className="input-group-text bg-white border-end-0">
                <i className="fa-solid fa-lock text-muted"></i>
              </span>
              <input
                id="loginPassword"
                type="password"
                className="form-control modern-input border-start-0"
                placeholder="Enter your password"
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
                Logging in...
              </>
            ) : (
              <>
                Login <i className="fa-solid fa-arrow-right-to-bracket ms-1"></i>
              </>
            )}
          </button>
        </form>

        <div className="text-center mt-4">
          <p className="text-muted small mb-0">
            Don&apos;t have an account?{' '}
            <Link to="/signup" className="text-success fw-bold text-decoration-none">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
