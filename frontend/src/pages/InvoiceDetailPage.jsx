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

function StatusBadge({ status }) {
  const tone =
    status === "paid"
      ? "bg-secondary/10 text-secondary"
      : status === "overdue"
        ? "bg-error-container text-on-error-container"
        : "bg-tertiary-fixed/40 text-primary";

  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${tone}`}>
      {status}
    </span>
  );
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
    <div className="pb-12 px-6 md:px-12 max-w-5xl mx-auto w-full pt-10 print:pt-0 print:px-0">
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
          <span className="material-symbols-outlined text-base">print</span>
          Print PDF
        </button>
      </div>

      <article className="bg-white rounded-2xl border border-outline-variant/20 shadow-sm print:shadow-none print:border-0">
        <div className="px-8 py-8 border-b border-outline-variant/20">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-secondary mb-3">
                Invoice Document
              </p>
              <h1 className="text-3xl font-extrabold text-primary font-headline mb-2">
                {invoice.invoiceNumber}
              </h1>
              <p className="text-on-surface-variant text-sm">
                Generated from deal <span className="font-semibold text-on-surface">{invoice.dealName}</span>
              </p>
            </div>
            <div className="text-left md:text-right">
              <StatusBadge status={invoice.status} />
              <p className="mt-4 text-sm text-on-surface-variant">Issue Date: {formatDate(invoice.issueDate)}</p>
              <p className="text-sm text-on-surface-variant">Due Date: {formatDate(invoice.dueDate)}</p>
              <p className="text-sm text-on-surface-variant">Paid Date: {formatDate(invoice.paidDate)}</p>
            </div>
          </div>
        </div>

        <div className="px-8 py-8 grid grid-cols-1 md:grid-cols-2 gap-8 border-b border-outline-variant/20">
          <section>
            <p className="text-xs font-bold tracking-widest uppercase text-on-surface-variant mb-3">Bill To</p>
            <p className="font-bold text-on-surface mb-1">Dyna Estate Customer</p>
            <p className="text-sm text-on-surface-variant">{invoice.customerEmail}</p>
            <p className="text-sm text-on-surface-variant mt-2">Customer Ref: {invoice.customerId}</p>
          </section>
          <section>
            <p className="text-xs font-bold tracking-widest uppercase text-on-surface-variant mb-3">Deal Summary</p>
            <p className="text-sm text-on-surface-variant mb-1">Property / Project</p>
            <p className="font-bold text-on-surface">{invoice.propertyName}</p>
            <p className="text-sm text-on-surface-variant mt-4 mb-1">Description</p>
            <p className="text-sm text-on-surface leading-relaxed">{invoice.description}</p>
          </section>
        </div>

        <div className="px-8 py-8">
          <div className="grid grid-cols-12 gap-4 pb-3 border-b border-outline-variant/20 text-xs font-bold text-on-surface-variant uppercase tracking-wider">
            <p className="col-span-6">Description</p>
            <p className="col-span-2 text-right">Qty</p>
            <p className="col-span-2 text-right">Unit Price</p>
            <p className="col-span-2 text-right">Total</p>
          </div>

          <div className="divide-y divide-outline-variant/10">
            {invoice.lineItems.map((item) => (
              <div key={item.id} className="grid grid-cols-12 gap-4 py-4 text-sm">
                <div className="col-span-6 text-on-surface">
                  <p className="font-semibold">{item.description}</p>
                </div>
                <p className="col-span-2 text-right text-on-surface">{item.quantity}</p>
                <p className="col-span-2 text-right text-on-surface">{formatCurrency(item.unitPrice)}</p>
                <p className="col-span-2 text-right font-semibold text-on-surface">{formatCurrency(item.total)}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="px-8 py-8 border-t border-outline-variant/20 bg-surface-container-lowest rounded-b-2xl">
          <div className="ml-auto max-w-sm space-y-3">
            <div className="flex justify-between text-sm text-on-surface-variant">
              <span>Subtotal</span>
              <span>{formatCurrency(invoice.subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm text-on-surface-variant">
              <span>Taxes</span>
              <span>{formatCurrency(invoice.taxes)}</span>
            </div>
            <div className="flex justify-between text-lg font-extrabold text-primary font-headline pt-3 border-t border-outline-variant/20">
              <span>Total</span>
              <span>{formatCurrency(invoice.total)}</span>
            </div>
          </div>

          <div className="mt-8">
            <p className="text-xs font-bold tracking-widest uppercase text-on-surface-variant mb-2">Notes</p>
            <p className="text-sm text-on-surface-variant">{invoice.notes}</p>
          </div>
        </div>
      </article>
    </div>
  );
}
