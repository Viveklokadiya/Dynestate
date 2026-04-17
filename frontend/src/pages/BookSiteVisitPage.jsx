import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useProperties } from "../hooks/useProperties";
import { useCreateSiteVisit } from "../hooks/useSiteVisits";

const TIME_SLOTS = ["09:00 - 11:00", "11:00 - 13:00", "14:00 - 16:00", "16:00 - 18:00"];

function slotToTime(slot) {
  return slot ? slot.split(" - ")[0] + ":00" : "";
}

export default function BookSiteVisitPage() {
  const navigate = useNavigate();
  const propertiesQuery = useProperties({});
  const createSiteVisitMutation = useCreateSiteVisit();
  const properties = propertiesQuery.data || [];

  const [selectedPropertyId, setSelectedPropertyId] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("");
  const [notes, setNotes] = useState("");
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const selectedProperty = properties.find((p) => p.id === selectedPropertyId) ?? null;

  async function handleConfirm() {
    if (!selectedPropertyId || !preferredDate || !selectedSlot) {
      setError("Please select a property, date, and time slot.");
      return;
    }
    setError("");
    try {
      await createSiteVisitMutation.mutateAsync({
        propertyId: selectedPropertyId,
        preferredVisitDate: preferredDate,
        preferredVisitTime: slotToTime(selectedSlot),
        remarks: notes
      });
      setSuccess(true);
    } catch (err) {
      setError(err.message);
    }
  }

  if (success) {
    return (
      <div className="max-w-2xl mx-auto px-6 md:px-12 pt-16 pb-12 text-center">
        <span className="material-symbols-outlined block mb-4 text-secondary" style={{ fontSize: "64px" }}>
          check_circle
        </span>
        <h2 className="text-3xl font-extrabold text-primary font-headline mb-3">Visit Request Submitted!</h2>
        <p className="text-on-surface-variant mb-8">
          Your site visit has been booked. A confirmation will be sent to you within 1 hour.
        </p>
        <button
          className="bg-primary text-white px-8 py-3 rounded-lg font-bold hover:opacity-90 transition-opacity"
          onClick={() => navigate("/site-visits")}
        >
          View My Visits
        </button>
      </div>
    );
  }

  return (
    <div className="pb-12 px-6 md:px-12 max-w-7xl mx-auto w-full pt-10">
      {/* Header */}
      <div className="mb-10">
        <span className="text-xs font-bold tracking-[0.2em] text-on-secondary-container uppercase mb-3 block">
          Service Booking
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-primary font-headline tracking-tight mb-3">
          Book Site Visit
        </h1>
        <p className="text-on-surface-variant text-base max-w-lg leading-relaxed">
          Schedule a personalized walkthrough of your preferred properties. Our concierge will meet you
          on-site to guide you through every architectural detail.
        </p>
      </div>

      {error && (
        <div className="mb-6 bg-error-container text-error rounded-lg px-4 py-3 text-sm font-medium">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* ── Left: booking form ── */}
        <div className="lg:col-span-2 space-y-6">
          {/* Step 1: Select property */}
          <div className="bg-surface-container-lowest rounded-xl p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-primary text-white rounded-lg flex items-center justify-center font-black font-headline text-sm">
                1
              </div>
              <h3 className="font-bold text-primary font-headline text-lg">Select Property</h3>
            </div>

            {propertiesQuery.isLoading ? (
              <p className="text-on-surface-variant text-sm">Loading properties…</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2 block">
                    Current Deals / Properties
                  </label>
                  <div className="relative">
                    <select
                      className="w-full appearance-none bg-surface-container-low border border-outline-variant rounded-lg px-4 py-3 text-on-surface text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                      value={selectedPropertyId}
                      onChange={(e) => setSelectedPropertyId(e.target.value)}
                    >
                      <option value="">Select a property…</option>
                      {properties.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                    <span
                      className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-outline pointer-events-none"
                      style={{ fontSize: "18px" }}
                    >
                      expand_more
                    </span>
                  </div>
                </div>

                {selectedProperty && (
                  <div className="flex items-center gap-3 bg-secondary-container/30 rounded-lg px-4 py-3 border border-secondary-container">
                    <div className="w-10 h-10 rounded-lg bg-primary-container flex items-center justify-center flex-shrink-0">
                      <span className="material-symbols-outlined text-on-primary-container" style={{ fontSize: "18px" }}>
                        domain
                      </span>
                    </div>
                    <div>
                      <p className="text-xs text-on-surface-variant">Active Interest</p>
                      <p className="font-bold text-primary text-sm">{selectedProperty.name}</p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Step 2: Schedule */}
          <div className="bg-surface-container-lowest rounded-xl p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-primary text-white rounded-lg flex items-center justify-center font-black font-headline text-sm">
                2
              </div>
              <h3 className="font-bold text-primary font-headline text-lg">Schedule Appointment</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2 block">
                  Preferred Date
                </label>
                <input
                  type="date"
                  value={preferredDate}
                  min={new Date().toISOString().slice(0, 10)}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full bg-surface-container-low border border-outline-variant rounded-lg px-4 py-3 text-on-surface text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2 block">
                  Preferred Time Slot
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      className={`py-2 px-3 rounded-lg text-sm font-medium border transition-all ${
                        selectedSlot === slot
                          ? "bg-secondary text-white border-secondary"
                          : "border-outline-variant text-on-surface hover:bg-surface-container"
                      }`}
                      onClick={() => setSelectedSlot(slot)}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Step 3: Notes */}
          <div className="bg-surface-container-lowest rounded-xl p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-primary text-white rounded-lg flex items-center justify-center font-black font-headline text-sm">
                3
              </div>
              <h3 className="font-bold text-primary font-headline text-lg">Additional Details</h3>
            </div>

            <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2 block">
              Special Requirements or Notes
            </label>
            <textarea
              rows={4}
              placeholder="e.g. Please bring architectural blueprints for the East wing…"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full bg-surface-container-low border border-outline-variant rounded-lg px-4 py-3 text-on-surface text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
            />
          </div>
        </div>

        {/* ── Right: booking summary ── */}
        <div className="space-y-4">
          <div className="bg-primary text-white rounded-xl p-8 sticky top-24">
            <div className="flex items-center gap-2 mb-6">
              <span className="material-symbols-outlined" style={{ fontSize: "20px", color: "#e9c176" }}>
                check_box
              </span>
              <h3 className="font-bold font-headline text-lg">Booking Summary</h3>
            </div>

            <div className="space-y-5">
              <div>
                <p className="text-xs font-bold tracking-widest uppercase mb-1" style={{ color: "#d9e2ff" }}>Property</p>
                <p className="font-bold">{selectedProperty?.name || "—"}</p>
              </div>

              <div>
                <p className="text-xs font-bold tracking-widest uppercase mb-1" style={{ color: "#d9e2ff" }}>Date &amp; Time</p>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined" style={{ fontSize: "16px", color: "#b4c6f4" }}>calendar_month</span>
                    <p className="text-sm">{preferredDate || "Not selected"}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined" style={{ fontSize: "16px", color: "#b4c6f4" }}>schedule</span>
                    <p className="text-sm">{selectedSlot || "Not selected"}</p>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-xs font-bold tracking-widest uppercase mb-1" style={{ color: "#d9e2ff" }}>Assigned Concierge</p>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined" style={{ fontSize: "16px", color: "#b4c6f4" }}>person</span>
                  <p className="text-sm">To be assigned</p>
                </div>
              </div>
            </div>

            <button
              className="mt-8 w-full py-4 rounded-lg font-bold font-headline text-sm flex items-center justify-center gap-2 transition-opacity hover:opacity-90 disabled:opacity-50"
              style={{ background: "#e9c176", color: "#261900" }}
              onClick={handleConfirm}
              disabled={createSiteVisitMutation.isPending}
            >
              {createSiteVisitMutation.isPending ? "Submitting…" : "Confirm Visit Request"}
              {!createSiteVisitMutation.isPending && (
                <span className="material-symbols-outlined" style={{ fontSize: "18px" }}>arrow_forward</span>
              )}
            </button>
            <p className="text-center text-xs mt-3 opacity-50">
              Confirmation will be sent via email within 1 hour
            </p>
          </div>

          {/* Visit protocol */}
          <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <span className="material-symbols-outlined text-secondary" style={{ fontSize: "18px" }}>info</span>
              <p className="font-bold text-on-surface text-sm">Visit Protocol</p>
            </div>
            <p className="text-on-surface-variant text-xs leading-relaxed mb-3">
              Site visits are curated private events. Please ensure you arrive 10 minutes prior. Safety equipment
              will be provided if required for under-construction units.
            </p>
            <button className="text-secondary text-xs font-bold hover:underline">View Visitor Guidelines</button>
          </div>
        </div>
      </div>
    </div>
  );
}
