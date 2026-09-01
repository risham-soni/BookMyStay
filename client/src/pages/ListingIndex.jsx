import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { listingService } from '../services/api';
import CategoriesBar from '../components/CategoriesBar';
import ListingCard from '../components/ListingCard';
import toast from 'react-hot-toast';

const ListingIndex = () => {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showTaxes, setShowTaxes] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();

  const currentCategory = searchParams.get('category') || 'All';
  const searchQuery = searchParams.get('q') || '';

  const fetchListings = async () => {
    try {
      setLoading(true);
      const params = {};
      if (currentCategory && currentCategory !== 'All') {
        params.category = currentCategory;
      }
      if (searchQuery && searchQuery.trim() !== '') {
        params.q = searchQuery.trim();
      }

      const data = await listingService.getAll(params);
      if (data.success) {
        setListings(data.listings || []);
      }
    } catch (err) {
      console.error('Error loading listings:', err);
      toast.error('Failed to load listings. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchListings();
  }, [currentCategory, searchQuery]);

  const handleCategorySelect = (category) => {
    const newParams = new URLSearchParams(searchParams);
    if (category === 'All' || category === currentCategory) {
      newParams.delete('category');
    } else {
      newParams.set('category', category);
    }
    setSearchParams(newParams);
  };

  const handleClearFilters = () => {
    setSearchParams({});
  };

  return (
    <div className="container-fluid px-3 px-md-5 my-4">
      {/* Category Bar with GST Toggle */}
      <CategoriesBar
        selectedCategory={currentCategory}
        onSelectCategory={handleCategorySelect}
        showTaxes={showTaxes}
        onToggleTaxes={setShowTaxes}
      />

      {/* Search / Category active indicator banner */}
      {(searchQuery || currentCategory !== 'All') && (
        <div className="d-flex align-items-center justify-content-between my-3 p-3 bg-white rounded-3 border">
          <div className="d-flex align-items-center gap-2">
            <i className="fa-solid fa-filter text-success"></i>
            <span>
              Showing results for{' '}
              {searchQuery && (
                <strong>
                  &ldquo;{searchQuery}&rdquo;{' '}
                </strong>
              )}
              {currentCategory !== 'All' && (
                <span className="badge bg-success ms-1">{currentCategory}</span>
              )}
            </span>
          </div>
          <button
            onClick={handleClearFilters}
            className="btn btn-sm btn-outline-secondary rounded-pill px-3"
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* Content Area */}
      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-success" role="status">
            <span className="visually-hidden">Loading listings...</span>
          </div>
          <p className="text-muted mt-3">Discovering extraordinary places to stay...</p>
        </div>
      ) : listings.length === 0 ? (
        <div className="text-center py-5 my-4 bg-white rounded-4 border p-5">
          <i className="fa-solid fa-house-chimney-crack text-muted fs-1 mb-3"></i>
          <h4 className="fw-bold">No places found</h4>
          <p className="text-muted">
            Try adjusting your search criteria or explore other categories.
          </p>
          <button
            onClick={handleClearFilters}
            className="btn btn-primary-custom rounded-pill mt-2"
          >
            Show All Listings
          </button>
        </div>
      ) : (
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4 mt-1">
          {listings.map((listing) => (
            <ListingCard
              key={listing._id}
              listing={listing}
              showTaxes={showTaxes}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ListingIndex;
