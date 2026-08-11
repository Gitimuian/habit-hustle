export default function About() {
  return (
    <section className="section">
      <div className="container">
        <div className="eyebrow">About Habit Hustle</div>
        <h1 className="section-title">Simple ideas. Practical action.</h1>
        <p className="section-subtitle">
          Habit Hustle shares practical knowledge people can actually use —
          from productivity and personal development to freelancing, digital
          skills, business and online income. No fluff, no gatekeeping.
        </p>
        <div className="grid">
          <div className="card">
            <h3>Our Mission</h3>
            <p style={{ color: "var(--muted)", marginTop: "8px" }}>
              Help people build consistent habits that compound into real
              skills and real income.
            </p>
          </div>
          <div className="card">
            <h3>Our Approach</h3>
            <p style={{ color: "var(--muted)", marginTop: "8px" }}>
              Small, testable systems over overnight hustle-culture promises.
            </p>
          </div>
          <div className="card">
            <h3>Who It's For</h3>
            <p style={{ color: "var(--muted)", marginTop: "8px" }}>
              Freelancers, creators, and anyone building a side income around
              a skill they already have.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
