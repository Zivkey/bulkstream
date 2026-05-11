import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageWrapper from "@/components/PageLayout";

export const metadata: Metadata = {
  title: "Impact – Bulkstream",
  description: "We are driving innovation in processes and systems, streamlining operations, and implementing technology to create efficiency that helps reduce the cost of goods and services.",
};

export default function Impact() {
  return (
    <PageWrapper
      heroTitle="Moving.<br>Africa Forward."
      heroImage="/images/banner-impact.jpg"
      heroAlt="Bulkstream environmental impact"
    >
      {/* ═══════════════════════════════════════════════
          SOCIAL ECONOMIC IMPACT
          bg: #1B2F36, min-height: 70vh, padding: 6rem 0 3rem
          Left (50%): h2 heading only  |  Right (50%): subtitle + text
      ═══════════════════════════════════════════════ */}
      <section
        className="section-pad"
        style={{
          backgroundColor: "#1B2F36",
          minHeight: "70vh",
          display: "flex",
          alignItems: "center",
          padding: "6rem 0 3rem",
        }}
      >
        <div
          style={{
            maxWidth: "960px",
            margin: "0 auto",
            padding: "0 40px",
            display: "flex",
            alignItems: "center",
            flexWrap: "wrap",
            width: "100%",
          }}
        >
          {/* Left: heading only */}
          <div className="impact-cards-col" style={{ flex: "0 0 50%", maxWidth: "50%", paddingRight: "3rem" }}>
            <h2
              style={{
                fontFamily: "var(--font-red-hat-display), sans-serif",
                fontWeight: 700,
                lineHeight: "42px",
                color: "#FFFFFF",
              }}
            >
              Social<br />Economic Impact
            </h2>
          </div>

          {/* Right: subtitle + paragraph */}
          <div className="impact-cards-col" style={{ flex: "0 0 50%", maxWidth: "50%" }}>
            <p
              style={{
                fontFamily: "var(--font-lato), sans-serif",
                fontWeight: 600,
                lineHeight: "42px",
                color: "#FFFFFF",
                marginBottom: "16px",
                fontSize: "20px",
              }}
            >
              We are invested in East Africa&apos;s success.
            </p>
            <p
              style={{
                fontFamily: "var(--font-lato), sans-serif",
                fontWeight: 300,
                color: "rgba(255,255,255,0.65)",
                fontSize: "16px",
                lineHeight: 1.7,
              }}
            >
              We are driving innovation in processes and systems, streamlining
              operations, and implementing technology to create efficiency that
              can help to reduce the cost of goods and services with those
              savings being passed to consumers, and to ultimately create jobs
              and empower consumers.
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          ENGINEER IMAGE — full-width section (no container)
          bg: #1B2F36, padding: 0
          Image spans 75% of viewport, left-aligned
      ═══════════════════════════════════════════════ */}
      <section style={{ backgroundColor: "#1B2F36", padding: 0 }}>
        <div style={{ width: "75.043%", display: "block" }}>
          <Image
            src="/images/impact-engineer.png"
            alt="Bulkstream engineer"
            width={900}
            height={552}
            style={{ width: "100%", height: "auto", display: "block" }}
          />
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          ENVIRONMENT / SUSTAINABILITY / FOOD SECURITY
          bg: #1B2F36, padding: 4rem 0 10rem
          Three columns: 40% | 19.333% spacer | 40%
          Each card: arrow-top class + border-top 1px #90BEB5
      ═══════════════════════════════════════════════ */}
      <section className="section-pad" style={{ backgroundColor: "#1B2F36", padding: "4rem 0 10rem" }}>
        <div
          style={{
            maxWidth: "960px",
            margin: "0 auto",
            padding: "0 40px",
            display: "flex",
            alignItems: "stretch",
          }}
        >
          {/* Left column: Environment + Sustainability stacked */}
          <div className="impact-cards-col" style={{ flex: "0 0 40%", maxWidth: "40%", paddingTop: "35px" }}>
            {/* Environment card */}
            <div className="arrow-top" style={{ borderTop: "1px solid #90BEB5", paddingTop: "35px" }}>
              <h4
                style={{
                  fontFamily: "var(--font-red-hat-display), sans-serif",
                  fontWeight: 600,
                  color: "#FFFFFF",
                  marginBottom: "16px",
                }}
              >
                Environment
              </h4>
              <p
                style={{
                  fontFamily: "var(--font-lato), sans-serif",
                  fontWeight: 300,
                  color: "rgba(255,255,255,0.65)",
                  fontSize: "15px",
                  lineHeight: 1.7,
                  marginBottom: "16px",
                }}
              >
                We recognise the need to protect the environment and maintain
                noise-free, dust-free and spillage-free handling systems.
              </p>
              <p
                style={{
                  fontFamily: "var(--font-lato), sans-serif",
                  fontWeight: 300,
                  color: "rgba(255,255,255,0.65)",
                  fontSize: "15px",
                  lineHeight: 1.7,
                  marginBottom: "16px",
                }}
              >
                Our entire operation and systems employed by Bulkstream are
                environmentally friendly, with all discharged cargo running
                through enclosed overhead discharge systems and conveyors. Dust
                extraction procedures ensure dust emissions across our
                operations are at a minimum.
              </p>
              <p
                style={{
                  fontFamily: "var(--font-lato), sans-serif",
                  fontWeight: 300,
                  color: "rgba(255,255,255,0.65)",
                  fontSize: "15px",
                  lineHeight: 1.7,
                  marginBottom: "25px",
                }}
              >
                Our transport solution via the Rail network reduces the carbon
                footprint for the same tonnage by an average 90% compared to
                road transport.
              </p>
              <Image
                src="/images/impact-env.jpg"
                alt="Environment"
                width={489}
                height={355}
                style={{ width: "100%", height: "auto", display: "block" }}
              />
            </div>

            {/* Sustainability card */}
            <div
              className="arrow-top"
              style={{ borderTop: "1px solid #90BEB5", paddingTop: "35px", marginTop: "4rem" }}
            >
              <h4
                style={{
                  fontFamily: "var(--font-red-hat-display), sans-serif",
                  fontWeight: 600,
                  color: "#FFFFFF",
                  marginBottom: "16px",
                }}
              >
                Sustainability
              </h4>
              <p
                style={{
                  fontFamily: "var(--font-lato), sans-serif",
                  fontWeight: 300,
                  color: "rgba(255,255,255,0.65)",
                  fontSize: "15px",
                  lineHeight: 1.7,
                  marginBottom: "20px",
                }}
              >
                We discharge large ships thus reducing number of vessels and
                fuel consumption, transfer cargo using conveyors saving energy
                and fuel consumed by inefficient means such as trucks, reduce
                packaging waste as we promote bulk product delivery, bag when
                required with the right size of customer bags, spillage free
                system, use of Rail transport and reduce 90% carbon footprint
                against use of trucks.
              </p>
              <Link
                href="#"
                className="accent-link"
                style={{ display: "block", marginBottom: "25px" }}
              >
                More &gt;
              </Link>
              <Image
                src="/images/impact-leaf.jpg"
                alt="Sustainability"
                width={489}
                height={355}
                style={{ width: "100%", height: "auto", display: "block" }}
              />
            </div>
          </div>

          {/* Middle spacer */}
          <div className="impact-spacer" style={{ flex: "0 0 19.333%", maxWidth: "19.333%" }} />

          {/* Right column: Food Security — vertically centered */}
          <div className="impact-cards-col" style={{ flex: "0 0 40%", maxWidth: "40%", display: "flex", alignItems: "center" }}>
            <div className="arrow-top" style={{ borderTop: "1px solid #90BEB5", paddingTop: "35px", width: "100%" }}>
              <h4
                style={{
                  fontFamily: "var(--font-red-hat-display), sans-serif",
                  fontWeight: 600,
                  color: "#FFFFFF",
                  marginBottom: "16px",
                }}
              >
                Food Security
              </h4>
              <p
                style={{
                  fontFamily: "var(--font-lato), sans-serif",
                  fontWeight: 300,
                  color: "rgba(255,255,255,0.65)",
                  fontSize: "15px",
                  lineHeight: 1.7,
                  marginBottom: "16px",
                }}
              >
                We have scaled our operations, enabling over 8 million tonnes
                of food, fertiliser and other essential commodities to move
                through Mombasa and along the Northern Corridor, ensuring
                supply of grain and fertiliser is unhindered, and is delivered
                cost-effectively to reduce the cost of living for close to 150
                million people in the region.
              </p>
              <Image
                src="/images/impact-wheat.jpg"
                alt="Wheat food security"
                width={489}
                height={355}
                style={{ width: "100%", height: "auto", display: "block" }}
              />
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
