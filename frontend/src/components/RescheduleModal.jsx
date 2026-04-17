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
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4"
      style={{ background: "rgba(15,23,42,0.45)", backdropFilter: "blur(6px)" }}
      role="presentation"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-white shadow-modal overflow-hidden animate-fade-up"
        role="dialog"
        aria-modal="true"
        aria-labelledby="reschedule-title"
      >
        <div className="h-1" style={{ background: "linear-gradient(90deg,#0d9488,#0ea5e9,#10b981)" }} />

        <div className="flex items-start justify-between px-6 pt-5 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-teal-50 flex items-center justify-center flex-shrink-0">
              <span className="material-symbols-outlined text-teal-600" style={{ fontSize: 18 }}>edit_calendar</span>
            </div>
            <div>
              <p className="eyebrow">Update your visit</p>
              <h2 id="reschedule-title" className="font-bold text-base text-slate-900">Reschedule Site Visit</h2>
            </div>
          </div>
          <button className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 transition-colors"
            type="button" onClick={onClose} aria-label="Close">
            <span className="material-symbols-outlined" style={{ fontSize: 20 }}>close</span>
          </button>
        </div>

        <div className="px-6 py-5">
          <p className="text-sm text-slate-500 mb-5">
            Current: <strong className="text-slate-800">{formatDateTime(visit.visitDateTime)}</strong>
          </p>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">New Date</label>
                <input name="preferredVisitDate" type="date" required
                  value={formState.preferredVisitDate} onChange={updateField} className="input-field text-sm" />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">New Time</label>
                <input name="preferredVisitTime" type="time" required
                  value={formState.preferredVisitTime} onChange={updateField} className="input-field text-sm" />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">Remarks</label>
              <textarea name="remarks" rows={3} value={formState.remarks}
                onChange={updateField} className="input-field text-sm resize-none" />
            </div>

            <div className="flex gap-3 pt-1">
              <button type="button" onClick={onClose} className="btn-ghost flex-1 py-3 text-sm">Cancel</button>
              <button type="submit" disabled={isSubmitting} className="btn-primary flex-1 py-3 text-sm gap-2 disabled:opacity-60">
                {isSubmitting
                  ? <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Saving…</>
                  : "Save Changes"
                }
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
