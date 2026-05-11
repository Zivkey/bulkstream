import type { Metadata } from "next";
import Image from "next/image";
import PageWrapper from "@/components/PageLayout";
import TeamCarousel from "./TeamCarousel";

export const metadata: Metadata = {
  title: "About Us – Bulkstream",
  description: "Our group's origins can be traced back to general merchants and deep sea trading off East Africa's coast in the 1800s. Today, we are a modern world-class provider of port handling and logistics services.",
};

const accreditations = [
  {
    src: "/images/icon-quality.jpg",
    title: "ISO 9001:2015",
    desc: "Quality \nManagement System",
  },
  {
    src: "/images/icon-env.jpg",
    title: "ISO 14001:2015",
    desc: "Environmental \nManagement System",
  },
  {
    src: "/images/icon-mgt.jpg",
    title: "ISO 45001:2018",
    desc: "Occupational Health & Safety Management system",
  },
  {
    src: "/images/icon-food.jpg",
    title: "ISO 22000:2018",
    desc: "Food Safety Management System – Ongoing",
  },
];

export default function AboutUs() {
  return (
    <PageWrapper
      heroTitle="Partnering<br>for growth."
      heroImage="/images/banner-about-us.jpg"
      heroAlt="Bulkstream about us"
    >
      {/* ═══════════════════════════════════════════════
          DARK INTRO SECTION
          bg: #1B2F36, padding: 8rem 0 18rem
          Two columns: left h2 (50%), right text (50%)
      ═══════════════════════════════════════════════ */}
      <section
        className="section-pad"
        style={{
          backgroundColor: "#1B2F36",
          padding: "8rem 0 18rem",
        }}
      >
        <div
          className="about-two-col"
          style={{
            maxWidth: "960px",
            margin: "0 auto",
            padding: "0 40px",
            display: "flex",
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          {/* Left: h2 */}
          <div
            style={{
              flex: "0 0 50%",
              maxWidth: "50%",
              paddingRight: "3rem",
            }}
          >
            <h2
              style={{
                fontFamily: "var(--font-red-hat-display), sans-serif",
                fontWeight: 700,
                lineHeight: "42px",
                color: "#FFFFFF",
              }}
            >
              Ultra Modern<br />
              Operations
            </h2>
          </div>
          {/* Right: text */}
          <div
            style={{
              flex: "0 0 50%",
              maxWidth: "50%",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-lato), sans-serif",
                fontWeight: 300,
                color: "rgba(255,255,255,0.65)",
                lineHeight: 1.7,
                fontSize: "16px",
              }}
            >
              Our group&apos;s origins can be traced back to general merchants and deep sea trading off East Africa&apos;s coast in the 1800s. Today, we are a modern world-class provider of port handling and logistics services, working with local millers, manufacturers and global trading houses to grow East Africa&apos;s economy.
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          SILOS IMAGE SECTION (overlaps from above)
          bg: #F0EFEA, padding: 0 0 4rem
          Wrapper div has negative marginTop to straddle the dark/light boundary
      ═══════════════════════════════════════════════ */}
      <section
        style={{
          backgroundColor: "#F0EFEA",
          paddingTop: "1px",
          paddingBottom: "4rem",
        }}
      >
        <div
          style={{
            position: "relative",
            zIndex: 1,
            marginTop: "-12vw",
          }}
        >
          <Image
            src="/images/about-silos.png"
            alt="Bulkstream silos"
            width={1596}
            height={488}
            style={{
              width: "80%",
              height: "auto",
              display: "block",
            }}
          />
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          LIGHT QUOTE SECTION
          bg: #F0EFEA, padding: 2rem 0 6rem
          Red Hat Display 28px/700, color: #1B2F36
      ═══════════════════════════════════════════════ */}
      <section
        className="section-pad"
        style={{
          backgroundColor: "#F0EFEA",
          padding: "2rem 0 6rem",
        }}
      >
        <div
          style={{
            maxWidth: "960px",
            margin: "0 auto",
            padding: "0 40px",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-red-hat-display), sans-serif",
              fontSize: "28px",
              fontWeight: 700,
              color: "#1B2F36",
              lineHeight: 1.4,
            }}
          >
            We are a highly driven organization with leadership that is keen on
            utilising technology and innovation to create economically sustainable
            solutions for our customers, therefore directly leading to savings in
            the logistics supply chain while achieving the highest level of
            performance for their needs.
          </p>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          OUR TEAM SECTION
          bg: #1B2F36, padding: 6rem 0
          "Our Team" h2, text (width 55%), then carousel
      ═══════════════════════════════════════════════ */}
      <section
        className="section-pad"
        style={{
          backgroundColor: "#1B2F36",
          padding: "6rem 0",
        }}
      >
        <div
          style={{
            maxWidth: "960px",
            margin: "0 auto",
            padding: "0 40px",
          }}
        >
          <h2
            style={{
              fontFamily: "var(--font-red-hat-display), sans-serif",
              fontWeight: 700,
              lineHeight: "42px",
              color: "#FFFFFF",
              marginBottom: "20px",
            }}
          >
            Our Team
          </h2>
          <p
            className="team-intro-text"
            style={{
              fontFamily: "var(--font-lato), sans-serif",
              fontWeight: 300,
              color: "rgba(255,255,255,0.65)",
              lineHeight: 1.7,
              fontSize: "16px",
              maxWidth: "55%",
              marginBottom: "40px",
            }}
          >
            With over 1,000 people employed across our East African hubs, our
            diverse team of professionals steers our world-class operations
            through seaport, rail, land and warehousing logistics, ensuring our
            operations remain optimised for cargo integrity, speed and
            cost-efficiency.
          </p>

          <h3
            style={{
              fontFamily: "var(--font-red-hat-display), sans-serif",
              fontWeight: 700,
              lineHeight: "42px",
              color: "#FFFFFF",
              marginBottom: "24px",
            }}
          >
            Leadership
          </h3>

          <TeamCarousel />
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          ACCREDITATION SECTION
          bg: #1B2F36, padding: 6rem 0
          4 columns, each icon has bg-color: #46555A
      ═══════════════════════════════════════════════ */}
      <section
        className="section-pad"
        style={{
          backgroundColor: "#1B2F36",
          padding: "6rem 0 16rem",
        }}
      >
        <div
          style={{
            maxWidth: "960px",
            margin: "0 auto",
            padding: "0 40px",
          }}
        >
          <h2
            style={{
              fontFamily: "var(--font-red-hat-display), sans-serif",
              fontWeight: 700,
              color: "#FFFFFF",
              marginBottom: "40px",
            }}
          >
            Accreditation
          </h2>

          <div
            className="accreditation-grid"
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "20px",
            }}
          >
            {accreditations.map((item) => (
              <div
                key={item.title}
                className="accreditation-item"
                style={{
                  flex: "0 0 calc(25% - 15px)",
                  maxWidth: "calc(25% - 15px)",
                }}
              >
                <div
                  style={{
                    backgroundColor: "#46555A",
                    marginBottom: "2rem",
                    display: "block",
                    width: "80%",
                  }}
                >
                  <Image
                    src={item.src}
                    alt={item.title}
                    width={227}
                    height={228}
                    style={{ width: "100%", height: "auto", display: "block" }}
                  />
                </div>
                <p
                  style={{
                    fontFamily: "var(--font-lato), sans-serif",
                    fontWeight: 300,
                    color: "rgba(255,255,255,0.65)",
                    fontSize: "14px",
                    lineHeight: 1.6,
                  }}
                >
                  <strong>{item.title}</strong>
                  <br />
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
