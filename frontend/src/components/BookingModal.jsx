import { useEffect, useState } from "react";

const emptyForm = { preferredVisitDate: "", preferredVisitTime: "", remarks: "" };

export default function BookingModal({ property, isOpen, isSubmitting, onClose, onSubmit }) {
  const [formState, setFormState] = useState(emptyForm);

  useEffect(() => { if (isOpen) setFormState(emptyForm); }, [isOpen, property?.id]);

  if (!isOpen || !property) return null;

  function updateField(e) { setFormState(cur => ({ ...cur, [e.target.name]: e.target.value })); }
  async function handleSubmit(e) { e.preventDefault(); await onSubmit({ propertyId: property.id, ...formState }); }

  const labelCls = "block text-[10px] font-bold uppercase tracking-wider text-on-surface-mid mb-1.5";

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
        aria-labelledby="booking-title"
      >
        {/* Top accent */}
        <div className="h-1" style={{ background: "linear-gradient(90deg,#0d9488,#0ea5e9,#10b981)" }} />

        {/* Header */}
        <div className="flex items-start justify-between px-6 pt-5 pb-4 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-primary-soft flex items-center justify-center flex-shrink-0">
              <span className="material-symbols-outlined text-primary" style={{ fontSize: 18 }}>calendar_add_on</span>
            </div>
            <div>
              <p className="eyebrow">Request a visit</p>
              <h2 id="booking-title" className="font-headline font-bold text-base text-on-surface">Book Site Visit</h2>
            </div>
          </div>
          <button
            className="p-1.5 rounded-lg text-on-surface-dim hover:bg-surface-2 transition-colors"
            type="button" onClick={onClose} aria-label="Close"
          >
            <span className="material-symbols-outlined" style={{ fontSize: 20 }}>close</span>
          </button>
        </div>

        {/* Form */}
        <div className="px-6 py-5">
          <form className="space-y-4" onSubmit={handleSubmit}>
            {/* Property */}
            <div>
              <label className={labelCls}>Selected Property</label>
              <div className="input-field flex items-center gap-2 bg-primary-soft border-primary-mid text-primary-dark cursor-default">
                <span className="material-symbols-outlined" style={{ fontSize: 15 }}>apartment</span>
                <span className="text-sm font-medium">{property.name}</span>
              </div>
            </div>

            {/* Date + Time */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelCls} htmlFor="bk-date">Preferred Date</label>
                <input id="bk-date" name="preferredVisitDate" type="date" required value={formState.preferredVisitDate} onChange={updateField} className="input-field text-sm" />
              </div>
              <div>
                <label className={labelCls} htmlFor="bk-time">Preferred Time</label>
                <input id="bk-time" name="preferredVisitTime" type="time" required value={formState.preferredVisitTime} onChange={updateField} className="input-field text-sm" />
              </div>
            </div>

            {/* Remarks */}
            <div>
              <label className={labelCls} htmlFor="bk-remarks">Remarks</label>
              <textarea id="bk-remarks" name="remarks" rows={3} placeholder="Optional notes for the agent" value={formState.remarks} onChange={updateField} className="input-field text-sm resize-none" />
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-1">
              <button type="button" onClick={onClose} className="btn-ghost flex-1 py-3 text-sm">Cancel</button>
              <button type="submit" disabled={isSubmitting} className="btn-primary flex-1 py-3 text-sm flex items-center justify-center gap-2 disabled:opacity-60">
                {isSubmitting
                  ? <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Submitting…</>
                  : <><span className="material-symbols-outlined" style={{ fontSize: 15 }}>check</span>Confirm Booking</>
                }
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
