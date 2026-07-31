import type { Metadata } from "next";
import { Inter } from "next/font/google";
// @ts-expect-error: Next.js allows global stylesheet side-effect imports
import "./globals.css";
import { ParticleBackground } from "@/components/ParticleBackground";
import { CustomCursor } from "@/components/CustomCursor";
import { ScrollProgress } from "@/components/ScrollProgress";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Karthick B",
  description:
    "A warm, creative portfolio for Karthick B, full stack developer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        <ParticleBackground />
        <CustomCursor />
        <ScrollProgress />
        {children}
      </body>
    </html>
  );
}
