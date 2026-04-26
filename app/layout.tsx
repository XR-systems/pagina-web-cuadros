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
  title: "Glassart LM LM — Arte en Vidrio Premium | Los Mochis, Sinaloa",
  description:
    "Cuadros de vidrio ultra HD que transforman cualquier habitación en una galería. Minimalistas, premium y hechos para durar toda la vida. Envíos a todo Sinaloa.",
  keywords: ["cuadros de vidrio", "arte en vidrio", "decoración", "Los Mochis", "Sinaloa", "Glassart LM"],
  openGraph: {
    title: "Glassart LM — Arte en Vidrio Premium",
    description:
      "Cuadros de vidrio ultra HD que transforman cualquier habitación en una galería. Envíos a todo Sinaloa.",
    type: "website",
    locale: "es_MX",
    siteName: "Glassart LM",
  },
  twitter: {
    card: "summary_large_image",
    title: "Glassart LM — Arte en Vidrio Premium",
    description:
      "Cuadros de vidrio ultra HD que transforman cualquier habitación en una galería. Envíos a todo Sinaloa.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
