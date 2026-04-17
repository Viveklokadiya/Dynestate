export default function PropertyFilters({ filters, onChange, onReset }) {
  function updateField(event) {
    onChange({
      ...filters,
      [event.target.name]: event.target.value
    });
  }

  const inputCls =
    "w-full bg-surface-container-low border border-outline-variant rounded-lg px-3 py-2.5 text-on-surface text-sm focus:outline-none focus:ring-2 focus:ring-primary/20";
  const labelCls = "text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-1.5 block";

  return (
    <section className="bg-white rounded-xl border border-outline-variant/30 p-6 mb-2">
      <div className="mb-5">
        <p className="text-xs font-bold tracking-widest uppercase text-secondary mb-1">Find a match</p>
        <h2 className="text-xl font-bold text-primary font-headline">Property Search</h2>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        <div className="lg:col-span-2">
          <label className={labelCls}>Search</label>
          <input
            name="search"
            type="text"
            placeholder="Name or keyword"
            value={filters.search}
            onChange={updateField}
            className={inputCls}
          />
        </div>

        <div>
          <label className={labelCls}>Property Type</label>
          <input
            name="propertyType"
            type="text"
            placeholder="Apartment, villa…"
            value={filters.propertyType}
            onChange={updateField}
            className={inputCls}
          />
        </div>

        <div>
          <label className={labelCls}>Listing Type</label>
          <select name="listingType" value={filters.listingType} onChange={updateField} className={inputCls}>
            <option value="">All</option>
            <option value="Sale">Sale</option>
            <option value="Rent">Rent</option>
          </select>
        </div>

        <div>
          <label className={labelCls}>Location</label>
          <input
            name="location"
            type="text"
            placeholder="City or area"
            value={filters.location}
            onChange={updateField}
            className={inputCls}
          />
        </div>

        <div>
          <label className={labelCls}>Price Range</label>
          <div className="flex gap-1">
            <input
              name="minPrice"
              type="number"
              min="0"
              placeholder="Min"
              value={filters.minPrice}
              onChange={updateField}
              className={inputCls}
            />
            <input
              name="maxPrice"
              type="number"
              min="0"
              placeholder="Max"
              value={filters.maxPrice}
              onChange={updateField}
              className={inputCls}
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end mt-4">
        <button
          className="border border-outline-variant rounded-lg px-5 py-2 text-sm font-bold text-on-surface hover:bg-surface-container transition-colors"
          type="button"
          onClick={onReset}
        >
          Clear Filters
        </button>
      </div>
    </section>
  );
}
