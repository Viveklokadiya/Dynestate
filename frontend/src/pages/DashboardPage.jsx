import { Link } from "react-router-dom";
import { useSiteVisits } from "../hooks/useSiteVisits";
import { useProperties } from "../hooks/useProperties";
import { useInvoices } from "../hooks/useInvoices";

function StatCard({ icon, label, value, color, bg, to }) {
  const inner = (
    <div className="stat-card group cursor-pointer hover:-translate-y-0.5 hover:shadow-card-hover">
      <div className="flex items-start justify-between">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: bg }}>
          <span className="material-symbols-outlined" style={{ fontSize: 20, color }}>{icon}</span>
        </div>
        <span className="material-symbols-outlined text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity" style={{ fontSize: 16 }}>arrow_forward</span>
      </div>
      <p className="text-2xl font-headline font-extrabold text-slate-900 mt-3">{value}</p>
      <p className="text-xs font-semibold text-slate-500">{label}</p>
    </div>
  );
  return to ? <Link to={to}>{inner}</Link> : inner;
}

export default function DashboardPage() {
  const name  = localStorage.getItem("portalUserName") || localStorage.getItem("portalUserEmail") || "there";
  const firstName = name.split(" ")[0];

  const siteVisitsQuery = useSiteVisits();
  const propertiesQuery = useProperties({});
  const invoicesQuery   = useInvoices();

  // siteVisits → plain array; properties → plain array; invoices → { summary, invoices: [] }
  const visits          = Array.isArray(siteVisitsQuery.data) ? siteVisitsQuery.data : [];
  const properties      = Array.isArray(propertiesQuery.data) ? propertiesQuery.data : [];
  const invoiceList     = invoicesQuery.data?.invoices ?? [];

  const pendingVisits   = visits.filter(v => v.status === "pending").length;
  const approvedVisits  = visits.filter(v => v.status === "approved").length;
  const totalProperties = properties.length;
  const unpaidInvoices  = invoiceList.filter(i => i.status === "pending" || i.status === "unpaid" || i.status === "overdue").length;

  const recentVisits = visits.slice(0, 5);

  const statusMeta = {
    pending:   { label: "Pending",   cls: "badge-amber"   },
    approved:  { label: "Approved",  cls: "badge-emerald" },
    rejected:  { label: "Rejected",  cls: "badge-rose"    },
    completed: { label: "Completed", cls: "badge-teal"    }
  };

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto space-y-8">

      {/* Welcome */}
      <div className="animate-fade-up">
        <p className="eyebrow mb-1">Overview</p>
        <h1 className="font-headline font-extrabold text-3xl text-slate-900">
          Welcome back, {firstName} 👋
        </h1>
        <p className="text-sm text-slate-500 mt-1">Here's what's happening with your properties today.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 animate-fade-up" style={{ animationDelay: "0.05s" }}>
        <StatCard to="/properties"  icon="apartment"       label="Available Properties" value={totalProperties} color="#0ea5e9" bg="#e0f2fe" />
        <StatCard to="/site-visits" icon="calendar_clock"  label="Pending Visits"       value={pendingVisits}   color="#f97316" bg="#ffedd5" />
        <StatCard to="/site-visits" icon="event_available" label="Approved Visits"      value={approvedVisits}  color="#10b981" bg="#d1fae5" />
        <StatCard to="/invoices"    icon="receipt_long"    label="Unpaid Invoices"      value={unpaidInvoices}  color="#f43f5e" bg="#ffe4e6" />
      </div>

      {/* Recent site visits */}
      <div className="card overflow-hidden animate-fade-up" style={{ animationDelay: "0.10s" }}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
          <div>
            <p className="eyebrow mb-0.5">Activity</p>
            <h2 className="font-headline font-bold text-lg text-slate-900">Recent Site Visits</h2>
          </div>
          <Link to="/site-visits" className="text-xs font-semibold text-teal-600 hover:underline flex items-center gap-1">
            View all <span className="material-symbols-outlined" style={{ fontSize: 14 }}>arrow_forward</span>
          </Link>
        </div>

        {siteVisitsQuery.isLoading && <div className="p-8 text-center text-sm text-slate-400">Loading…</div>}
        {siteVisitsQuery.isError && (
          <div className="p-6"><p className="alert-error"><span className="material-symbols-outlined text-base">error</span>{siteVisitsQuery.error.message}</p></div>
        )}

        {!siteVisitsQuery.isLoading && recentVisits.length === 0 && (
          <div className="p-10 text-center">
            <span className="material-symbols-outlined text-4xl text-slate-300 block mb-2">calendar_month</span>
            <p className="text-sm text-slate-500">No site visits yet.</p>
            <Link to="/properties" className="btn-primary inline-flex gap-1.5 mt-4 text-sm px-4 py-2">Browse Properties</Link>
          </div>
        )}

        {recentVisits.length > 0 && (
          <div className="divide-y divide-slate-100">
            {recentVisits.map(v => {
              const meta = statusMeta[v.status] ?? { label: v.status, cls: "badge-teal" };
              return (
                <div key={v.id} className="flex items-center justify-between px-5 py-3.5 hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-8 h-8 rounded-xl bg-sky-50 flex items-center justify-center flex-shrink-0">
                      <span className="material-symbols-outlined" style={{ fontSize: 16, color: "#0ea5e9" }}>apartment</span>
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-800 truncate">{v.propertyName ?? "Property"}</p>
                      <p className="text-xs text-slate-400">{v.preferredVisitDate}</p>
                    </div>
                  </div>
                  <span className={meta.cls}>{meta.label}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Quick actions */}
      <div className="card p-5 animate-fade-up" style={{ animationDelay: "0.15s" }}>
        <p className="eyebrow mb-3">Quick Actions</p>
        <div className="flex flex-wrap gap-3">
          <Link to="/properties"  className="btn-primary gap-1.5 text-sm"><span className="material-symbols-outlined" style={{ fontSize: 16 }}>search</span>Browse Properties</Link>
          <Link to="/site-visits" className="btn-secondary gap-1.5 text-sm"><span className="material-symbols-outlined" style={{ fontSize: 16 }}>calendar_month</span>My Site Visits</Link>
          <Link to="/invoices"    className="btn-ghost gap-1.5 text-sm"><span className="material-symbols-outlined" style={{ fontSize: 16 }}>receipt_long</span>View Invoices</Link>
        </div>
      </div>
    </div>
  );
}
