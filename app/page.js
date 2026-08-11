import Link from "next/link";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div className="eyebrow">Habits • Skills • Income</div>
          <h1>
            Build Better.<br />
            <span>Hustle Smarter.</span>
          </h1>
          <p>
            Practical advice, digital products and useful resources to help
            you build better habits, learn valuable skills and create new
            income opportunities.
          </p>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <Link href="/landing-pages/landing-1" className="btn btn-primary">
              View Landing Page 1
            </Link>
            <Link href="/signup" className="btn btn-outline">
              Create an Account
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="eyebrow">Explore the site</div>
          <h2 className="section-title">Everything lives in one place.</h2>
          <p className="section-subtitle">
            Landing page variants, company pages, and theme documentation —
            all linked from the footer below.
          </p>
          <div className="grid">
            <div className="card">
              <h3>Landing Pages</h3>
              <p style={{ color: "var(--muted)", marginTop: "8px" }}>
                Two hero variants to A/B test messaging and layout.
              </p>
            </div>
            <div className="card">
              <h3>Company</h3>
              <p style={{ color: "var(--muted)", marginTop: "8px" }}>
                About, Blog, and Contact pages.
              </p>
            </div>
            <div className="card">
              <h3>Theme</h3>
              <p style={{ color: "var(--muted)", marginTop: "8px" }}>
                Setup docs and a style guide for reusing this design system.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
