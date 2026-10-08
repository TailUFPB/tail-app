import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import "./head.css";
import "./notebooks.css";
import "katex/dist/katex.min.css";

import { LanguageProvider } from "@/providers/LanguageProvider";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileMenu from "@/components/layout/MobileMenu";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "TAIL App",
  description: "App da Tail",
  keywords: ["TAIL", "IA", "ML", "computação"],

  openGraph: {
    title: "TAIL",
    description: "Um app para Tail!",
    url: "",
    images: [
      {
        url: "",
        width: 600,
        height: 300,
        alt: "Tail Website",
      },
    ],
    type: "website",
  },

  other: {
    author: "Rômulo Henri",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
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
