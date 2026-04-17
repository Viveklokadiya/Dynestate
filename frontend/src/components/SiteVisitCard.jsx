import { formatDateTime } from "../services/formatters";

function StatusBadge({ status }) {
  const colours = {
    Scheduled: "bg-secondary-container text-on-secondary-fixed-variant",
    Planned: "bg-surface-container text-on-surface-variant",
    Completed: "bg-primary-fixed text-on-primary-fixed",
    Cancelled: "bg-error-container text-on-error-container"
  };
  return (
    <span
      className={`text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full inline-block ${colours[status] ?? "bg-surface-container text-on-surface-variant"}`}
    >
      {status}
    </span>
  );
}

export default function SiteVisitCard({ visit, onCancel, onReschedule, featured }) {
  if (featured) {
    return (
      <div className="xl:col-span-2 bg-surface-container-lowest rounded-xl p-8 flex flex-col md:flex-row gap-8 items-center shadow-sm relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-secondary-container/20 rounded-bl-full -mr-16 -mt-16" />
        {/* Placeholder image */}
        <div className="w-full md:w-72 h-48 rounded-lg overflow-hidden flex-shrink-0 bg-surface-container-highest flex items-center justify-center">
          <span className="material-symbols-outlined text-outline" style={{ fontSize: "48px" }}>domain</span>
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-start mb-4">
            <div>
              <StatusBadge status={visit.status} />
              <h3 className="text-2xl font-bold text-primary font-headline mt-3 mb-1">
                {visit.propertyName || "Property Visit"}
              </h3>
              {visit.location && (
                <p className="text-on-surface-variant text-sm flex items-center gap-1">
                  <span className="material-symbols-outlined" style={{ fontSize: "16px" }}>location_on</span>
                  {visit.location}
                </p>
              )}
            </div>
            <div className="text-right flex-shrink-0 ml-4">
              <p className="text-xl font-black text-primary font-headline">
                {new Date(visit.visitDateTime).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
              </p>
              <p className="text-sm text-on-surface-variant">
                {new Date(visit.visitDateTime).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}
              </p>
            </div>
          </div>
          {visit.assignedAgentName && (
            <div className="mb-6">
              <p className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2">
                Assigned Agent
              </p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-xs font-black font-headline">
                  {visit.assignedAgentName.charAt(0)}
                </div>
                <p className="font-bold text-primary">{visit.assignedAgentName}</p>
                <div className="flex gap-2 ml-auto">
                  <button className="w-9 h-9 rounded border border-outline-variant flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition-colors">
                    <span className="material-symbols-outlined" style={{ fontSize: "18px" }}>chat</span>
                  </button>
                  <button className="w-9 h-9 rounded border border-outline-variant flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition-colors">
                    <span className="material-symbols-outlined" style={{ fontSize: "18px" }}>call</span>
                  </button>
                </div>
              </div>
            </div>
          )}
          <div className="flex flex-wrap gap-3">
            <button className="bg-primary text-white px-6 py-2.5 rounded-lg font-bold text-sm hover:opacity-90 transition-opacity">
              View Details
            </button>
            {visit.canReschedule && (
              <button
                className="border border-outline-variant px-6 py-2.5 rounded-lg font-bold text-sm text-on-surface hover:bg-surface-container transition-colors"
                onClick={() => onReschedule(visit)}
              >
                Reschedule
              </button>
            )}
            {visit.canCancel && (
              <button
                className="text-error text-sm font-bold hover:underline px-2"
                onClick={() => onCancel(visit)}
              >
                Cancel Visit
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm">
      <div className="flex justify-between items-start mb-3">
        <StatusBadge status={visit.status} />
        <p className="text-xs text-on-surface-variant">
          {new Date(visit.visitDateTime).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
        </p>
      </div>

      <div className="w-full h-32 rounded-lg bg-surface-container-high mb-3 flex items-center justify-center overflow-hidden">
        <span className="material-symbols-outlined text-outline" style={{ fontSize: "36px" }}>domain</span>
      </div>

      <h3 className="font-bold text-primary font-headline mb-1 truncate">
        {visit.propertyName || "Property Visit"}
      </h3>
      {visit.location && (
        <p className="text-xs text-on-surface-variant flex items-center gap-1 mb-3">
          <span className="material-symbols-outlined" style={{ fontSize: "14px" }}>location_on</span>
          {visit.location}
        </p>
      )}

      {visit.assignedAgentName && (
        <div className="flex items-center gap-2 mb-4">
          <div className="w-6 h-6 rounded-full bg-secondary-container flex items-center justify-center text-xs font-black text-secondary">
            {visit.assignedAgentName.charAt(0)}
          </div>
          <p className="text-xs text-on-surface-variant">{visit.assignedAgentName}</p>
        </div>
      )}

      <button
        className="w-full border border-outline-variant rounded-lg py-2 text-sm font-medium text-on-surface hover:bg-surface-container transition-colors"
        onClick={() => onReschedule(visit)}
      >
        Manage Visit
      </button>
    </div>
  );
}
