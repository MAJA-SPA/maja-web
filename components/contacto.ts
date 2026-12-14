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

export function linkWhatsApp(wa: string, corto: string, extra = "") {
  const texto = `Hola ${corto}, vengo de la web de MAJA y quiero cotizar${extra ? `. ${extra}` : ""}`;
  return `https://wa.me/${wa}?text=${encodeURIComponent(texto)}`;
}

/** Fotos con licencia libre de Unsplash (uso comercial permitido, sin atribución obligatoria). */
const u = (id: string, w = 1600) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;
export const FOTOS = {
  hero: u("photo-1523848309072-c199db53f137", 2000),
  mantenimiento: u("photo-1517089152318-42ec560349c0", 1400),
  paradas: u("photo-1622645636770-11fbf0611463", 1400),
  pymes: u("photo-1531058240690-006c446962d8", 1400),
  gestion: u("photo-1531058240690-006c446962d8", 1400),
};
