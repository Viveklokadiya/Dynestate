import { useNavigate } from "react-router-dom";
import { useSiteVisits } from "../hooks/useSiteVisits";
import { useInvoices } from "../hooks/useInvoices";
import { formatDateTime } from "../services/formatters";

function toDisplayName(email) {
  if (!email) return "there";
  const localPart = email.split("@")[0];
  return localPart
    .split(/[._-]/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function StatCard({ icon, label, value, sub }) {
  return (
    <div className="bg-white rounded-xl p-5 border border-slate-100 flex items-start gap-4">
      <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center flex-shrink-0">
        <span className="material-symbols-outlined text-slate-500 text-[20px]">{icon}</span>
      </div>
      <div>
        <p className="text-xs text-slate-400 font-medium uppercase tracking-wide">{label}</p>
        <p className="text-2xl font-bold text-slate-900 font-headline mt-0.5">{value}</p>
        {sub && <p className="text-xs text-slate-400 mt-0.5">{sub}</p>}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const navigate = useNavigate();
  const email = localStorage.getItem("portalUserEmail") || "";
  const storedName = localStorage.getItem("portalUserName");
  const displayName = storedName || toDisplayName(email);

  const siteVisitsQuery = useSiteVisits();
  const invoicesQuery = useInvoices();

  const visits = siteVisitsQuery.data || [];
  const upcomingVisits = visits.filter((v) => v.category === "upcoming");
  const nextVisit = upcomingVisits[0] ?? null;

  const invoiceData = invoicesQuery.data ?? { summary: { totalOutstanding: 0 }, invoices: [] };
  const pendingInvoices = invoiceData.invoices.filter((i) => i.status === "pending" || i.status === "overdue").length;

  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 font-headline">
          Welcome back, {displayName}
        </h1>
        <p className="text-slate-400 text-sm mt-1">Here's a summary of your account.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <StatCard
          icon="calendar_today"
          label="Upcoming Visits"
          value={String(upcomingVisits.length).padStart(2, "0")}
          sub={nextVisit ? `Next: ${formatDateTime(nextVisit.visitDateTime)}` : "None scheduled"}
        />
        <StatCard
          icon="receipt_long"
          label="Pending Invoices"
          value={String(pendingInvoices).padStart(2, "0")}
          sub={pendingInvoices > 0 ? "Requires attention" : "All clear"}
        />
        <StatCard
          icon="apartment"
          label="Properties"
          value="Browse"
          sub="View available listings"
        />
      </div>

      {/* Upcoming visits */}
      <div className="bg-white rounded-xl border border-slate-100 overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
          <h2 className="font-semibold text-slate-800 text-sm">Upcoming Site Visits</h2>
          <button
            className="text-xs font-semibold text-secondary hover:underline"
            onClick={() => navigate("/site-visits")}
          >
            View all
          </button>
        </div>

        {siteVisitsQuery.isLoading ? (
          <div className="p-8 text-center text-sm text-slate-400">Loading…</div>
        ) : upcomingVisits.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-sm text-slate-400 mb-3">No upcoming visits scheduled.</p>
            <button
              className="text-xs font-semibold text-primary border border-slate-200 rounded-lg px-4 py-2 hover:bg-slate-50 transition-colors"
              onClick={() => navigate("/site-visits/book")}
            >
              Book a site visit
            </button>
          </div>
        ) : (
          <div className="divide-y divide-slate-50">
            {upcomingVisits.slice(0, 3).map((visit) => (
              <div key={visit.id} className="flex items-center justify-between px-5 py-4 hover:bg-slate-50 transition-colors">
                <div>
                  <p className="text-sm font-semibold text-slate-800">{visit.propertyName || "Property Visit"}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{formatDateTime(visit.visitDateTime)}</p>
                </div>
                <div className="flex items-center gap-3">
                  {visit.assignedAgentName && (
                    <p className="text-xs text-slate-400 hidden sm:block">{visit.assignedAgentName}</p>
                  )}
                  <span className="text-xs bg-secondary/10 text-secondary px-2 py-1 rounded font-medium capitalize">
                    {visit.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
        <button
          className="flex items-center gap-3 bg-white border border-slate-100 rounded-xl p-4 hover:border-slate-200 hover:shadow-sm transition-all text-left"
          onClick={() => navigate("/properties")}
        >
          <span className="material-symbols-outlined text-slate-400">apartment</span>
          <div>
            <p className="text-sm font-semibold text-slate-800">Browse Properties</p>
            <p className="text-xs text-slate-400">View available listings</p>
          </div>
          <span className="material-symbols-outlined text-slate-300 ml-auto text-[18px]">chevron_right</span>
        </button>
        <button
          className="flex items-center gap-3 bg-white border border-slate-100 rounded-xl p-4 hover:border-slate-200 hover:shadow-sm transition-all text-left"
          onClick={() => navigate("/invoices")}
        >
          <span className="material-symbols-outlined text-slate-400">receipt_long</span>
          <div>
            <p className="text-sm font-semibold text-slate-800">View Invoices</p>
            <p className="text-xs text-slate-400">Track payments & history</p>
          </div>
          <span className="material-symbols-outlined text-slate-300 ml-auto text-[18px]">chevron_right</span>
        </button>
      </div>
    </div>
  );
}
