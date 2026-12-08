import { useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, Menu, ShieldCheck, X } from "lucide-react";

const navItems = [
  { label: "Home", to: "/" as const },
  { label: "Videos & Storyboard", to: "/videos" as const },
  { label: "Learning Resources", to: "/resources" as const },
  { label: "FAQ", to: "/faq" as const },
  { label: "Contact & Reporting", to: "/contact" as const },
];

function Brand() {
  return (
    <Link to="/" className="brand-link" aria-label="VISION Cyber Solutions home">
      <span className="brand-symbol"><ShieldCheck size={23} strokeWidth={1.9} /></span>
      <span className="brand-name">VISION Cyber Solutions<small>Think before you click</small></span>
    </Link>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  return (
    <header className="site-header">
      <div className="site-container header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="nav-link"
              aria-current={pathname === item.to ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link to="/game" className="button button-primary header-cta">
          Play the game <ArrowUpRight size={15} />
        </Link>
        <button
          className="mobile-menu-button"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {menuOpen && (
        <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="nav-link"
              aria-current={pathname === item.to ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link to="/game" className="button button-primary mobile-nav-cta" onClick={() => setMenuOpen(false)}>
            Play the game <ArrowUpRight size={15} />
          </Link>
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container footer-top">
        <div className="footer-brand">
          <Brand />
          <p>Building safer digital habits, one employee at a time.</p>
        </div>
        <nav className="footer-links" aria-label="Footer navigation">
          {navItems.map((item) => <Link key={item.to} to={item.to}>{item.label}</Link>)}
          <Link to="/game">Play the Game</Link>
        </nav>
      </div>
      <div className="site-container footer-bottom">
        <span>© 2026 VISION Cyber Solutions. Educational prototype.</span>
        <span>Training content only—not connected to a real bank or security service.</span>
      </div>
    </footer>
  );
}