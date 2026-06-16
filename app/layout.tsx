import type { Metadata } from "next";
import { Inter } from "next/font/google";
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
  title: "Alex Carter | Full Stack Developer",
  description:
    "A warm, creative portfolio for Alex Carter, full stack developer.",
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
