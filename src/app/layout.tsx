import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const body = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Mst. Priya Rejowna Alam — Diploma in Midwifery",
  description:
    "Portfolio of Mst. Priya Rejowna Alam, a Diploma in Midwifery student at Manikganj Nursing College.",
  authors: [{ name: "Mst. Priya Rejowna Alam" }],
  openGraph: {
    title: "Mst. Priya Rejowna Alam — Diploma in Midwifery",
    description:
      "Curriculum vitae of Mst. Priya Rejowna Alam, Manikganj Nursing College, Dinajpur.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} antialiased`}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
