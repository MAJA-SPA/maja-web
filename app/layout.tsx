import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "lenis/dist/lenis.css";
import "./globals.css";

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

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://maja-web-two.vercel.app";
const description =
  "Apps y páginas web a medida para contratistas mineros, mantenimiento industrial y pymes de todo Chile. Menos papel, menos pérdidas y toda tu operación en el celular.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "MAJA · Soluciones digitales para mantenimiento y pymes",
  description,
  manifest: "/site.webmanifest",
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }, { url: "/favicon.ico", sizes: "any" }],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "es_CL",
    siteName: "MAJA",
    title: "MAJA · Soluciones digitales con mirada de mantenimiento",
    description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "MAJA" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export const viewport: Viewport = { themeColor: "#070B14" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CL" className={`${inter.variable} ${grotesk.variable}`}>
      <body>{children}</body>
    </html>
  );
}
