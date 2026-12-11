import type { Metadata } from "next";
import { Cormorant_Garamond, Jost, Noto_Sans_Bengali } from "next/font/google";
import { PersonJsonLd } from "@/components/portfolio/person-json-ld";
import { ThemeProvider } from "@/components/theme-provider";
import { LanguageProvider } from "@/lib/language";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  adjustFontFallback: false,
});

const body = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  adjustFontFallback: false,
});

const bengali = Noto_Sans_Bengali({
  variable: "--font-bengali",
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Priya Rejowna Alam | Mst. Priya Rejowna Alam — Midwifery Portfolio",
    template: "%s | Priya Rejowna Alam",
  },
  description:
    "Official portfolio of Mst. Priya Rejowna Alam (মোছাঃ প্রিয়া রেজওয়ানা আলম) — Diploma in Midwifery student at Manikganj Nursing College, Dinajpur, Bangladesh. CV, education, internship, and contact.",
  keywords: [
    "Priya Rejowna Alam",
    "Mst. Priya Rejowna Alam",
    "প্রিয়া রেজওয়ানা আলম",
    "মোছাঃ প্রিয়া রেজওয়ানা আলম",
    "Diploma in Midwifery",
    "Manikganj Nursing College",
    "midwife Bangladesh",
    "Dinajpur",
  ],
  authors: [{ name: "Mst. Priya Rejowna Alam", url: SITE_URL }],
  creator: "Mst. Priya Rejowna Alam",
  publisher: "Mst. Priya Rejowna Alam",
  alternates: {
    canonical: "/",
  },
  verification: {
    google: "rKnkSg2KU40Y3cAvNIN3MDnnO7WMO2ISFmngvFBXQ6o",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Priya Rejowna Alam Portfolio",
    title: "Priya Rejowna Alam — Diploma in Midwifery Portfolio",
    description:
      "Portfolio and CV of Mst. Priya Rejowna Alam (প্রিয়া রেজওয়ানা আলম), Manikganj Nursing College, Dinajpur.",
    images: [
      {
        url: "/priya-cartoon-portrait.jpg",
        width: 1024,
        height: 1024,
        alt: "Mst. Priya Rejowna Alam — Diploma in Midwifery",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Priya Rejowna Alam — Diploma in Midwifery Portfolio",
    description:
      "Portfolio of Mst. Priya Rejowna Alam, midwifery student at Manikganj Nursing College.",
    images: ["/priya-cartoon-portrait.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${display.variable} ${body.variable} ${bengali.variable} antialiased`}
    >
      <body className="min-h-screen">
        <PersonJsonLd />
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
