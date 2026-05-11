"use client";

import Image from "next/image";
import Link from "next/link";

const footerNavLeft = [
  { label: "About Us", href: "/about-us" },
  { label: "Ports & Terminals", href: "/ports-and-terminals" },
  { label: "Logistics", href: "/logistics" },
  { label: "Impact", href: "/impact" },
  { label: "Contacts", href: "/contacts" },
];

const footerNavRight = [
  { label: "Client Login", href: "https://portal.bulkstream.com/" },
  { label: "Governance", href: "/governance" },
  { label: "Data Privacy", href: "https://www.bulkstream.com/customer-and-third-party-data-processing-policy/" },
];

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "#1B2F36",
        borderTop: "2px solid #90BEB5",
        padding: "5% 0",
        fontFamily: "var(--font-lato), sans-serif",
        position: "relative",
      }}
    >
      {/* Arrow decoration: arrow-down pointing down at center */}
      <div
        style={{
          position: "absolute",
          top: "-10px",
          left: "50%",
          transform: "translateX(-50%) rotate(-135deg)",
          width: "20px",
          height: "20px",
          backgroundColor: "#1B2F36",
          borderTop: "1px solid #90BEB5",
          borderLeft: "1px solid #90BEB5",
        }}
      />

      <div
        className="inner-wrap"
        style={{
          maxWidth: "960px",
          margin: "0 auto",
          padding: "0 40px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "flex-start",
        }}
      >
        {/* Left: Logo + social + large tagline */}
        <div
          className="footer-left"
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: "50px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <Image
              src="/images/logo.png"
              alt="Bulkstream"
              width={260}
              height={41}
              style={{ width: "auto", height: "auto", maxWidth: "208px" }}
            />

            {/* Social icons */}
            <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
              <a
                href="https://www.linkedin.com/company/bulkstream/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                aria-label="LinkedIn"
                style={{ color: "#FFFFFF", display: "flex", transition: "color 0.2s" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#C8D5DC"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "#FFFFFF"; }}
              >
                <svg width="23" height="23" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a
                href="https://x.com/BulkstreamEA"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                aria-label="X (Twitter)"
                style={{ color: "#FFFFFF", display: "flex", transition: "color 0.2s" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#C8D5DC"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "#FFFFFF"; }}
              >
                <svg width="23" height="23" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.742l7.737-8.835L1.254 2.25H8.08l4.258 5.63L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/bulkstream_east_africa/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                aria-label="Instagram"
                style={{ color: "#FFFFFF", display: "flex", transition: "color 0.2s" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#C8D5DC"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "#FFFFFF"; }}
              >
                <svg width="23" height="23" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
            </div>
          </div>

        </div>

        {/* Middle: Nav links */}
        <div className="footer-nav-col">
          <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
            {footerNavLeft.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  style={{
                    color: "#FFFFFF",
                    fontFamily: "var(--font-lato), sans-serif",
                    fontSize: "15px",
                    fontWeight: 300,
                    display: "block",
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#C8D5DC"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "#FFFFFF"; }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: Secondary links + copyright */}
        <div className="footer-nav-col" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
            {footerNavRight.map((item) => (
              <li key={item.label} style={{ textAlign: "right" }}>
                <Link
                  href={item.href}
                  style={{
                    color: "#FFFFFF",
                    fontFamily: "var(--font-lato), sans-serif",
                    fontSize: "15px",
                    fontWeight: 300,
                    display: "block",
                    textAlign: "right",
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#C8D5DC"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "#FFFFFF"; }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li style={{ textAlign: "right" }}>
              <span
                style={{
                  color: "#FFFFFF",
                  fontFamily: "var(--font-lato), sans-serif",
                  fontSize: "15px",
                  fontWeight: 300,
                  display: "block",
                  textAlign: "right",
                  cursor: "default",
                }}
              >
                <svg
                  style={{ display: "inline", marginRight: "6px", verticalAlign: "middle" }}
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="#90BEB5"
                >
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/>
                </svg>
                Company Video Overview
              </span>
            </li>
          </ul>
          <div
            style={{
              textAlign: "right",
              color: "#FFFFFF",
              fontFamily: "var(--font-lato), sans-serif",
              fontSize: "14px",
              fontWeight: 300,
              marginTop: "20px",
            }}
          >
            &copy; 2026
          </div>
        </div>
      </div>
    </footer>
  );
}
