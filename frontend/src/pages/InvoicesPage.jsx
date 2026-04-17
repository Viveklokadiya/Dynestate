import { Link } from "react-router-dom";
import { useMemo, useState } from "react";
import { useInvoices } from "../hooks/useInvoices";

function formatCurrency(amount) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(Number(amount || 0));
}

function formatDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(date);
}

export default function InvoicesPage() {
  const invoicesQuery = useInvoices();
  const [search, setSearch] = useState("");

  const invoices = invoicesQuery.data?.invoices ?? [];

  const filteredInvoices = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return invoices;
    return invoices.filter((inv) =>
      [inv.invoiceNumber, inv.dealName, inv.propertyName]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(q))
    );
  }, [invoices, search]);

  const totalAmount = useMemo(
    () => invoices.reduce((sum, inv) => sum + Number(inv.amount || 0), 0),
    [invoices]
  );

  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 font-headline">Invoices</h1>
        <p className="text-slate-400 text-sm mt-1">Your payment records and transaction history.</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="bg-white rounded-xl border border-slate-100 px-4 py-3">
          <p className="text-xs text-slate-400 mb-1">Total Invoices</p>
          <p className="text-base font-bold font-headline text-slate-900">{invoices.length}</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-100 px-4 py-3">
          <p className="text-xs text-slate-400 mb-1">Total Paid</p>
          <p className="text-base font-bold font-headline text-slate-900">{formatCurrency(totalAmount)}</p>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-100 overflow-hidden">
        {/* Table header */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-slate-100">
          <p className="text-sm font-semibold text-slate-700">All Invoices</p>
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[16px]">search</span>
            <input
              type="text"
              placeholder="Search invoices…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-8 pr-4 py-1.5 rounded-lg border border-slate-200 text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/20 w-48"
            />
          </div>
        </div>

        {/* Loading */}
        {invoicesQuery.isLoading && (
          <div className="p-10 text-center text-sm text-slate-400">Loading invoices…</div>
        )}

        {/* Error */}
        {invoicesQuery.isError && (
          <div className="m-4 bg-red-50 text-red-700 rounded-lg px-4 py-3 text-sm">
            {invoicesQuery.error.message}
          </div>
        )}

        {/* Empty */}
        {!invoicesQuery.isLoading && !invoicesQuery.isError && filteredInvoices.length === 0 && (
          <div className="p-10 text-center">
            <span className="material-symbols-outlined text-4xl text-slate-300 mb-3 block">receipt_long</span>
            <p className="text-sm font-medium text-slate-600">No invoices found</p>
            {search && (
              <button className="text-xs text-primary mt-2 hover:underline" onClick={() => setSearch("")}>
                Clear search
              </button>
            )}
          </div>
        )}

        {/* Rows */}
        {!invoicesQuery.isLoading && !invoicesQuery.isError && filteredInvoices.length > 0 && (
          <>
            {/* Column headers */}
            <div className="grid grid-cols-4 gap-3 px-5 py-2 border-b border-slate-50 bg-slate-50/60">
              {["Invoice", "Deal / Property", "Amount", "Date"].map((h) => (
                <p key={h} className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">{h}</p>
              ))}
            </div>
            <div className="divide-y divide-slate-50">
              {filteredInvoices.map((invoice) => (
                <div key={invoice.id} className="grid grid-cols-4 gap-3 px-5 py-3.5 items-center text-sm hover:bg-slate-50 transition-colors">
                  <div>
                    <p className="font-semibold text-slate-800 text-xs">{invoice.invoiceNumber}</p>
                    <p className="text-[11px] text-slate-400">#{invoice.dealId}</p>
                  </div>
                  <div>
                    <p className="font-medium text-slate-700 text-xs truncate">{invoice.dealName}</p>
                    <p className="text-[11px] text-slate-400 truncate">{invoice.propertyName}</p>
                  </div>
                  <p className="font-semibold text-slate-800 text-xs">{formatCurrency(invoice.amount)}</p>
                  <div className="flex items-center gap-2">
                    <p className="text-xs text-slate-400">{formatDate(invoice.issueDate)}</p>
                    <Link
                      to={`/invoices/${invoice.dealId}`}
                      className="ml-auto text-[11px] font-semibold text-slate-500 border border-slate-200 rounded px-2 py-1 hover:bg-slate-100 transition-colors whitespace-nowrap"
                    >
                      View
                    </Link>
                  </div>
                </div>
              ))}
            </div>
            <div className="px-5 py-3 border-t border-slate-50">
              <p className="text-xs text-slate-400">{filteredInvoices.length} invoice{filteredInvoices.length !== 1 ? "s" : ""}</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
