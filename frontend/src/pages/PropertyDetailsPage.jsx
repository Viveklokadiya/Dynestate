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
    } catch (error) {
      setMessage({ text: error.message, type: "error" });
    }
  }

  if (propertyQuery.isLoading) {
    return (
      <div className="bg-white rounded-xl border border-outline-variant/30 p-12 text-center text-on-surface-variant">
        <span className="material-symbols-outlined text-4xl mb-3 block animate-pulse">apartment</span>
        Loading property details…
      </div>
    );
  }

  if (propertyQuery.isError) {
    return (
      <div className="flex items-center gap-2 bg-error-container text-on-error-container rounded-xl px-5 py-4 text-sm font-medium">
        <span className="material-symbols-outlined text-base shrink-0">error</span>
        {propertyQuery.error.message}
      </div>
    );
  }

  const property = propertyQuery.data;

  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto space-y-5">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-slate-400">
        <Link to="/properties" className="hover:text-slate-700 transition-colors">
          Properties
        </Link>
        <span className="material-symbols-outlined text-sm">chevron_right</span>
        <span className="text-on-surface font-semibold truncate">{property.name}</span>
      </div>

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

      {/* Hero card */}
      <div className="bg-primary rounded-2xl p-8 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        {/* Image placeholder */}
        <div className="hidden lg:flex w-32 h-32 rounded-xl bg-white/10 items-center justify-center shrink-0">
          <span className="material-symbols-outlined text-5xl text-white/40">apartment</span>
        </div>

        <div className="flex-1 min-w-0">
          <p className="text-xs font-bold tracking-widest uppercase mb-1" style={{ color: "#e9c176" }}>
            {property.listingType || "Listing"}
          </p>
          <h1 className="text-3xl font-extrabold font-headline mb-2 leading-tight">{property.name}</h1>
          <p className="text-white/60 text-sm flex items-center gap-1">
            <span className="material-symbols-outlined text-base">location_on</span>
            {property.location || "Location not specified"}
          </p>
        </div>

        <div className="text-right shrink-0">
          <p className="text-xs font-bold uppercase tracking-widest text-white/50 mb-1">Listed Price</p>
          <p className="text-3xl font-extrabold font-headline" style={{ color: "#e9c176" }}>
            {formatCurrency(property.price)}
          </p>
          <span className="inline-block mt-2 text-xs font-bold bg-white/10 text-white px-3 py-1 rounded-full">
            {property.status || "Available"}
          </span>
        </div>
      </div>

      {/* Details + CTA */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Property snapshot */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-outline-variant/30 p-6">
          <h2 className="text-lg font-bold text-primary font-headline mb-5">Property Snapshot</h2>
          <dl className="grid grid-cols-2 gap-x-8 gap-y-5">
            {[
              ["Property Type", property.propertyType || "—"],
              ["Listing Type", property.listingType || "—"],
              ["Area / Size", property.area || "—"],
              ["Assigned Agent", property.assignedAgentName || "Not yet assigned"],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant mb-1">
                  {label}
                </dt>
                <dd className="text-sm font-semibold text-on-surface">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Book visit CTA */}
        <div className="bg-white rounded-xl border border-outline-variant/30 p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-lg font-bold text-primary font-headline mb-2">Book a Site Visit</h2>
            <p className="text-sm text-on-surface-variant leading-relaxed mb-6">
              Schedule an exclusive visit with one of our senior property consultants. Pick your preferred
              date and time below.
            </p>
          </div>
          <div className="space-y-3">
            <button
              className="w-full bg-primary text-white rounded-lg py-3 font-bold text-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
              type="button"
              onClick={() => setIsBookingOpen(true)}
            >
              <span className="material-symbols-outlined text-base">calendar_add_on</span>
              Book Site Visit
            </button>
            <Link
              to="/properties"
              className="w-full block text-center border border-outline-variant rounded-lg py-3 font-bold text-sm text-on-surface hover:bg-surface-container transition-colors"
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
