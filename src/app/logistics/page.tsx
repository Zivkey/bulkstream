import type { Metadata } from "next";
import Image from "next/image";
import PageWrapper from "@/components/PageLayout";

export const metadata: Metadata = {
  title: "Logistics – Bulkstream",
  description: "Through multi-modal transportation, using air, sea, rail and road, we offer our customers the most efficient and most economical solution for all goods.",
};

const services = [
  {
    title: "Multi-Modal Transportation",
    image: "/images/logistics-cargo.png",
    imageW: 422,
    imageH: 304,
    description:
      "Through multi-modal transportation, using air, sea, rail and road, we offer our customers the most efficient and most economical solution for all goods, specialising in bulk, break bulk, containerised and oversized cargo.",
  },
  {
    title: "Clearing & Forwarding",
    image: "/images/logistics-clearing.png",
    imageW: 422,
    imageH: 253,
    description:
      "We offer guaranteed and cost-saving clearing forwarding solutions, for Sea, Air, Road and Rail import and exports. We also specialise in direct release and delivery of cargo. Our speed of clearing ensures no vessel delays, no container demurrage and storage are incurred through experts solutions.",
  },
  {
    title: "Warehouse\nStock Management System",
    image: "/images/logistics-warehouse.png",
    imageW: 422,
    imageH: 287,
    description:
      "We offer facilities for warehousing, stock management systems, re-bagging, repacking, storage and distribution solutions. We have access to over 100,000 MT of covered storage space and more than 150,000 sqft of open storage for the type of project cargo.",
  },
  {
    title: "Project Cargo &\nHeavy Lift Specialists",
    image: "/images/logistics-lifting.png",
    imageW: 422,
    imageH: 316,
    description:
      "We offer end-to-end logistics for project cargo, including containerised, high value, abnormal loads and roro cargo, operating strategic storage yards, heavy lift transport fleet and handling equipment. Our handling equipment range from small forklifts and up to 250 tons cranes, our specialists have been operating and executing complex deliveries in the African continent are available to tailor made a logistics solution.",
  },
  {
    title: "Client Portal Dashboard",
    image: "/images/logistics-dashboard.png",
    imageW: 422,
    imageH: 307,
    description:
      "Our bulk cargo logistics clients receive access to our Cargo Management Portal, to enable them to track their goods live, and make informed real-time decisions to help them forecast better and optimise their entire supply chains.",
    hasLink: true,
  },
];

export default function Logistics() {
  return (
    <PageWrapper
      heroTitle="Swift and<br>Streamlined."
      heroImage="/images/banner-logistics.jpg"
      heroAlt="Bulkstream logistics infrastructure"
      heroPadding="6rem 0"
    >
      {/* STATS IMAGE */}
      <section className="section-pad" style={{ backgroundColor: "#1B2F36", padding: "8rem 0" }}>
        <div style={{ maxWidth: "960px", margin: "0 auto", padding: "0 40px" }}>
          <Image
            src="/images/logistics-stats.png"
            alt="Logistics statistics"
            width={1192}
            height={726}
            style={{ width: "100%", height: "auto", display: "block" }}
          />
        </div>
      </section>

      {/* INTRO TEXT + INFRA IMAGE — bg: #F0EFEA */}
      <section
        className="section-pad"
        style={{
          backgroundColor: "#F0EFEA",
          minHeight: "70vh",
          display: "flex",
          alignItems: "center",
          padding: "8rem 0",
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
          <div className="logistics-text-col" style={{ flex: "0 0 50%", maxWidth: "50%", paddingRight: "3rem" }}>
            <h2
              style={{
                fontFamily: "var(--font-red-hat-display), sans-serif",
                fontWeight: 700,
                lineHeight: "42px",
                color: "#1B2F36",
              }}
            >
              Our professional team and ultra-modern operations along the
              Northern Corridor work hand-in-hand to deliver significant value
              for our partners through efficiency in speed of delivery, cost
              savings and cargo integrity across the entire logistics supply
              chain.
            </h2>
          </div>
          <div
            className="logistics-img-col"
            style={{
              flex: "0 0 50%",
              maxWidth: "50%",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <Image
              src="/images/logistics-infra.png"
              alt="Logistics infrastructure"
              width={422}
              height={796}
              style={{ width: "100%", height: "auto" }}
            />
          </div>
        </div>
      </section>

      {/* SERVICE CARDS — bg: #1B2F36, with arrow-down dividers between each */}
      {services.map((svc, i) => (
        <section
          key={svc.title}
          className="section-pad"
          style={{
            backgroundColor: "#1B2F36",
            padding: i === 0 ? "4rem 0 4rem" : "0 0 4rem",
          }}
        >
          <div style={{ maxWidth: "960px", margin: "0 auto", padding: "0 40px" }}>
            {/* Divider above (arrow-down + border-top) — except first */}
            {i > 0 && (
              <div
                className="arrow-down"
                style={{ borderTop: "1px solid #90BEB5", marginBottom: "5rem" }}
              />
            )}

            <div style={{ display: "flex", flexWrap: "wrap" }}>
              {/* Text column */}
              <div
                className="services-card"
                style={{
                  flex: "0 0 40%",
                  maxWidth: "40%",
                  paddingTop: "50px",
                }}
              >
                <h4
                  style={{
                    fontFamily: "var(--font-red-hat-display), sans-serif",
                    fontWeight: 600,
                    lineHeight: "34px",
                    color: "#FFFFFF",
                    marginBottom: "16px",
                    whiteSpace: "pre-line",
                  }}
                >
                  {svc.title}
                </h4>
                <p
                  style={{
                    fontFamily: "var(--font-lato), sans-serif",
                    fontWeight: 300,
                    color: "rgba(255,255,255,0.65)",
                    fontSize: "15px",
                    lineHeight: 1.7,
                    marginBottom: svc.hasLink ? "16px" : "0",
                  }}
                >
                  {svc.description}
                </p>
                {svc.hasLink && (
                  <a
                    href="https://portal.bulkstream.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="accent-link"
                  >
                    More &gt;
                  </a>
                )}
              </div>

              {/* Spacer */}
              <div
                className="services-spacer"
                style={{ flex: "0 0 19.333%", maxWidth: "19.333%" }}
              />

              {/* Image column */}
              <div
                className="services-card"
                style={{
                  flex: "0 0 40%",
                  maxWidth: "40%",
                  paddingTop: "35px",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <Image
                  src={svc.image}
                  alt={svc.title}
                  width={svc.imageW}
                  height={svc.imageH}
                  style={{ maxWidth: "350px", width: "100%", height: "auto", display: "block" }}
                />
              </div>
            </div>
          </div>
        </section>
      ))}
    </PageWrapper>
  );
}
