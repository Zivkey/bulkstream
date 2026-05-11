"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const navItems = [
  {
    label: "About",
    href: "#",
    children: [
      { label: "About Us", href: "/about-us" },
      { label: "Ports & Terminals", href: "/ports-and-terminals" },
    ],
  },
  { label: "Logistics", href: "/logistics" },
  { label: "Impact", href: "/impact" },
  {
    label: "Media",
    href: "#",
    children: [
      { label: "Thought Leaders", href: "/category/thought-leaders" },
    ],
  },
  {
    label: "Careers",
    href: "https://recruitment.bulkstream.com/jobs",
    children: [
      { label: "Life At Bulkstream", href: "/careers/life-at-bulkstream" },
    ],
  },
  { label: "Contacts", href: "/contacts" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <header
      style={{
        marginBottom: "-8em",
        position: "relative",
        zIndex: 50,
      }}
    >
      {/* Portal button */}
      <div style={{ maxWidth: "960px", margin: "0 auto", padding: "0 40px" }}>
        <div style={{ display: "flex", justifyContent: "flex-end", paddingTop: "14px" }}>
          <a
            href="https://portal.bulkstream.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="portal-btn"
            style={{
              backgroundColor: "#1B2F36",
              color: "#FFFFFF",
              fontFamily: "var(--font-red-hat-display), sans-serif",
              fontSize: "12px",
              fontWeight: 600,
              padding: "8px 16px",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              border: "1px solid #FFFFFF",
              letterSpacing: "0.02em",
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style={{ flexShrink: 0 }}>
              <path d="M11 7L9.6 8.4l2.6 2.6H2v2h10.2l-2.6 2.6L11 17l5-5-5-5zm9 12h-8v2h8c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-8v2h8v14z" />
            </svg>
            Client Cargo Management Portal
          </a>
        </div>
      </div>

      {/* Main navigation bar */}
      <nav style={{ backgroundColor: "transparent" }}>
        <div
          style={{
            maxWidth: "960px",
            margin: "0 auto",
            padding: "0 40px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            minHeight: "72px",
          }}
        >
          {/* Logo */}
          <Link href="/" className="nav-logo-link" style={{ display: "flex", alignItems: "center" }}>
            <Image
              src="/images/logo.png"
              alt="Bulkstream"
              width={260}
              height={41}
              priority
              className="nav-logo"
              style={{ height: "auto" }}
            />
          </Link>

          {/* Desktop nav */}
          <ul
            className="desktop-nav"
            style={{
              display: "flex",
              alignItems: "center",
              listStyle: "none",
              margin: 0,
              padding: 0,
            }}
          >
            {navItems.map((item) => (
              <li key={item.label} className="nav-item" style={{ position: "relative" }}>
                <Link
                  href={item.href}
                  style={{
                    color: "#FFFFFF",
                    fontFamily: "var(--font-red-hat-display), sans-serif",
                    fontSize: "14px",
                    fontWeight: 600,
                    padding: "24px 10px",
                    display: "block",
                    whiteSpace: "nowrap",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#90BEB5"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "#FFFFFF"; }}
                >
                  {item.label}
                  {item.children && (
                    <span style={{ marginLeft: "4px", fontSize: "9px", verticalAlign: "middle" }}>▾</span>
                  )}
                </Link>

                {item.children && (
                  <ul
                    className="nav-dropdown"
                    style={{
                      position: "absolute",
                      top: "calc(100% - 24px)",
                      left: 0,
                      backgroundColor: "#FFFFFF",
                      minWidth: "180px",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                      listStyle: "none",
                      padding: "8px 0",
                      zIndex: 100,
                    }}
                  >
                    {item.children.map((child) => (
                      <li key={child.label}>
                        <Link
                          href={child.href}
                          style={{
                            color: "#1B2F36",
                            fontFamily: "var(--font-poppins), sans-serif",
                            fontSize: "13px",
                            fontWeight: 400,
                            padding: "10px 18px",
                            display: "block",
                            transition: "color 0.2s, background-color 0.2s",
                          }}
                          onMouseEnter={(e) => {
                            const el = e.currentTarget as HTMLElement;
                            el.style.color = "#90BEB5";
                            el.style.backgroundColor = "#f8f8f8";
                          }}
                          onMouseLeave={(e) => {
                            const el = e.currentTarget as HTMLElement;
                            el.style.color = "#1B2F36";
                            el.style.backgroundColor = "transparent";
                          }}
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>

          {/* Animated hamburger button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="mobile-toggle"
            aria-label="Toggle menu"
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "8px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              gap: "5px",
              width: "36px",
              height: "36px",
            }}
          >
            <span className={`burger-bar bar1 ${mobileOpen ? "open" : ""}`} />
            <span className={`burger-bar bar2 ${mobileOpen ? "open" : ""}`} />
            <span className={`burger-bar bar3 ${mobileOpen ? "open" : ""}`} />
          </button>
        </div>
      </nav>

      {/* Mobile menu — slides down over hero */}
      {mobileOpen && (
        <div className="mobile-menu" style={{
          backgroundColor: "#1B2F36",
          position: "absolute",
          top: "100%",
          left: 0,
          right: 0,
          zIndex: 100,
        }}>
          {navItems.map((item) => (
            <div key={item.label}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  borderBottom: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                <Link
                  href={item.href}
                  style={{
                    color: "#FFFFFF",
                    fontFamily: "var(--font-red-hat-display), sans-serif",
                    fontSize: "15px",
                    fontWeight: 600,
                    padding: "16px 24px",
                    flex: 1,
                    display: "block",
                  }}
                  onClick={() => !item.children && setMobileOpen(false)}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <button
                    onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                    style={{
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      padding: "16px 24px",
                      color: "#90BEB5",
                      fontSize: "14px",
                      transition: "transform 0.3s",
                      transform: openDropdown === item.label ? "rotate(180deg)" : "rotate(0deg)",
                    }}
                  >
                    ▼
                  </button>
                )}
              </div>

              {item.children && (
                <div
                  className={`mobile-sub ${openDropdown === item.label ? "open" : ""}`}
                >
                  {item.children.map((child) => (
                    <Link
                      key={child.label}
                      href={child.href}
                      style={{
                        color: "#90BEB5",
                        fontFamily: "var(--font-poppins), sans-serif",
                        fontSize: "14px",
                        fontWeight: 400,
                        padding: "12px 40px",
                        display: "block",
                        borderBottom: "1px solid rgba(255,255,255,0.05)",
                      }}
                      onClick={() => setMobileOpen(false)}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <style>{`
        /* Desktop nav */
        .desktop-nav { display: flex; }
        .mobile-toggle { display: none; }

        /* Desktop dropdown — smooth fade+slide */
        .nav-dropdown {
          visibility: hidden;
          opacity: 0;
          transform: translateY(6px);
          transition: opacity 0.22s ease, transform 0.22s ease, visibility 0.22s;
          display: block !important;
        }
        .nav-item:hover .nav-dropdown {
          visibility: visible;
          opacity: 1;
          transform: translateY(0);
        }

        /* Hamburger bars */
        .burger-bar {
          display: block;
          width: 22px;
          height: 2px;
          background-color: #FFFFFF;
          border-radius: 2px;
          transition: transform 0.3s ease, opacity 0.3s ease, width 0.3s ease;
          transform-origin: center;
        }
        .bar1.open { transform: translateY(7px) rotate(45deg); }
        .bar2.open { opacity: 0; transform: scaleX(0); }
        .bar3.open { transform: translateY(-7px) rotate(-45deg); }

        /* Mobile menu slide-down */
        .mobile-menu {
          animation: menuSlideDown 0.3s ease forwards;
          overflow: hidden;
        }
        @keyframes menuSlideDown {
          from { opacity: 0; transform: translateY(-12px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* Mobile sub-dropdown */
        .mobile-sub {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.35s ease, opacity 0.35s ease;
          opacity: 0;
          background-color: rgba(0,0,0,0.2);
        }
        .mobile-sub.open {
          max-height: 300px;
          opacity: 1;
        }

        /* Logo size */
        .nav-logo { width: 160px; }

        /* Breakpoints */
        @media (max-width: 1024px) {
          .desktop-nav { display: none !important; }
          .mobile-toggle { display: flex !important; }
        }
        @media (max-width: 767px) {
          .desktop-nav { display: none !important; }
          .mobile-toggle { display: flex !important; }
          .nav-logo { width: 200px !important; }
          .portal-btn { font-size: 11px; padding: 6px 10px; }
        }
      `}</style>
    </header>
  );
}
