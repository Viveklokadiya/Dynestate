import { useState } from "react";
import { useNavigate } from "react-router-dom";
import RescheduleModal from "../components/RescheduleModal";
import VisitTabs from "../components/VisitTabs";
import { useCancelSiteVisit, useRescheduleSiteVisit, useSiteVisits } from "../hooks/useSiteVisits";
import { formatDateTime } from "../services/formatters";

const STATUS_BADGE = {
  confirmed: "badge-teal",
  pending:   "badge-amber",
  cancelled: "badge-rose",
  completed: "badge-sky",
};

function sortVisits(visits, tab) {
  return [...visits].sort((a, b) => {
    const aT = new Date(a.visitDateTime).getTime();
    const bT = new Date(b.visitDateTime).getTime();
    return tab === "upcoming" ? aT - bT : bT - aT;
  });
}

export default function MySiteVisitsPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab]     = useState("upcoming");
  const [selectedVisit, setSelectedVisit] = useState(null);
  const [message, setMessage]         = useState({ text: "", type: "info" });

  const siteVisitsQuery          = useSiteVisits();
  const cancelMutation           = useCancelSiteVisit();
  const rescheduleMutation       = useRescheduleSiteVisit();

  const visits = siteVisitsQuery.data || [];
  const counts = visits.reduce(
    (acc, v) => { acc[v.category] = (acc[v.category] ?? 0) + 1; return acc; },
    { upcoming: 0, completed: 0, cancelled: 0 }
  );
  const visibleVisits = sortVisits(visits.filter((v) => v.category === activeTab), activeTab);

  async function handleCancel(visit) {
    if (!window.confirm("Cancel this site visit?")) return;
    try {
      await cancelMutation.mutateAsync(visit.id);
      setMessage({ text: "Site visit cancelled.", type: "success" });
    } catch (err) {
      setMessage({ text: err.message, type: "error" });
    }
  }

  async function handleReschedule(payload) {
    try {
      await rescheduleMutation.mutateAsync({ siteVisitId: selectedVisit.id, payload });
      setSelectedVisit(null);
      setMessage({ text: "Site visit rescheduled.", type: "success" });
    } catch (err) {
      setMessage({ text: err.message, type: "error" });
    }
  }

  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto animate-fade-up">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="eyebrow mb-1">My Bookings</p>
          <h1 className="font-bold text-2xl text-slate-900">Site Visits</h1>
        </div>
        <button className="btn-primary gap-2 text-sm py-2.5 px-4" onClick={() => navigate("/site-visits/book")}>
          <span className="material-symbols-outlined" style={{ fontSize: 17 }}>add</span>
          Book Visit
        </button>
      </div>

      {message.text && (
        <div className={`mb-4 ${message.type === "error" ? "alert-error" : "alert-success"}`}>
          {message.text}
        </div>
      )}

      <div className="mb-5">
        <VisitTabs activeTab={activeTab} counts={counts} onChange={setActiveTab} />
      </div>

      {siteVisitsQuery.isLoading && (
        <div className="card p-10 text-center text-sm text-slate-400">Loading visits…</div>
      )}
      {siteVisitsQuery.isError && (
        <div className="alert-error">
          <span className="material-symbols-outlined text-base">error</span>
          {siteVisitsQuery.error.message}
        </div>
      )}

      {siteVisitsQuery.isSuccess && (
        visibleVisits.length === 0 ? (
          <div className="card p-10 text-center">
            <span className="material-symbols-outlined text-4xl text-slate-300 mb-3 block">event_busy</span>
            <p className="font-semibold text-slate-700 mb-1">No {activeTab} visits</p>
            <p className="text-sm text-slate-400 mb-4">
              {activeTab === "upcoming" ? "You have no upcoming visits scheduled." : `No ${activeTab} visits to display.`}
            </p>
            {activeTab === "upcoming" && (
              <button className="btn-primary text-sm px-5 py-2.5" onClick={() => navigate("/site-visits/book")}>
                Book a visit
              </button>
            )}
          </div>
        ) : (
          <div className="card overflow-hidden divide-y divide-slate-100">
            {visibleVisits.map((visit) => (
              <div key={visit.id} className="flex flex-col sm:flex-row sm:items-center justify-between px-5 py-4 gap-3 hover:bg-slate-50 transition-colors">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined" style={{ fontSize: 19, color: "#0d9488" }}>domain</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-800">{visit.propertyName || "Property Visit"}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{formatDateTime(visit.visitDateTime)}</p>
                    {visit.assignedAgentName && (
                      <p className="text-xs text-slate-400">Agent: {visit.assignedAgentName}</p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2 pl-13 sm:pl-0 flex-shrink-0">
                  <span className={`badge ${STATUS_BADGE[visit.status] || "badge-teal"}`}>
                    {visit.status}
                  </span>
                  {activeTab === "upcoming" && (
                    <>
                      <button
                        className="btn-ghost text-xs py-1.5 px-3"
                        onClick={() => setSelectedVisit(visit)}
                      >
                        Reschedule
                      </button>
                      <button
                        className="text-xs font-semibold text-rose-500 border border-rose-100 rounded-lg px-3 py-1.5 hover:bg-rose-50 transition-colors"
                        onClick={() => handleCancel(visit)}
                      >
                        Cancel
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )
      )}

      <RescheduleModal
        visit={selectedVisit}
        isOpen={Boolean(selectedVisit)}
        isSubmitting={rescheduleMutation.isPending}
        onClose={() => setSelectedVisit(null)}
        onSubmit={handleReschedule}
      />
    </div>
  );
}
