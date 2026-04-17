export default function InvoiceFooter({ invoice }) {
  const generated = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <div style={{
      background: "linear-gradient(135deg, #0d9488 0%, #0f766e 100%)",
      padding: "14px 40px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "wrap",
      gap: 8,
    }}>
      <p style={{ color: "rgba(255,255,255,0.8)", fontSize: 11, margin: 0 }}>
        Dyna Estate Customer Portal · Thank you for your business
      </p>
      <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
        <span style={{ color: "rgba(255,255,255,0.55)", fontSize: 10 }}>
          {invoice.invoiceNumber}
        </span>
        <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 10 }}>·</span>
        <span style={{ color: "rgba(255,255,255,0.55)", fontSize: 10 }}>
          Generated {generated}
        </span>
      </div>
    </div>
  );
}
