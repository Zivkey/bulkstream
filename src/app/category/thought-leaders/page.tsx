import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Thought Leaders – Bulkstream",
  description: "Insights and thought leadership from Bulkstream on port operations, logistics, and East African trade.",
};

const articles = [
  {
    title: "Redefining Port Operations and Logistics Services: Driving Decarbonization, Efficiency, and Cost Reduction—The Bulkstream Way",
    image: "/images/thought-leaders-cover.jpg",
    excerpt: "Bulkstream is transforming the port operations and logistics services in East Africa by investing in modern infrastructure, enhancing port efficiency, and prioritizing rail freight services,...",
    author: "Bulkstream Media",
    date: "August 12, 2025",
    href: "/thought-leaders/redefining-port-operations-and-logistics-services-driving-decarbonization-efficiency-and-cost-reduction-the-bulkstream-way/",
  },
];

export default function ThoughtLeaders() {
  return (
    <>
      <Header />

      {/* Hero */}
      <section
        style={{
          position: "relative",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "stretch",
          justifyContent: "center",
          padding: "8rem 0",
          backgroundColor: "#1B2F36",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 1,
            backgroundImage: "url('/images/bg-gradient.png')",
            backgroundSize: "cover",
            backgroundPosition: "top left",
          }}
        />
        <div
          className="inner-wrap"
          style={{
            position: "relative",
            zIndex: 2,
            maxWidth: "960px",
            margin: "0 auto",
            width: "100%",
            padding: "0 40px",
          }}
        >
          <h1
            className="hero-h1"
            style={{
              fontFamily: "var(--font-red-hat-display), sans-serif",
              fontSize: "64px",
              fontWeight: 700,
              lineHeight: "72px",
              textShadow: "1px 1px 7px rgba(0,0,0,0.3)",
              color: "#FFFFFF",
            }}
          >
            Thought Leaders
          </h1>
          <div style={{ height: "10em" }} />
        </div>
      </section>

      {/* Posts grid */}
      <section className="section-pad" style={{ backgroundColor: "#FFFFFF", padding: "7em 0" }}>
        <div style={{ maxWidth: "960px", margin: "0 auto", padding: "0 40px" }}>
          <div
            className="thought-leaders-grid"
            style={{ display: "grid", gap: "30px", gridTemplateColumns: "repeat(2, 1fr)" }}
          >
            {articles.map((article) => (
              <Link
                key={article.title}
                href={article.href}
                style={{ textDecoration: "none", display: "block" }}
              >
                <article>
                  <Image
                    src={article.image}
                    alt={article.title}
                    width={800}
                    height={420}
                    style={{ width: "100%", height: "auto", display: "block" }}
                  />
                  <div style={{ paddingTop: "16px" }}>
                    <h2
                      style={{
                        fontFamily: "var(--font-red-hat-display), sans-serif",
                        fontSize: "20px",
                        fontWeight: 800,
                        color: "#1B2F36",
                        lineHeight: 1.4,
                        marginBottom: "12px",
                      }}
                    >
                      {article.title}
                    </h2>
                    <p
                      style={{
                        fontFamily: "var(--font-lato), sans-serif",
                        fontWeight: 300,
                        color: "#1B2F36",
                        fontSize: "14px",
                        lineHeight: 1.7,
                        marginBottom: "12px",
                      }}
                    >
                      {article.excerpt}
                    </p>
                    <div
                      style={{
                        display: "flex",
                        gap: "20px",
                        alignItems: "center",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "var(--font-red-hat-display), sans-serif",
                          fontSize: "14px",
                          fontWeight: 700,
                          color: "#1B2F36",
                          display: "flex",
                          alignItems: "center",
                          gap: "6px",
                        }}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/>
                        </svg>
                        {article.author}
                      </span>
                      <span
                        style={{
                          fontFamily: "var(--font-red-hat-display), sans-serif",
                          fontSize: "14px",
                          fontWeight: 700,
                          color: "#1B2F36",
                          display: "flex",
                          alignItems: "center",
                          gap: "6px",
                        }}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>
                        </svg>
                        {article.date}
                      </span>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
