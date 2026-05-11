"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const team = [
  {
    name: "Mujtaba Jaffer",
    title: "CEO",
    image: "/images/mujtaba-jaffer.jpg",
    bio: "Mujtaba's leadership as CEO from 2009 saw the group expand its operations from a single location grain handling and storage terminal to quadrupling capacity and diversifying product lines to include fertilizer, edible oil and clinker. He also started the logistics business and pioneered bulk logistics using the SGR rail infrastructure. Mujtaba spent his childhood in Mombasa, Kenya and holds a Bachelor of Computer Science and Finance degree from St. Johns University New York.",
  },
  {
    name: "Solomon Ondego",
    title: "Deputy CEO",
    image: "/images/solomon-ondego.jpg",
    bio: "Solomon is a skilled project manager with 15+ years' experience in port logistics, bulk industries and gas. He has overseen key expansion projects worth $400m+ in East Africa, and is responsible for business strategy, operations management, and key partnerships. Solomon holds a Bachelors Engineering degree in Mechatronics and has completed professional training programs.",
  },
  {
    name: "Jon Stokes",
    title: "CFO",
    image: "/images/jon-stokes.jpg",
    bio: "Jon has been with the Company since inception. He is a graduate of Oxford University and also holds non-executive directorships in numerous other related companies. He is a member of ICAEW in the UK and ICPAK in Kenya, and joined the group after working in the UK for Coopers & Deloitte and the Mersey Docks and Harbour Company.",
  },
  {
    name: "Jared Locklear",
    title: "COO",
    image: "/images/jared-locklear.jpg",
    bio: "Jared is a graduate from Texas A&M University with a degree in maritime administration. His educational background enabled him to understand the framework and interconnectivity for both business and the maritime industry's contribution to a country's overall economy. His experience spans North America, Africa and the Middle East in variety of Port, Terminal, Infrastructure and Logistics Businesses.",
  },
  {
    name: "Roger Mattar",
    title: "CCO",
    image: "/images/roger-mattar.jpg",
    bio: "Roger is an seasoned logistics manager with over 20 years of experience across various industries. He has a master's degree in mechanical engineering and his role focuses on maximizing efficiency and ensuring competitive transportation costs for bulk commodities. He has worked across Asia, Africa, and the Middle East for international organizations.",
  },
  {
    name: "Zainab Bachoo",
    title: "CLO",
    image: "/images/zainab-bachoo.jpg",
    bio: "Zainab is an Advocate of the High Court of Kenya with over 15 years of experience in corporate law, banking and finance, real estate and corporate governance. She is a graduate of the University of Leicester. Prior to joining Bulkstream, Zainab was a senior associate at Anjarwalla & Khanna. She was also awarded the Commonwealth Fellowship Award in 2012 pursuant to which she was seconded to Hogan Lovells LLP in London for three months.",
  },
  {
    name: "Wilfred Waithaka",
    title: "CTO",
    image: "/images/wilfred-waithaka.jpg",
    bio: "Wilfred is a registered engineer with the Engineers Board of Kenya and a member of the Institution of Engineers of Kenya. He has a Bachelor's degree in Electrical and Communications Engineering and a Master's in Electronics Product Engineering. He has worked for various companies, including Wananchi Group and Liquid Telecom Kenya Ltd.",
  },
];

export default function TeamCarousel() {
  const [perPage, setPerPage] = useState(3);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    function update() {
      if (window.innerWidth <= 767) setPerPage(1);
      else if (window.innerWidth <= 1024) setPerPage(2);
      else setPerPage(3);
    }
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const totalPages = Math.ceil(team.length / perPage);
  const prev = () => setCurrent((c) => (c === 0 ? totalPages - 1 : c - 1));
  const next = () => setCurrent((c) => (c === totalPages - 1 ? 0 : c + 1));

  const visible = team.slice(current * perPage, current * perPage + perPage);

  return (
    <div>
      <div
        style={{
          display: "flex",
          gap: "10px",
          minHeight: "460px",
        }}
      >
        {visible.map((member) => (
          <div
            key={member.name}
            style={{
              flex: "1 1 0",
              border: "1px solid #90BEB5",
              display: "flex",
              flexDirection: "column",
              minHeight: "460px",
            }}
          >
            <Image
              src={member.image}
              alt={member.name}
              width={334}
              height={351}
              style={{ width: "100%", height: "auto", display: "block" }}
            />
            <div style={{ padding: "20px", flex: 1 }}>
              <p
                style={{
                  fontFamily: "var(--font-lato), sans-serif",
                  fontWeight: 300,
                  color: "#90BEB5",
                  fontSize: "13px",
                  marginBottom: "4px",
                }}
              >
                {member.title}
              </p>
              <p
                style={{
                  fontFamily: "var(--font-lato), sans-serif",
                  fontWeight: 700,
                  color: "#90BEB5",
                  fontSize: "15px",
                  marginBottom: "12px",
                }}
              >
                {member.name}
              </p>
              <p
                style={{
                  fontFamily: "var(--font-lato), sans-serif",
                  fontWeight: 300,
                  color: "#90BEB5",
                  fontSize: "13px",
                  lineHeight: 1.6,
                }}
              >
                {member.bio}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "24px",
          marginTop: "24px",
        }}
      >
        <button
          onClick={prev}
          aria-label="Previous"
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "#90BEB5",
            fontSize: "24px",
            padding: "4px 12px",
          }}
        >
          &#8249;
        </button>
        <div style={{ display: "flex", gap: "8px" }}>
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              aria-label={`Page ${i + 1}`}
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: i === current ? "#90BEB5" : "#1B2F36",
                border: "1px solid #90BEB5",
                padding: 0,
                cursor: "pointer",
              }}
            />
          ))}
        </div>
        <button
          onClick={next}
          aria-label="Next"
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "#90BEB5",
            fontSize: "24px",
            padding: "4px 12px",
          }}
        >
          &#8250;
        </button>
      </div>
    </div>
  );
}
