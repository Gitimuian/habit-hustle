"use client";

import { useState } from "react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

export default function Header() {
  const { data: session, status } = useSession();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container nav">
        <Link href="/" className="logo">
          HABIT<span>HUSTLE</span>
        </Link>

        <button
          className="menu-btn"
          onClick={() => setOpen((v) => !v)}
          aria-label="Open menu"
        >
          ☰
        </button>

        <ul className={`nav-links ${open ? "open" : ""}`}>
          <li><Link href="/company/about" onClick={() => setOpen(false)}>About</Link></li>
          <li><Link href="/blog" onClick={() => setOpen(false)}>Blog</Link></li>
          <li><Link href="/theme/get-started" onClick={() => setOpen(false)}>Get Started</Link></li>
          <li><Link href="/company/contact" onClick={() => setOpen(false)}>Contact</Link></li>

          {status === "authenticated" ? (
            <>
              <li><Link href="/dashboard" onClick={() => setOpen(false)}>Dashboard</Link></li>
              <li>
                <button
                  className="btn btn-outline"
                  onClick={() => signOut({ callbackUrl: "/" })}
                >
                  Log Out
                </button>
              </li>
            </>
          ) : (
            <>
              <li><Link href="/login" onClick={() => setOpen(false)}>Log In</Link></li>
              <li>
                <Link href="/signup" className="btn btn-primary" onClick={() => setOpen(false)}>
                  Sign Up
                </Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </header>
  );
}
