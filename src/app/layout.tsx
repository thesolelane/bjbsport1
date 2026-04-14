import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BJP Sport Club — Transforming Lives Through Sport",
  description: "Since 2001, BJP Sport Club has been changing the future of vulnerable youth through soccer and education in Bom Jesus dos Perdoes, SP, Brazil.",
  keywords: ["BJP Sport Club", "soccer school Brazil", "youth development", "sponsorship", "Bom Jesus dos Perdoes"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
