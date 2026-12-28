import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../styles/tokens.css";
import "./globals.css";
import "../styles/typography.css";
import "./head.css";
import "./notebooks.css";
import "katex/dist/katex.min.css";
import "../styles/artwork.css";

import { LANGUAGE_BOOT_SCRIPT } from "@/common/i18n/detect";
import { LanguageProvider } from "@/providers/LanguageProvider";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileMenu from "@/components/layout/MobileMenu";

// "optional" never swaps fonts after the first paint, so titles do not flash.
const inter = Inter({ subsets: ["latin"], display: "optional" });

// Metadata is rendered on the server, before the reader's language is known,
// so it stays in English. Per-language metadata would need /pt and /en routes.
export const metadata: Metadata = {
  metadataBase: process.env.NEXTAUTH_URL
    ? new URL(process.env.NEXTAUTH_URL)
    : undefined,
  title: "TAIL - Technology and Artificial Intelligence League",
  description:
    "Community of students and professionals dedicated to the development of Artificial Intelligence, at UFPB, João Pessoa - PB.",
  keywords: [
    "TAIL",
    "UFPB",
    "artificial intelligence",
    "machine learning",
    "data science",
  ],

  openGraph: {
    title: "TAIL - Technology and Artificial Intelligence League",
    description:
      "Community of students and professionals dedicated to the development of Artificial Intelligence, at UFPB, João Pessoa - PB.",
    images: [
      {
        url: "/tail.png",
        width: 200,
        height: 200,
        alt: "TAIL logo",
      },
    ],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={inter.className}>
        <script dangerouslySetInnerHTML={{ __html: LANGUAGE_BOOT_SCRIPT }} />
        <LanguageProvider>
          <Header />
          {children}
          <Footer />

          <MobileMenu />
        </LanguageProvider>
      </body>
    </html>
  );
}
