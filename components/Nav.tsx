"use client";

import { useEffect, useState } from "react";
import { lockScroll, unlockScroll } from "@/lib/scrollLock";
import BookButton, { CalInit } from "./BookButton";
import ThemeToggle from "./ThemeToggle";
import { site } from "@/lib/site";

const links = [
  { href: "#treatments", label: "Services" },
  { href: "#reviews", label: "Reviews" },
  { href: "#gallery", label: "Gallery" },
  { href: "#visit", label: "Visit" },
];

export default function Nav() {
  const [stuck, setStuck] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Without this the page scrolls behind the drawer on iOS, which is the
  // single most obvious "mobile is broken" symptom.
  useEffect(() => {
    if (!mobileMenuOpen) return;
    lockScroll();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      unlockScroll();
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileMenuOpen]);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <>
      <header className={`nav ${stuck ? "stuck" : ""}`.trim()}>
        <CalInit />
        <div className="nav-in">
          <a href="#top" aria-label={`${site.name} home`} onClick={closeMenu}>
            <span className="mark" />
          </a>

          {/* Desktop links */}
          <nav className="nav-links">
            {links.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>

          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginLeft: "auto" }}>
            <div className="desktop-only-btn" style={{ gap: "8px" }}>
              <ThemeToggle />
              <BookButton size="sm">Request now</BookButton>
            </div>

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              className="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                {mobileMenuOpen ? (
                  <path d="M18 6L6 18M6 6l12 12" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div
          className="mobile-drawer-backdrop"
          onClick={closeMenu}
        >
          <div
            className="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mobile-drawer-header">
              <span className="mark" style={{ width: "90px" }} />
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <ThemeToggle />
                <button
                  onClick={closeMenu}
                  aria-label="Close navigation menu"
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    border: "1px solid var(--line-2)",
                    background: "var(--card)",
                    color: "var(--ink)",
                    fontSize: "1.1rem",
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  ✕
                </button>
              </div>
            </div>

            <nav className="mobile-drawer-links">
              {links.map((l) => (
                <a key={l.href} href={l.href} onClick={closeMenu}>
                  {l.label}
                  <span style={{ fontSize: "1.2rem", opacity: 0.5 }}>→</span>
                </a>
              ))}
            </nav>

            <div className="mobile-drawer-bento">
              <div className="m-bento-card">
                <span className="eyebrow" style={{ margin: 0 }}>Location</span>
                <p style={{ fontSize: "0.88rem", fontWeight: 700 }}>{site.address.line1}, {site.address.line2}</p>
              </div>

              <div className="m-bento-card">
                <span className="eyebrow" style={{ margin: 0 }}>Hours</span>
                <p style={{ fontSize: "0.85rem", fontWeight: 600 }}>{site.summaryHours}</p>
              </div>
            </div>

            <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: "10px" }}>
              <BookButton shine style={{ width: "100%", justifyContent: "center" }} onClick={closeMenu}>
                Request an appointment ✨
              </BookButton>
              <a
                href={site.phone.href}
                className="btn-quiet"
                style={{ width: "100%", justifyContent: "center", textDecoration: "none" }}
              >
                Call {site.phone.display}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
