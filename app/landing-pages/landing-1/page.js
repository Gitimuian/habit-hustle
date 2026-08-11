import Link from "next/link";

export default function Landing1() {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="eyebrow">Landing Page 1 · Product Focus</div>
        <h1>
          Turn Knowledge<br />
          Into <span>Income.</span>
        </h1>
        <p>
          Digital guides, templates and tools built for people who'd rather
          build one good habit than chase ten trends.
        </p>
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          <Link href="/signup" className="btn btn-primary">Get Started Free</Link>
          <Link href="/landing-pages/landing-2" className="btn btn-outline">See Landing Page 2</Link>
        </div>
      </div>
    </section>
  );
}
