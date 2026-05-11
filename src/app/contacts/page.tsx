import type { Metadata } from "next";
import Image from "next/image";
import PageWrapper from "@/components/PageLayout";

export const metadata: Metadata = {
  title: "Contacts – Bulkstream",
  description: "Get in touch with Bulkstream. Head office in Mombasa, with terminals in Embakasi (Nairobi) and Jinja (Uganda).",
};

export default function Contacts() {
  return (
    <PageWrapper
      heroTitle="Get in<br>Touch."
      heroImage="/images/banner-contacts.jpg"
      heroAlt="Bulkstream contacts"
    >
      {/* ═══════════════════════════════════════════════
          CONTACTS GRID SECTION
          bg: #1B2F36, padding: 10rem 0 6rem
          Four equal columns, each with border-top #90BEB5
          Column inner: margin 0 2rem, padding-top 2rem
      ═══════════════════════════════════════════════ */}
      <section
        className="section-pad"
        style={{
          backgroundColor: "#1B2F36",
          padding: "10rem 0 6rem",
        }}
      >
        <div
          className="contacts-grid"
          style={{
            maxWidth: "960px",
            margin: "0 auto",
            padding: "0 40px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-start",
          }}
        >
          {/* Head Office */}
          <div className="contacts-col" style={{ flex: "0 0 25%", maxWidth: "25%" }}>
            <div style={{ margin: "0 2rem", borderTop: "1px solid #90BEB5", padding: "2rem 0 0" }}>
              <h4
                style={{
                  fontFamily: "var(--font-red-hat-display), sans-serif",
                  fontWeight: 600,
                  color: "#FFFFFF",
                  marginBottom: "8px",
                }}
              >
                Head Office
              </h4>
              <p
                style={{
                  fontFamily: "var(--font-lato), sans-serif",
                  fontWeight: 600,
                  color: "#90BEB5",
                  fontSize: "14px",
                  marginBottom: "16px",
                }}
              >
                Mombasa
              </p>
              <p
                style={{
                  fontFamily: "var(--font-lato), sans-serif",
                  fontWeight: 300,
                  color: "rgba(255,255,255,0.65)",
                  fontSize: "14px",
                  lineHeight: 1.7,
                  marginBottom: "20px",
                }}
              >
                Telephone: +254 703 017 000<br />
                Email: info@bulkstream.com
              </p>
              <a
                href="https://maps.google.com/?q=Bulkstream+Mombasa"
                target="_blank"
                rel="noopener noreferrer"
                className="accent-link"
                style={{ fontSize: "14px" }}
              >
                Find Location &gt;
              </a>
            </div>
          </div>

          {/* Embakasi Terminal */}
          <div className="contacts-col" style={{ flex: "0 0 25%", maxWidth: "25%" }}>
            <div style={{ margin: "0 2rem", borderTop: "1px solid #90BEB5", padding: "2rem 0 0" }}>
              <h4
                style={{
                  fontFamily: "var(--font-red-hat-display), sans-serif",
                  fontWeight: 600,
                  color: "#FFFFFF",
                  marginBottom: "8px",
                }}
              >
                Embakasi Terminal
              </h4>
              <p
                style={{
                  fontFamily: "var(--font-lato), sans-serif",
                  fontWeight: 600,
                  color: "#90BEB5",
                  fontSize: "14px",
                  marginBottom: "16px",
                }}
              >
                Nairobi
              </p>
              <p
                style={{
                  fontFamily: "var(--font-lato), sans-serif",
                  fontWeight: 300,
                  color: "rgba(255,255,255,0.65)",
                  fontSize: "14px",
                  lineHeight: 1.7,
                  marginBottom: "20px",
                }}
              >
                Telephone: +254 703 017 000<br />
                Email: info@bulkstream.com
              </p>
              <a
                href="https://maps.google.com/?q=Bulkstream+Embakasi+Nairobi"
                target="_blank"
                rel="noopener noreferrer"
                className="accent-link"
                style={{ fontSize: "14px" }}
              >
                Find Location &gt;
              </a>
            </div>
          </div>

          {/* Uganda / Jinja */}
          <div className="contacts-col" style={{ flex: "0 0 25%", maxWidth: "25%" }}>
            <div style={{ margin: "0 2rem", borderTop: "1px solid #90BEB5", padding: "2rem 0 0" }}>
              <h4
                style={{
                  fontFamily: "var(--font-red-hat-display), sans-serif",
                  fontWeight: 600,
                  color: "#FFFFFF",
                  marginBottom: "8px",
                }}
              >
                Jinja
              </h4>
              <p
                style={{
                  fontFamily: "var(--font-lato), sans-serif",
                  fontWeight: 600,
                  color: "#90BEB5",
                  fontSize: "14px",
                  marginBottom: "16px",
                }}
              >
                Uganda
              </p>
              <p
                style={{
                  fontFamily: "var(--font-lato), sans-serif",
                  fontWeight: 300,
                  color: "rgba(255,255,255,0.65)",
                  fontSize: "14px",
                  lineHeight: 1.7,
                  marginBottom: "20px",
                }}
              >
                Telephone: +256 773 569 332<br />
                Email: info@bulkstream.com
              </p>
              <a
                href="https://maps.google.com/?q=Bulkstream+Jinja+Uganda"
                target="_blank"
                rel="noopener noreferrer"
                className="accent-link"
                style={{ fontSize: "14px" }}
              >
                Find Location &gt;
              </a>
            </div>
          </div>

          {/* Press Relations */}
          <div className="contacts-col" style={{ flex: "0 0 25%", maxWidth: "25%" }}>
            <div style={{ margin: "0 2rem", borderTop: "1px solid #90BEB5", padding: "2rem 0 0" }}>
              <h4
                style={{
                  fontFamily: "var(--font-red-hat-display), sans-serif",
                  fontWeight: 600,
                  color: "#FFFFFF",
                  marginBottom: "8px",
                }}
              >
                Press Relations
              </h4>
              <p
                style={{
                  fontFamily: "var(--font-lato), sans-serif",
                  fontWeight: 600,
                  color: "#90BEB5",
                  fontSize: "14px",
                  marginBottom: "12px",
                }}
              >
                General Press Enquiries
              </p>
              <p
                style={{
                  fontFamily: "var(--font-lato), sans-serif",
                  fontWeight: 300,
                  color: "rgba(255,255,255,0.65)",
                  fontSize: "14px",
                  lineHeight: 1.7,
                  marginBottom: "16px",
                }}
              >
                Email: media@bulkstream.com
              </p>
              <p
                style={{
                  fontFamily: "var(--font-lato), sans-serif",
                  fontWeight: 600,
                  color: "#90BEB5",
                  fontSize: "14px",
                  marginBottom: "12px",
                }}
              >
                Specific Press Enquiries
              </p>
              <p
                style={{
                  fontFamily: "var(--font-lato), sans-serif",
                  fontWeight: 300,
                  color: "rgba(255,255,255,0.65)",
                  fontSize: "14px",
                  lineHeight: 1.7,
                }}
              >
                Maurice Aron<br />
                Email: maurice.aron@bulkstream.com<br />
                Tel: +254 117 600 000
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          MAP IMAGE SECTION
          bg: #1B2F36, padding: 2rem 0 10rem
      ═══════════════════════════════════════════════ */}
      <section
        className="section-pad"
        style={{
          backgroundColor: "#1B2F36",
          padding: "2rem 0 10rem",
        }}
      >
        <div
          style={{
            maxWidth: "960px",
            margin: "0 auto",
            padding: "0 40px",
          }}
        >
          <Image
            src="/images/location-map.jpg"
            alt="Bulkstream locations map"
            width={1128}
            height={538}
            style={{ width: "100%", height: "auto", display: "block" }}
          />
        </div>
      </section>
    </PageWrapper>
  );
}
