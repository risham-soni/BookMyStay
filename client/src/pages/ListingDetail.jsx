import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { listingService, reviewService } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { StarRatingDisplay, StarRatingPicker } from '../components/StarRating';
import toast from 'react-hot-toast';

const ListingDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submittingReview, setSubmittingReview] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const fetchListing = async () => {
    try {
      setLoading(true);
      const data = await listingService.getById(id);
      if (data.success) {
        setListing(data.listing);
      }
    } catch (err) {
      console.error('Error fetching listing:', err);
      toast.error('Listing not found or could not be loaded.');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchListing();
  }, [id]);

  const isOwner =
    user && listing && listing.owner && user._id === (listing.owner._id || listing.owner);

  const handleDeleteListing = async () => {
    if (!window.confirm('Are you sure you want to delete this listing permanently?')) {
      return;
    }
    try {
      setDeleting(true);
      await listingService.delete(id);
      toast.success('Listing deleted successfully!');
      navigate('/');
    } catch (err) {
      console.error('Error deleting listing:', err);
      toast.error(err.response?.data?.message || 'Failed to delete listing.');
      setDeleting(false);
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim()) {
      toast.error('Please enter a comment for your review.');
      return;
    }

    try {
      setSubmittingReview(true);
      const res = await reviewService.create(id, { rating, comment });
      if (res.success) {
        toast.success('Review submitted successfully!');
        setComment('');
        setRating(5);
        fetchListing(); // Refresh reviews
      }
    } catch (err) {
      console.error('Error adding review:', err);
      toast.error(err.response?.data?.message || 'Failed to submit review.');
    } finally {
      setSubmittingReview(false);
    }
  };

  const handleDeleteReview = async (reviewId) => {
    if (!window.confirm('Are you sure you want to remove your review?')) {
      return;
    }

    try {
      await reviewService.delete(id, reviewId);
      toast.success('Review removed!');
      setListing((prev) => ({
        ...prev,
        reviews: prev.reviews.filter((r) => r._id !== reviewId),
      }));
    } catch (err) {
      console.error('Error deleting review:', err);
      toast.error(err.response?.data?.message || 'Failed to delete review.');
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center py-5 my-5">
        <div className="spinner-border text-success" role="status">
          <span className="visually-hidden">Loading details...</span>
        </div>
      </div>
    );
  }

  if (!listing) return null;

  const imageUrl =
    listing.image?.url ||
    'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=60';

  return (
    <div className="container py-4 mb-5">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-10 col-xl-9">
          {/* Header Title */}
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-3">
            <div>
              <h2 className="fw-bold mb-1">{listing.title}</h2>
              <p className="text-muted mb-0">
                <i className="fa-solid fa-location-dot text-danger me-1"></i>
                {listing.location}, {listing.country}
              </p>
            </div>
            {listing.category && (
              <span className="badge bg-light text-dark border px-3 py-2 fs-6 rounded-pill">
                <i className="fa-solid fa-tag text-success me-1"></i> {listing.category}
              </span>
            )}
          </div>

          {/* Hero Image */}
          <div className="show-img-container mb-4">
            <img src={imageUrl} alt={listing.title} className="show-img" />
          </div>

          {/* Listing Overview & Host Panel */}
          <div className="row g-4 mb-4">
            <div className="col-12 col-md-7">
              <div className="d-flex align-items-center gap-3 mb-3">
                <div className="host-badge">
                  <i className="fa-solid fa-shield-halved"></i>
                  Hosted by {listing.owner?.username || 'Verified Host'}
                </div>
              </div>

              <h5 className="fw-bold mb-2">About this place</h5>
              <p className="text-muted" style={{ lineHeight: '1.7', whiteSpace: 'pre-line' }}>
                {listing.description}
              </p>
            </div>

            <div className="col-12 col-md-5">
              <div className="highlight-box">
                <div className="d-flex justify-content-between align-items-baseline mb-3">
                  <div>
                    <span className="fs-3 fw-bold text-dark">
                      &#8377; {listing.price?.toLocaleString('en-IN')}
                    </span>
                    <span className="text-muted"> / night</span>
                  </div>
                  <span className="text-success small fw-semibold">Best Price Guaranteed</span>
                </div>

                <div className="p-3 bg-light rounded-3 mb-3 small">
                  <div className="d-flex justify-content-between mb-1">
                    <span>Standard Rate</span>
                    <span>&#8377; {listing.price?.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="d-flex justify-content-between mb-1 text-muted">
                    <span>Estimated 18% GST</span>
                    <span>&#8377; {Math.round(listing.price * 0.18).toLocaleString('en-IN')}</span>
                  </div>
                  <hr className="my-2" />
                  <div className="d-flex justify-content-between fw-bold">
                    <span>Total per night</span>
                    <span className="text-success">
                      &#8377; {Math.round(listing.price * 1.18).toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                {isOwner ? (
                  <div className="d-flex flex-column gap-2">
                    <h6 className="fw-bold text-muted small text-uppercase">Host Controls</h6>
                    <Link
                      to={`/listings/${id}/edit`}
                      className="btn btn-primary-custom w-100 py-2"
                    >
                      <i className="fa-solid fa-pen-to-square"></i> Edit Listing
                    </Link>
                    <button
                      onClick={handleDeleteListing}
                      disabled={deleting}
                      className="btn btn-outline-danger w-100 py-2 fw-semibold"
                    >
                      <i className="fa-solid fa-trash me-1"></i>
                      {deleting ? 'Deleting...' : 'Delete Listing'}
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => toast.success('Booking requested! Host will contact you shortly.')}
                    className="btn btn-auth mt-2"
                  >
                    Reserve Now <i className="fa-solid fa-arrow-right"></i>
                  </button>
                )}
              </div>
            </div>
          </div>

          <hr className="my-5" />

          {/* Reviews Section */}
          <div className="reviews-container">
            <div className="d-flex align-items-center gap-2 mb-4">
              <i className="fa-solid fa-star text-warning fs-4"></i>
              <h4 className="fw-bold mb-0">
                Guest Reviews ({listing.reviews?.length || 0})
              </h4>
            </div>

            {/* Leave a Review Form */}
            {isAuthenticated ? (
              <div className="card border-0 shadow-sm rounded-4 p-4 mb-5 bg-white">
                <h5 className="fw-bold mb-3">Leave a Review</h5>
                <form onSubmit={handleReviewSubmit}>
                  <div className="mb-3">
                    <label className="form-label fw-semibold text-muted small">
                      How was your overall experience?
                    </label>
                    <StarRatingPicker rating={rating} onChange={setRating} />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold text-muted small" htmlFor="reviewComment">
                      Your Comments
                    </label>
                    <textarea
                      id="reviewComment"
                      rows="3"
                      className="form-control modern-input"
                      placeholder="Share details of your own experience at this place..."
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      required
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={submittingReview}
                    className="btn btn-primary-custom px-4 rounded-pill"
                  >
                    {submittingReview ? 'Submitting...' : 'Submit Review'}
                  </button>
                </form>
              </div>
            ) : (
              <div className="alert alert-light border text-center p-4 rounded-4 mb-4">
                <p className="mb-2 text-muted">Want to leave a review for this property?</p>
                <Link to="/login" className="btn btn-sm btn-primary-custom rounded-pill px-4">
                  Log in to leave a review
                </Link>
              </div>
            )}

            {/* Review Cards Grid */}
            {listing.reviews && listing.reviews.length > 0 ? (
              <div className="row g-3">
                {listing.reviews.map((rev) => {
                  const isAuthor =
                    user && rev.author && user._id === (rev.author._id || rev.author);

                  return (
                    <div key={rev._id} className="col-12 col-md-6">
                      <div className="review-card h-100 d-flex flex-column justify-content-between">
                        <div>
                          <div className="d-flex align-items-center justify-content-between mb-2">
                            <div className="d-flex align-items-center gap-2">
                              <div
                                className="avatar-circle"
                                style={{ width: '38px', height: '38px', fontSize: '0.9rem' }}
                              >
                                {rev.author?.username?.charAt(0)?.toUpperCase() || 'G'}
                              </div>
                              <div>
                                <span className="fw-bold text-dark d-block">
                                  @{rev.author?.username || 'Anonymous'}
                                </span>
                                <StarRatingDisplay rating={rev.rating} size="0.85rem" />
                              </div>
                            </div>
                            {rev.createdAt && (
                              <span className="text-muted small">
                                {new Date(rev.createdAt).toLocaleDateString()}
                              </span>
                            )}
                          </div>

                          <p className="text-muted mb-0 mt-2" style={{ lineHeight: '1.5' }}>
                            {rev.comment}
                          </p>
                        </div>

                        {isAuthor && (
                          <div className="text-end mt-3 pt-2 border-top">
                            <button
                              onClick={() => handleDeleteReview(rev._id)}
                              className="btn btn-sm btn-link text-danger text-decoration-none p-0 fw-semibold"
                            >
                              <i className="fa-solid fa-trash-can me-1"></i> Delete Review
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-5 bg-white border rounded-4">
                <i className="fa-regular fa-comment-dots text-muted fs-1 mb-2"></i>
                <h6 className="fw-bold text-muted">No reviews yet</h6>
                <p className="text-muted small mb-0">
                  Be the first to share your thoughts about this place!
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListingDetail;
