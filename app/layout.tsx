import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://REPLACE_AFTER_VERCEL.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Oraciones para momentos difíciles - Fe y fortaleza en la prueba",
    template: "%s | Oraciones para momentos difíciles",
  },
  description: "Oraciones y reflexiones para cuando atraviesas pruebas, cansancio o crisis; para sostener la fe, recuperar fuerzas y encontrar paz en medio de la tormenta.",
  keywords: ["oraciones para momentos difíciles", "oracion en tiempos de prueba", "oracion para no rendirse", "oracion por fortaleza", "oracion en crisis"],
  authors: [{ name: "Oraciones para momentos difíciles" }],
  creator: "Oraciones para momentos difíciles",
  publisher: "Oraciones para momentos difíciles",
  alternates: {
    canonical: baseUrl,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: "Oraciones para momentos difíciles",
    description: "Oraciones y reflexiones para cuando atraviesas pruebas, cansancio o crisis; para sostener la fe, recuperar fuerzas y encontrar paz en medio de la tormenta.",
    url: baseUrl,
    siteName: "Oraciones para momentos difíciles",
    locale: "es_ES",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Oraciones para momentos difíciles",
    description: "Oraciones y reflexiones para cuando atraviesas pruebas, cansancio o crisis; para sostener la fe, recuperar fuerzas y encontrar paz en medio de la tormenta.",
    creator: "@jesuscontigo",
  },
  verification: {
    // Add verification codes when available
    // google: 'verification-code',
    // yandex: 'verification-code',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body
        className={`${fraunces.variable} ${inter.variable} antialiased bg-[var(--background)] text-[var(--foreground)]`}
      >
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
