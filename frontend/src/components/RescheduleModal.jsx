import { useEffect, useState } from "react";
import { formatDateTime } from "../services/formatters";

const emptyForm = {
  preferredVisitDate: "",
  preferredVisitTime: "",
  remarks: ""
};

export default function RescheduleModal({ visit, isOpen, isSubmitting, onClose, onSubmit }) {
  const [formState, setFormState] = useState(emptyForm);

  useEffect(() => {
    if (isOpen) {
      const visitDate = visit?.visitDateTime ? new Date(visit.visitDateTime) : null;
      setFormState({
        preferredVisitDate: visitDate ? visitDate.toISOString().slice(0, 10) : "",
        preferredVisitTime: visitDate ? visitDate.toISOString().slice(11, 16) : "",
        remarks: visit?.remarks || ""
      });
    }
  }, [isOpen, visit?.id]);

  if (!isOpen || !visit) {
    return null;
  }

  function updateField(event) {
    setFormState((currentValue) => ({
      ...currentValue,
      [event.target.name]: event.target.value
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    await onSubmit(formState);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
      role="presentation"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="bg-white rounded-xl shadow-2xl w-full max-w-md"
        role="dialog"
        aria-modal="true"
        aria-labelledby="reschedule-title"
      >
        {/* Header */}
        <div className="flex items-start justify-between p-6 border-b border-outline-variant/20">
          <div>
            <p className="text-xs font-bold tracking-widest uppercase text-on-secondary-container mb-1">
              Update your visit
            </p>
            <h2 id="reschedule-title" className="text-xl font-bold text-primary font-headline">
              Reschedule Site Visit
            </h2>
          </div>
          <button
            className="p-1 text-outline hover:text-on-surface transition-colors rounded"
            type="button"
            onClick={onClose}
            aria-label="Close reschedule form"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Body */}
        <div className="p-6">
          <p className="text-sm text-on-surface-variant mb-6">
            Current slot: <strong className="text-on-surface">{formatDateTime(visit.visitDateTime)}</strong>
          </p>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-1.5 block">
                  New Date
                </label>
                <input
                  name="preferredVisitDate"
                  type="date"
                  required
                  value={formState.preferredVisitDate}
                  onChange={updateField}
                  className="w-full bg-surface-container-low border border-outline-variant rounded-lg px-3 py-2.5 text-on-surface text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-1.5 block">
                  New Time
                </label>
                <input
                  name="preferredVisitTime"
                  type="time"
                  required
                  value={formState.preferredVisitTime}
                  onChange={updateField}
                  className="w-full bg-surface-container-low border border-outline-variant rounded-lg px-3 py-2.5 text-on-surface text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-1.5 block">
                Remarks
              </label>
              <textarea
                name="remarks"
                rows={3}
                value={formState.remarks}
                onChange={updateField}
                className="w-full bg-surface-container-low border border-outline-variant rounded-lg px-3 py-2.5 text-on-surface text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
              />
            </div>

            <div className="flex gap-3 pt-2">
              <button
                className="flex-1 border border-outline-variant rounded-lg py-3 text-sm font-bold text-on-surface hover:bg-surface-container transition-colors"
                type="button"
                onClick={onClose}
              >
                Cancel
              </button>
              <button
                className="flex-1 bg-primary text-white rounded-lg py-3 text-sm font-bold hover:opacity-90 transition-opacity disabled:opacity-50"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Saving…" : "Save Changes"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
