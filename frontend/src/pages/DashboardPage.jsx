import { useNavigate } from "react-router-dom";
import { useSiteVisits } from "../hooks/useSiteVisits";
import { formatDateTime } from "../services/formatters";

function toDisplayName(email) {
  if (!email) return "there";
  const localPart = email.split("@")[0];
  return localPart
    .split(/[._-]/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export default function DashboardPage() {
  const navigate = useNavigate();
  const email = localStorage.getItem("portalUserEmail") || "";
  const displayName = toDisplayName(email);

  const siteVisitsQuery = useSiteVisits();
  const visits = siteVisitsQuery.data || [];
  const upcomingVisits = visits.filter((v) => v.category === "upcoming");
  const nextVisit = upcomingVisits[0] ?? null;

  return (
    <div className="pb-12 px-6 md:px-12 max-w-7xl mx-auto w-full pt-10">
      {/* ── Hero ── */}
      <section className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="text-xs font-bold tracking-[0.2em] text-on-secondary-container bg-secondary-container px-3 py-1 rounded-full uppercase mb-4 inline-block">
            Client Overview
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-primary font-headline tracking-tight leading-none mb-3">
            Welcome back, {displayName}.
          </h1>
          <p className="text-on-surface-variant text-lg max-w-xl leading-relaxed">
            Your real estate portfolio has been updated. Here is your current standing.
          </p>
        </div>
        <button
          className="bg-primary text-white px-6 py-3 rounded-lg font-bold font-headline text-sm tracking-wide transition-transform active:scale-95 shadow-lg whitespace-nowrap hover:opacity-90"
          onClick={() => navigate("/site-visits/book")}
        >
          Book a Site Visit
        </button>
      </section>

      {/* ── Stats bento grid ── */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {/* Active Deals */}
        <div className="bg-surface-container-lowest p-8 rounded-xl flex flex-col justify-between hover:bg-white hover:ring-1 hover:ring-outline-variant/20 transition-all shadow-sm">
          <div>
            <span className="material-symbols-outlined text-secondary mb-4 block" style={{ fontSize: "30px" }}>
              handshake
            </span>
            <p className="text-sm font-bold text-on-surface-variant tracking-wider uppercase">Active Deals</p>
          </div>
          <div className="mt-8">
            <h2 className="text-5xl font-black text-primary font-headline">00</h2>
            <p className="text-sm text-secondary font-semibold mt-2 flex items-center gap-1">
              <span className="material-symbols-outlined" style={{ fontSize: "14px" }}>info</span>
              No active deals yet
            </p>
          </div>
        </div>

        {/* Upcoming Visits */}
        <div className="bg-surface-container-lowest p-8 rounded-xl flex flex-col justify-between hover:bg-white hover:ring-1 hover:ring-outline-variant/20 transition-all shadow-sm">
          <div>
            <span
              className="material-symbols-outlined mb-4 block"
              style={{ fontSize: "30px", color: "#e9c176" }}
            >
              event_available
            </span>
            <p className="text-sm font-bold text-on-surface-variant tracking-wider uppercase">Upcoming Visits</p>
          </div>
          <div className="mt-8">
            <h2 className="text-5xl font-black text-primary font-headline">
              {String(upcomingVisits.length).padStart(2, "0")}
            </h2>
            <p className="text-sm text-on-surface-variant font-medium mt-2">
              {nextVisit ? `Next: ${formatDateTime(nextVisit.visitDateTime)}` : "No upcoming visits"}
            </p>
          </div>
        </div>

        {/* Total Paid Invoices – dark card */}
        <div className="bg-primary text-white p-8 rounded-xl flex flex-col justify-between relative overflow-hidden shadow-sm">
          <div className="relative z-10">
            <span
              className="material-symbols-outlined mb-4 block"
              style={{ fontSize: "30px", color: "#b4c6f4" }}
            >
              account_balance_wallet
            </span>
            <p className="text-sm font-bold tracking-wider uppercase" style={{ color: "#d9e2ff" }}>
              Total Paid Invoices
            </p>
          </div>
          <div className="mt-8 relative z-10">
            <h2 className="text-4xl font-black font-headline tracking-tight">$0.00</h2>
            <div className="mt-4 h-1 w-full bg-primary-container rounded-full overflow-hidden">
              <div className="bg-secondary h-full w-0" />
            </div>
          </div>
          <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-primary-container rounded-full blur-3xl opacity-50" />
        </div>
      </section>

      {/* ── Content + sidebar ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Upcoming visits list */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-bold text-primary font-headline">Upcoming Site Visits</h3>
            <button
              className="text-sm font-bold text-secondary border-b border-secondary/30 hover:border-secondary transition-all"
              onClick={() => navigate("/site-visits")}
            >
              View All Visits
            </button>
          </div>

          {siteVisitsQuery.isLoading ? (
            <div className="bg-surface-container-lowest rounded-xl p-8 text-on-surface-variant">
              Loading visits…
            </div>
          ) : upcomingVisits.length === 0 ? (
            <div className="bg-surface-container-lowest rounded-xl p-8">
              <p className="text-on-surface-variant mb-3">No upcoming visits scheduled.</p>
              <button
                className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-bold hover:opacity-90"
                onClick={() => navigate("/site-visits/book")}
              >
                Book a Visit →
              </button>
            </div>
          ) : (
            upcomingVisits.slice(0, 2).map((visit) => (
              <div
                key={visit.id}
                className="group bg-surface-container-low rounded-xl p-6 transition-all hover:bg-white hover:shadow-xl hover:shadow-primary/5"
              >
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-xl font-bold text-primary font-headline">
                    {visit.propertyName || "Property Visit"}
                  </h4>
                  <span className="text-xs font-bold tracking-widest bg-secondary-container text-on-secondary-fixed-variant px-3 py-1 rounded">
                    {visit.status}
                  </span>
                </div>
                <p className="text-on-surface-variant text-sm mb-4">{formatDateTime(visit.visitDateTime)}</p>
                <div className="flex items-center gap-4 pt-4 border-t border-outline-variant/20">
                  <div className="flex items-center gap-1 text-xs text-on-surface-variant font-medium">
                    <span className="material-symbols-outlined" style={{ fontSize: "16px" }}>person</span>
                    {visit.assignedAgentName || "Agent TBD"}
                  </div>
                  <button
                    className="ml-auto text-xs font-bold text-secondary hover:underline"
                    onClick={() => navigate("/site-visits")}
                  >
                    Manage →
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Right sidebar */}
        <div className="space-y-6">
          {/* Market Pulse widget */}
          <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-bold text-primary font-headline mb-4">Market Pulse</h3>
            <div className="bg-surface-container p-4 rounded-lg">
              <p className="font-bold text-on-surface text-sm mb-1">Investment Growth</p>
              <p className="text-on-surface-variant text-xs leading-relaxed">
                Your residential assets are outperforming the local market average by 1.8%.
              </p>
              <div className="flex items-center gap-3 mt-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ border: "3px solid #3f6653" }}
                >
                  <span className="text-xs font-black text-secondary">72%</span>
                </div>
                <div>
                  <p className="text-xs text-on-surface-variant uppercase tracking-wide">ROI Health Score</p>
                  <p className="font-bold text-secondary text-sm">Excellent</p>
                </div>
              </div>
            </div>
          </div>

          {/* Next visit widget */}
          {nextVisit && (
            <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <span className="material-symbols-outlined text-secondary" style={{ fontSize: "18px" }}>
                  calendar_today
                </span>
                <h3 className="font-bold text-on-surface text-sm">Next Visit</h3>
              </div>
              <p className="font-bold text-primary font-headline">{nextVisit.propertyName}</p>
              <p className="text-on-surface-variant text-xs mt-1">{formatDateTime(nextVisit.visitDateTime)}</p>
              {nextVisit.assignedAgentName && (
                <p className="text-xs text-on-surface-variant mt-1">Agent: {nextVisit.assignedAgentName}</p>
              )}
              <button
                className="mt-4 w-full border border-outline-variant rounded-lg py-2 text-sm font-medium text-on-surface hover:bg-surface-container transition-colors"
                onClick={() => navigate("/site-visits")}
              >
                Manage Visit
              </button>
            </div>
          )}

          {/* Portfolio suggestion */}
          <div className="bg-primary-container rounded-xl p-6">
            <p className="font-bold text-sm mb-2" style={{ color: "#7687b2" }}>
              Portfolio Suggestion
            </p>
            <p className="text-xs leading-relaxed mb-4" style={{ color: "#7687b277" }}>
              Explore curated properties matching your investment profile.
            </p>
            <button
              className="flex items-center gap-1 font-bold text-sm"
              style={{ color: "#e9c176" }}
              onClick={() => navigate("/properties")}
            >
              View Opportunities
              <span className="material-symbols-outlined" style={{ fontSize: "16px" }}>arrow_forward</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
