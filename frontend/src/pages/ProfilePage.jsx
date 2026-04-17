import { useProfile } from "../hooks/useProfile";

const fmt = n =>
  n != null
    ? new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(Number(n))
    : null;

function Field({ icon, label, value }) {
  return (
    <div className="flex items-start gap-3 py-3.5 border-b border-slate-100 last:border-0">
      <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center flex-shrink-0 mt-0.5">
        <span className="material-symbols-outlined text-slate-400" style={{ fontSize: 16 }}>{icon}</span>
      </div>
      <div className="min-w-0">
        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-0.5">{label}</p>
        <p className="text-sm font-medium text-slate-800 break-words">
          {value || <span className="text-slate-400 font-normal">Not provided</span>}
        </p>
      </div>
    </div>
  );
}

export default function ProfilePage() {
  const profileQuery = useProfile();
  const name  = localStorage.getItem("portalUserName")  || "";
  const email = localStorage.getItem("portalUserEmail") || "";
  const initials = name
    ? name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : email[0]?.toUpperCase() || "U";

  if (profileQuery.isLoading) {
    return (
      <div className="p-8 max-w-2xl mx-auto">
        <div className="card p-12 text-center text-slate-400">
          <span className="material-symbols-outlined text-4xl mb-2 block animate-pulse">person</span>
          Loading profile…
        </div>
      </div>
    );
  }

  if (profileQuery.isError) {
    return (
      <div className="p-8 max-w-2xl mx-auto">
        <div className="alert-error">
          <span className="material-symbols-outlined text-base shrink-0">error</span>
          {profileQuery.error.message}
        </div>
      </div>
    );
  }

  const p = profileQuery.data;

  return (
    <div className="p-6 md:p-8 max-w-2xl mx-auto animate-fade-up">
      {/* Header */}
      <div className="mb-6">
        <p className="eyebrow mb-1">Account</p>
        <h1 className="font-bold text-2xl text-slate-900">My Profile</h1>
        <p className="text-slate-500 text-sm mt-1">Your contact details from our records.</p>
      </div>

      {/* Avatar card */}
      <div className="card p-6 flex items-center gap-5 mb-5">
        <div
          className="w-16 h-16 rounded-2xl bg-teal-600 flex items-center justify-center text-white text-2xl font-bold flex-shrink-0"
          style={{ boxShadow: "0 4px 16px rgba(13,148,136,0.30)" }}
        >
          {initials}
        </div>
        <div>
          <h2 className="font-bold text-xl text-slate-900">{p.fullName || name || "—"}</h2>
          <p className="text-sm text-slate-500 mt-0.5">{p.email || email}</p>
          {p.clientType && (
            <span className="badge badge-teal mt-2">{p.clientType}</span>
          )}
        </div>
      </div>

      {/* Contact details */}
      <div className="card p-6 mb-5">
        <p className="eyebrow mb-4">Contact Information</p>
        <Field icon="mail"       label="Email Address" value={p.email} />
        <Field icon="smartphone" label="Mobile"        value={p.mobile} />
      </div>

      {/* Preferences */}
      <div className="card p-6 mb-5">
        <p className="eyebrow mb-4">Preferences</p>
        <Field icon="location_on"    label="Preferred Location" value={p.preferredLocation} />
        <Field icon="currency_rupee" label="Budget Min"         value={fmt(p.budgetMin)} />
        <Field icon="currency_rupee" label="Budget Max"         value={fmt(p.budgetMax)} />
      </div>

      <p className="text-xs text-slate-400 text-center mt-6">
        To update your details, please contact your property consultant.
      </p>
    </div>
  );
}
