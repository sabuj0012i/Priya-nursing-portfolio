import type { Metadata } from "next";
import { Cormorant_Garamond, Jost, Noto_Sans_Bengali } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { LanguageProvider } from "@/lib/language";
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
    <html
      lang="en"
      suppressHydrationWarning
      className={`${display.variable} ${body.variable} ${bengali.variable} antialiased`}
    >
      <body className="min-h-screen">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
