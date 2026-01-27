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
    default: "Oraciones por el trabajo - Pedir guía, paz y provisión en el empleo",
    template: "%s | Oraciones por el trabajo",
  },
  description: "Oraciones originales para pedir guía, paz, provisión y decisiones sabias en el trabajo; para el empleo diario, el desempleo y los nuevos comienzos con Dios.",
  keywords: ["oraciones por el trabajo", "oracion para encontrar trabajo", "oracion por un nuevo empleo", "oraciones católicas para el trabajo", "oracion por estabilidad laboral"],
  authors: [{ name: "Oraciones por el trabajo" }],
  creator: "Oraciones por el trabajo",
  publisher: "Oraciones por el trabajo",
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
    title: "Oraciones por el trabajo",
    description: "Oraciones originales para pedir guía, paz, provisión y decisiones sabias en el trabajo; para el empleo diario, el desempleo y los nuevos comienzos con Dios.",
    url: baseUrl,
    siteName: "Oraciones por el trabajo",
    locale: "es_ES",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Oraciones por el trabajo",
    description: "Oraciones originales para pedir guía, paz, provisión y decisiones sabias en el trabajo; para el empleo diario, el desempleo y los nuevos comienzos con Dios.",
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
