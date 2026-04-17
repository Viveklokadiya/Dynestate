import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useInvoice } from "../hooks/useInvoices";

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
    year: "numeric",
    month: "short",
    day: "numeric"
  }).format(date);
}


export default function InvoiceDetailPage() {
  const { dealId } = useParams();
  const invoiceQuery = useInvoice(dealId);

  useEffect(() => {
    document.title = invoiceQuery.data
      ? `${invoiceQuery.data.invoiceNumber} | Dyna Estate`
      : "Invoice | Dyna Estate";

    return () => {
      document.title = "Dyna Estate";
    };
  }, [invoiceQuery.data]);

  if (invoiceQuery.isLoading) {
    return (
      <div className="px-6 md:px-12 py-10">
        <div className="bg-white rounded-xl border border-outline-variant/20 p-8 text-sm text-on-surface-variant">
          Loading invoice…
        </div>
      </div>
    );
  }

  if (invoiceQuery.isError) {
    return (
      <div className="px-6 md:px-12 py-10">
        <div className="bg-error-container text-on-error-container rounded-xl p-6 text-sm font-medium">
          {invoiceQuery.error.message}
        </div>
      </div>
    );
  }

  const invoice = invoiceQuery.data;

  return (
    <div id="invoice-print-root" className="pb-12 px-6 md:px-12 max-w-4xl mx-auto w-full pt-10 print:pt-0 print:px-0">
      {/* Actions — hidden on print */}
      <div className="flex items-center justify-between gap-4 mb-8 print:hidden">
        <Link
          to="/invoices"
          className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline underline-offset-4"
        >
          <span className="material-symbols-outlined text-base">arrow_back</span>
          Back to Invoices
        </Link>
        <button
          type="button"
          className="inline-flex items-center gap-2 bg-primary text-white rounded-lg px-5 py-3 text-sm font-bold hover:opacity-90 transition-opacity"
          onClick={() => window.print()}
        >
          <span className="material-symbols-outlined text-base">picture_as_pdf</span>
          Download PDF
        </button>
      </div>

      {/* ── Invoice document ── */}
      <article className="bg-white rounded-2xl border border-slate-200 shadow-sm print:shadow-none print:border-0 print:rounded-none">

        {/* Header band */}
        <div className="bg-[#00081e] rounded-t-2xl print:rounded-none px-8 py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] uppercase mb-2" style={{ color: "#e9c176" }}>
              Dyna Estate
            </p>
            <h1 className="text-2xl font-extrabold text-white font-headline leading-tight">
              {invoice.invoiceNumber}
            </h1>
            <p className="text-white/50 text-sm mt-1">
              Deal: <span className="text-white/80 font-medium">{invoice.dealName}</span>
            </p>
          </div>
          <div className="text-left sm:text-right">
            <span className="inline-flex rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider bg-[#e9c176]/20 text-[#e9c176]">
              Paid
            </span>
            <div className="mt-3 space-y-1">
              <p className="text-xs text-white/50">Issue Date: <span className="text-white/80">{formatDate(invoice.issueDate)}</span></p>
              {invoice.dueDate  && <p className="text-xs text-white/50">Due Date:   <span className="text-white/80">{formatDate(invoice.dueDate)}</span></p>}
              {invoice.paidDate && <p className="text-xs text-white/50">Paid Date:  <span className="text-white/80">{formatDate(invoice.paidDate)}</span></p>}
            </div>
          </div>
        </div>

        {/* Bill To + Deal info */}
        <div className="px-8 py-7 grid grid-cols-1 sm:grid-cols-2 gap-8 border-b border-slate-100">
          <section>
            <p className="text-[10px] font-bold tracking-widest uppercase text-slate-400 mb-3">Bill To</p>
            <p className="font-bold text-slate-800 mb-0.5">Dyna Estate Customer</p>
            {invoice.customerEmail && <p className="text-sm text-slate-500">{invoice.customerEmail}</p>}
            {invoice.customerId   && <p className="text-xs text-slate-400 mt-1.5">Ref: {invoice.customerId}</p>}
          </section>
          <section>
            <p className="text-[10px] font-bold tracking-widest uppercase text-slate-400 mb-3">Property / Project</p>
            <p className="font-bold text-slate-800 mb-0.5">{invoice.propertyName || "—"}</p>
            {invoice.description && (
              <p className="text-sm text-slate-500 leading-relaxed mt-2">{invoice.description}</p>
            )}
          </section>
        </div>

        {/* Line items */}
        <div className="px-8 py-7">
          {/* Column headings */}
          <div className="grid grid-cols-12 gap-4 pb-2.5 border-b border-slate-200 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            <p className="col-span-6">Description</p>
            <p className="col-span-2 text-right">Qty</p>
            <p className="col-span-2 text-right">Unit Price</p>
            <p className="col-span-2 text-right">Total</p>
          </div>

          <div className="invoice-line-items divide-y divide-slate-50">
            {invoice.lineItems.map((item) => (
              <div key={item.id} className="grid grid-cols-12 gap-4 py-3.5 text-sm">
                <div className="col-span-6">
                  <p className="font-semibold text-slate-800">{item.description}</p>
                </div>
                <p className="col-span-2 text-right text-slate-600">{item.quantity}</p>
                <p className="col-span-2 text-right text-slate-600">{formatCurrency(item.unitPrice)}</p>
                <p className="col-span-2 text-right font-semibold text-slate-800">{formatCurrency(item.total)}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Totals + notes */}
        <div className="px-8 py-7 border-t border-slate-100 bg-slate-50 rounded-b-2xl print:rounded-none">
          <div className="flex flex-col sm:flex-row gap-8 justify-between">
            {/* Notes */}
            <div className="flex-1">
              {invoice.notes && (
                <>
                  <p className="text-[10px] font-bold tracking-widest uppercase text-slate-400 mb-2">Notes</p>
                  <p className="text-sm text-slate-500 leading-relaxed max-w-sm">{invoice.notes}</p>
                </>
              )}
            </div>

            {/* Amount summary */}
            <div className="w-full sm:w-64 space-y-2">
              <div className="flex justify-between text-sm text-slate-500">
                <span>Subtotal</span>
                <span>{formatCurrency(invoice.subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm text-slate-500">
                <span>Taxes</span>
                <span>{formatCurrency(invoice.taxes)}</span>
              </div>
              <div className="flex justify-between text-base font-extrabold text-[#00081e] font-headline pt-3 border-t border-slate-200">
                <span>Total</span>
                <span>{formatCurrency(invoice.total)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer — visible on print */}
        <div className="hidden print:flex px-8 py-4 border-t border-slate-100 text-[10px] text-slate-400 justify-between">
          <span>Dyna Estate — Customer Portal</span>
          <span>Generated {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</span>
        </div>
      </article>
    </div>
  );
}
