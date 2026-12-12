// Bosque Medusa: sitio estático + registro de correos para la página gratis.
// - Si hay base de datos (binding DB) guarda el correo en la tabla suscriptores.
// - Si hay llave de Resend (secret RESEND_API_KEY) le manda la página por correo,
//   solo la primera vez que se registra ese correo (para que nadie use el formulario para spamear).
// - Si falta cualquiera de las dos, el sitio funciona igual y la descarga se entrega en pantalla.

const SITIO = "https://bosquemedusa.com";
const PDF = SITIO + "/descargas/bosque-medusa-pagina-gratis.pdf";
const REMITENTE = "Bosque Medusa <medu@bosquemedusa.com>";

const CORREO = {
  en: {
    asunto: "Your free Bosque Medusa coloring page",
    titulo: "Here is your page",
    texto: "Thank you for visiting the forest. This is page 32 of the book: Medu releasing the last jellyfish lantern. Print it on letter-size paper and color it however you like.",
    boton: "Download the page (PDF)",
    aviso: "We will write to you again only when the book is available on Amazon.",
    firma: "Bosque Medusa",
  },
  es: {
    asunto: "Tu página gratis de Bosque Medusa",
    titulo: "Aquí está tu página",
    texto: "Gracias por visitar el bosque. Es la página 32 del libro: Medu soltando la última linterna de medusa. Imprímela en hoja tamaño carta y coloréala como quieras.",
    boton: "Descargar la página (PDF)",
    aviso: "Solo te volveremos a escribir cuando el libro esté disponible en Amazon.",
    firma: "Bosque Medusa",
  },
};

function htmlCorreo(t) {
  return `<!doctype html><html><body style="margin:0;background:#FFFEFB;font-family:Georgia,serif;color:#221F33">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="100%" style="max-width:520px">
<tr><td style="font-size:26px;font-style:italic;font-weight:bold;padding-bottom:20px">Bosque Medusa</td></tr>
<tr><td style="font-size:22px;padding-bottom:12px">${t.titulo}</td></tr>
<tr><td style="font-size:16px;line-height:1.6;padding-bottom:24px">${t.texto}</td></tr>
<tr><td style="padding-bottom:28px"><a href="${PDF}" style="display:inline-block;background:#221F33;color:#FFFEFB;text-decoration:none;font-family:Arial,sans-serif;font-weight:bold;font-size:16px;padding:14px 26px;border-radius:999px">${t.boton}</a></td></tr>
<tr><td style="font-size:14px;line-height:1.6;color:#5A5670;padding-bottom:8px">${t.aviso}</td></tr>
<tr><td style="font-size:14px;color:#5A5670">${t.firma} · <a href="${SITIO}" style="color:#2B8C8C">bosquemedusa.com</a></td></tr>
</table></td></tr></table></body></html>`;
}

async function enviarPagina(env, email, lang) {
  const t = CORREO[lang];
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { "Authorization": `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: REMITENTE,
      to: [email],
      reply_to: "medu@bosquemedusa.com",
      subject: t.asunto,
      html: htmlCorreo(t),
      text: `${t.titulo}\n\n${t.texto}\n\n${t.boton}: ${PDF}\n\n${t.aviso}\n\n${t.firma} · ${SITIO}`,
    }),
  });
  if (!r.ok) console.log("Resend error", r.status, await r.text());
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.hostname === "www.bosquemedusa.com") {
      url.hostname = "bosquemedusa.com";
      return Response.redirect(url.toString(), 301);
    }

    if (url.pathname === "/api/suscribir" && request.method === "POST") {
      let data = {};
      try { data = await request.json(); } catch { /* cuerpo vacío */ }
      const email = String(data.email || "").trim().toLowerCase().slice(0, 200);
      const lang = data.lang === "es" ? "es" : "en";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return Response.json({ ok: false, error: "email" }, { status: 400 });
      }
      let nuevo = true;
      if (env.DB) {
        await env.DB.prepare(
          "CREATE TABLE IF NOT EXISTS suscriptores (email TEXT PRIMARY KEY, idioma TEXT, origen TEXT, creado TEXT DEFAULT (datetime('now')))"
        ).run();
        const res = await env.DB.prepare(
          "INSERT OR IGNORE INTO suscriptores (email, idioma, origen) VALUES (?, ?, ?)"
        ).bind(email, lang, "pagina-gratis").run();
        nuevo = (res.meta && res.meta.changes) > 0;
      }
      let enviado = false;
      if (env.RESEND_API_KEY && nuevo) {
        ctx.waitUntil(enviarPagina(env, email, lang));
        enviado = true;
      }
      return Response.json({ ok: true, enviado });
    }

    // Vista previa en español para compartir (WhatsApp, Facebook): bosquemedusa.com/?lang=es
    if ((url.pathname === "/" || url.pathname === "/index.html") && url.searchParams.get("lang") === "es") {
      const res = await env.ASSETS.fetch(new Request(new URL("/", url), request));
      const meta = {
        "og:title": "Bosque Medusa · Libro para colorear",
        "og:description": "Entra al bosque de las medusas. Colorea una página gratis ahora mismo.",
        "og:image": SITIO + "/og-es.jpg",
        "og:image:alt": "El libro para colorear Bosque Medusa con una página a medio colorear con plumones",
        "og:url": SITIO + "/?lang=es",
        "og:locale": "es_MX",
        "twitter:image": SITIO + "/og-es.jpg",
        "description": "Libro para colorear original con 45 ilustraciones: Medu, el espíritu medusa, hongos gigantes, un oasis de palmeras y un bosque lleno de magia. Colorea una página gratis hoy.",
      };
      return new HTMLRewriter()
        .on("html", { element(e) { e.setAttribute("lang", "es"); } })
        .on("title", { element(e) { e.setInnerContent("Bosque Medusa · Libro para colorear del bosque mágico de las medusas"); } })
        .on("meta", { element(e) {
          const k = e.getAttribute("property") || e.getAttribute("name");
          if (k && meta[k]) e.setAttribute("content", meta[k]);
        } })
        .transform(res);
    }

    return env.ASSETS.fetch(request);
  }
};
