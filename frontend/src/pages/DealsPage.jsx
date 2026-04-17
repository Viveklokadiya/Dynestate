import { useNavigate } from "react-router-dom";

export default function DealsPage() {
  const navigate = useNavigate();

  return (
    <div className="pb-12 px-6 md:px-12 max-w-7xl mx-auto w-full pt-10">
      {/* Header */}
      <div className="mb-10 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <div>
          <span className="text-xs font-bold tracking-[0.2em] text-on-secondary-container bg-secondary-container px-3 py-1 rounded-full uppercase mb-4 inline-block">
            Active Portfolio
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-primary font-headline tracking-tight mb-2">
            My Deals
          </h1>
          <p className="text-on-surface-variant text-base max-w-lg">
            Manage and track your ongoing property transactions and historical investments.
          </p>
        </div>
        <div className="flex gap-3 flex-shrink-0">
          <select className="border border-outline-variant rounded-lg px-4 py-2 text-sm text-on-surface font-body bg-white focus:outline-none focus:ring-2 focus:ring-primary/20">
            <option>All Statuses</option>
            <option>In Progress</option>
            <option>Under Review</option>
            <option>Closed</option>
          </select>
          <button className="flex items-center gap-2 border border-outline-variant rounded-lg px-4 py-2 text-sm font-medium text-on-surface hover:bg-surface-container transition-colors">
            <span className="material-symbols-outlined" style={{ fontSize: "16px" }}>sort</span>
            Sort by Date
          </button>
        </div>
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Portfolio health + active deals */}
        <div className="lg:col-span-2 space-y-6">
          {/* Portfolio health card */}
          <div className="bg-secondary-container rounded-xl p-8">
            <div className="flex items-start gap-2 mb-3">
              <span className="material-symbols-outlined text-secondary" style={{ fontSize: "20px" }}>
                trending_up
              </span>
              <h3 className="font-bold text-secondary font-headline text-xl">Portfolio Health</h3>
            </div>
            <p className="text-secondary text-sm leading-relaxed mb-6">
              No active deals yet. Your portfolio health will be displayed here once deals are added to your account.
            </p>
            <div>
              <div className="h-2 bg-secondary/20 rounded-full overflow-hidden mb-2">
                <div className="bg-secondary h-full w-0 transition-all duration-700" />
              </div>
              <p className="text-xs font-bold text-secondary uppercase tracking-widest">Target Yield Achieved</p>
            </div>
          </div>

          {/* Active deals placeholder */}
          <div className="bg-surface-container-lowest rounded-xl p-8 text-center">
            <span
              className="material-symbols-outlined mb-4 block text-outline"
              style={{ fontSize: "48px" }}
            >
              handshake
            </span>
            <p className="font-bold text-on-surface mb-2">No Active Deals</p>
            <p className="text-on-surface-variant text-sm mb-6">
              Your active property deals will appear here once you begin transactions.
            </p>
            <button
              className="bg-primary text-white px-6 py-3 rounded-lg font-bold text-sm hover:opacity-90 transition-opacity"
              onClick={() => navigate("/properties")}
            >
              Browse Properties
            </button>
          </div>
        </div>

        {/* Right sidebar */}
        <div className="space-y-6">
          {/* Need help widget */}
          <div className="bg-primary rounded-xl p-6">
            <p className="font-bold text-white text-base mb-2">Need help with a transaction?</p>
            <p className="text-primary-fixed-dim text-sm leading-relaxed mb-5">
              Your dedicated advisor is available for a call to discuss your current deals.
            </p>
            <button
              className="w-full py-3 rounded-lg font-bold text-sm hover:opacity-90 transition-opacity"
              style={{ background: "#e9c176", color: "#261900" }}
            >
              Contact Advisor
            </button>
          </div>

          {/* Quick stats */}
          <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm">
            <p className="text-xs font-bold text-on-surface-variant tracking-widest uppercase mb-4">
              Quick Stats
            </p>
            <div className="space-y-3">
              {[
                { label: "Active Equity", value: "$0.00" },
                { label: "Pending ROI", value: "+$0" },
                { label: "Avg. Timeline", value: "—" }
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between items-center">
                  <span className="text-sm text-on-surface-variant">{label}</span>
                  <span className="font-bold text-primary text-sm">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Historical transactions */}
      <div className="mt-10">
        <p className="text-xs font-bold text-on-surface-variant tracking-widest uppercase mb-4">
          Historical Transactions
        </p>
        <div className="bg-surface-container-lowest rounded-xl p-8 text-center text-on-surface-variant text-sm">
          No historical transactions yet.
        </div>
      </div>
    </div>
  );
}
