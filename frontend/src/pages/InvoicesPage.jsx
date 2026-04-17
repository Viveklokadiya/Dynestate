export default function InvoicesPage() {
  return (
    <div className="pb-12 px-6 md:px-12 max-w-7xl mx-auto w-full pt-10">
      {/* Header row */}
      <div className="flex flex-col lg:flex-row gap-8 mb-10">
        <div className="flex-1">
          <span className="text-xs font-bold tracking-[0.2em] text-on-secondary-container uppercase mb-3 block">
            Accounting &amp; Finance
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-primary font-headline tracking-tight mb-3">
            My Invoices
          </h1>
          <p className="text-on-surface-variant text-base max-w-lg leading-relaxed">
            Access and manage your comprehensive financial history with Dyna Estate. Review transaction
            details, track payment statuses, and maintain your investment records.
          </p>
        </div>

        {/* Total outstanding card */}
        <div className="bg-primary text-white rounded-xl p-8 min-w-[280px] flex flex-col justify-between">
          <p className="text-xs font-bold tracking-widest uppercase" style={{ color: "#d9e2ff" }}>
            Total Outstanding
          </p>
          <div className="mt-4">
            <h2 className="text-3xl font-black font-headline tracking-tight">
              $0.00 <span className="text-lg font-normal opacity-70">USD</span>
            </h2>
            <p className="text-xs mt-3 opacity-60">No outstanding invoices</p>
          </div>
        </div>
      </div>

      {/* Summary stat cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {[
          { icon: "receipt_long", label: "Total Paid (YTD)", value: "$0.00" },
          { icon: "pending_actions", label: "Pending Approval", value: "$0.00" },
          { icon: "event_busy", label: "Overdue Amount", value: "$0.00", danger: true }
        ].map(({ icon, label, value, danger }) => (
          <div key={label} className="bg-surface-container-lowest rounded-xl p-8 shadow-sm">
            <span
              className="material-symbols-outlined mb-4 block"
              style={{ fontSize: "28px", color: danger ? "#ba1a1a" : "#3f6653" }}
            >
              {icon}
            </span>
            <p className="text-sm text-on-surface-variant mb-2">{label}</p>
            <p
              className="text-2xl font-black font-headline"
              style={{ color: danger ? "#ba1a1a" : "#00081e" }}
            >
              {value}
            </p>
          </div>
        ))}
      </div>

      {/* Transactions table */}
      <div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden">
        <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-outline-variant/20">
          <h3 className="font-bold text-primary font-headline text-lg">Recent Transactions</h3>
          <div className="flex gap-3">
            <div className="relative">
              <span
                className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline"
                style={{ fontSize: "18px" }}
              >
                search
              </span>
              <input
                type="text"
                placeholder="Search by invoice or property…"
                className="pl-9 pr-4 py-2 rounded-lg border border-outline-variant bg-surface-container-low text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20 w-52"
              />
            </div>
            <button className="flex items-center gap-2 border border-outline-variant rounded-lg px-4 py-2 text-sm font-medium text-on-surface hover:bg-surface-container transition-colors">
              <span className="material-symbols-outlined" style={{ fontSize: "16px" }}>filter_list</span>
              Filter
            </button>
          </div>
        </div>

        {/* Table header */}
        <div className="grid grid-cols-6 gap-4 px-6 py-3 border-b border-outline-variant/10 bg-surface-container-low">
          {["Invoice Number", "Property / Deal", "Amount", "Date", "Status", "Actions"].map((h) => (
            <p key={h} className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">
              {h}
            </p>
          ))}
        </div>

        {/* Empty state */}
        <div className="px-6 py-16 text-center">
          <span
            className="material-symbols-outlined mb-4 block text-outline mx-auto"
            style={{ fontSize: "48px" }}
          >
            receipt_long
          </span>
          <p className="font-bold text-on-surface mb-1">No invoices yet</p>
          <p className="text-on-surface-variant text-sm">
            Your invoice history will appear here once transactions are processed.
          </p>
        </div>

        {/* Footer pagination */}
        <div className="px-6 py-4 border-t border-outline-variant/20 flex items-center justify-between">
          <p className="text-sm text-on-surface-variant">Showing 0 invoices</p>
          <div className="flex gap-2">
            <button className="p-2 rounded-lg border border-outline-variant hover:bg-surface-container disabled:opacity-40" disabled>
              <span className="material-symbols-outlined" style={{ fontSize: "18px" }}>chevron_left</span>
            </button>
            <button className="p-2 rounded-lg border border-outline-variant hover:bg-surface-container disabled:opacity-40" disabled>
              <span className="material-symbols-outlined" style={{ fontSize: "18px" }}>chevron_right</span>
            </button>
          </div>
        </div>
      </div>

      {/* Support banner */}
      <div className="mt-8 bg-surface-container-lowest rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-tertiary-fixed flex items-center justify-center flex-shrink-0">
            <span className="material-symbols-outlined" style={{ fontSize: "22px", color: "#261900" }}>
              headset_mic
            </span>
          </div>
          <div>
            <p className="font-bold text-on-surface">Need assistance with your billing?</p>
            <p className="text-on-surface-variant text-sm">
              Our concierge team is available 24/7 to resolve any discrepancies.
            </p>
          </div>
        </div>
        <button className="border border-outline-variant rounded-lg px-6 py-3 font-bold text-sm text-on-surface hover:bg-surface-container transition-colors whitespace-nowrap">
          Contact Billing Support
        </button>
      </div>
    </div>
  );
}
