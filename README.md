# MAJA · Sitio web

Sitio de MAJA: apps y páginas web para contratistas mineros, mantenimiento industrial y pymes de todo Chile.

## Stack

- **Next.js** (App Router) — una sola página estática.
- **Lenis** (scroll suave) y **GSAP** (aparición de secciones), desactivados si el visitante prefiere menos movimiento.
- **Supabase** — el formulario guarda las solicitudes en la tabla `contactos` del proyecto *Maja-Principal*. La web solo puede **insertar**, no leer.
- **Vercel** — publicación automática con cada cambio en `main`.

## Dónde cambiar las cosas

| Qué | Archivo |
|---|---|
| Textos y secciones | `app/page.tsx` |
| WhatsApp y correo | `components/contacto.ts` |
| Formulario | `components/ContactForm.tsx` |
| Botón flotante | `components/WhatsAppFab.tsx` |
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
