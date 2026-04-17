const tabs = [
  { key: "upcoming", label: "Upcoming" },
  { key: "completed", label: "Past Visits" },
  { key: "cancelled", label: "Cancelled" }
];

export default function VisitTabs({ activeTab, counts, onChange }) {
  return (
    <div className="flex gap-8 border-b border-outline-variant/30 overflow-x-auto" role="tablist">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          type="button"
          role="tab"
          aria-selected={tab.key === activeTab}
          className={`pb-4 border-b-2 text-sm font-medium whitespace-nowrap transition-colors ${
            tab.key === activeTab
              ? "border-primary text-primary font-bold"
              : "border-transparent text-on-surface-variant hover:text-primary"
          }`}
          onClick={() => onChange(tab.key)}
        >
          {tab.label}
          {counts[tab.key] > 0 && (
            <span
              className={`ml-2 text-xs font-bold px-2 py-0.5 rounded-full ${
                tab.key === activeTab ? "bg-primary text-white" : "bg-surface-container text-on-surface-variant"
              }`}
            >
              {counts[tab.key]}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
