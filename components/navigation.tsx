"use client";

import { useEffect, useState } from "react";
import { SiteLogo } from "./site-logo";
import { navigationLinks, organization } from "@/lib/site-content";

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function closeMenu() {
    setOpen(false);
  }

  return (
    <nav className={`site-nav${scrolled ? " scrolled" : ""}`} aria-label="Main navigation">
      <div className="nav-inner">
        <a href="#" className="nav-brand" onClick={closeMenu}>
          <SiteLogo />
          <span className="nav-brand-name">{organization.brand}</span>
        </a>

        <button
          className="nav-toggle"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>

        <ul className={`nav-links${open ? " open" : ""}`}>
          {navigationLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={closeMenu}>
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a href="#contact" className="nav-cta" onClick={closeMenu}>
              Get In Touch
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
