const sectionLabel = {
  fontSize: 10,
  fontWeight: 700,
  letterSpacing: "0.15em",
  textTransform: "uppercase",
  color: "#94a3b8",
  margin: "0 0 10px",
};

export default function InvoiceNotes({ invoice }) {
  const notes = invoice.notes || "Thank you for choosing Dyna Estate. We value your trust and look forward to continuing to serve you.";

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", borderBottom: "1px solid #e2e8f0" }}>
      {/* Notes */}
      <div style={{ padding: "24px 40px", borderRight: "1px solid #e2e8f0" }}>
        <p style={sectionLabel}>Notes</p>
        <p style={{ fontSize: 12, color: "#64748b", lineHeight: 1.75, margin: 0 }}>{notes}</p>

        <div style={{ marginTop: 16 }}>
          <p style={{ ...sectionLabel, marginBottom: 6 }}>Terms</p>
          <p style={{ fontSize: 11, color: "#94a3b8", lineHeight: 1.7, margin: 0 }}>
            This is a computer-generated invoice. All disputes must be raised within 7 days of receipt.
            Prices are inclusive of applicable taxes unless stated otherwise.
          </p>
        </div>
      </div>

      {/* Signature */}
      <div style={{ padding: "24px 40px" }}>
        <p style={sectionLabel}>Authorized Signatory</p>
        <p style={{ fontSize: 12, color: "#64748b", margin: "0 0 4px" }}>Dyna Estate</p>
        <p style={{ fontSize: 11, color: "#94a3b8", margin: 0 }}>Real Estate Portal — Authorized Representative</p>

        {/* Signature line */}
        <div style={{ marginTop: 48, borderTop: "1px solid #cbd5e1", paddingTop: 10 }}>
          <p style={{ fontSize: 11, color: "#94a3b8", margin: 0 }}>Signature &amp; Stamp</p>
        </div>

        {/* Seal placeholder */}
        <div style={{
          marginTop: 16,
          width: 70,
          height: 70,
          borderRadius: "50%",
          border: "2px dashed #cbd5e1",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}>
          <span style={{ fontSize: 10, color: "#cbd5e1", textAlign: "center", lineHeight: 1.4 }}>Company<br />Seal</span>
        </div>
      </div>
    </div>
  );
}
