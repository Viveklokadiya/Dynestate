import { useEffect, useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";

const NAV = [
  { to: "/dashboard",   icon: "grid_view",      label: "Dashboard"  },
  { to: "/properties",  icon: "apartment",       label: "Properties" },
  { to: "/site-visits", icon: "calendar_month",  label: "Site Visits"},
  { to: "/invoices",    icon: "receipt_long",    label: "Invoices"   },
  { to: "/profile",     icon: "manage_accounts", label: "Profile"    }
];

export default function AppShell() {
  const navigate     = useNavigate();
  const email        = localStorage.getItem("portalUserEmail");
  const name         = localStorage.getItem("portalUserName") || email || "";
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!email) navigate("/login", { replace: true });
  }, [email, navigate]);

  function handleLogout() {
    localStorage.removeItem("portalUserEmail");
    localStorage.removeItem("portalUserName");
    navigate("/login", { replace: true });
  }

  const initials = name ? name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2) : "U";

  return (
    <div className="flex min-h-screen bg-slate-50 font-body">

      {/* ── Sidebar ── */}
      <aside className={[
        "fixed inset-y-0 left-0 z-30 w-60 flex flex-col transition-transform duration-300",
        "bg-white border-r border-slate-200",
        mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
      ].join(" ")}>

        {/* Brand */}
        <div className="flex items-center gap-2.5 px-5 py-5 border-b border-slate-100">
          <div className="w-8 h-8 rounded-xl bg-teal-600 flex items-center justify-center flex-shrink-0"
            style={{ boxShadow: "0 4px 12px rgba(13,148,136,0.25)" }}>
            <span className="material-symbols-outlined text-white" style={{ fontSize: 17 }}>domain</span>
          </div>
          <div>
            <p className="font-headline font-bold text-sm text-slate-900 leading-tight">Dyna Estate</p>
            <p className="text-[10px] font-semibold text-slate-400 leading-tight tracking-wider uppercase">Customer Portal</p>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-0.5">
          <p className="px-2 pb-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">Menu</p>
          {NAV.map(({ to, icon, label }) => (
            <NavLink key={to} to={to}
              className={({ isActive }) => [
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150",
                isActive
                  ? "bg-teal-50 text-teal-700 font-semibold"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
              ].join(" ")}
            >
              {({ isActive }) => (
                <>
                  <span className="material-symbols-outlined flex-shrink-0"
                    style={{ fontSize: 19, color: isActive ? "#0f766e" : undefined }}>
                    {icon}
                  </span>
                  {label}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* User */}
        <div className="px-3 py-4 border-t border-slate-100 space-y-1">
          <div className="flex items-center gap-3 px-3 py-2.5">
            <div className="w-7 h-7 rounded-full bg-teal-50 flex items-center justify-center flex-shrink-0">
              <span className="text-xs font-bold text-teal-700">{initials}</span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-slate-800 truncate">{name}</p>
              <p className="text-[11px] text-slate-400 truncate">{email}</p>
            </div>
          </div>
          <button onClick={handleLogout}
            className="flex items-center gap-2.5 w-full px-3 py-2 rounded-xl text-sm text-rose-500 hover:bg-rose-50 transition-colors">
            <span className="material-symbols-outlined" style={{ fontSize: 17 }}>logout</span>
            Sign out
          </button>
        </div>
      </aside>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-20 bg-black/20 md:hidden"
          onClick={() => setMobileOpen(false)} />
      )}

      {/* ── Main ── */}
      <div className="flex-1 flex flex-col md:ml-60">
        <header className="sticky top-0 z-10 flex items-center justify-between px-4 h-14 bg-white/90 backdrop-blur border-b border-slate-200">
          <button className="md:hidden p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors"
            onClick={() => setMobileOpen(v => !v)} aria-label="Toggle menu">
            <span className="material-symbols-outlined">{mobileOpen ? "close" : "menu"}</span>
          </button>
          <div className="hidden md:block" />
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-teal-50 text-teal-700 text-xs font-semibold">
              <span className="material-symbols-outlined" style={{ fontSize: 14 }}>verified_user</span>
              Customer
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-auto"><Outlet /></main>
      </div>
    </div>
  );
}
