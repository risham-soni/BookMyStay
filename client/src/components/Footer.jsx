import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="custom-footer">
      <div className="container text-center">
        <div className="mb-3">
          <a href="#" className="footer-social-icon" aria-label="Facebook">
            <i className="fa-brands fa-square-facebook"></i>
          </a>
          <a href="#" className="footer-social-icon" aria-label="Instagram">
            <i className="fa-brands fa-square-instagram"></i>
          </a>
          <a href="#" className="footer-social-icon" aria-label="LinkedIn">
            <i className="fa-brands fa-linkedin"></i>
          </a>
          <a href="#" className="footer-social-icon" aria-label="Twitter">
            <i className="fa-brands fa-square-x-twitter"></i>
          </a>
        </div>

        <div className="mb-2">
          <span className="fw-semibold text-dark">
            &copy; {new Date().getFullYear()} BookMyStay Private Limited. All rights reserved.
          </span>
        </div>

        <div className="d-flex justify-content-center gap-3 text-muted small">
          <Link to="/" className="text-decoration-none text-muted">
            Privacy
          </Link>
          <span>&middot;</span>
          <Link to="/" className="text-decoration-none text-muted">
            Terms
          </Link>
          <span>&middot;</span>
          <Link to="/" className="text-decoration-none text-muted">
            Company Details
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
