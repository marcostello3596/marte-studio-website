# NOVA Mars — Clone (v3, 1:1)

Clon del Hero + Dust de
[`nova-mars-exploration.webflow.io`](https://nova-mars-exploration.webflow.io),
usando el export original de Webflow (HTML + CSS + JS) dentro de un wrapper
mínimo de Next.js.

**v3** — reescrito desde el export original. Ya no es una reconstrucción
manual, es el archivo real servido tal cual, solo con la intro
`.nova-fixed-wrapper` ("Start Exploring") removida.

## Stack

- Next.js 14 (App Router)
- React 18 (solo para montar el HTML original y disparar los scripts)
- HTML/CSS/JS **originales** del export de Webflow (jQuery, webflow
  runtime, gsap, SplitText, ScrollTrigger)

## Estructura

```
app/
  layout.tsx   Shell Next.js con atributos data-wf-* y bootstrap w-mod-js/ix3
  page.tsx     Cliente que inyecta el body HTML original y carga los scripts
public/
  css/         CSS del export original de Webflow
  js/          Scripts originales (jquery, webflow, gsap, splittext, scrolltrigger)
  images/      Imágenes y fuentes (woff2) originales
```

## Instalar y arrancar

```bash
cd nova-mars-clone
npm install
npm run dev
# abrí http://localhost:3000 (o el puerto que indique Next.js)
```

## Diferencias con el original

- Se removió el `.nova-fixed-wrapper` (intro "Start Exploring / Loading Mars…").
- Se fuerza `html.w-mod-ix3` desde el bootstrap para que el contenido se
  muestre sin esperar al intro flow de Webflow.
- Los paths de assets (`images/...`, `css/...`, `js/...`) se cambiaron a
  absolutos (`/images/...`) para que Next.js los sirva correctamente desde
  `public/`.
