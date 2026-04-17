import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import BookingModal from "../components/BookingModal";
import { useProperty } from "../hooks/useProperties";
import { useCreateSiteVisit } from "../hooks/useSiteVisits";
import { formatCurrency } from "../services/formatters";

export default function PropertyDetailsPage() {
  const { id } = useParams();
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });
  const propertyQuery = useProperty(id);
  const createSiteVisitMutation = useCreateSiteVisit();

  async function handleBooking(payload) {
    try {
      await createSiteVisitMutation.mutateAsync(payload);
      setIsBookingOpen(false);
      setMessage({ text: "Site visit requested successfully.", type: "success" });
    } catch (err) {
      setMessage({ text: err.message, type: "error" });
    }
  }

  if (propertyQuery.isLoading) {
    return (
      <div className="p-8 max-w-4xl mx-auto">
        <div className="card p-12 text-center text-slate-400">
          <span className="material-symbols-outlined text-4xl mb-2 block animate-pulse">apartment</span>
          Loading property details…
        </div>
      </div>
    );
  }

  if (propertyQuery.isError) {
    return (
      <div className="p-8 max-w-4xl mx-auto">
        <div className="alert-error">
          <span className="material-symbols-outlined text-base shrink-0">error</span>
          {propertyQuery.error.message}
        </div>
      </div>
    );
  }

  const property = propertyQuery.data;

  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto space-y-5 animate-fade-up">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-slate-400">
        <Link to="/properties" className="hover:text-teal-600 transition-colors font-medium">Properties</Link>
        <span className="material-symbols-outlined text-sm">chevron_right</span>
        <span className="text-slate-700 font-semibold truncate">{property.name}</span>
      </div>

      {/* Flash */}
      {message.text && (
        <div className={message.type === "success" ? "alert-success" : "alert-error"}>
          <span className="material-symbols-outlined text-base shrink-0">
            {message.type === "success" ? "check_circle" : "error"}
          </span>
          {message.text}
        </div>
      )}

      {/* Hero */}
      <div className="card overflow-hidden">
        <div className="h-48 bg-gradient-to-br from-teal-50 to-sky-50 flex items-center justify-center relative">
          <span className="material-symbols-outlined text-teal-200" style={{ fontSize: 80 }}>apartment</span>
          <div className="absolute top-4 left-4 flex gap-2">
            {property.listingType && <span className="badge badge-teal">{property.listingType}</span>}
            {property.status && <span className="badge badge-sky">{property.status}</span>}
          </div>
        </div>
        <div className="p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="eyebrow mb-1">{property.propertyType || "Property"}</p>
            <h1 className="font-bold text-2xl text-slate-900 leading-tight">{property.name}</h1>
            {property.location && (
              <p className="flex items-center gap-1 text-sm text-slate-400 mt-1.5">
                <span className="material-symbols-outlined" style={{ fontSize: 15 }}>location_on</span>
                {property.location}
              </p>
            )}
          </div>
          <div className="text-left sm:text-right shrink-0">
            <p className="text-xs text-slate-400 mb-0.5">{property.isRent ? "Rent / Month" : "Listed Price"}</p>
            <p className="text-2xl font-extrabold text-teal-600">
              {formatCurrency(property.price)}
              {property.isRent && <span className="text-lg font-semibold text-slate-400">/mo</span>}
            </p>
          </div>
        </div>
      </div>

      {/* Details + CTA */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 card p-6">
          <p className="eyebrow mb-3">Details</p>
          <h2 className="font-semibold text-slate-900 mb-5">Property Snapshot</h2>
          <dl className="grid grid-cols-2 gap-x-8 gap-y-4">
            {[
              ["Property Type",   property.propertyType || "—"],
              ["Listing Type",    property.listingType  || "—"],
              ["Area / Size",     property.area         || "—"],
              ["Assigned Agent",  property.assignedAgentName || "Not yet assigned"],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">{label}</dt>
                <dd className="text-sm font-semibold text-slate-800">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="card p-6 flex flex-col justify-between">
          <div>
            <p className="eyebrow mb-1">Schedule</p>
            <h2 className="font-semibold text-slate-900 mb-2">Book a Site Visit</h2>
            <p className="text-sm text-slate-500 leading-relaxed mb-5">
              Schedule an exclusive visit with one of our senior property consultants.
            </p>
          </div>
          <div className="space-y-2">
            <button
              className="btn-primary w-full py-3 gap-2"
              onClick={() => setIsBookingOpen(true)}
            >
              <span className="material-symbols-outlined" style={{ fontSize: 17 }}>calendar_add_on</span>
              Book Site Visit
            </button>
            <Link
              to="/properties"
              className="btn-ghost w-full py-3 text-center text-sm font-semibold"
            >
              Back to Listings
            </Link>
          </div>
        </div>
      </div>

      <BookingModal
        property={property}
        isOpen={isBookingOpen}
        isSubmitting={createSiteVisitMutation.isPending}
        onClose={() => setIsBookingOpen(false)}
        onSubmit={handleBooking}
      />
    </div>
  );
}
