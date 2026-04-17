import { forwardRef } from "react";
import InvoiceDealInfo from "./InvoiceDealInfo";
import InvoiceFooter from "./InvoiceFooter";
import InvoiceHeader from "./InvoiceHeader";
import InvoiceItems from "./InvoiceItems";
import InvoiceNotes from "./InvoiceNotes";
import InvoiceParties from "./InvoiceParties";
import InvoiceTotals from "./InvoiceTotals";

const InvoicePreview = forwardRef(function InvoicePreview({ invoice, contact }, ref) {
  return (
    <div
      ref={ref}
      id="invoice-preview"
      style={{
        width: "210mm",
        height: "297mm",
        backgroundColor: "#ffffff",
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        color: "#1e293b",
        boxSizing: "border-box",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <InvoiceHeader invoice={invoice} />
      <InvoiceParties invoice={invoice} contact={contact} />
      <InvoiceDealInfo invoice={invoice} />
      <InvoiceItems invoice={invoice} />
      <InvoiceTotals invoice={invoice} />
      <InvoiceNotes invoice={invoice} />
      <div style={{ flex: 1 }} />
      <InvoiceFooter invoice={invoice} />
    </div>
  );
});

export default InvoicePreview;
