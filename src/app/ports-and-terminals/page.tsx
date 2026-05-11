import type { Metadata } from "next";
import Image from "next/image";
import PageWrapper from "@/components/PageLayout";

export const metadata: Metadata = {
  title: "Ports & Terminals – Bulkstream",
  description: "We operate East Africa's largest dry bulk terminal at the port of Mombasa, utilising the Standard Gauge Railway (SGR) to move bulk to our inland terminals.",
};

const dryBulkCapacity = [
  { value: "220,000 MT", label: "Grain – Mombasa" },
  { value: "134,000 MT", label: "Grain – Embakasi" },
  { value: "20,000 MT", label: "Grain – Jinja" },
];

const dryBulkStorage = [
  { value: "120,000 MT", label: "Clinker" },
  { value: "65,000 MT", label: "Fertilizer" },
];

const liquidBulkCapacity = [
  { value: "45,000 MT", label: "Edible Oil – Mombasa" },
  { value: "35,000 MT", label: "Edible Oil – Embakasi" },
];

const advantageRows = [
  {
    heading: "For Ocean Carriers",
    image: "/images/ocean-carrier.jpg",
    imageWidth: 45,
    textWidth: 55,
    textLeft: false,
    lines: [
      { bold: "Larger Vessels", rest: " – More economies of scale" },
      { bold: "Quicker port turnaround", rest: "" },
      { bold: "Two dedicated berths", rest: "" },
      { bold: "Gearless vessels", rest: "" },
    ],
  },
  {
    heading: "For Shippers & Importers",
    image: "/images/port-dashboard.jpg",
    imageWidth: 55,
    textWidth: 45,
    textLeft: false,
    textPaddingLeft: "5rem",
    lines: [
      { bold: "Speed", rest: " – Fast Discharge rates, No Demurrage, Improved Scheduling" },
      { bold: "Cost", rest: " – Lower Overall Charges, Lower Insurance Cost, Reduced Inventory Cost" },
      { bold: "Quality", rest: " – Cargo Integrity through enclosed systems and proper handling of goods ensuring they remain in prime condition." },
      { bold: "Accountability", rest: " – High-tech weigh scales, calibrated weighbridges, transparent & hi-tech customer live portal." },
    ],
  },
  {
    heading: "For Local Port Authorities",
    image: "/images/port-storage.jpg",
    imageWidth: 45,
    textWidth: 55,
    textLeft: false,
    lines: [
      { bold: "Status Upgrade", rest: " – More competitive as a port" },
      { bold: "Better Berth Utilization", rest: "" },
      { bold: "Unlock new markets", rest: "" },
      { bold: "Speed of discharge", rest: "" },
    ],
  },
];

