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
      {/* Portal button — right-aligned, floating over hero, white border */}
      <div style={{ maxWidth: "960px", margin: "0 auto", padding: "0 40px" }}>
        <div style={{ display: "flex", justifyContent: "flex-end", paddingTop: "14px" }}>
          <a
            href="https://portal.bulkstream.com/"
            target="_blank"
            rel="noopener noreferrer"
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
        {/* Logo — width: 30% of container */}
        <Link href="/" style={{ display: "flex", alignItems: "center", width: "30%" }}>
          <Image
            src="/images/logo.png"
            alt="Bulkstream"
            width={260}
            height={41}
            priority
            style={{ width: "80%", height: "auto", maxWidth: "208px" }}
          />
        </Link>

        {/* Desktop nav — hidden on mobile */}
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
            <li
              key={item.label}
              className="nav-item"
              style={{ position: "relative" }}
            >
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
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "#90BEB5";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "#FFFFFF";
                }}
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
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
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

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="mobile-toggle"
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: "8px",
            color: "#FFFFFF",
          }}
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" />
            </svg>
          )}
        </button>
        </div>
      </nav>

      {/* Mobile dropdown menu */}
      {mobileOpen && (
        <div
          className="mobile-menu"
          style={{
            backgroundColor: "#1B2F36",
            paddingTop: "40px",
            paddingBottom: "20px",
          }}
        >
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
                    padding: "14px 24px",
                    flex: 1,
                    display: "block",
                    textAlign: "center",
                  }}
                  onClick={() => !item.children && setMobileOpen(false)}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <button
                    onClick={() =>
                      setOpenDropdown(openDropdown === item.label ? null : item.label)
                    }
                    style={{
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      padding: "14px 24px",
                      color: "#FFFFFF",
                      fontSize: "12px",
                    }}
                  >
                    {openDropdown === item.label ? "▲" : "▼"}
                  </button>
                )}
              </div>
              {item.children && openDropdown === item.label && (
                <div style={{ backgroundColor: "rgba(0,0,0,0.2)" }}>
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
                        textAlign: "center",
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
        .desktop-nav {
          display: flex;
        }
        .mobile-toggle {
          display: none;
        }
        @media (max-width: 767px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-toggle {
            display: block !important;
          }
        }
        @media (max-width: 1024px) and (min-width: 768px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-toggle {
            display: block !important;
          }
        }
      `}</style>
    </header>
  );
}
