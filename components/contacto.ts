export const SOCIOS = [
  { nombre: "Jance Aguilera", corto: "Jance", telefono: "+56 9 6659 7765", wa: "56966597765" },
  { nombre: "Marcos Andrés", corto: "Marcos", telefono: "+56 9 7272 3071", wa: "56972723071" },
] as const;

export const CORREO = "majaspaiqq@gmail.com";

export function linkWhatsApp(wa: string, corto: string, extra = "") {
  const texto = `Hola ${corto}, vengo de la web de MAJA y quiero cotizar${extra ? `. ${extra}` : ""}`;
  return `https://wa.me/${wa}?text=${encodeURIComponent(texto)}`;
}
