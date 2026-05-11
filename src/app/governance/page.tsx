import type { Metadata } from "next";
import PageWrapper from "@/components/PageLayout";

export const metadata: Metadata = {
  title: "Governance – Bulkstream",
  description: "Bulkstream is dedicated to upholding the highest standards of integrity and ethical conduct in our business operations.",
};

const iconBoxes = [
  {
    icon: "⊘",
    title: "Zero Tolerance Policy",
    text: "We maintain a strict zero-tolerance policy toward bribery and corruption. Any form of bribery, whether direct or indirect, is strictly prohibited. This includes the offering, giving, receiving, or soliciting of any items of value aimed at influencing the actions of individuals or organizations.",
  },
  {
    icon: "⚖",
    title: "Compliance with Regulations",
    text: "We adhere to all relevant anti-bribery and corruption laws and regulations in the jurisdictions where we operate.",
  },
  {
    icon: "◫",
    title: "Training and Awareness",
    text: "All employees receive basic anti-bribery and corruption training to ensure that everyone is well informed about their responsibilities and the importance of upholding ethical standards.",
  },
  {
    icon: "◈",
    title: "Reporting and Accountability",
    text: "Information on reporting procedures can be found in our whistleblowing policy.",
  },
  {
    icon: "↺",
    title: "Continuous Improvement",
    text: "We regularly review and enhance our anti-bribery and corruption policies to ensure their continued effectiveness.",
  },
];

export default function Governance() {
  return (
    <PageWrapper
      heroTitle="Governance"
      heroImage="/images/banner-governance.jpg"
      heroAlt="Bulkstream governance"
    >
      <section
        style={{
          backgroundColor: "#1B2F36",
          padding: "7em 0",
        }}
      >
        <div
          style={{
            maxWidth: "960px",
            margin: "0 auto",
            padding: "0 40px",
            display: "flex",
            flexDirection: "column",
            gap: "30px",
          }}
        >
          <h2
            style={{
              fontFamily: "var(--font-red-hat-display), sans-serif",
              fontWeight: 600,
              color: "#FFFFFF",
              margin: 0,
            }}
          >
            Anti-Bribery and Corruption Statement
          </h2>

          <p
            style={{
              fontFamily: "var(--font-lato), sans-serif",
              fontWeight: 300,
              color: "rgba(255,255,255,0.65)",
              fontSize: "16px",
              lineHeight: 1.7,
              margin: 0,
            }}
          >
            At Bulkstream, we are dedicated to upholding the highest standards
            of integrity and ethical conduct in our business operations. We
            believe that trust and transparency are essential to fostering strong
            relationships with our clients, partners, and the communities we
            serve.
          </p>

          <h3
            style={{
              fontFamily: "var(--font-red-hat-display), sans-serif",
              fontWeight: 600,
              color: "#FFFFFF",
              margin: 0,
            }}
          >
            Management&apos;s Commitment
          </h3>

          {iconBoxes.map((box) => (
            <div
              key={box.title}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "15px",
              }}
            >
              <div
                style={{
                  flexShrink: 0,
                  width: "45px",
                  height: "45px",
                  border: "2px solid #FFFFFF",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#FFFFFF",
                  fontSize: "20px",
                  lineHeight: 1,
                }}
              >
                {box.icon}
              </div>
              <div>
                <h5
                  style={{
                    fontFamily: "var(--font-red-hat-display), sans-serif",
                    fontWeight: 600,
                    color: "#FFFFFF",
                    marginBottom: "8px",
                    marginTop: 0,
                  }}
                >
                  {box.title}
                </h5>
                <p
                  style={{
                    fontFamily: "var(--font-lato), sans-serif",
                    fontWeight: 300,
                    color: "rgba(255,255,255,0.65)",
                    fontSize: "14px",
                    lineHeight: 1.7,
                    margin: 0,
                    textAlign: "justify",
                  }}
                >
                  {box.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </PageWrapper>
  );
}
