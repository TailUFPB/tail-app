import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import { ThemeProvider } from "../providers/ThemeProvider";
import Header from '@/components/struct/Header';
import Footer from "@/components/struct/Footer";
import MobileMenu from "@/components/struct/MobileMenu";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Tail-App",
  description: "App da Tail",
  keywords: ["TAIL", "IA", "ML", "computação"],

  openGraph: {
    title: "Tail-App",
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
  }

};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <Header />
            {children}
            <Footer />
            
            <MobileMenu />
          </ThemeProvider>
      </body>
    </html>
  );
};