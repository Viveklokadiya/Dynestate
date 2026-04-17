import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useReactToPrint } from "react-to-print";
import InvoicePreview from "../components/invoice/InvoicePreview";
import { useInvoice } from "../hooks/useInvoices";
import { useProfile } from "../hooks/useProfile";

export default function InvoiceDetailPage() {
  const { dealId } = useParams();
  const invoiceQuery = useInvoice(dealId);
  const profileQuery = useProfile();
  const printRef = useRef(null);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    if (invoiceQuery.data) {
      document.title = `${invoiceQuery.data.invoiceNumber} | Dyna Estate`;
    }
    return () => { document.title = "Dyna Estate"; };
  }, [invoiceQuery.data]);

  const handlePrint = useReactToPrint({
    contentRef: printRef,
    documentTitle: invoiceQuery.data?.invoiceNumber || "Invoice",
    pageStyle: `
      @page { size: A4 portrait; margin: 0; }
      html, body {
        margin: 0 !important;
        padding: 0 !important;
        height: 297mm !important;
        max-height: 297mm !important;
        overflow: hidden !important;
        background: white !important;
      }
      * {
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
        color-adjust: exact !important;
      }
    `,
  });

  const handleDownloadPDF = async () => {
    if (!printRef.current || downloading) return;
    setDownloading(true);
    try {
      const html2pdf = (await import("html2pdf.js")).default;
      await html2pdf()
        .set({
          margin: 0,
          filename: `${invoiceQuery.data?.invoiceNumber || "invoice"}.pdf`,
          image: { type: "jpeg", quality: 0.98 },
          html2canvas: { scale: 2, useCORS: true, letterRendering: true },
          jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
        })
        .from(printRef.current)
        .save();
    } finally {
      setDownloading(false);
    }
  };

  if (invoiceQuery.isLoading) {
    return (
      <div className="p-8 flex items-center justify-center" style={{ minHeight: 300 }}>
        <div className="text-center text-slate-400">
          <span className="material-symbols-outlined text-4xl block mb-2 animate-pulse">receipt_long</span>
          <p className="text-sm">Loading invoice…</p>
        </div>
      </div>
    );
  }

  if (invoiceQuery.isError) {
    return (
      <div className="p-8 max-w-2xl mx-auto">
        <div className="alert-error">
          <span className="material-symbols-outlined text-base shrink-0">error</span>
          {invoiceQuery.error.message}
        </div>
      </div>
    );
  }

  const invoice = invoiceQuery.data;
  const contact = profileQuery.data ?? null;

  return (
    <div className="p-6 md:p-8 animate-fade-up">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 print:hidden">
        <Link
          to="/invoices"
          className="inline-flex items-center gap-2 text-sm font-semibold text-teal-600 hover:text-teal-700 transition-colors"
        >
          <span className="material-symbols-outlined text-base">arrow_back</span>
          Back to Invoices
        </Link>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handlePrint}
            className="btn-secondary gap-2 text-sm py-2.5 px-5"
          >
            <span className="material-symbols-outlined text-base">print</span>
            Print
          </button>

          <button
            type="button"
            onClick={handleDownloadPDF}
            disabled={downloading}
            className="btn-primary gap-2 text-sm py-2.5 px-5 disabled:opacity-60"
          >
            <span className="material-symbols-outlined text-base">
              {downloading ? "hourglass_empty" : "picture_as_pdf"}
            </span>
            {downloading ? "Generating…" : "Download PDF"}
          </button>
        </div>
      </div>

      {/* Invoice preview — A4 centred, scrollable on small screens */}
      <div className="overflow-x-auto pb-6 print:overflow-visible print:pb-0">
        <div
          className="mx-auto print:mx-0 print:shadow-none"
          style={{
            width: "fit-content",
            boxShadow: "0 8px 40px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.08)",
            borderRadius: 4,
            overflow: "hidden",
          }}
        >
          <InvoicePreview ref={printRef} invoice={invoice} contact={contact} />
        </div>
      </div>
    </div>
  );
}
