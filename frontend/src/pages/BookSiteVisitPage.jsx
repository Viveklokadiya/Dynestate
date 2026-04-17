import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useProperties } from "../hooks/useProperties";
import { useCreateSiteVisit } from "../hooks/useSiteVisits";

export default function BookSiteVisitPage() {
  const navigate = useNavigate();
  const propertiesQuery = useProperties({});
  const createSiteVisitMutation = useCreateSiteVisit();
  const properties = propertiesQuery.data || [];

  const [selectedPropertyId, setSelectedPropertyId] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [notes, setNotes] = useState("");
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const selectedProperty = properties.find((p) => p.id === selectedPropertyId) ?? null;

  async function handleConfirm() {
    if (!selectedPropertyId || !preferredDate || !preferredTime) {
      setError("Please select a property, date, and time.");
      return;
    }
    setError("");
    try {
      await createSiteVisitMutation.mutateAsync({
        propertyId: selectedPropertyId,
        preferredVisitDate: preferredDate,
        preferredVisitTime: preferredTime,
        remarks: notes
      });
      setSuccess(true);
    } catch (err) {
      setError(err.message);
    }
  }

  if (success) {
    return (
      <div className="max-w-lg mx-auto px-6 pt-20 pb-12 text-center animate-fade-up">
        <div className="w-16 h-16 rounded-full bg-teal-50 flex items-center justify-center mx-auto mb-5"
          style={{ boxShadow: "0 4px 16px rgba(13,148,136,0.20)" }}>
          <span className="material-symbols-outlined text-teal-600" style={{ fontSize: 32 }}>check_circle</span>
        </div>
        <h2 className="font-bold text-2xl text-slate-900 mb-3">Visit Request Submitted!</h2>
        <p className="text-slate-500 mb-8">Your site visit has been booked. A confirmation will be sent to you within 1 hour.</p>
        <button className="btn-primary px-8 py-3" onClick={() => navigate("/site-visits")}>
          View My Visits
        </button>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto animate-fade-up">
      <div className="mb-6">
        <p className="eyebrow mb-1">Booking</p>
        <h1 className="font-bold text-2xl text-slate-900">Book a Site Visit</h1>
        <p className="text-slate-500 text-sm mt-1">Choose a property, pick a date and time, then confirm.</p>
      </div>

      {error && (
        <div className="alert-error mb-6">
          <span className="material-symbols-outlined text-base shrink-0">error</span>
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form */}
        <div className="lg:col-span-2 space-y-5">

          {/* Step 1 */}
          <div className="card p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-7 h-7 rounded-full bg-teal-600 text-white flex items-center justify-center text-xs font-bold flex-shrink-0"
                style={{ boxShadow: "0 2px 8px rgba(13,148,136,0.30)" }}>1</div>
              <h3 className="font-semibold text-slate-900">Select Property</h3>
            </div>
            {propertiesQuery.isLoading ? (
              <p className="text-sm text-slate-400">Loading properties…</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1.5">Property</label>
                  <select className="input-field" value={selectedPropertyId}
                    onChange={(e) => setSelectedPropertyId(e.target.value)}>
                    <option value="">Select a property…</option>
                    {properties.map((p) => (
                      <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                  </select>
                </div>
                {selectedProperty && (
                  <div className="flex items-center gap-3 bg-teal-50 rounded-xl px-4 py-3 border border-teal-100">
                    <div className="w-9 h-9 rounded-xl bg-teal-100 flex items-center justify-center flex-shrink-0">
                      <span className="material-symbols-outlined" style={{ fontSize: 18, color: "#0d9488" }}>apartment</span>
                    </div>
                    <div>
                      <p className="text-[10px] text-teal-600 font-semibold uppercase tracking-wide">Selected</p>
                      <p className="font-semibold text-teal-800 text-sm">{selectedProperty.name}</p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Step 2 */}
          <div className="card p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-7 h-7 rounded-full bg-teal-600 text-white flex items-center justify-center text-xs font-bold flex-shrink-0"
                style={{ boxShadow: "0 2px 8px rgba(13,148,136,0.30)" }}>2</div>
              <h3 className="font-semibold text-slate-900">Schedule Appointment</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5">Preferred Date</label>
                <input type="date" value={preferredDate} min={new Date().toISOString().slice(0, 10)}
                  onChange={(e) => setPreferredDate(e.target.value)} className="input-field" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5">Preferred Time</label>
                <input type="time" value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)} className="input-field" />
              </div>
            </div>
          </div>

          {/* Step 3 */}
          <div className="card p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-7 h-7 rounded-full bg-teal-600 text-white flex items-center justify-center text-xs font-bold flex-shrink-0"
                style={{ boxShadow: "0 2px 8px rgba(13,148,136,0.30)" }}>3</div>
              <h3 className="font-semibold text-slate-900">Additional Notes</h3>
            </div>
            <label className="block text-xs font-semibold text-slate-500 mb-1.5">Special Requirements (optional)</label>
            <textarea rows={3} placeholder="e.g. Please bring architectural blueprints…"
              value={notes} onChange={(e) => setNotes(e.target.value)} className="input-field resize-none" />
          </div>
        </div>

        {/* Summary sidebar */}
        <div className="space-y-4">
          <div className="card p-6 sticky top-6">
            <p className="eyebrow mb-1">Review</p>
            <h3 className="font-semibold text-slate-900 mb-5">Booking Summary</h3>
            <div className="space-y-4 text-sm">
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Property</p>
                <p className="font-semibold text-slate-800">{selectedProperty?.name || "—"}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Date & Time</p>
                <div className="space-y-1 text-slate-600">
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-slate-400" style={{ fontSize: 14 }}>calendar_month</span>
                    {preferredDate || "Not selected"}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-slate-400" style={{ fontSize: 14 }}>schedule</span>
                    {preferredTime || "Not selected"}
                  </div>
                </div>
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Concierge</p>
                <p className="text-slate-500">To be assigned</p>
              </div>
            </div>
            <button className="btn-primary w-full py-3 mt-6 gap-2"
              onClick={handleConfirm} disabled={createSiteVisitMutation.isPending}>
              {createSiteVisitMutation.isPending ? "Submitting…" : "Confirm Visit Request"}
            </button>
            <p className="text-center text-xs text-slate-400 mt-3">Confirmation sent within 1 hour</p>
          </div>

          <div className="card p-4">
            <div className="flex items-start gap-2">
              <span className="material-symbols-outlined text-slate-400" style={{ fontSize: 16 }}>info</span>
              <p className="text-xs text-slate-500 leading-relaxed">
                Please arrive 10 minutes before your scheduled time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
