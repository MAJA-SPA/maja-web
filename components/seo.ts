import { CORREO, REDES, SOCIOS } from "./contacto";

/** Dirección pública del sitio. Cuando se inscriba un dominio propio, se cambia con la variable NEXT_PUBLIC_SITE_URL en Vercel. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://maja-web-two.vercel.app").replace(/\/$/, "");

export const ZONAS = ["Iquique", "Alto Hospicio", "Pozo Almonte", "Región de Tarapacá", "Antofagasta", "Calama", "Chile"];

/**
 * Ficha de empresa para Google (schema.org). MAJA atiende en terreno y en línea, sin local abierto
 * al público, así que solo se publica la ciudad y no una dirección. Sin RUT: la SpA aún no está constituida.
 */
export function negocioJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#maja`,
    name: "MAJA",
    alternateName: "MAJA Iquique",
    description:
      "Desarrollo de páginas web, apps y sistemas de gestión a medida en Iquique para pymes, empresas de mantenimiento y contratistas mineros de todo Chile.",
    url: SITE_URL,
    logo: `${SITE_URL}/icon-192.png`,
    image: `${SITE_URL}/og.png`,
    email: CORREO,
    telephone: SOCIOS[0].telefono,
    address: { "@type": "PostalAddress", addressLocality: "Iquique", addressRegion: "Tarapacá", addressCountry: "CL" },
    areaServed: ZONAS.map((z) => ({ "@type": z === "Chile" ? "Country" : z.startsWith("Región") ? "AdministrativeArea" : "City", name: z })),
    sameAs: REDES.map((r) => r.url),
    contactPoint: SOCIOS.map((s) => ({
      "@type": "ContactPoint",
      name: s.nombre,
      telephone: s.telefono,
      contactType: "sales",
      areaServed: "CL",
      availableLanguage: "es",
    })),
    founder: SOCIOS.map((s) => ({ "@type": "Person", name: s.nombre })),
    knowsAbout: [
      "Desarrollo web",
      "Páginas web para pymes",
      "Catálogos digitales",
      "Desarrollo de apps",
      "Sistemas de gestión",
      "Mantenimiento industrial",
      "Paradas de planta",
      "Minería",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Servicios de MAJA",
      itemListElement: [
        "Páginas web y catálogos digitales para pymes",
        "Apps y sistemas de gestión: agenda, inventario, ingresos y egresos, fichas de clientes y comisiones",
        "Apps para mantenimiento industrial, faenas mineras y paradas de planta",
        "Contenido creativo con IA para pymes",
        "Asesoría técnica y metodológica de tesis y proyectos de título",
      ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
    },
  };
}

export function faqJsonLd(faq: readonly (readonly [string, string])[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
}

/** Inserta datos estructurados en la página. */
export function jsonLd(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
