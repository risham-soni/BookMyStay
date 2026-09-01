import React from 'react';
import { Link } from 'react-router-dom';

const ListingCard = ({ listing, showTaxes }) => {
  const imageUrl =
    listing.image?.url ||
    'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=60';

  const basePrice = listing.price || 0;
  const totalPrice = showTaxes ? Math.round(basePrice * 1.18) : basePrice;

  return (
    <div className="col">
      <Link to={`/listings/${listing._id}`} className="text-decoration-none text-reset">
        <div className="listing-card">
          <div className="card-img-wrapper">
            <img
              src={imageUrl}
              className="card-img-top"
              alt={listing.title}
              loading="lazy"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src =
                  'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=60';
              }}
            />
            {listing.category && (
              <span className="card-category-badge">{listing.category}</span>
            )}
          </div>

          <div className="card-body">
            <h6 className="card-title" title={listing.title}>
              {listing.title}
            </h6>
            <span className="card-subtitle">
              {listing.location}, {listing.country}
            </span>
            <div className="d-flex align-items-baseline gap-2 mt-1">
              <span className="card-price">
                &#8377; {totalPrice.toLocaleString('en-IN')}{' '}
                <span className="text-muted fw-normal small">/ night</span>
              </span>
              {showTaxes && <span className="tax-badge">(includes 18% GST)</span>}
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ListingCard;
