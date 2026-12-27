# MAJA · Sitio web

Sitio de MAJA: apps y páginas web para contratistas mineros, mantenimiento industrial y pymes de todo Chile.

## Stack

- **Next.js** (App Router) — una sola página estática.
- **Portada** — toma de cine que avanza con el scroll. Son cuadros ya renderizados en Blender (`public/portada/d` computador, `m` celular, `hd` las tres paradas); `components/Hero.tsx` los pinta en un canvas.
- **Piezas de estudio** — un objeto por sección (`public/piezas`), con dos tomas de luz cada uno. Se ponen con `<Pieza n="casco" />`.
- **Línea de luz** — `components/LineaLuz.tsx` la dibuja por toda la página, desde la portada hasta el nombre MAJA.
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
