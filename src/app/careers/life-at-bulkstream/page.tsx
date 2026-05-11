import type { Metadata } from "next";
import Image from "next/image";
import PageWrapper from "@/components/PageLayout";

export const metadata: Metadata = {
  title: "Life at Bulkstream – Careers",
  description: "Discover life at Bulkstream — from hackathons and community initiatives to sustainability programs across East Africa.",
};

const posts = [
  {
    title: "Bulkstream Robotics Hackathon 2025",
    image: "/images/hackathon.jpg",
    excerpt: "What an inspiring weekend at the Bulkstream Robotics Hackathon 2025! Held on Saturday, 18th October, the event brought together some of Mombasa's brightest young minds...",
    date: "October 18, 2025",
  },
  {
    title: "From Classroom to Quay: Future Leaders in Port Logistics Visit Bulkstream",
    image: "/images/from-classroom.jpg",
    excerpt: "Yesterday, Bulkstream had the privilege of hosting lecturers and students from the University of Nairobi, JKUAT, and a wide range of TVETs from across the...",
    date: "September 26, 2025",
  },
  {
    title: "Building a Respectful Workplace at Bulkstream",
    image: "/images/respectful-workplace.jpg",
    excerpt: "At Bulkstream, we believe a workplace should be more than a place to earn a living — it should be a space where dignity, respect,...",
    date: "September 25, 2025",
  },
  {
    title: "Exploring the Future: Bulkstream x TechKidz Africa",
    image: "/images/techkidz.jpg",
    excerpt: "Yesterday marked the first exploratory meeting between Bulkstream and TechKidz Africa. Both teams engaged in a thoughtful exchange on how to shape a meaningful partnership...",
    date: "September 19, 2025",
  },
  {
    title: "East African Ocean Pre-Festival Walk and Beach Clean-Up",
    image: "/images/ocean-cleanup.jpg",
    excerpt: "Last Saturday, Bulkstream proudly marked its second successive participation in the East African Ocean Pre-Festival Walk and Beach Clean-Up—a clear reflection of our steadfast commitment...",
    date: "August 26, 2025",
  },
  {
    title: "HSE Week 2025",
    image: "/images/hse-week.jpg",
    excerpt: "At Bulkstream, safety is not just a priority—it's a core value. This April, we proudly join the global community in marking Safety awareness Month, in...",
    date: "April 25, 2025",
  },
];

export default function LifeAtBulkstream() {
  return (
    <PageWrapper
      heroTitle="Life At<br>Bulkstream"
      heroImage="/images/banner-life.jpg"
      heroAlt="Life at Bulkstream"
      heroPadding="6rem 0"
    >
      <section
        className="section-pad"
        style={{
          backgroundColor: "#FFFFFF",
          padding: "7em 0",
        }}
      >
        <div
          style={{
            maxWidth: "1400px",
            margin: "0 auto",
            padding: "0 40px",
          }}
        >
          <div
            className="life-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "40px",
            }}
          >
            {posts.map((post) => (
              <article key={post.title}>
                <Image
                  src={post.image}
                  alt={post.title}
                  width={600}
                  height={400}
                  style={{
                    width: "100%",
                    height: "auto",
                    display: "block",
                  }}
                />
                <div
                  style={{
                    paddingTop: "16px",
                    marginTop: "0",
                  }}
                >
                  <h2
                    style={{
                      fontFamily: "var(--font-red-hat-display), sans-serif",
                      fontSize: "20px",
                      fontWeight: 800,
                      color: "#1B2F36",
                      lineHeight: 1.4,
                      marginBottom: "10px",
                    }}
                  >
                    {post.title}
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
                    {post.excerpt}
                  </p>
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
                    {post.date}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
