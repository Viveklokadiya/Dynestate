const TABS = [
  { key: "upcoming",  label: "Upcoming"  },
  { key: "completed", label: "Past Visits"},
  { key: "cancelled", label: "Cancelled" },
];

export default function VisitTabs({ activeTab, counts, onChange }) {
  return (
    <div className="flex gap-1 bg-slate-100 rounded-xl p-1" role="tablist">
      {TABS.map((tab) => (
        <button
          key={tab.key}
          type="button"
          role="tab"
          aria-selected={tab.key === activeTab}
          className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-sm font-semibold transition-all ${
            tab.key === activeTab
              ? "bg-white text-teal-700 shadow-sm"
              : "text-slate-500 hover:text-slate-700"
          }`}
          onClick={() => onChange(tab.key)}
        >
          {tab.label}
          {counts[tab.key] > 0 && (
            <span className={`text-[11px] font-bold px-1.5 py-0.5 rounded-full min-w-[20px] text-center ${
              tab.key === activeTab ? "bg-teal-100 text-teal-700" : "bg-slate-200 text-slate-500"
            }`}>
              {counts[tab.key]}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
