import { Link } from "react-router-dom";
import { useMemo, useState } from "react";
import { useInvoices } from "../hooks/useInvoices";

function formatCurrency(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
  }).format(Number(amount || 0));
}

function formatDate(value) {
  if (!value) {
    return "N/A";
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "N/A";
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(date);
}

function StatusBadge({ status }) {
  const tone =
    status === "paid"
      ? "bg-secondary/10 text-secondary"
      : status === "overdue"
        ? "bg-error-container text-on-error-container"
        : status === "pending"
          ? "bg-tertiary-fixed/50 text-primary"
          : "bg-primary/10 text-primary";

  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${tone}`}>
      {status}
    </span>
  );
}

export default function InvoicesPage() {
  const invoicesQuery = useInvoices();
  const [search, setSearch] = useState("");

  const invoiceData = invoicesQuery.data ?? {
    summary: {
      totalOutstanding: 0,
      totalPaidYTD: 0,
      pendingApproval: 0,
      overdueAmount: 0
    },
    invoices: [],
    total: 0
  };

  const filteredInvoices = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    if (!normalizedSearch) {
      return invoiceData.invoices;
    }

    return invoiceData.invoices.filter((invoice) =>
      [
        invoice.invoiceNumber,
        invoice.dealName,
        invoice.propertyName,
        invoice.statusLabel
      ]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(normalizedSearch))
    );
  }, [invoiceData.invoices, search]);

  return (
    <div className="pb-12 px-6 md:px-12 max-w-7xl mx-auto w-full pt-10">
      <div className="flex flex-col lg:flex-row gap-8 mb-10">
        <div className="flex-1">
          <span className="text-xs font-bold tracking-[0.2em] text-on-secondary-container uppercase mb-3 block">
            Accounting &amp; Finance
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-primary font-headline tracking-tight mb-3">
            My Invoices
          </h1>
          <p className="text-on-surface-variant text-base max-w-lg leading-relaxed">
            Review every deal-backed invoice in one place, track payment status, and open a print-ready PDF view for any transaction.
          </p>
        </div>

        <div className="bg-primary text-white rounded-xl p-8 min-w-[280px] flex flex-col justify-between">
          <p className="text-xs font-bold tracking-widest uppercase" style={{ color: "#d9e2ff" }}>
            Total Outstanding
          </p>
          <div className="mt-4">
            <h2 className="text-3xl font-black font-headline tracking-tight">
              {formatCurrency(invoiceData.summary.totalOutstanding)} <span className="text-lg font-normal opacity-70">USD</span>
            </h2>
            <p className="text-xs mt-3 opacity-60">
              {invoiceData.summary.totalOutstanding > 0 ? "Outstanding balance across all mapped deals" : "No outstanding invoices"}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {[
          { icon: "receipt_long", label: "Total Paid (YTD)", value: formatCurrency(invoiceData.summary.totalPaidYTD) },
          { icon: "pending_actions", label: "Pending Approval", value: formatCurrency(invoiceData.summary.pendingApproval) },
          { icon: "event_busy", label: "Overdue Amount", value: formatCurrency(invoiceData.summary.overdueAmount), danger: true }
        ].map(({ icon, label, value, danger }) => (
          <div key={label} className="bg-surface-container-lowest rounded-xl p-8 shadow-sm">
            <span
              className="material-symbols-outlined mb-4 block"
              style={{ fontSize: "28px", color: danger ? "#ba1a1a" : "#3f6653" }}
            >
              {icon}
            </span>
            <p className="text-sm text-on-surface-variant mb-2">{label}</p>
            <p
              className="text-2xl font-black font-headline"
              style={{ color: danger ? "#ba1a1a" : "#00081e" }}
            >
              {value}
            </p>
          </div>
        ))}
      </div>

      <div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden">
        <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-outline-variant/20">
          <h3 className="font-bold text-primary font-headline text-lg">Deal Invoice Register</h3>
          <div className="flex gap-3">
            <div className="relative">
              <span
                className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline"
                style={{ fontSize: "18px" }}
              >
                search
              </span>
              <input
                type="text"
                placeholder="Search by invoice or property…"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className="pl-9 pr-4 py-2 rounded-lg border border-outline-variant bg-surface-container-low text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20 w-52"
              />
            </div>
            <div className="flex items-center gap-2 border border-outline-variant rounded-lg px-4 py-2 text-sm font-medium text-on-surface bg-surface-container-low">
              <span className="material-symbols-outlined" style={{ fontSize: "16px" }}>domain</span>
              dyn_deal
            </div>
          </div>
        </div>

        <div className="grid grid-cols-6 gap-4 px-6 py-3 border-b border-outline-variant/10 bg-surface-container-low">
          {["Invoice Number", "Property / Deal", "Amount", "Date", "Status", "Actions"].map((heading) => (
            <p key={heading} className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">
              {heading}
            </p>
          ))}
        </div>

        {invoicesQuery.isLoading ? (
          <div className="px-6 py-16 text-center text-sm text-on-surface-variant">Loading invoices…</div>
        ) : null}

        {invoicesQuery.isError ? (
          <div className="px-6 py-10">
            <div className="bg-error-container text-on-error-container rounded-xl px-5 py-4 text-sm font-medium">
              {invoicesQuery.error.message}
            </div>
          </div>
        ) : null}

        {!invoicesQuery.isLoading && !invoicesQuery.isError && filteredInvoices.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <span
              className="material-symbols-outlined mb-4 block text-outline mx-auto"
              style={{ fontSize: "48px" }}
            >
              receipt_long
            </span>
            <p className="font-bold text-on-surface mb-1">No invoices yet</p>
            <p className="text-on-surface-variant text-sm">
              Your invoice history will appear here once `dyn_deal` records are available for your contact.
            </p>
          </div>
        ) : null}

        {!invoicesQuery.isLoading && !invoicesQuery.isError && filteredInvoices.length > 0 ? (
          <div className="divide-y divide-outline-variant/10">
            {filteredInvoices.map((invoice) => (
              <div key={invoice.id} className="grid grid-cols-6 gap-4 px-6 py-4 items-center text-sm">
                <div>
                  <p className="font-bold text-on-surface">{invoice.invoiceNumber}</p>
                  <p className="text-on-surface-variant text-xs mt-1">Deal ID: {invoice.dealId}</p>
                </div>
                <div>
                  <p className="font-semibold text-on-surface">{invoice.dealName}</p>
                  <p className="text-on-surface-variant text-xs mt-1">{invoice.propertyName}</p>
                </div>
                <p className="font-semibold text-on-surface">{formatCurrency(invoice.amount)}</p>
                <p className="text-on-surface-variant">{formatDate(invoice.issueDate)}</p>
                <div>
                  <StatusBadge status={invoice.status} />
                </div>
                <div className="flex items-center gap-2">
                  <Link
                    to={`/invoices/${invoice.dealId}`}
                    className="inline-flex items-center gap-1 rounded-lg border border-outline-variant px-3 py-2 text-xs font-bold text-on-surface hover:bg-surface-container transition-colors"
                  >
                    <span className="material-symbols-outlined text-sm">visibility</span>
                    View
                  </Link>
                  <Link
                    to={`/invoices/${invoice.dealId}`}
                    className="inline-flex items-center gap-1 rounded-lg bg-primary px-3 py-2 text-xs font-bold text-white hover:opacity-90 transition-opacity"
                  >
                    <span className="material-symbols-outlined text-sm">print</span>
                    PDF
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : null}

        <div className="px-6 py-4 border-t border-outline-variant/20 flex items-center justify-between">
          <p className="text-sm text-on-surface-variant">Showing {filteredInvoices.length} invoices</p>
          <div className="flex gap-2">
            <button className="p-2 rounded-lg border border-outline-variant hover:bg-surface-container disabled:opacity-40" disabled>
              <span className="material-symbols-outlined" style={{ fontSize: "18px" }}>chevron_left</span>
            </button>
            <button className="p-2 rounded-lg border border-outline-variant hover:bg-surface-container disabled:opacity-40" disabled>
              <span className="material-symbols-outlined" style={{ fontSize: "18px" }}>chevron_right</span>
            </button>
          </div>
        </div>
      </div>

      <div className="mt-8 bg-surface-container-lowest rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-tertiary-fixed flex items-center justify-center flex-shrink-0">
            <span className="material-symbols-outlined" style={{ fontSize: "22px", color: "#261900" }}>
              picture_as_pdf
            </span>
          </div>
          <div>
            <p className="font-bold text-on-surface">Need a portable copy?</p>
            <p className="text-on-surface-variant text-sm">
              Open any deal invoice and use the Print PDF action to save a browser-generated PDF copy.
            </p>
          </div>
        </div>
        <Link
          to={filteredInvoices[0] ? `/invoices/${filteredInvoices[0].dealId}` : "/invoices"}
          className={`border border-outline-variant rounded-lg px-6 py-3 font-bold text-sm text-on-surface transition-colors whitespace-nowrap ${filteredInvoices[0] ? "hover:bg-surface-container" : "pointer-events-none opacity-50"}`}
        >
          Open Latest Invoice
        </Link>
      </div>
    </div>
  );
}
