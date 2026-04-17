import { useState } from "react";
import { useNavigate } from "react-router-dom";
import RescheduleModal from "../components/RescheduleModal";
import VisitTabs from "../components/VisitTabs";
import {
  useCancelSiteVisit,
  useRescheduleSiteVisit,
  useSiteVisits
} from "../hooks/useSiteVisits";
import { formatDateTime } from "../services/formatters";

function sortVisits(visits, activeTab) {
  return [...visits].sort((a, b) => {
    const aDate = new Date(a.visitDateTime).getTime();
    const bDate = new Date(b.visitDateTime).getTime();
    return activeTab === "upcoming" ? aDate - bDate : bDate - aDate;
  });
}

function StatusBadge({ status }) {
  const styles =
    status === "confirmed" ? "bg-secondary/10 text-secondary" :
    status === "pending" ? "bg-yellow-50 text-yellow-700" :
    status === "cancelled" ? "bg-red-50 text-red-600" :
    "bg-slate-100 text-slate-600";
  return (
    <span className={`text-xs font-medium px-2 py-1 rounded capitalize ${styles}`}>
      {status}
    </span>
  );
}

export default function MySiteVisitsPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("upcoming");
  const [selectedVisit, setSelectedVisit] = useState(null);
  const [message, setMessage] = useState({ text: "", type: "info" });
  const siteVisitsQuery = useSiteVisits();
  const cancelSiteVisitMutation = useCancelSiteVisit();
  const rescheduleSiteVisitMutation = useRescheduleSiteVisit();

  const visits = siteVisitsQuery.data || [];
  const counts = visits.reduce(
    (acc, v) => { acc[v.category] = (acc[v.category] ?? 0) + 1; return acc; },
    { upcoming: 0, completed: 0, cancelled: 0 }
  );
  const visibleVisits = sortVisits(visits.filter((v) => v.category === activeTab), activeTab);

  async function handleCancel(visit) {
    if (!window.confirm("Cancel this site visit?")) return;
    try {
      await cancelSiteVisitMutation.mutateAsync(visit.id);
      setMessage({ text: "Site visit cancelled.", type: "success" });
    } catch (error) {
      setMessage({ text: error.message, type: "error" });
    }
  }

  async function handleReschedule(payload) {
    try {
      await rescheduleSiteVisitMutation.mutateAsync({ siteVisitId: selectedVisit.id, payload });
      setSelectedVisit(null);
      setMessage({ text: "Site visit rescheduled.", type: "success" });
    } catch (error) {
      setMessage({ text: error.message, type: "error" });
    }
  }

  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 font-headline">Site Visits</h1>
          <p className="text-slate-400 text-sm mt-1">Manage your property tours.</p>
        </div>
        <button
          className="flex items-center gap-2 bg-primary text-white text-sm font-semibold px-4 py-2 rounded-lg hover:opacity-90 transition-opacity"
          onClick={() => navigate("/site-visits/book")}
        >
          <span className="material-symbols-outlined text-[18px]">add</span>
          Book visit
        </button>
      </div>

      {/* Flash */}
      {message.text && (
        <div className={`mb-4 px-4 py-3 rounded-lg text-sm font-medium ${
          message.type === "error" ? "bg-red-50 text-red-700" : "bg-green-50 text-green-700"
        }`}>
          {message.text}
        </div>
      )}

      {/* Tabs */}
      <div className="mb-5">
        <VisitTabs activeTab={activeTab} counts={counts} onChange={setActiveTab} />
      </div>

      {/* Loading / Error */}
      {siteVisitsQuery.isLoading && (
        <div className="bg-white rounded-xl border border-slate-100 p-10 text-center text-sm text-slate-400">
          Loading visits…
        </div>
      )}
      {siteVisitsQuery.isError && (
        <div className="bg-red-50 text-red-700 rounded-xl p-4 text-sm">
          {siteVisitsQuery.error.message}
        </div>
      )}

      {/* Visit list */}
      {siteVisitsQuery.isSuccess && (
        visibleVisits.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-100 p-10 text-center">
            <span className="material-symbols-outlined text-4xl text-slate-300 mb-3 block">event_busy</span>
            <p className="text-sm font-medium text-slate-600 mb-1">No {activeTab} visits</p>
            <p className="text-xs text-slate-400 mb-4">
              {activeTab === "upcoming" ? "You have no upcoming visits scheduled." : `No ${activeTab} visits to display.`}
            </p>
            {activeTab === "upcoming" && (
              <button
                className="text-xs font-semibold text-primary border border-slate-200 rounded-lg px-4 py-2 hover:bg-slate-50"
                onClick={() => navigate("/site-visits/book")}
              >
                Book a visit
              </button>
            )}
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-slate-100 divide-y divide-slate-50 overflow-hidden">
            {visibleVisits.map((visit) => (
              <div key={visit.id} className="flex flex-col sm:flex-row sm:items-center justify-between px-5 py-4 gap-3 hover:bg-slate-50 transition-colors">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="material-symbols-outlined text-slate-400 text-[18px]">domain</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-800">{visit.propertyName || "Property Visit"}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{formatDateTime(visit.visitDateTime)}</p>
                    {visit.assignedAgentName && (
                      <p className="text-xs text-slate-400">Agent: {visit.assignedAgentName}</p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2 sm:flex-shrink-0 pl-12 sm:pl-0">
                  <StatusBadge status={visit.status} />
                  {activeTab === "upcoming" && (
                    <>
                      <button
                        className="text-xs font-medium text-slate-500 border border-slate-200 rounded-lg px-3 py-1.5 hover:bg-slate-100 transition-colors"
                        onClick={() => setSelectedVisit(visit)}
                      >
                        Reschedule
                      </button>
                      <button
                        className="text-xs font-medium text-red-500 border border-red-100 rounded-lg px-3 py-1.5 hover:bg-red-50 transition-colors"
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
        isSubmitting={rescheduleSiteVisitMutation.isPending}
        onClose={() => setSelectedVisit(null)}
        onSubmit={handleReschedule}
      />
    </div>
  );
}
