const COMPANY = {
  name: "Dyna Estate",
  address: "Ahmedabad, Gujarat, India",
  phone: "+91 79 0000 0000",
  email: "info@dynaestate.com",
  gstin: "24XXXXX0000X1ZX",
};

const sectionLabel = {
  fontSize: 10,
  fontWeight: 700,
  letterSpacing: "0.15em",
  textTransform: "uppercase",
  color: "#94a3b8",
  margin: "0 0 12px",
};

const name = { fontWeight: 700, color: "#1e293b", fontSize: 15, margin: "0 0 6px" };
const meta = { fontSize: 12, color: "#64748b", lineHeight: 1.85, margin: 0 };
const sub  = { fontSize: 11, color: "#94a3b8", margin: "8px 0 0" };

export default function InvoiceParties({ invoice, contact }) {
  const clientName  = contact?.fullName || localStorage.getItem("portalUserName") || "Customer";
  const clientEmail = invoice.customerEmail || contact?.email || "";
  const clientPhone = contact?.mobile || "";
  const refCode     = invoice.customerId ? invoice.customerId.replace(/-/g, "").toUpperCase().slice(0, 10) : null;

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", borderBottom: "1px solid #e2e8f0" }}>
      {/* From */}
      <div style={{ padding: "26px 40px", borderRight: "1px solid #e2e8f0" }}>
        <p style={sectionLabel}>From</p>
        <p style={name}>{COMPANY.name}</p>
        <p style={meta}>
          {COMPANY.address}<br />
          {COMPANY.phone}<br />
          {COMPANY.email}
        </p>
        <p style={sub}>GSTIN: {COMPANY.gstin}</p>
      </div>

      {/* Bill To */}
      <div style={{ padding: "26px 40px" }}>
        <p style={sectionLabel}>Bill To</p>
        <p style={name}>{clientName}</p>
        <p style={meta}>
          {clientEmail && <>{clientEmail}<br /></>}
          {clientPhone && <>{clientPhone}<br /></>}
        </p>
        {refCode && <p style={sub}>Client Ref: {refCode}</p>}
      </div>
    </div>
  );
}
