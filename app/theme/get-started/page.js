export default function GetStarted() {
  return (
    <section className="section">
      <div className="container">
        <div className="eyebrow">Theme Docs</div>
        <h1 className="section-title">Get Started</h1>
        <p className="section-subtitle">
          A quick overview of how this site is put together.
        </p>
        <div className="card">
          <ol style={{ paddingLeft: "20px", color: "var(--muted)", lineHeight: 2 }}>
            <li>Clone the project and run <code>npm install</code>.</li>
            <li>Copy <code>.env.example</code> to <code>.env</code> and fill in your values.</li>
            <li>Run <code>npx prisma migrate dev --name init</code> to set up the database.</li>
            <li>Run <code>npm run dev</code> and visit <code>localhost:3000</code>.</li>
            <li>Sign up for an account to test the login flow end to end.</li>
          </ol>
        </div>
      </div>
    </section>
  );
}
