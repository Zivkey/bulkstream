import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";

interface HeroProps {
  title: string;
  imageSrc: string;
  imageAlt: string;
  padding?: string;
}

export function PageHero({ title, imageSrc, imageAlt, padding = "8rem 0" }: HeroProps) {
  return (
    <section
      style={{
        position: "relative",
        minHeight: "100vh",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        padding,
      }}
    >
      {/* Background photo */}
      <div className="hero-bg" style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        <Image
          src={imageSrc}
          alt={imageAlt}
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
          dangerouslySetInnerHTML={{ __html: title }}
        />
      </div>
    </section>
  );
}

interface PageWrapperProps {
  children: React.ReactNode;
  heroTitle?: string;
  heroImage?: string;
  heroAlt?: string;
  heroPadding?: string;
}

export default function PageWrapper({
  children,
  heroTitle,
  heroImage,
  heroAlt = "Bulkstream",
  heroPadding,
}: PageWrapperProps) {
  return (
    <>
      <Header />
      {heroTitle && heroImage && (
        <PageHero
          title={heroTitle}
          imageSrc={heroImage}
          imageAlt={heroAlt}
          padding={heroPadding}
        />
      )}
      {children}
      <Footer />
    </>
  );
}

/* ─── Shared section components ─── */

export function DarkSection({
  children,
  padding = "5rem 40px",
}: {
  children: React.ReactNode;
  padding?: string;
}) {
  return (
    <section style={{ backgroundColor: "#1B2F36", padding }}>
      <div style={{ maxWidth: "960px", margin: "0 auto" }}>{children}</div>
    </section>
  );
}

export function LightSection({
  children,
  padding = "5rem 40px",
}: {
  children: React.ReactNode;
  padding?: string;
}) {
  return (
    <section style={{ backgroundColor: "#F0EFEA", padding }}>
      <div style={{ maxWidth: "960px", margin: "0 auto" }}>{children}</div>
    </section>
  );
}

export function SectionHeading({
  children,
  dark = true,
}: {
  children: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <h2
      style={{
        fontFamily: "var(--font-red-hat-display), sans-serif",
        fontWeight: 700,
        lineHeight: "42px",
        color: dark ? "#FFFFFF" : "#1B2F36",
        marginBottom: "24px",
      }}
    >
      {children}
    </h2>
  );
}

export function BodyText({
  children,
  dark = true,
  style: extraStyle,
}: {
  children: React.ReactNode;
  dark?: boolean;
  style?: React.CSSProperties;
}) {
  return (
    <p
      style={{
        fontFamily: "var(--font-lato), sans-serif",
        fontWeight: 300,
        fontSize: "16px",
        lineHeight: 1.7,
        color: dark ? "#FFFFFF" : "#1B2F36",
        marginBottom: "20px",
        ...extraStyle,
      }}
    >
      {children}
    </p>
  );
}

export function AccentLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="accent-link"
    >
      {children}
    </Link>
  );
}
