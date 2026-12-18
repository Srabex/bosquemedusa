# Bosque Medusa · bosquemedusa.com

Sitio de la marca propia de libros para colorear de Sebas (Amazon KDP). Medu, El Sabio y Lumo son espíritus medusa en un bosque mágico.

## Cómo está hecho
- Sitio estático en `public/` (HTML, CSS y JS sin compilación ni npm) servido por un Worker de Cloudflare (`worker/index.js`).
- Cloudflare Workers: build command vacío, deploy `npx wrangler deploy`, producción en `main`.
- Bilingüe EN/ES en el mismo `index.html`: los textos viven en `public/app.js` (objeto `T`); el idioma sale de `?lang=`, de lo guardado o del idioma del navegador.
- "Colorea aquí": `public/img/colorea-32.png` (línea negra binarizada 900x1200). Al cargar, `app.js` engorda las líneas 2 px para cerrar huecos (que el cielo no se escape al bosque), etiqueta cada espacio y reparte los pixeles pegados a las líneas a la región más cercana; deshacer guarda (región, color anterior).
- Página gratis: el formulario manda `POST /api/suscribir`. El Worker guarda el correo en D1 `bosquemedusa` (ID dc947970-33f1-4f11-9844-7e931cf9acc5, tabla `suscriptores` que se crea sola) y, si existe el secret `RESEND_API_KEY`, manda la página por correo **solo la primera vez** que se registra ese correo (antispam). Remitente `Bosque Medusa <medu@bosquemedusa.com>` (cuenta de Resend propia de Bosque Medusa; medu@ llega al Gmail de Sebas por Email Routing). La respuesta trae `enviado` y la página cambia el mensaje según eso. Siempre entrega el PDF en pantalla (`public/descargas/bosque-medusa-pagina-gratis.pdf`).
- Ver correos: D1 → bosquemedusa → Console → `SELECT * FROM suscriptores ORDER BY creado DESC;` (hora en UTC).
- Aviso a Sebas: con cada correo nuevo, `avisarAdmin` manda a srab17.6@gmail.com quién fue, el total por idioma y los últimos 15. Sin panel de admin (decisión del 12 dic: no hace falta).
- Avisos masivos (ej. "ya salió el libro"): exportar la lista de D1 → importarla en Resend (Audience → Contacts → Import) → Broadcasts (Resend agrega el enlace para darse de baja). Claude redacta el correo EN/ES.
- Imagen principal: `img/hero-libro.webp` (EN) y `img/hero-libro-es.webp` (ES), cambia con el idioma vía `data-src-es`. Es foto de producto de Gemini y debe ser honesta: portada real + libro abierto con reverso en blanco (el libro es de un solo lado y sin páginas a color).
- "Un paseo por el bosque": 8 páginas finales (09, 14, 19, 22, 29, 34, 37, 39) en 600x800 desde las páginas procesadas del libro.
- Logo del encabezado: `img/logo-medusa.webp` (medusa mitad coloreada / mitad línea, sin fondo). Favicon e íconos (`favicon-32.png`, `favicon.ico`, `apple-touch-icon.png`, `icon-192/512.png`): la misma medusa sobre azul noche #1E2244. Originales en la carpeta local `BosqueMedusa/icono.png` y `BosqueMedusa/Marca/`.
- Imagen para compartir: `public/og.jpg`, fuente en `diseno/og.html` (captura 1200x630).
- Tipografía: Alegreya + Alegreya Sans (OFL), subconjuntos woff2 en `public/fonts/`.

## Estado (11 dic 2026)
- En vivo en bosquemedusa.com (+ www → 301 al principal), D1 conectada y guardando correos, envío por Resend probado.

## Pinterest
- Cuenta de empresa @bosquemedusa (medu@bosquemedusa.com), tipo Editorial.
- Dominio verificado el 15 dic 2026 con la meta `p:domain_verify` en public/index.html. No borrarla.

## Lanzamiento (17 dic 2026)
- Libro 1 a la venta en Amazon.com, pasta blanda 9.99 USD: EN https://www.amazon.com/dp/B0HWMW3QVH (ISBN 9798153010113) · ES https://www.amazon.com/-/es/dp/B0HWMNQJ7B (ISBN 9798153013114).
- Botones de compra (nav, hero y abajo de la galería) con `data-href-es`: `app.js` cambia la liga según el idioma y el Worker la reescribe en `?lang=es` (HTMLRewriter `a[data-href-es]`).
- og y descripción mencionan "ya en Amazon, 9.99 USD"; JSON-LD `Book` con las dos ediciones. Depurador de Facebook pasado en EN y ES el 17 dic.
- El correo de bienvenida de la página gratis ya termina con la liga al libro según idioma.
- Nota para Latinoamérica (solo ES, `hero_mx` en app.js y `nota` en el correo de bienvenida): llega desde Amazon EE. UU. con envío aparte; en México abrir en el navegador o cambiar la app a Estados Unidos (Configuración → País e idioma). KDP no vende impresos en amazon.com.mx.
- Correo de lanzamiento: Resend → Broadcasts "Lanzamiento De Libro", segmento General (4 contactos, todos ES), enviado el 17 dic. Diseño en `diseno/correo-lanzamiento-es.html` (pegado como HTML en el editor de Resend; lleva `{{{RESEND_UNSUBSCRIBE_URL}}}`). Resend marca la liga de Amazon como "rota" (503): es falso, Amazon bloquea robots.
- Siguientes avisos: agregar contactos nuevos al segmento General (Audience → Add contacts) y duplicar el broadcast.

## Pendiente
- Nada técnico por ahora.

## Compartir en español
- `bosquemedusa.com/?lang=es`: el Worker cambia con HTMLRewriter `lang`, `<title>`, descripción y las etiquetas og/twitter (imagen `og-es.jpg`, fuente `diseno/og-es.html`). Por eso `run_worker_first` incluye `/` y `/index.html`. La liga normal queda en inglés (`og.jpg`).
