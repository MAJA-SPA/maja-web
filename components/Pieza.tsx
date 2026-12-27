import Image from "next/image";

export type NombrePieza = "casco" | "llave" | "engranaje" | "bolsa" | "cajon" | "portatil" | "cronometro" | "placa" | "birrete" | "burbuja" | "pluma";

/** Foto de estudio de un objeto. Son dos tomas con la luz en lados opuestos: al bajar, la luz lo recorre. */
export default function Pieza({ n, className = "" }: { n: NombrePieza; className?: string }) {
  return (
    <div className={`pieza pieza-${n} ${className}`} aria-hidden="true">
      <Image src={`/piezas/${n}-a.webp`} alt="" width={900} height={900} sizes="(max-width: 1024px) 240px, 460px" />
      <Image src={`/piezas/${n}-b.webp`} alt="" width={900} height={900} sizes="(max-width: 1024px) 240px, 460px" />
    </div>
  );
}
