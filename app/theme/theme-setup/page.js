export default function ThemeSetup() {
  return (
    <section className="section">
      <div className="container">
        <div className="eyebrow">Theme Docs</div>
        <h1 className="section-title">Theme Setup</h1>
        <p className="section-subtitle">
          How the pieces of this project fit together.
        </p>
        <div className="grid">
          <div className="card">
            <h3>Frontend</h3>
            <p style={{ color: "var(--muted)", marginTop: "8px" }}>
              Next.js App Router. Shared styling lives in{" "}
              <code>app/globals.css</code>, with the header and footer in{" "}
              <code>components/</code>.
            </p>
          </div>
          <div className="card">
            <h3>Backend</h3>
            <p style={{ color: "var(--muted)", marginTop: "8px" }}>
              API routes under <code>app/api/</code> handle signup, login
              (via NextAuth), and saved data.
            </p>
          </div>
          <div className="card">
            <h3>Database</h3>
            <p style={{ color: "var(--muted)", marginTop: "8px" }}>
              Prisma with a <code>User</code> and <code>Habit</code> model.
              SQLite locally; swap to Postgres for production.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
