import { Link } from "react-router-dom";
import { useInvoices } from "../hooks/useInvoices";

const fmt = n => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(Number(n || 0));

export default function InvoicesPage() {
  const invoicesQuery = useInvoices();
  const invoices = invoicesQuery.data?.invoices ?? [];
  const { isLoading, isError, error } = invoicesQuery;

  const totalAmount = invoices.reduce((s, i) => s + Number(i.amount ?? 0), 0);

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto space-y-6">

      {/* Header */}
      <div className="animate-fade-up">
        <p className="eyebrow mb-1">Finance</p>
        <h1 className="font-headline font-extrabold text-3xl text-on-surface">Invoices</h1>
        <p className="text-sm text-on-surface-muted mt-1">All payments received.</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 gap-4 animate-fade-up" style={{ animationDelay: "0.05s" }}>
        {[
          { label: "Total Invoices", value: invoices.length, icon: "receipt_long",  color: "#0ea5e9", bg: "#e0f2fe" },
          { label: "Total Paid",     value: fmt(totalAmount), icon: "check_circle", color: "#10b981", bg: "#d1fae5" },
        ].map(({ label, value, icon, color, bg }) => (
          <div key={label} className="stat-card">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-2" style={{ background: bg }}>
              <span className="material-symbols-outlined" style={{ fontSize: 19, color }}>{icon}</span>
            </div>
            <p className="font-headline font-extrabold text-xl text-on-surface">{value}</p>
            <p className="text-xs font-semibold text-on-surface-muted">{label}</p>
          </div>
        ))}
      </div>

      {/* Table card */}
      <div className="card overflow-hidden animate-fade-up" style={{ animationDelay: "0.10s" }}>
        <div className="px-5 py-4 border-b border-border">
          <h2 className="font-headline font-bold text-lg text-on-surface">Payment History</h2>
        </div>

        {isLoading && <div className="p-10 text-center text-sm text-on-surface-muted">Loading invoices…</div>}
        {isError   && (
          <div className="p-6">
            <p className="alert-error"><span className="material-symbols-outlined text-base">error</span>{error.message}</p>
          </div>
        )}

        {!isLoading && !isError && invoices.length === 0 && (
          <div className="p-12 text-center">
            <span className="material-symbols-outlined text-4xl text-on-surface-dim block mb-2">receipt_long</span>
            <p className="text-sm text-on-surface-muted">No invoices found.</p>
          </div>
        )}

        {invoices.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-surface-2">
                  {["Invoice #", "Property", "Amount", "Date"].map(h => (
                    <th key={h} className="px-5 py-3 text-left text-[10px] font-bold uppercase tracking-wider text-on-surface-muted">{h}</th>
                  ))}
                  <th className="px-5 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {invoices.map(inv => (
                  <tr key={inv.id} className="hover:bg-surface-2 transition-colors">
                    <td className="px-5 py-3.5 font-mono text-xs text-on-surface-mid">{inv.invoiceNumber ?? `#${inv.id}`}</td>
                    <td className="px-5 py-3.5 font-medium text-on-surface">{inv.propertyName ?? "—"}</td>
                    <td className="px-5 py-3.5 font-headline font-bold text-on-surface">{fmt(inv.amount)}</td>
                    <td className="px-5 py-3.5 text-on-surface-muted">{inv.dueDate ?? inv.issueDate ?? "—"}</td>
                    <td className="px-5 py-3.5 text-right">
                      <span className="badge badge-emerald mr-3">Paid</span>
                      <Link
                        to={`/invoices/${inv.id}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-teal-600 hover:text-teal-700 transition-colors"
                      >
                        View
                        <span className="material-symbols-outlined" style={{ fontSize: 14 }}>arrow_forward</span>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
