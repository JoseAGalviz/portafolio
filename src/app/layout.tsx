import type { Metadata } from "next";
import { Geist, Geist_Mono, Big_Shoulders } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const bigShoulders = Big_Shoulders({
  variable: "--font-big-shoulders",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Jose A. Galviz — Desarrollador Full Stack",
  description:
    "Desarrollador full stack especializado en integraciones ERP, sincronización de datos y automatización de negocio. Node.js, TypeScript, React, Python.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} ${bigShoulders.variable} h-full`}
    >
      <body className="min-h-full bg-base text-ink antialiased selection:bg-amber/20 selection:text-amber">
        <div className="bg-scanlines" aria-hidden="true" />
        <div className="bg-noise" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
