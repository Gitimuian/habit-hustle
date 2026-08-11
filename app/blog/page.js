const posts = [
  {
    title: "How to Start a Side Hustle Without Burning Out",
    excerpt: "The habit systems that make side income sustainable, not stressful.",
  },
  {
    title: "3 Habits That Changed My Productivity",
    excerpt: "Small, boring routines that compound over months, not days.",
  },
  {
    title: "How to Find Your First Online Client",
    excerpt: "A practical, no-fluff walkthrough for landing your first paid gig.",
  },
];

export default function Blog() {
  return (
    <section className="section">
      <div className="container">
        <div className="eyebrow">Latest Content</div>
        <h1 className="section-title">Learn for free. Build your audience.</h1>
        <p className="section-subtitle">
          Articles on habits, skills, and turning knowledge into income.
        </p>
        <div className="grid">
          {posts.map((post) => (
            <div className="card" key={post.title}>
              <h3>{post.title}</h3>
              <p style={{ color: "var(--muted)", marginTop: "8px" }}>{post.excerpt}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