function CapacityBox({ items, heading }: { items: { value: string; label: string }[]; heading?: string }) {
  return (
    <div
      style={{
        backgroundColor: "#46555A",
        marginTop: "2rem",
        padding: "1rem 3rem",
      }}
    >
      {heading && (
        <div style={{
          fontFamily: "var(--font-lato), sans-serif",
          fontSize: "13px",
          fontWeight: 600,
          color: "#90BEB5",
          marginBottom: "10px",
        }}>
          {heading}
        </div>
      )}
      {items.map((item) => (
        <div key={item.label} style={{ marginBottom: "8px" }}>
          <div
            style={{
              fontFamily: "var(--font-red-hat-display), sans-serif",
              fontSize: "18px",
              fontWeight: 700,
              color: "#FFFFFF",
              lineHeight: 1.2,
            }}
          >
            {item.value}
          </div>
          <div
            style={{
              fontFamily: "var(--font-lato), sans-serif",
              fontSize: "13px",
              fontWeight: 300,
              color: "rgba(255,255,255,0.65)",
            }}
          >
            {item.label}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function PortsAndTerminals() {
  return (
    <PageWrapper
      heroTitle="At scale.<br>With speed."
      heroImage="/images/banner-ports.jpg"
      heroAlt="Bulkstream port terminal"
    >
      {/* ═══════════════════════════════════════════════
          DRY BULK / LIQUID BULK — two cards side by side
          bg: #1B2F36, padding: 15rem 0 10rem
          40% card | 19.333% spacer | 40% card
      ═══════════════════════════════════════════════ */}
      <section className="section-pad" style={{ backgroundColor: "#1B2F36", padding: "15rem 0 10rem" }}>
        <div
          className="services-grid"
          style={{
            maxWidth: "960px",
            margin: "0 auto",
            padding: "0 40px",
          }}
        >
          {/* Dry Bulk card */}
          <div
            className="services-card"
            style={{
              flex: "0 0 40%",
              maxWidth: "40%",
              position: "relative",
              borderTop: "1px solid #90BEB5",
              paddingTop: "35px",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: "-10px",
                left: "12%",
                width: "20px",
                height: "20px",
                backgroundColor: "#1B2F36",
                borderTop: "1px solid #90BEB5",
                borderLeft: "1px solid #90BEB5",
                transform: "rotate(45deg)",
              }}
            />
            <Image
              src="/images/icon-dry-bulk.png"
              alt="Dry bulk"
              width={25}
              height={25}
              style={{
                width: "25px",
                height: "auto",
                display: "block",
                position: "absolute",
                top: "-38px",
                left: "0",
              }}
            />
            <h4
              style={{
                fontFamily: "var(--font-red-hat-display), sans-serif",
                fontSize: "22px",
                fontWeight: 700,
                color: "#FFFFFF",
                marginBottom: "8px",
              }}
            >
              Dry Bulk
            </h4>
            <p
              style={{
                fontFamily: "var(--font-lato), sans-serif",
                fontWeight: 200,
                color: "rgba(255,255,255,0.5)",
                fontSize: "15px",
                lineHeight: 1.7,
                marginBottom: "2rem",
              }}
            >
              We operate East Africa&apos;s largest dry bulk terminal at the port of Mombasa, and utilise the Standard Gauge Railway (SGR) to move Bulk to our inland terminals in Embakasi (Nairobi) and onward to Naivasha and Jinja (Uganda).
            </p>
            <h5
              style={{
                fontFamily: "var(--font-red-hat-display), sans-serif",
                fontSize: "22px",
                fontWeight: 700,
                color: "#FFFFFF",
                marginBottom: "4px",
              }}
            >
              Capacity
            </h5>
            <CapacityBox items={[...dryBulkCapacity, ...dryBulkStorage]} heading="Storage" />
          </div>

          {/* Spacer */}
          <div
            className="services-spacer"
            style={{ flex: "0 0 19.333%", maxWidth: "19.333%", borderTop: "1px solid #90BEB5" }}
          />

          {/* Liquid Bulk card */}
          <div
            className="services-card"
            style={{
              flex: "0 0 40%",
              maxWidth: "40%",
              position: "relative",
              borderTop: "1px solid #90BEB5",
              paddingTop: "35px",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: "-10px",
                left: "12%",
                width: "20px",
                height: "20px",
                backgroundColor: "#1B2F36",
                borderTop: "1px solid #90BEB5",
                borderLeft: "1px solid #90BEB5",
                transform: "rotate(45deg)",
              }}
            />
            <Image
              src="/images/icon-liquid-bulk.png"
              alt="Liquid bulk"
              width={25}
              height={25}
              style={{
                width: "25px",
                height: "auto",
                display: "block",
                position: "absolute",
                top: "-38px",
                left: "0",
              }}
            />
            <h4
              style={{
                fontFamily: "var(--font-red-hat-display), sans-serif",
                fontSize: "22px",
                fontWeight: 700,
                color: "#FFFFFF",
                marginBottom: "8px",
              }}
            >
              Liquid Bulk
            </h4>
            <p
              style={{
                fontFamily: "var(--font-lato), sans-serif",
                fontWeight: 200,
                color: "rgba(255,255,255,0.5)",
                fontSize: "15px",
                lineHeight: 1.7,
                marginBottom: "2rem",
              }}
            >
              We discharge, store and deliver edible liquid bulk (vegetable &amp; palm oil). The oil is also transported by SGR to our liquid bulk terminal in Embakasi.
            </p>
            <h5
              style={{
                fontFamily: "var(--font-red-hat-display), sans-serif",
                fontSize: "22px",
                fontWeight: 700,
                color: "#FFFFFF",
                marginBottom: "4px",
              }}
            >
              Capacity
            </h5>
            <CapacityBox items={liquidBulkCapacity} heading="Storage" />
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          BULKSTREAM ADVANTAGE — quote + icons image
          bg: #F0EFEA, min-height: 70vh, padding: 8rem 0
      ═══════════════════════════════════════════════ */}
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
            width: "100%",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-red-hat-display), sans-serif",
              fontSize: "28px",
              fontWeight: 700,
              color: "#1B2F36",
              lineHeight: 1.4,
              marginBottom: "0",
            }}
          >
            The Bulkstream advantage ensures pin-point execution to improve success for our customers and their end consumers. Our best-in-class operations are automated and mechanized to maximise speed, cost savings, efficiency, cargo integrity, transparency and customer success parameters across all stages of the supply chain.
          </p>
          <div style={{ padding: "4rem 0", display: "flex", justifyContent: "center" }}>
            <Image
              src="/images/advantage-icons.png"
              alt="Bulkstream advantages"
              width={599}
              height={768}
              style={{ maxWidth: "400px", width: "100%", height: "auto", display: "block" }}
            />
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          FOR OCEAN CARRIERS / SHIPPERS / PORT AUTH
          bg: #1B2F36, padding: 8rem 0
          Three rows each with image + text columns
      ═══════════════════════════════════════════════ */}
      <section className="section-pad" style={{ backgroundColor: "#1B2F36", padding: "8rem 0" }}>
        <div
          style={{
            maxWidth: "960px",
            margin: "0 auto",
            padding: "0 40px",
          }}
        >
          {advantageRows.map((row, i) => (
            <div
              key={row.heading}
              className="advantage-row"
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                flexDirection: i % 2 === 0 ? "row-reverse" : "row",
                padding: i === 0 ? "0 0 3rem" : "3rem 0",
              }}
            >
              {/* Image column */}
              <div
                className="advantage-img"
                style={{
                  flex: `0 0 ${row.imageWidth}%`,
                  maxWidth: `${row.imageWidth}%`,
                }}
              >
                <Image
                  src={row.image}
                  alt={row.heading}
                  width={581}
                  height={500}
                  style={{ width: "100%", height: "auto", display: "block" }}
                />
              </div>

              {/* Text column */}
              <div
                className="advantage-text"
                style={{
                  flex: `0 0 ${row.textWidth}%`,
                  maxWidth: `${row.textWidth}%`,
                  paddingLeft: i % 2 !== 0 ? (row.textPaddingLeft ?? "3rem") : "0",
                  paddingRight: i % 2 === 0 ? "3rem" : "0",
                }}
              >
                <h3
                  style={{
                    fontFamily: "var(--font-red-hat-display), sans-serif",
                    fontWeight: 400,
                    color: "#90BEB5",
                    marginBottom: "16px",
                  }}
                >
                  {row.heading}
                </h3>
                {row.lines.map((line, j) => (
                  <p
                    key={j}
                    style={{
                      fontFamily: "var(--font-lato), sans-serif",
                      fontWeight: 200,
                      color: "rgba(255,255,255,0.5)",
                      fontSize: "15px",
                      lineHeight: 1.7,
                      marginBottom: "8px",
                    }}
                  >
                    <strong style={{ fontWeight: 400 }}>{line.bold}</strong>
                    {line.rest}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </PageWrapper>
  );
}
