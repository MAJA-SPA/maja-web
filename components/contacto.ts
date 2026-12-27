export const SOCIOS = [
  { nombre: "Jance Aguilera", corto: "Jance", inicial: "J", telefono: "+56 9 6659 7765", wa: "56966597765" },
  { nombre: "Marcos Andrade", corto: "Marcos", inicial: "M", telefono: "+56 9 7272 3071", wa: "56972723071" },
] as const;

export const CORREO = "majaspaiqq@gmail.com";

export const REDES = [
  { nombre: "Instagram", usuario: "@maja.spa_iqq", url: "https://www.instagram.com/maja.spa_iqq/", icon: "instagram" },
  { nombre: "TikTok", usuario: "@maja.spa5", url: "https://www.tiktok.com/@maja.spa5", icon: "tiktok" },
] as const;

/** Cupos de diagnóstico gratis que se muestran en la web. Actualízalo a mano para que siempre sea real. */
export const CUPOS = 5;
export const MES_CUPOS = "diciembre";
/** Último día en que se muestran los cupos (AAAA-MM-DD). Después la web solo dice "Diagnóstico gratis". */
export const CUPOS_HASTA = "2026-12-31";

export function linkWhatsApp(wa: string, corto: string, extra = "") {
  const texto = `Hola ${corto}, vengo de la web de MAJA y quiero cotizar${extra ? `. ${extra}` : ""}`;
  return `https://wa.me/${wa}?text=${encodeURIComponent(texto)}`;
}
