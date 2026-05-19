import type { Metadata } from "next";
import { Press_Start_2P, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Cursor from "@/components/Cursor";

const pressStart = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-press-start",
  display: "swap",
});

const dmSans = DM_Sans({
  weight: ["300", "400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SENY ART — Pixel Art con Alma",
  description:
    "Creaciones únicas en hamabeads · Patrones digitales · Arte que puedes tocar",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${pressStart.variable} ${dmSans.variable}`}
    >
      <body>
        <Cursor />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
