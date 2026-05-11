import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      {/* HEADER — overlaps hero via negative margin-bottom: -8em */}
      <Header />

      {/* ═══════════════════════════════════════════════
          HERO SECTION
          Background: hero.jpg center right / cover
          Gradient overlay: bg-gradient.png top left / cover
          min-height: 90vh, padding: 8rem 0
      ═══════════════════════════════════════════════ */}
      <section
        style={{
          position: "relative",
          minHeight: "100vh",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          padding: "8rem 0",
        }}
      >
        {/* Background photo */}
        <div className="hero-bg" style={{ position: "absolute", inset: 0, zIndex: 0 }}>
          <Image
            src="/images/hero.jpg"
            alt="Bulkstream port terminal"
            fill
            priority
            style={{ objectFit: "cover", objectPosition: "center right" }}
            quality={90}
          />
        </div>
        {/* Gradient overlay */}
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

        {/* Hero content */}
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
              textAlign: "start",
            }}
          >
            Faster.<br />Further.
          </h1>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          DELIVERING THE WORLD SECTION
          bg: #1B2F36, min-height: 75vh
          padding: 6rem 0 3rem
          Two columns: left text (50%), right image (50%)
      ═══════════════════════════════════════════════ */}
      <section
        className="section-pad"
        style={{
          backgroundColor: "#1B2F36",
          minHeight: "75vh",
          display: "flex",
          alignItems: "center",
          padding: "6rem 0 3rem",
        }}
      >
        <div
          style={{
            maxWidth: "960px",
            margin: "0 auto",
            width: "100%",
            padding: "0 40px",
            display: "flex",
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          {/* Left: text — padding-right 3rem */}
          <div
            className="delivering-text"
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
                marginBottom: "24px",
              }}
            >
              Delivering the world <br />
              to East Africa.
            </h2>
            <p
              style={{
                fontFamily: "var(--font-lato), sans-serif",
                fontWeight: 300,
                color: "rgba(255,255,255,0.65)",
                lineHeight: 1.7,
                marginBottom: "20px",
                fontSize: "16px",
              }}
            >
              Bulkstream owns and operates world-class bulk terminals in the
              port of Mombasa, designed for the handling of 8 million metric
              tonnes of dry and liquid bulk commodities per year across the
              East African corridor through inland terminals, to distribution
              centres and warehouses.
            </p>
            <Link
              href="/about-us"
              className="accent-link"
            >
              More About Us &gt;
            </Link>
          </div>

          {/* Right: Africa map image */}
          <div
            className="delivering-image"
            style={{
              flex: "0 0 50%",
              maxWidth: "50%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Image
              src="/images/africa-map.png"
              alt="East Africa corridor map"
              width={320}
              height={352}
              style={{ width: "320px", height: "auto" }}
            />
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          SUPPLY CHAIN SECTION
          bg: #F0EFEA, min-height: 70vh
          Two columns: left image (50%), right text with left border (50%)
      ═══════════════════════════════════════════════ */}
      <section
        className="section-pad"
        style={{
          backgroundColor: "#F0EFEA",
          minHeight: "70vh",
          display: "flex",
          alignItems: "stretch",
        }}
      >
        <div
          style={{
            maxWidth: "960px",
            margin: "0 auto",
            width: "100%",
            padding: "0 40px",
            display: "flex",
            alignItems: "stretch",
            flexWrap: "wrap",
          }}
        >
          {/* Left: text with full-height left border + arrow-right decoration */}
          <div
            className="supply-chain-text arrow-right"
            style={{
              flex: "0 0 50%",
              maxWidth: "50%",
              borderLeft: "1px solid #1B2F36",
              padding: "0 4rem",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <h2
              style={{
                fontFamily: "var(--font-red-hat-display), sans-serif",
                fontWeight: 700,
                lineHeight: "42px",
                color: "#1B2F36",
                marginBottom: "20px",
              }}
            >
              Optimized Global <br />
              Supply Chain.
            </h2>
            <p
              style={{
                fontFamily: "var(--font-lato), sans-serif",
                fontWeight: 300,
                color: "#1B2F36",
                lineHeight: 1.7,
                fontSize: "16px",
                paddingRight: "12px",
              }}
            >
              Our team of experts &amp; hi-tech, end-to-end supply chain
              infrastructure ensure the movement and storage of our clients&apos;
              goods is managed professionally, efficiently and cost effectively,
              from port to your doorstep.
            </p>
          </div>

          {/* Right: supply-chain image */}
          <div
            className="supply-chain-image"
            style={{
              flex: "0 0 50%",
              maxWidth: "50%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Image
              src="/images/supply-chain.png"
              alt="Supply chain"
              width={300}
              height={300}
              style={{ width: "300px", height: "auto" }}
            />
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          OUR SERVICES HEADING
          bg: #1B2F36, padding: 10rem 0 4rem
      ═══════════════════════════════════════════════ */}
      <section
        className="section-pad"
        style={{
          backgroundColor: "#1B2F36",
          padding: "10rem 40px 4rem",
        }}
      >
        <div style={{ maxWidth: "960px", margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: "var(--font-red-hat-display), sans-serif",
              fontWeight: 600,
              color: "#FFFFFF",
            }}
          >
            Our Services
          </h2>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          SERVICES CARDS SECTION
          bg: #1B2F36, padding: 0 0 10rem
          Three columns: 40% card | 19.333% spacer | 40% card
          Each card has image then border-top 1px #90BEB5 + content
      ═══════════════════════════════════════════════ */}
      <section
        className="section-pad"
        style={{
          backgroundColor: "#1B2F36",
          padding: "0 40px 10rem",
        }}
      >
        <div
          className="services-grid"
          style={{
            maxWidth: "960px",
            margin: "0 auto",
          }}
        >
          {/* Card 1: Ports & Terminals */}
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
            {/* Arrow-top decoration (::after pseudo-element from original CSS) */}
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
            <h4
              style={{
                fontFamily: "var(--font-red-hat-display), sans-serif",
                fontWeight: 600,
                color: "#FFFFFF",
                marginBottom: "16px",
              }}
            >
              Ports &amp; Terminals
            </h4>
            <p
              style={{
                fontFamily: "var(--font-lato), sans-serif",
                fontWeight: 300,
                color: "rgba(255,255,255,0.65)",
                lineHeight: 1.7,
                fontSize: "15px",
                marginBottom: "20px",
              }}
            >
              Bulkstream is capable of discharging dry bulk (mainly grain,
              clinker, fertiliser) and liquid bulk (mainly edible oil) at
              speed and cost-effectively.
            </p>
            <Link href="/ports-and-terminals" className="accent-link" style={{ display: "block", marginBottom: "25px" }}>
              More &gt;
            </Link>
            <Image
              src="/images/img-grain.jpg"
              alt="Grain terminal"
              width={490}
              height={358}
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </div>

          {/* Spacer column */}
          <div
            className="services-spacer"
            style={{ flex: "0 0 19.333%", maxWidth: "19.333%" }}
          />

          {/* Card 2: Logistics */}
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
            {/* Arrow-top decoration */}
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
            <h4
              style={{
                fontFamily: "var(--font-red-hat-display), sans-serif",
                fontWeight: 600,
                color: "#FFFFFF",
                marginBottom: "16px",
              }}
            >
              Logistics
            </h4>
            <p
              style={{
                fontFamily: "var(--font-lato), sans-serif",
                fontWeight: 300,
                color: "rgba(255,255,255,0.65)",
                lineHeight: 1.7,
                fontSize: "15px",
                marginBottom: "20px",
              }}
            >
              Our logistics arm clears and transports cargo from our
              terminals and the ports to our customers&apos; warehouses,
              distribution centres and manufacturing plants through road,
              rail and air.
            </p>
            <Link href="/logistics" className="accent-link" style={{ display: "block", marginBottom: "25px" }}>
              More &gt;
            </Link>
            <Image
              src="/images/img-sgr.jpg"
              alt="SGR logistics"
              width={490}
              height={358}
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
