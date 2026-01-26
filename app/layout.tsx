import type { Metadata } from "next";
import { Syne, Space_Grotesk } from "next/font/google"; // Changed fonts
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk", // Changed variable name
  display: "swap",
});

export const metadata: Metadata = {
  title: "UNSCRPTD - No Scripts. Just Vibes.",
  description: "A high-energy, premium cafe experience.",
};

import SmoothScroll from "@/components/SmoothScroll"; // Add import

// ...

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${syne.variable} ${spaceGrotesk.variable} antialiased font-sans bg-brand-red text-brand-cream`}
      >
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
