import { fmtDate } from "../../utils/invoiceFormatters";

const COMPANY = {
  name: "Dyna Estate",
  tagline: "Premium Real Estate Portal",
  address: "Ahmedabad, Gujarat, India",
  phone: "+91 79 0000 0000",
  email: "info@dynaestate.com",
  web: "www.dynaestate.com",
};

const s = {
  header: {
    background: "linear-gradient(135deg, #0d9488 0%, #0f766e 100%)",
    padding: "32px 40px",
  },
  inner: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 24,
  },
  logoRow: {
    display: "flex",
    alignItems: "center",
    gap: 14,
    marginBottom: 16,
  },
  logoBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,0.18)",
    border: "1px solid rgba(255,255,255,0.25)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 22,
    fontWeight: 800,
    color: "#fff",
    flexShrink: 0,
    letterSpacing: "-1px",
  },
  companyName: { color: "#fff", fontWeight: 800, fontSize: 20, margin: 0, lineHeight: 1.2 },
  tagline: { color: "rgba(255,255,255,0.65)", fontSize: 11, margin: "2px 0 0" },
  companyMeta: { color: "rgba(255,255,255,0.65)", fontSize: 11, lineHeight: 1.85, margin: 0 },
  metaRight: { textAlign: "right", flexShrink: 0 },
  invoiceLabel: {
    color: "rgba(255,255,255,0.55)",
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: "0.18em",
    textTransform: "uppercase",
    margin: "0 0 4px",
  },
  invoiceNumber: {
    color: "#fff",
    fontWeight: 800,
    fontSize: 22,
    fontFamily: "monospace",
    letterSpacing: "0.04em",
    margin: "0 0 14px",
  },
  dateBox: {
    backgroundColor: "rgba(255,255,255,0.12)",
    border: "1px solid rgba(255,255,255,0.2)",
    borderRadius: 10,
    padding: "10px 16px",
    minWidth: 180,
  },
  dateRow: {
    display: "flex",
    justifyContent: "space-between",
    gap: 20,
    fontSize: 11,
    marginBottom: 5,
  },
  dateLabel: { color: "rgba(255,255,255,0.55)" },
  dateValue: { color: "#fff", fontWeight: 600 },
  paidBadge: {
    display: "inline-flex",
    alignItems: "center",
    gap: 5,
    marginTop: 12,
    backgroundColor: "rgba(16,185,129,0.25)",
    border: "1px solid rgba(16,185,129,0.5)",
    color: "#6ee7b7",
    padding: "4px 14px",
    borderRadius: 20,
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: "0.1em",
    textTransform: "uppercase",
  },
};

export default function InvoiceHeader({ invoice }) {
  return (
    <div style={s.header}>
      <div style={s.inner}>
        {/* Left — Company */}
        <div>
          <div style={s.logoRow}>
            <div style={s.logoBox}>DE</div>
            <div>
              <p style={s.companyName}>{COMPANY.name}</p>
              <p style={s.tagline}>{COMPANY.tagline}</p>
            </div>
          </div>
          <p style={s.companyMeta}>
            {COMPANY.address}<br />
            {COMPANY.phone} · {COMPANY.email}<br />
            {COMPANY.web}
          </p>
        </div>

        {/* Right — Invoice meta */}
        <div style={s.metaRight}>
          <p style={s.invoiceLabel}>Invoice</p>
          <p style={s.invoiceNumber}>{invoice.invoiceNumber}</p>
          <div style={s.dateBox}>
            <DateRow label="Issue Date" value={fmtDate(invoice.issueDate)} />
            {invoice.dueDate && invoice.dueDate !== invoice.issueDate && (
              <DateRow label="Due Date" value={fmtDate(invoice.dueDate)} />
            )}
            {invoice.paidDate && <DateRow label="Paid Date" value={fmtDate(invoice.paidDate)} last />}
          </div>
          <div>
            <span style={s.paidBadge}>✓ &nbsp;Paid in Full</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function DateRow({ label, value, last }) {
  return (
    <div style={{ ...s.dateRow, marginBottom: last ? 0 : 5 }}>
      <span style={s.dateLabel}>{label}</span>
      <span style={s.dateValue}>{value}</span>
    </div>
  );
}
