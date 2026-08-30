import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Birthday OS v2026.0 | Annual Developer System Update",
  description:
    "An interactive terminal web experience celebrating developer birthday upgrade with system diagnostics, release notes, and plot twist reveal.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark h-full">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-full bg-[#050505] text-neutral-100 antialiased font-mono`}
      >
        {children}
      </body>
    </html>
  );
}
