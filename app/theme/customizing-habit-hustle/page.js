export default function Customizing() {
  return (
    <section className="section">
      <div className="container">
        <div className="eyebrow">Theme Docs</div>
        <h1 className="section-title">Customizing Habit Hustle</h1>
        <p className="section-subtitle">
          Everything below is safe to change without touching the login or
          database logic.
        </p>
        <div className="card">
          <ul style={{ paddingLeft: "20px", color: "var(--muted)", lineHeight: 2 }}>
            <li>Colors: edit the CSS variables at the top of <code>app/globals.css</code>.</li>
            <li>Nav links: edit <code>components/Header.js</code>.</li>
            <li>Footer sections: edit <code>components/Footer.js</code>.</li>
            <li>Add a new landing page: duplicate a folder in <code>app/landing-pages/</code>.</li>
            <li>Add a new saved-data field: extend the <code>Habit</code> model in <code>prisma/schema.prisma</code>, then run a new migration.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
