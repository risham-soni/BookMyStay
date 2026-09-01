import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="container text-center py-5 my-5">
      <div className="py-5">
        <i className="fa-solid fa-map-location-dot text-success" style={{ fontSize: '4rem' }}></i>
        <h1 className="display-4 fw-bold mt-4">404 - Page Not Found</h1>
        <p className="text-muted fs-5 mb-4">
          Oops! The page or stay you are looking for doesn&apos;t seem to exist.
        </p>
        <Link to="/" className="btn btn-primary-custom rounded-pill px-4 py-2">
          <i className="fa-solid fa-house me-1"></i> Back to Homepage
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
