import { LogoMaja } from "@/components/Pixel";

export const metadata = { title: "Página no encontrada" };

export default function NoEncontrada() {
  return (
    <main className="wrap perdida">
      <a href="/" aria-label="MAJA, inicio"><LogoMaja alto={40} /></a>
      <h1 className="h2">Esta página no existe</h1>
      <p className="lead">Puede que el enlace esté mal escrito o que la hayamos movido.</p>
      <a className="btn btn-primary" href="/">Volver al inicio</a>
    </main>
  );
}
