import React from 'react';

const categories = [
  { label: 'Trending', icon: 'fa-fire' },
  { label: 'Rooms', icon: 'fa-bed' },
  { label: 'Iconic cities', icon: 'fa-mountain-city' },
  { label: 'Mountains', icon: 'fa-mountain' },
  { label: 'Castles', icon: 'fa-brands fa-fort-awesome' },
  { label: 'Amazing pools', icon: 'fa-person-swimming' },
  { label: 'Camping', icon: 'fa-campground' },
  { label: 'Farms', icon: 'fa-tractor' },
  { label: 'Arctic', icon: 'fa-regular fa-snowflake' },
];

const CategoriesBar = ({ selectedCategory, onSelectCategory, showTaxes, onToggleTaxes }) => {
  return (
    <div className="d-flex flex-column flex-lg-row align-items-lg-center justify-content-between my-3 gap-3 border-bottom pb-2">
      {/* Category List */}
      <div className="filters-bar">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat.label;
          return (
            <div
              key={cat.label}
              className={`filter-item ${isActive ? 'active' : ''}`}
              onClick={() => onSelectCategory(isActive ? 'All' : cat.label)}
            >
              <div>
                <i className={cat.icon.startsWith('fa-brands') || cat.icon.startsWith('fa-regular') ? cat.icon : `fa-solid ${cat.icon}`}></i>
              </div>
              <span>{cat.label}</span>
            </div>
          );
        })}
      </div>

      {/* Tax Switch Toggle */}
      <div className="tax-toggle-card my-2 my-lg-0">
        <div className="form-check form-switch d-flex align-items-center gap-2 m-0">
          <input
            className="form-check-input mt-0"
            type="checkbox"
            role="switch"
            id="taxSwitchCheck"
            checked={showTaxes}
            onChange={(e) => onToggleTaxes(e.target.checked)}
            style={{ cursor: 'pointer', width: '2.5rem', height: '1.25rem' }}
          />
          <label
            className="form-check-label fw-semibold text-dark small user-select-none mb-0"
            htmlFor="taxSwitchCheck"
            style={{ cursor: 'pointer' }}
          >
            Display total after taxes (+18% GST)
          </label>
        </div>
      </div>
    </div>
  );
};

export default CategoriesBar;
