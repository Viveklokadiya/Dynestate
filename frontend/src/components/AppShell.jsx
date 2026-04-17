import { useEffect } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";

function SideNavLink({ to, icon, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        isActive
          ? "flex items-center gap-3 bg-white text-secondary rounded-lg px-4 py-3 shadow-sm border border-slate-100 transition-all duration-200"
          : "flex items-center gap-3 text-slate-500 px-4 py-3 hover:bg-slate-100 rounded-lg transition-all duration-200"
      }
    >
      <span className="material-symbols-outlined text-xl">{icon}</span>
      <span className="font-medium font-body">{children}</span>
    </NavLink>
  );
}

function TopNavLink({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        isActive
          ? "text-slate-900 font-bold border-b-2 border-secondary pb-1 font-label text-sm tracking-wide"
          : "text-slate-500 font-medium hover:text-slate-900 transition-colors font-label text-sm tracking-wide"
      }
    >
      {children}
    </NavLink>
  );
}

export default function AppShell() {
  const navigate = useNavigate();
  const email = localStorage.getItem("portalUserEmail");

  useEffect(() => {
    if (!email) {
      navigate("/login", { replace: true });
    }
  }, [email, navigate]);

  function handleLogout() {
    localStorage.removeItem("portalUserEmail");
    navigate("/login", { replace: true });
  }

  const initials = email ? email.charAt(0).toUpperCase() : "U";

  return (
    <div className="bg-surface font-body text-on-surface flex min-h-screen">
      {/* ── Sidebar ── */}
      <aside className="hidden lg:flex flex-col h-screen sticky left-0 top-0 p-4 gap-2 bg-slate-50 w-64 border-r border-slate-100 z-40 flex-shrink-0">
        <div className="px-4 py-6 mb-2">
          <div className="text-lg font-black text-slate-900 uppercase tracking-widest font-headline">
            Dyna Estate
          </div>
          <div className="text-xs font-medium text-slate-500 tracking-wider mt-1">Customer Portal</div>
        </div>

        <nav className="flex-1 flex flex-col gap-1">
          <SideNavLink to="/deals" icon="domain">Portfolio</SideNavLink>
          <SideNavLink to="/properties" icon="explore">Marketplace</SideNavLink>
          <SideNavLink to="/site-visits" icon="calendar_today">Site Visits</SideNavLink>
          <SideNavLink to="/invoices" icon="receipt_long">Financials</SideNavLink>
          <SideNavLink to="/dashboard" icon="contact_support">Support</SideNavLink>
        </nav>

        <div className="mt-auto pt-4 border-t border-slate-100">
          <button
            className="w-full bg-primary text-white rounded-lg py-3 px-4 font-bold font-headline text-sm mb-3 transition-transform active:scale-95 flex items-center justify-center gap-2 hover:opacity-90"
            onClick={() => navigate("/site-visits/book")}
          >
            <span className="material-symbols-outlined text-sm">add</span>
            Book New Visit
          </button>
          <button
            className="flex items-center gap-3 text-slate-500 w-full px-4 py-3 hover:bg-slate-100 rounded-lg transition-all"
            onClick={handleLogout}
          >
            <span className="material-symbols-outlined text-xl">logout</span>
            <span className="font-medium">Log Out</span>
          </button>
        </div>
      </aside>

      {/* ── Main column ── */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Fixed top nav */}
        <header className="fixed top-0 left-0 right-0 lg:left-64 flex justify-between items-center px-8 h-16 bg-slate-50/90 backdrop-blur-md z-50 border-b border-slate-100">
          {/* Mobile brand */}
          <span className="lg:hidden text-xl font-black tracking-tighter text-slate-900 font-headline">
            Dyna Estate
          </span>
          {/* Desktop nav links */}
          <nav className="hidden lg:flex items-center gap-6">
            <TopNavLink to="/dashboard">Dashboard</TopNavLink>
            <TopNavLink to="/properties">Listings</TopNavLink>
            <TopNavLink to="/site-visits">Visits</TopNavLink>
            <TopNavLink to="/invoices">Invoices</TopNavLink>
          </nav>

          {/* Right controls */}
          <div className="flex items-center gap-3">
            <button className="p-2 text-slate-500 hover:text-secondary transition-colors rounded-lg hover:bg-slate-100">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <button className="p-2 text-slate-500 hover:text-secondary transition-colors rounded-lg hover:bg-slate-100">
              <span className="material-symbols-outlined">settings</span>
            </button>
            <div className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center text-sm font-black font-headline cursor-pointer">
              {initials}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="pt-16 flex-1 min-h-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
