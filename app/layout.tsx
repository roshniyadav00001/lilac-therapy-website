import "./globals.css";
import { Playfair_Display, Inter } from "next/font/google";
import type { ReactNode } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
<meta name="viewport" content="width=device-width, initial-scale=1.0" />

export const metadata = {
  title: "Lilac Template",
};

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable}`}>
         {/* ===== HEADER ===== */}
        <Header />

        {/* ===== PAGE CONTENT ===== */}
        <main>{children}</main>

        {/* ===== FOOTER ===== */}
        <Footer />
      </body>
    </html>
  );
}
