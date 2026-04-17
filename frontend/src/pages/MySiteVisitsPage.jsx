import { useState } from "react";
import { useNavigate } from "react-router-dom";
import RescheduleModal from "../components/RescheduleModal";
import SiteVisitCard from "../components/SiteVisitCard";
import VisitTabs from "../components/VisitTabs";
import {
  useCancelSiteVisit,
  useRescheduleSiteVisit,
  useSiteVisits
} from "../hooks/useSiteVisits";

function sortVisits(visits, activeTab) {
  return [...visits].sort((a, b) => {
    const aDate = new Date(a.visitDateTime).getTime();
    const bDate = new Date(b.visitDateTime).getTime();
    return activeTab === "upcoming" ? aDate - bDate : bDate - aDate;
  });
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
  const visibleVisits = sortVisits(
    visits.filter((v) => v.category === activeTab),
    activeTab
  );
  const [featuredVisit, ...remainingVisits] = visibleVisits;

  async function handleCancel(visit) {
    if (!window.confirm("Are you sure you want to cancel this site visit?")) return;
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
    <div className="pb-12 px-6 md:px-12 max-w-7xl mx-auto w-full pt-10">
      {/* ── Page header ── */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <span className="text-xs font-bold tracking-[0.2em] text-on-secondary-container uppercase mb-3 block">
            Concierge Services
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-primary font-headline tracking-tight mb-3">
            My Site Visits
          </h1>
          <p className="text-on-surface-variant text-base max-w-lg leading-relaxed">
            Manage your upcoming tours and review past visits to our curated luxury estates. Professional
            guidance at every step.
          </p>
        </div>
        <div className="flex gap-3 flex-shrink-0">
          <button className="flex items-center gap-2 px-5 py-3 bg-surface-container-highest text-primary font-bold text-sm rounded hover:bg-surface-dim transition-colors">
            <span className="material-symbols-outlined" style={{ fontSize: "20px" }}>calendar_month</span>
            Calendar View
          </button>
          <button
            className="flex items-center gap-2 px-5 py-3 bg-primary text-white font-bold text-sm rounded shadow-lg hover:opacity-90 transition-opacity"
            onClick={() => navigate("/site-visits/book")}
          >
            <span className="material-symbols-outlined" style={{ fontSize: "20px" }}>add_circle</span>
            Book New Visit
          </button>
        </div>
      </header>

      {/* Flash message */}
      {message.text && (
        <div
          className={`mb-6 px-4 py-3 rounded-lg text-sm font-medium ${
            message.type === "error"
              ? "bg-error-container text-error"
              : "bg-secondary-container text-on-secondary-fixed-variant"
          }`}
        >
          {message.text}
        </div>
      )}

      {/* ── Tabs ── */}
      <div className="mb-8">
        <VisitTabs activeTab={activeTab} counts={counts} onChange={setActiveTab} />
      </div>

      {/* ── Loading / Error ── */}
      {siteVisitsQuery.isLoading && (
        <div className="bg-surface-container-lowest rounded-xl p-12 text-center text-on-surface-variant">
          Loading your site visits…
        </div>
      )}
      {siteVisitsQuery.isError && (
        <div className="bg-error-container text-error rounded-xl p-6 text-sm">
          {siteVisitsQuery.error.message}
        </div>
      )}

      {/* ── Visits bento grid ── */}
      {siteVisitsQuery.isSuccess && (
        visibleVisits.length === 0 ? (
          <div className="bg-surface-container-lowest rounded-xl p-12 text-center">
            <span
              className="material-symbols-outlined mb-4 block text-outline mx-auto"
              style={{ fontSize: "48px" }}
            >
              event_busy
            </span>
            <p className="font-bold text-on-surface mb-2">No {activeTab} visits</p>
            <p className="text-on-surface-variant text-sm mb-6">
              {activeTab === "upcoming"
                ? "You have no upcoming site visits scheduled."
                : `No ${activeTab} visits to display.`}
            </p>
            {activeTab === "upcoming" && (
              <button
                className="bg-primary text-white px-6 py-3 rounded-lg font-bold text-sm hover:opacity-90"
                onClick={() => navigate("/site-visits/book")}
              >
                Book a Visit
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Featured visit (wide card) */}
            {featuredVisit && (
              <SiteVisitCard
                key={featuredVisit.id}
                visit={featuredVisit}
                featured
                onCancel={handleCancel}
                onReschedule={setSelectedVisit}
              />
            )}
            {/* Side cards */}
            {remainingVisits.map((visit) => (
              <SiteVisitCard
                key={visit.id}
                visit={visit}
                onCancel={handleCancel}
                onReschedule={setSelectedVisit}
              />
            ))}
          </div>
        )
      )}

      {/* ── Monthly activity widget ── */}
      {siteVisitsQuery.isSuccess && visits.length > 0 && (
        <div className="mt-8 grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="bg-primary rounded-xl p-8">
            <p className="text-xs font-bold tracking-widest uppercase mb-2" style={{ color: "#d9e2ff" }}>
              Monthly Activity
            </p>
            <h3 className="text-3xl font-black font-headline text-white mb-1">
              {visits.length} {visits.length === 1 ? "Property" : "Properties"}
            </h3>
            <p className="text-sm mb-6" style={{ color: "#b4c6f4" }}>Visited in the last 30 days</p>
            <div>
              <div className="flex justify-between items-center mb-2">
                <p className="text-xs font-bold" style={{ color: "#d9e2ff" }}>Market Insight Score</p>
                <p className="text-white font-black">85%</p>
              </div>
              <div className="h-2 bg-primary-container rounded-full overflow-hidden">
                <div className="bg-secondary h-full" style={{ width: "85%" }} />
              </div>
            </div>
          </div>

          {visits
            .filter((v) => v.category === "completed")
            .slice(0, 2)
            .map((v) => (
              <div key={v.id} className="bg-surface-container-lowest rounded-xl p-6 flex gap-4 items-start shadow-sm">
                <div className="w-16 h-16 rounded-lg bg-surface-container-high flex-shrink-0 flex items-center justify-center">
                  <span className="material-symbols-outlined text-outline" style={{ fontSize: "28px" }}>domain</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-primary truncate">{v.propertyName}</p>
                  <p className="text-xs text-on-surface-variant mt-1">
                    Visited {new Date(v.visitDateTime).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                  </p>
                  {v.assignedAgentName && (
                    <p className="text-xs text-on-surface-variant">Agent: {v.assignedAgentName.split(" ")[0]}</p>
                  )}
                </div>
                <span className="material-symbols-outlined text-secondary flex-shrink-0" style={{ fontSize: "20px" }}>
                  check_circle
                </span>
              </div>
            ))}
        </div>
      )}

      {/* ── CTA banner ── */}
      <div className="mt-8 bg-surface-container-lowest rounded-xl p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
        <div>
          <h3 className="text-2xl font-bold text-primary font-headline mb-2">
            Need a Private Jet or Chauffeur?
          </h3>
          <p className="text-on-surface-variant text-sm leading-relaxed max-w-lg">
            Our Customer concierge service can arrange high-end transport to any property visit across the globe.
            Just ask your agent.
          </p>
        </div>
        <div className="flex gap-3 flex-shrink-0">
          <button
            className="px-6 py-3 rounded-lg font-bold text-sm hover:opacity-90 transition-opacity"
            style={{ background: "#e9c176", color: "#261900" }}
          >
            Upgrade Experience
          </button>
          <button className="px-6 py-3 rounded-lg font-bold text-sm border border-outline-variant text-on-surface hover:bg-surface-container transition-colors">
            Contact Support
          </button>
        </div>
      </div>

      {/* ── Reschedule modal ── */}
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
