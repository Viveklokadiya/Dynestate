import { useState } from "react";
import BookingModal from "../components/BookingModal";
import PropertyCard from "../components/PropertyCard";
import PropertyFilters from "../components/PropertyFilters";
import { useProperties } from "../hooks/useProperties";
import { useCreateSiteVisit } from "../hooks/useSiteVisits";

const defaultFilters = {
  search: "",
  propertyType: "",
  listingType: "",
  location: "",
  minPrice: "",
  maxPrice: ""
};

export default function PropertyListingsPage() {
  const [filters, setFilters] = useState(defaultFilters);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [message, setMessage] = useState({ text: "", type: "" });
  const propertiesQuery = useProperties(filters);
  const createSiteVisitMutation = useCreateSiteVisit();

  async function handleBooking(payload) {
    try {
      await createSiteVisitMutation.mutateAsync(payload);
      setSelectedProperty(null);
      setMessage({
        text: "Site visit requested successfully. Track it under My Site Visits.",
        type: "success"
      });
    } catch (error) {
      setMessage({ text: error.message, type: "error" });
    }
  }

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-bold tracking-widest uppercase text-secondary mb-1">Marketplace</p>
          <h1 className="text-3xl font-extrabold text-primary font-headline">Property Listings</h1>
        </div>
      </div>

      {/* Filters */}
      <PropertyFilters
        filters={filters}
        onChange={setFilters}
        onReset={() => setFilters(defaultFilters)}
      />

      {/* Flash message */}
      {message.text ? (
        <div
          className={`flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-medium ${
            message.type === "success"
              ? "bg-secondary/10 text-secondary"
              : "bg-error-container text-on-error-container"
          }`}
        >
          <span className="material-symbols-outlined text-base shrink-0">
            {message.type === "success" ? "check_circle" : "error"}
          </span>
          {message.text}
        </div>
      ) : null}

      {/* Loading */}
      {propertiesQuery.isLoading ? (
        <div className="bg-white rounded-xl border border-outline-variant/30 p-12 text-center text-on-surface-variant">
          <span className="material-symbols-outlined text-4xl mb-3 block animate-pulse">apartment</span>
          Loading available properties…
        </div>
      ) : null}

      {/* Error */}
      {propertiesQuery.isError ? (
        <div className="flex items-center gap-2 bg-error-container text-on-error-container rounded-xl px-5 py-4 text-sm font-medium">
          <span className="material-symbols-outlined text-base shrink-0">error</span>
          {propertiesQuery.error.message}
        </div>
      ) : null}

      {/* Results */}
      {propertiesQuery.isSuccess ? (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold tracking-widest uppercase text-secondary mb-0.5">Available now</p>
              <h2 className="text-xl font-bold text-on-surface font-headline">All Properties</h2>
            </div>
            <span className="text-sm text-on-surface-variant font-medium">
              {propertiesQuery.data.length} result{propertiesQuery.data.length !== 1 ? "s" : ""}
            </span>
          </div>

          {propertiesQuery.data.length === 0 ? (
            <div className="bg-white rounded-xl border border-outline-variant/30 p-12 text-center">
              <span className="material-symbols-outlined text-4xl text-on-surface-variant/40 mb-3 block">
                search_off
              </span>
              <p className="text-on-surface-variant font-medium">No properties matched your filters.</p>
              <button
                className="mt-4 text-sm font-bold text-primary hover:underline underline-offset-4"
                type="button"
                onClick={() => setFilters(defaultFilters)}
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {propertiesQuery.data.map((property) => (
                <PropertyCard key={property.id} property={property} onBook={setSelectedProperty} />
              ))}
            </div>
          )}
        </section>
      ) : null}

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

