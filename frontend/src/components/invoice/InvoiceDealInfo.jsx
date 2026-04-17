const sectionLabel = {
  fontSize: 10,
  fontWeight: 700,
  letterSpacing: "0.15em",
  textTransform: "uppercase",
  color: "#94a3b8",
  margin: "0 0 8px",
};

const cellValue = { fontWeight: 600, color: "#1e293b", fontSize: 13, margin: 0 };

function InfoCell({ label, value, icon, last }) {
  return (
    <div style={{
      padding: "18px 40px",
      borderRight: last ? undefined : "1px solid #e2e8f0",
    }}>
      <p style={sectionLabel}>{label}</p>
      <p style={cellValue}>{icon && <span style={{ marginRight: 6 }}>{icon}</span>}{value || "—"}</p>
    </div>
  );
}

export default function InvoiceDealInfo({ invoice }) {
  if (!invoice.propertyName && !invoice.dealName) return null;
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      borderBottom: "1px solid #e2e8f0",
      backgroundColor: "#f8fafc",
    }}>
      <InfoCell label="Property" value={invoice.propertyName} icon="🏢" />
      <InfoCell label="Deal Reference" value={invoice.dealName} icon="🤝" last />
    </div>
  );
}
