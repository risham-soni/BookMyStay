import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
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

const NewListing = () => {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    country: 'India',
    location: '',
    category: 'Trending',
    imageUrl: '',
  });

  const [imageFile, setImageFile] = useState(null);
  const [imageMode, setImageMode] = useState('file'); // 'file' or 'url'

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

    if (!formData.title || !formData.description || !formData.price || !formData.location || !formData.country) {
      toast.error('Please fill in all required fields.');
      return;
    }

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
            image: formData.imageUrl || 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=60',
          },
        };
      }

      const res = await listingService.create(payload);
      if (res.success) {
        toast.success('Listing published successfully!');
        navigate(`/listings/${res.listing._id}`);
      }
    } catch (err) {
      console.error('Error creating listing:', err);
      toast.error(err.response?.data?.message || 'Failed to create listing.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-container my-4">
      <div className="glass-card glass-card-wide">
        <div className="d-flex align-items-center justify-content-between mb-4">
          <div>
            <h3 className="fw-bold mb-1 text-dark">Host Your Place</h3>
            <p className="text-muted small mb-0">Fill in the details below to publish your stay.</p>
          </div>
          <div className="avatar-circle" style={{ width: '48px', height: '48px' }}>
            <i className="fa-solid fa-house-user fs-5"></i>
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
              placeholder="e.g. Cozy Sunset Beach Villa"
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
              placeholder="Describe what makes your place special, amenities, surroundings..."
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

          {/* Image Mode Switch */}
          <div className="mb-3">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <label className="modern-label mb-0">Property Image</label>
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
                  Direct URL
                </button>
              </div>
            </div>

            {imageMode === 'file' ? (
              <div>
                <input
                  type="file"
                  accept="image/*"
                  className="form-control modern-input"
                  onChange={handleFileChange}
                />
                <small className="text-muted">Upload high resolution photos of your stay.</small>
              </div>
            ) : (
              <input
                name="imageUrl"
                type="url"
                className="form-control modern-input"
                placeholder="https://images.unsplash.com/photo-..."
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
                  placeholder="2500"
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
                placeholder="e.g. Jaipur, Rajasthan"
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
                placeholder="e.g. India"
                value={formData.country}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="btn btn-auth mt-4 py-3"
          >
            {submitting ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                Publishing Listing...
              </>
            ) : (
              <>
                <i className="fa-solid fa-plus"></i> Create Listing
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default NewListing;
