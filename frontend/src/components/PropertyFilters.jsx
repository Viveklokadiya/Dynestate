export default function PropertyFilters({ filters, onChange, onReset }) {
  function update(e) {
    onChange({ ...filters, [e.target.name]: e.target.value });
  }

  const hasActive = Object.values(filters).some(Boolean);

  return (
    <section className="card p-5 mb-2">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="eyebrow mb-0.5">Filter</p>
          <h2 className="font-semibold text-slate-900 text-base">Search Properties</h2>
        </div>
        {hasActive && (
          <button type="button" onClick={onReset}
            className="text-xs font-semibold text-rose-500 hover:text-rose-600 flex items-center gap-1 transition-colors">
            <span className="material-symbols-outlined" style={{ fontSize: 14 }}>close</span>
            Clear all
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <div className="lg:col-span-2">
          <label className="block text-xs font-semibold text-slate-500 mb-1.5">Search</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400" style={{ fontSize: 15 }}>search</span>
            <input name="search" type="text" placeholder="Name or keyword"
              value={filters.search} onChange={update} className="input-field pl-9" />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-500 mb-1.5">Property Type</label>
          <input name="propertyType" type="text" placeholder="Apartment, villa…"
            value={filters.propertyType} onChange={update} className="input-field" />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-500 mb-1.5">Listing Type</label>
          <select name="listingType" value={filters.listingType} onChange={update} className="input-field">
            <option value="">All types</option>
            <option value="Sale">For Sale</option>
            <option value="Rent">For Rent</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-500 mb-1.5">Location</label>
          <input name="location" type="text" placeholder="City or area"
            value={filters.location} onChange={update} className="input-field" />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-500 mb-1.5">Price Range</label>
          <div className="flex gap-1">
            <input name="minPrice" type="number" min="0" placeholder="Min"
              value={filters.minPrice} onChange={update} className="input-field" />
            <input name="maxPrice" type="number" min="0" placeholder="Max"
              value={filters.maxPrice} onChange={update} className="input-field" />
          </div>
        </div>
      </div>
    </section>
  );
}
