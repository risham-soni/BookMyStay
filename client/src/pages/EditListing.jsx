import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { listingService } from '../services/api';
import toast from 'react-hot-toast';

const CATEGORIES = [
  'Trending',
  'Rooms',
  'Iconic cities',
  'Mountains',
  'Castles',
  'Amazing pools',
  'Camping',
  'Farms',
  'Arctic',
];

const EditListing = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    country: '',
    location: '',
    category: 'Trending',
    imageUrl: '',
  });

  const [originalImageUrl, setOriginalImageUrl] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [imageMode, setImageMode] = useState('file');

  useEffect(() => {
    const loadListing = async () => {
      try {
        setLoading(true);
        const data = await listingService.getById(id);
        if (data.success && data.listing) {
          const l = data.listing;
          setFormData({
            title: l.title || '',
            description: l.description || '',
            price: l.price || '',
            country: l.country || '',
            location: l.location || '',
            category: l.category || 'Trending',
            imageUrl: l.image?.url || '',
          });
          setOriginalImageUrl(l.image?.url || '');
        }
      } catch (err) {
        console.error('Error loading listing:', err);
        toast.error('Listing could not be loaded.');
        navigate('/');
      } finally {
        setLoading(false);
      }
    };

    loadListing();
  }, [id, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setImageFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);
      let payload;

      if (imageMode === 'file' && imageFile) {
        payload = new FormData();
        payload.append('listing[title]', formData.title);
        payload.append('listing[description]', formData.description);
        payload.append('listing[price]', formData.price);
        payload.append('listing[location]', formData.location);
        payload.append('listing[country]', formData.country);
        payload.append('listing[category]', formData.category);
        payload.append('image', imageFile);
      } else {
        payload = {
          listing: {
            title: formData.title,
            description: formData.description,
            price: Number(formData.price),
            location: formData.location,
            country: formData.country,
            category: formData.category,
            ...(formData.imageUrl ? { image: formData.imageUrl } : {}),
          },
        };
      }

      const res = await listingService.update(id, payload);
      if (res.success) {
        toast.success('Listing updated successfully!');
        navigate(`/listings/${id}`);
      }
    } catch (err) {
      console.error('Error updating listing:', err);
      toast.error(err.response?.data?.message || 'Failed to update listing.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center py-5 my-5">
        <div className="spinner-border text-success" role="status">
          <span className="visually-hidden">Loading listing details...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-container my-4">
      <div className="glass-card glass-card-wide">
        <div className="d-flex align-items-center justify-content-between mb-4">
          <div>
            <h3 className="fw-bold mb-1 text-dark">Edit Your Listing</h3>
            <p className="text-muted small mb-0">Update information and images for your property.</p>
          </div>
          <div className="avatar-circle" style={{ width: '48px', height: '48px' }}>
            <i className="fa-solid fa-pen-to-square fs-5"></i>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Title */}
          <div className="mb-3">
            <label className="modern-label" htmlFor="title">
              Listing Title *
            </label>
            <input
              id="title"
              name="title"
              type="text"
              className="form-control modern-input"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          {/* Description */}
          <div className="mb-3">
            <label className="modern-label" htmlFor="description">
              Description *
            </label>
            <textarea
              id="description"
              name="description"
              rows="4"
              className="form-control modern-input"
              value={formData.description}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          {/* Category */}
          <div className="mb-3">
            <label className="modern-label" htmlFor="category">
              Property Category
            </label>
            <select
              id="category"
              name="category"
              className="form-select modern-input"
              value={formData.category}
              onChange={handleChange}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Current Image Preview */}
          {originalImageUrl && (
            <div className="mb-3">
              <label className="modern-label">Current Image</label>
              <div className="d-flex align-items-center gap-3">
                <img
                  src={originalImageUrl}
                  alt="Original"
                  className="rounded-3 shadow-sm"
                  style={{ width: '120px', height: '80px', objectFit: 'cover' }}
                />
                <span className="text-muted small">
                  Upload a new photo below if you wish to replace this image.
                </span>
              </div>
            </div>
          )}

          {/* New Image Upload */}
          <div className="mb-3">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <label className="modern-label mb-0">Replace Photo (Optional)</label>
              <div className="btn-group btn-group-sm">
                <button
                  type="button"
                  className={`btn ${imageMode === 'file' ? 'btn-success' : 'btn-outline-secondary'}`}
                  onClick={() => setImageMode('file')}
                >
                  Upload File
                </button>
                <button
                  type="button"
                  className={`btn ${imageMode === 'url' ? 'btn-success' : 'btn-outline-secondary'}`}
                  onClick={() => setImageMode('url')}
                >
                  Image URL
                </button>
              </div>
            </div>

            {imageMode === 'file' ? (
              <input
                type="file"
                accept="image/*"
                className="form-control modern-input"
                onChange={handleFileChange}
              />
            ) : (
              <input
                name="imageUrl"
                type="url"
                className="form-control modern-input"
                placeholder="https://..."
                value={formData.imageUrl}
                onChange={handleChange}
              />
            )}
          </div>

          {/* Price, Country, Location */}
          <div className="row g-3">
            <div className="col-12 col-md-4">
              <label className="modern-label" htmlFor="price">
                Price (INR / Night) *
              </label>
              <div className="input-group">
                <span className="input-group-text bg-white border-end-0">&#8377;</span>
                <input
                  id="price"
                  name="price"
                  type="number"
                  min="0"
                  className="form-control modern-input border-start-0"
                  value={formData.price}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="col-12 col-md-4">
              <label className="modern-label" htmlFor="location">
                City / Location *
              </label>
              <input
                id="location"
                name="location"
                type="text"
                className="form-control modern-input"
                value={formData.location}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-12 col-md-4">
              <label className="modern-label" htmlFor="country">
                Country *
              </label>
              <input
                id="country"
                name="country"
                type="text"
                className="form-control modern-input"
                value={formData.country}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="d-flex gap-3 mt-4">
            <button
              type="button"
              onClick={() => navigate(`/listings/${id}`)}
              className="btn btn-outline-secondary w-50 py-3 rounded-3 fw-bold"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="btn btn-auth w-50 m-0 py-3"
            >
              {submitting ? 'Saving Changes...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditListing;
