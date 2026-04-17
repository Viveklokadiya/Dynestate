import { useEffect } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";

function NavItem({ to, icon, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        isActive
          ? "flex items-center gap-3 bg-white text-secondary rounded-lg px-3 py-2.5 shadow-sm border border-slate-100 transition-all"
          : "flex items-center gap-3 text-slate-500 px-3 py-2.5 hover:bg-white hover:text-slate-700 rounded-lg transition-all"
      }
    >
      <span className="material-symbols-outlined text-[20px]">{icon}</span>
      <span className="font-medium text-sm font-body">{children}</span>
    </NavLink>
  );
}

export default function AppShell() {
  const navigate = useNavigate();
  const email = localStorage.getItem("portalUserEmail");
  const name = localStorage.getItem("portalUserName") || email || "";

  useEffect(() => {
    if (!email) navigate("/login", { replace: true });
  }, [email, navigate]);

  function handleLogout() {
    localStorage.removeItem("portalUserEmail");
    localStorage.removeItem("portalUserName");
    navigate("/login", { replace: true });
  }

  const initials = name ? name.charAt(0).toUpperCase() : "U";

  return (
    <div className="bg-slate-50 font-body text-on-surface flex min-h-screen">
      {/* Sidebar */}
      <aside className="hidden lg:flex print:hidden flex-col h-screen sticky left-0 top-0 w-56 bg-white border-r border-slate-100 z-40 flex-shrink-0">
        <div className="px-4 py-5 border-b border-slate-100">
          <div className="text-base font-black text-slate-900 uppercase tracking-widest font-headline">
            Dyna Estate
          </div>
          <div className="text-xs text-slate-400 mt-0.5">Customer Portal</div>
        </div>

        <nav className="flex-1 p-3 flex flex-col gap-0.5">
          <NavItem to="/dashboard" icon="dashboard">Dashboard</NavItem>
          <NavItem to="/properties" icon="apartment">Properties</NavItem>
          <NavItem to="/site-visits" icon="calendar_today">Site Visits</NavItem>
          <NavItem to="/invoices" icon="receipt_long">Invoices</NavItem>
        </nav>

        <div className="p-3 border-t border-slate-100">
          <div className="flex items-center gap-3 px-3 py-2 mb-1">
            <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-xs font-black font-headline flex-shrink-0">
              {initials}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-slate-700 truncate">{name}</p>
            </div>
          </div>
          <button
            className="flex items-center gap-3 text-slate-400 w-full px-3 py-2 hover:bg-slate-50 rounded-lg transition-all text-sm"
            onClick={handleLogout}
          >
            <span className="material-symbols-outlined text-[18px]">logout</span>
            <span>Log out</span>
          </button>
        </div>
      </aside>

      {/* Main column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="print:hidden sticky top-0 flex justify-between items-center px-6 h-14 bg-white/90 backdrop-blur-md z-50 border-b border-slate-100">
          <span className="lg:hidden text-base font-black tracking-widest text-slate-900 font-headline uppercase">
            Dyna Estate
          </span>
          {/* Mobile nav */}
          <nav className="lg:hidden flex items-center gap-1 overflow-x-auto">
            <NavLink to="/dashboard" className={({ isActive }) => `px-3 py-1.5 rounded text-xs font-semibold whitespace-nowrap transition-colors ${isActive ? "bg-slate-100 text-slate-900" : "text-slate-500"}`}>Dashboard</NavLink>
            <NavLink to="/properties" className={({ isActive }) => `px-3 py-1.5 rounded text-xs font-semibold whitespace-nowrap transition-colors ${isActive ? "bg-slate-100 text-slate-900" : "text-slate-500"}`}>Properties</NavLink>
            <NavLink to="/site-visits" className={({ isActive }) => `px-3 py-1.5 rounded text-xs font-semibold whitespace-nowrap transition-colors ${isActive ? "bg-slate-100 text-slate-900" : "text-slate-500"}`}>Visits</NavLink>
            <NavLink to="/invoices" className={({ isActive }) => `px-3 py-1.5 rounded text-xs font-semibold whitespace-nowrap transition-colors ${isActive ? "bg-slate-100 text-slate-900" : "text-slate-500"}`}>Invoices</NavLink>
          </nav>
          <div className="flex items-center gap-2 ml-auto">
            <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-xs font-black font-headline cursor-pointer">
              {initials}
            </div>
            <button
              className="lg:hidden text-slate-400 hover:text-slate-700 p-1.5 rounded-lg"
              onClick={handleLogout}
              title="Log out"
            >
              <span className="material-symbols-outlined text-[18px]">logout</span>
            </button>
          </div>
        </header>

        <main className="flex-1 min-h-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
