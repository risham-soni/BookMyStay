import React, { useState } from 'react';

export const StarRatingDisplay = ({ rating = 5, size = '1rem' }) => {
  return (
    <div className="star-display" style={{ fontSize: size }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <i
          key={star}
          className={
            star <= rating
              ? 'fa-solid fa-star text-warning'
              : 'fa-regular fa-star text-muted'
          }
        ></i>
      ))}
    </div>
  );
};

export const StarRatingPicker = ({ rating, onChange }) => {
  const [hoveredRating, setHoveredRating] = useState(0);

  return (
    <div className="star-rating-picker" onMouseLeave={() => setHoveredRating(0)}>
      {[1, 2, 3, 4, 5].map((star) => {
        const isFilled = (hoveredRating || rating) >= star;
        return (
          <i
            key={star}
            className={`fa-star ${isFilled ? 'fa-solid selected' : 'fa-regular'}`}
            onMouseEnter={() => setHoveredRating(star)}
            onClick={() => onChange(star)}
            role="button"
            aria-label={`${star} star`}
          ></i>
        );
      })}
      <span className="ms-2 small text-muted align-self-center fw-semibold">
        ({hoveredRating || rating} / 5)
      </span>
    </div>
  );
};

export default StarRatingPicker;
