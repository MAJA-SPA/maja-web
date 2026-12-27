# MAJA · Sitio web

Sitio de MAJA: apps y páginas web para contratistas mineros, mantenimiento industrial y pymes de todo Chile.

## Stack

- **Next.js** (App Router) — una sola página estática.
- **Portada 3D** — motor WebGL2 propio en `components/pixeles/` (sin librerías ni archivos 3D). `modelos.ts` arma la faena, la tienda y el celular con cubos; `motor.ts` los dibuja. Si el equipo no soporta WebGL2 se muestra el plano técnico (`PlantaViva.tsx`).
- **Fondo vivo** — `components/Fondo.tsx` reparte objetos 3D (casco, taladro, llave, bolsa, notebook…) detrás de toda la página. `pixeles/objetos.ts` los modela y `pixeles/fondo.ts` los dibuja junto a las dunas y el polvo. Para mover, cambiar o agregar uno, edita la lista `ESCENA`.
- **Lenis** (scroll suave) y **GSAP** (títulos, cuaderno y capturas), desactivados si el visitante prefiere menos movimiento.
- **Supabase** — el formulario guarda las solicitudes en la tabla `contactos` del proyecto *Maja-Principal*. La web solo puede **insertar**, no leer.
- **Vercel** — publicación automática con cada cambio en `main`.

## Dónde cambiar las cosas

| Qué | Archivo |
|---|---|
| Textos y secciones | `app/page.tsx` |
| WhatsApp, correo, redes y cupos del mes | `components/contacto.ts` |
| Menú y franja del diagnóstico gratis | `components/Navegacion.tsx` |
| Servicios por tipo de empresa | `components/Segmentos.tsx` |
| Pantallas dentro de los celulares | `components/Pantallas.tsx` |
| Formulario | `components/Cotizador.tsx` |
| Botón flotante | `components/Extras.tsx` |
| Título, descripción y vista previa en redes | `app/layout.tsx`, `public/og.png` |
| Colores globales, hover y celular | `app/globals.css` |

## Ver las solicitudes del formulario

Supabase → proyecto **Maja-Principal** → **Table Editor** → tabla `contactos`.

## Trabajar en local

```bash
npm install
npm run dev
```

## Variables opcionales

`NEXT_PUBLIC_SITE_URL` (dominio final, por ejemplo `https://maja.cl`), `NEXT_PUBLIC_SUPABASE_URL` y
`NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`. Si no están, se usan los valores del proyecto Maja-Principal (son claves públicas).
