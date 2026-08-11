export default function StyleGuide() {
  const colors = [
    { name: "Background", varName: "--bg", value: "#17092c" },
    { name: "Card", varName: "--card", value: "#241340" },
    { name: "Accent", varName: "--accent", value: "#c422f5" },
    { name: "Accent 2", varName: "--accent-2", value: "#e879f9" },
    { name: "Muted Text", varName: "--muted", value: "#b6a4d9" },
  ];

  return (
    <section className="section">
      <div className="container">
        <div className="eyebrow">Theme Docs</div>
        <h1 className="section-title">Style Guide</h1>
        <p className="section-subtitle">
          The core color tokens and components used across every page.
        </p>

        <h3 style={{ marginBottom: "16px" }}>Colors</h3>
        <div className="grid" style={{ marginBottom: "50px" }}>
          {colors.map((c) => (
            <div className="card" key={c.varName}>
              <div
                style={{
                  height: "60px",
                  borderRadius: "10px",
                  background: c.value,
                  marginBottom: "12px",
                  border: "1px solid var(--border)",
                }}
              />
              <strong>{c.name}</strong>
              <p style={{ color: "var(--muted)" }}>{c.varName} · {c.value}</p>
            </div>
          ))}
        </div>

        <h3 style={{ marginBottom: "16px" }}>Buttons</h3>
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          <button className="btn btn-primary">Primary Button</button>
          <button className="btn btn-outline">Outline Button</button>
        </div>
      </div>
    </section>
  );
}
