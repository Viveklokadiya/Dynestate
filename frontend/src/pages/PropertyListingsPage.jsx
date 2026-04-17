import { useState } from "react";
import BookingModal from "../components/BookingModal";
import PropertyCard from "../components/PropertyCard";
import PropertyFilters from "../components/PropertyFilters";
import { useProperties } from "../hooks/useProperties";
import { useCreateSiteVisit } from "../hooks/useSiteVisits";

const defaultFilters = { search: "", propertyType: "", listingType: "", location: "", minPrice: "", maxPrice: "" };

export default function PropertyListingsPage() {
  const [filters, setFilters]               = useState(defaultFilters);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [message, setMessage]               = useState({ text: "", type: "" });
  const propertiesQuery   = useProperties(filters);
  const createSiteVisitMutation = useCreateSiteVisit();

  async function handleBooking(payload) {
    try {
      await createSiteVisitMutation.mutateAsync(payload);
      setSelectedProperty(null);
      setMessage({ text: "Site visit requested! Track it under My Site Visits.", type: "success" });
    } catch (err) {
      setMessage({ text: err.message, type: "error" });
    }
  }

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto space-y-5 animate-fade-up">
      {/* Header */}
      <div>
        <p className="eyebrow mb-1">Listings</p>
        <h1 className="font-bold text-2xl text-slate-900">Properties</h1>
        <p className="text-slate-500 text-sm mt-1">Browse available listings and book a site visit.</p>
      </div>

      <PropertyFilters filters={filters} onChange={setFilters} onReset={() => setFilters(defaultFilters)} />

      {message.text && (
        <div className={message.type === "success" ? "alert-success" : "alert-error"}>
          <span className="material-symbols-outlined text-base shrink-0">
            {message.type === "success" ? "check_circle" : "error"}
          </span>
          {message.text}
        </div>
      )}

      {propertiesQuery.isLoading && (
        <div className="card p-12 text-center text-slate-400">
          <span className="material-symbols-outlined text-4xl mb-2 block animate-pulse">apartment</span>
          Loading properties…
        </div>
      )}

      {propertiesQuery.isError && (
        <div className="alert-error">
          <span className="material-symbols-outlined text-base shrink-0">error</span>
          {propertiesQuery.error.message}
        </div>
      )}

      {propertiesQuery.isSuccess && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-slate-900">All Properties</h2>
            <span className="text-sm text-slate-400 font-medium">
              {propertiesQuery.data.length} result{propertiesQuery.data.length !== 1 ? "s" : ""}
            </span>
          </div>

          {propertiesQuery.data.length === 0 ? (
            <div className="card p-12 text-center">
              <span className="material-symbols-outlined text-4xl text-slate-300 mb-2 block">search_off</span>
              <p className="text-slate-500 font-medium">No properties matched your filters.</p>
              <button className="btn-ghost mt-4 text-sm px-4 py-2" onClick={() => setFilters(defaultFilters)}>
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {propertiesQuery.data.map((p) => (
                <PropertyCard key={p.id} property={p} onBook={setSelectedProperty} />
              ))}
            </div>
          )}
        </section>
      )}

      <BookingModal
        property={selectedProperty}
        isOpen={Boolean(selectedProperty)}
        isSubmitting={createSiteVisitMutation.isPending}
        onClose={() => setSelectedProperty(null)}
        onSubmit={handleBooking}
      />
    </div>
  );
}
