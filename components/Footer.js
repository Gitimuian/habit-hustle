import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Link href="/" className="logo">
            HABIT<span>HUSTLE</span>
          </Link>
          <p style={{ marginTop: "12px" }}>
            Build better habits. Learn useful skills. Create opportunities.
          </p>
        </div>

        <div>
          <h4>Landing Pages</h4>
          <div className="footer-links">
            <Link href="/landing-pages/landing-1">Landing Page 1</Link>
            <Link href="/landing-pages/landing-2">Landing Page 2</Link>
          </div>
        </div>

        <div>
          <h4>Company</h4>
          <div className="footer-links">
            <Link href="/company/about">About</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/company/contact">Contact</Link>
          </div>
        </div>

        <div>
          <h4>Theme</h4>
          <div className="footer-links">
            <Link href="/theme/get-started">Get Started</Link>
            <Link href="/theme/style-guide">Style Guide</Link>
            <Link href="/theme/theme-setup">Theme Setup</Link>
            <Link href="/theme/customizing-habit-hustle">Customizing Habit Hustle</Link>
          </div>
        </div>
      </div>

      <div className="copyright">
        © {new Date().getFullYear()} Habit Hustle. All rights reserved.
      </div>
    </footer>
  );
}
