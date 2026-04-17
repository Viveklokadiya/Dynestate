import { useEffect, useRef, useState } from "react";

export default function ContactCombobox({ contacts = [], value, onChange, isLoading = false }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);
  const inputRef = useRef(null);

  const filtered = query.trim()
    ? contacts.filter(c =>
        c.fullName?.toLowerCase().includes(query.toLowerCase()) ||
        c.email?.toLowerCase().includes(query.toLowerCase()) ||
        c.mobile?.includes(query)
      )
    : contacts;

  useEffect(() => {
    function onMouseDown(e) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", onMouseDown);
    return () => document.removeEventListener("mousedown", onMouseDown);
  }, []);

  function select(contact) {
    onChange(contact);
    setQuery("");
    setOpen(false);
  }

  function clear() {
    onChange(null);
    setQuery("");
    setTimeout(() => inputRef.current?.focus(), 0);
  }

  const initials = (name) => name ? name.split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase() : "?";

  if (value) {
    return (
      <div className="input-field flex items-center gap-3 justify-between cursor-default">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center flex-shrink-0">
            <span className="text-xs font-bold text-teal-700">{initials(value.fullName)}</span>
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-slate-800 truncate leading-tight">{value.fullName}</p>
            <p className="text-xs text-slate-500 truncate leading-tight">{value.email}{value.mobile ? ` · ${value.mobile}` : ""}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={clear}
          className="p-1 rounded-lg hover:bg-slate-100 flex-shrink-0 transition-colors"
          aria-label="Clear selection"
        >
          <span className="material-symbols-outlined" style={{ fontSize: 16, color: "#94a3b8" }}>close</span>
        </button>
      </div>
    );
  }

  return (
    <div ref={wrapperRef} style={{ position: "relative" }}>
      <div style={{ position: "relative" }}>
        <span
          className="material-symbols-outlined"
          style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", fontSize: 16, color: "#94a3b8", pointerEvents: "none" }}
        >
          {isLoading ? "hourglass_empty" : "search"}
        </span>
        <input
          ref={inputRef}
          type="text"
          placeholder={isLoading ? "Loading contacts…" : "Search by name, email or phone…"}
          value={query}
          disabled={isLoading}
          onChange={e => { setQuery(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          className="input-field text-sm"
          style={{ paddingLeft: 36 }}
        />
      </div>

      {open && !isLoading && (
        <div
          className="absolute z-50 w-full mt-1 bg-white border border-slate-200 rounded-xl overflow-hidden"
          style={{ boxShadow: "0 8px 24px rgba(0,0,0,0.12)", maxHeight: 240 }}
        >
          <div className="overflow-y-auto" style={{ maxHeight: 240 }}>
            {filtered.length === 0 ? (
              <p className="px-4 py-3 text-sm text-slate-400 text-center">No contacts found</p>
            ) : (
              filtered.slice(0, 12).map(c => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => select(c)}
                  className="w-full px-4 py-2.5 flex items-center gap-3 hover:bg-teal-50 transition-colors text-left"
                >
                  <div className="w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-xs font-bold text-teal-700">{initials(c.fullName)}</span>
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-800 truncate">{c.fullName}</p>
                    <p className="text-xs text-slate-500 truncate">{c.email}{c.mobile ? ` · ${c.mobile}` : ""}</p>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
