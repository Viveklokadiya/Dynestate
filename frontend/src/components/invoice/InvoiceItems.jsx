import { fmtCurrency, fmtNum } from "../../utils/invoiceFormatters";

const TH = {
  fontSize: 10,
  fontWeight: 700,
  textTransform: "uppercase",
  letterSpacing: "0.12em",
  color: "#94a3b8",
  padding: "0 0 10px",
  borderBottom: "2px solid #e2e8f0",
};

const TD_BASE = {
  fontSize: 13,
  padding: "14px 0",
  borderTop: "1px solid #f1f5f9",
  verticalAlign: "top",
};

export default function InvoiceItems({ invoice }) {
  const items = invoice.lineItems ?? [];

  return (
    <div style={{ padding: "28px 40px", borderBottom: "1px solid #e2e8f0" }}>
      <p style={{
        fontSize: 10,
        fontWeight: 700,
        letterSpacing: "0.15em",
        textTransform: "uppercase",
        color: "#94a3b8",
        margin: "0 0 18px",
      }}>
        Items &amp; Services
      </p>

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={{ ...TH, textAlign: "left", width: "4%", paddingRight: 12 }}>#</th>
            <th style={{ ...TH, textAlign: "left" }}>Description</th>
            <th style={{ ...TH, textAlign: "right", width: "10%", paddingLeft: 12 }}>Qty</th>
            <th style={{ ...TH, textAlign: "right", width: "22%", paddingLeft: 12 }}>Unit Price</th>
            <th style={{ ...TH, textAlign: "right", width: "22%", paddingLeft: 12 }}>Amount</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, i) => (
            <tr key={item.id || i}>
              <td style={{ ...TD_BASE, color: "#cbd5e1", paddingRight: 12 }}>{i + 1}</td>
              <td style={TD_BASE}>
                <span style={{ fontWeight: 600, color: "#1e293b", display: "block" }}>{item.description}</span>
                {item.note && (
                  <span style={{ fontSize: 11, color: "#94a3b8", display: "block", marginTop: 3 }}>{item.note}</span>
                )}
              </td>
              <td style={{ ...TD_BASE, textAlign: "right", color: "#64748b", fontFamily: "monospace", paddingLeft: 12 }}>
                {fmtNum(item.quantity)}
              </td>
              <td style={{ ...TD_BASE, textAlign: "right", color: "#64748b", fontFamily: "monospace", paddingLeft: 12 }}>
                {fmtCurrency(item.unitPrice)}
              </td>
              <td style={{ ...TD_BASE, textAlign: "right", color: "#1e293b", fontFamily: "monospace", fontWeight: 700, paddingLeft: 12 }}>
                {fmtCurrency(item.total)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
