import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "lenis/dist/lenis.css";
import "./globals.css";
import { SITE_URL, jsonLd, negocioJsonLd } from "@/components/seo";

// Fuentes alojadas en el propio sitio (sin depender de Google Fonts).
const inter = localFont({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});
const grotesk = localFont({
  src: "../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2",
  weight: "300 700",
  variable: "--font-grotesk",
  display: "swap",
});

const description =
  "Desarrollo de páginas web, apps y sistemas a medida en Iquique. Para pymes, empresas de mantenimiento y contratistas mineros de todo Chile. Diagnóstico gratis y prototipo en 48 horas.";

// Letra manuscrita del cuaderno en "Del cuaderno a tu app".
const mano = localFont({
  src: "../node_modules/@fontsource/reenie-beanie/files/reenie-beanie-latin-400-normal.woff2",
  weight: "400",
  variable: "--font-mano",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Desarrollo web y apps en Iquique · MAJA",
    template: "%s · MAJA",
  },
  description,
  applicationName: "MAJA",
  keywords: [
    "desarrollo web Iquique",
    "páginas web Iquique",
    "diseño web Iquique",
    "apps a medida Iquique",
    "sistemas de gestión pymes",
    "apps mantenimiento minería",
    "software mantenimiento industrial",
    "paradas de planta",
    "Alto Hospicio",
    "Tarapacá",
  ],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  // Código de verificación de Google Search Console: se pone en Vercel como NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION.
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
  manifest: "/site.webmanifest",
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }, { url: "/favicon.ico", sizes: "any" }],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "es_CL",
    url: "/",
    siteName: "MAJA",
    title: "MAJA · Desarrollo web y apps en Iquique",
    description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "MAJA, desarrollo web y apps en Iquique" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export const viewport: Viewport = { themeColor: "#05070F" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CL" className={`${inter.variable} ${grotesk.variable} ${mano.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(negocioJsonLd())} />
        {children}
      </body>
    </html>
  );
}
