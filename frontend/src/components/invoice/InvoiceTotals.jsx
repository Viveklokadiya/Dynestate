import { fmtCurrency } from "../../utils/invoiceFormatters";

function TotalRow({ label, value, color, muted }) {
  return (
    <div style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 8,
      fontSize: 13,
    }}>
      <span style={{ color: muted ? "#94a3b8" : "#64748b" }}>{label}</span>
      <span style={{
        fontFamily: "monospace",
        fontWeight: muted ? 400 : 600,
        color: color || (muted ? "#94a3b8" : "#1e293b"),
      }}>
        {value}
      </span>
    </div>
  );
}

export default function InvoiceTotals({ invoice }) {
  const discount  = Number(invoice.discount  ?? 0);
  const taxes     = Number(invoice.taxes     ?? 0);
  const taxRate   = Number(invoice.taxRate   ?? 0);
  const subtotal  = Number(invoice.subtotal  ?? 0);
  const total     = Number(invoice.total     ?? invoice.amount ?? 0);

  return (
    <div style={{
      padding: "24px 40px",
      borderBottom: "1px solid #e2e8f0",
      display: "flex",
      justifyContent: "flex-end",
    }}>
      <div style={{ width: 300 }}>
        <TotalRow label="Subtotal" value={fmtCurrency(subtotal)} />
        <TotalRow
          label={taxRate > 0 ? `GST / Tax (${taxRate}%)` : "GST / Tax"}
          value={taxes > 0 ? fmtCurrency(taxes) : "Nil"}
          muted={taxes === 0}
        />
        {discount > 0 && (
          <TotalRow label="Discount" value={`− ${fmtCurrency(discount)}`} color="#10b981" />
        )}

        {/* Grand total */}
        <div style={{
          borderTop: "2px solid #0d9488",
          marginTop: 10,
          paddingTop: 12,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}>
          <span style={{ fontWeight: 700, color: "#1e293b", fontSize: 15 }}>Total Amount</span>
          <span style={{
            fontWeight: 800,
            color: "#0d9488",
            fontSize: 22,
            fontFamily: "monospace",
            letterSpacing: "0.02em",
          }}>
            {fmtCurrency(total)}
          </span>
        </div>

        {/* Paid stamp */}
        <div style={{
          marginTop: 14,
          padding: "8px 14px",
          backgroundColor: "#f0fdf4",
          border: "1px solid #bbf7d0",
          borderRadius: 8,
          display: "flex",
          alignItems: "center",
          gap: 8,
          fontSize: 12,
          color: "#15803d",
          fontWeight: 600,
        }}>
          <span style={{ fontSize: 16 }}>✅</span>
          Payment received in full — Thank you!
        </div>
      </div>
    </div>
  );
}
