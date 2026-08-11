import Link from "next/link";

export default function Landing2() {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="eyebrow">Landing Page 2 · Community Focus</div>
        <h1>
          You Don't Need<br />
          <span>More Hustle.</span>
        </h1>
        <p>
          You need a system. Join a community building better habits and
          real income streams, one small win at a time.
        </p>
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          <Link href="/signup" className="btn btn-primary">Join Habit Hustle</Link>
          <Link href="/landing-pages/landing-1" className="btn btn-outline">See Landing Page 1</Link>
        </div>
      </div>
    </section>
  );
}
