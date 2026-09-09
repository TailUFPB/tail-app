import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import { ThemeProvider } from "@/providers/ThemeProvider";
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
    <html lang="en">
      <body className={inter.className}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-[100] focus:rounded focus:bg-bg focus:px-4 focus:py-2 focus:text-white focus:shadow-glow"
        >
          Pular para o conteúdo
        </a>
        <ThemeProvider
          // attribute="class"
          defaultTheme="dark"
          // disableTransitionOnChange
        >
          <Header />
          {children}
          <Footer />

          <MobileMenu />
        </ThemeProvider>
      </body>
    </html>
  );
}
