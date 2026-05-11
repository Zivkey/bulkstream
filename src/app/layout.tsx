import type { Metadata } from "next";
import { Red_Hat_Display, Lato, Poppins } from "next/font/google";
import "./globals.css";

const redHatDisplay = Red_Hat_Display({
  variable: "--font-red-hat-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bulkstream – Faster. Further.",
  description:
    "Bulkstream owns and operates world-class bulk terminals in the port of Mombasa, designed for the handling of 8 million metric tonnes of dry and liquid bulk commodities per year across the East African corridor through inland terminals, to distribution centres and warehouses.",
  keywords: "bulk terminals, Mombasa, logistics, East Africa, supply chain, port",
  openGraph: {
    title: "Bulkstream – Faster. Further.",
    description:
      "World-class bulk terminals in the port of Mombasa, handling 8 million metric tonnes per year.",
    type: "website",
    images: ["/images/logo.png"],
  },
  twitter: {
    card: "summary_large_image",
    site: "@BulkstreamEA",
  },
  icons: {
    icon: "/images/favicon.png",
    apple: "/images/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${redHatDisplay.variable} ${lato.variable} ${poppins.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
