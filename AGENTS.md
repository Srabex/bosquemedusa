# Bosque Medusa · bosquemedusa.com

Sitio de la marca propia de libros para colorear de Sebas (Amazon KDP). Medu, El Sabio y Lumo son espíritus medusa en un bosque mágico.

## Cómo está hecho
- Sitio estático en `public/` (HTML, CSS y JS sin compilación ni npm) servido por un Worker de Cloudflare (`worker/index.js`).
- Cloudflare Workers: build command vacío, deploy `npx wrangler deploy`, producción en `main`.
- Bilingüe EN/ES en el mismo `index.html`: los textos viven en `public/app.js` (objeto `T`); el idioma sale de `?lang=`, de lo guardado o del idioma del navegador.
- "Colorea aquí": `public/img/colorea-32.png` (línea negra binarizada 900x1200). Al cargar, `app.js` etiqueta cada espacio en blanco y pinta por región; deshacer guarda (región, color anterior).
- Página gratis: el formulario manda `POST /api/suscribir`; el Worker guarda el correo en D1 (`suscriptores`, se crea sola) solo si existe el binding `DB`. Sin base de datos el sitio funciona igual y entrega el PDF (`public/descargas/bosque-medusa-pagina-gratis.pdf`).
- Imagen para compartir: `public/og.jpg`, fuente en `diseno/og.html` (captura 1200x630).
- Tipografía: Alegreya + Alegreya Sans (OFL), subconjuntos woff2 en `public/fonts/`.

## Pendiente
- Crear la base D1 `bosquemedusa`, poner su ID en `wrangler.jsonc` (descomentar `d1_databases`).
- Custom domain bosquemedusa.com + www en el Worker.
- Botón de Amazon cuando el libro esté publicado (hoy dice "muy pronto").
- Depurador de Facebook al publicar.
