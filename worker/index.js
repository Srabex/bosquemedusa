// Bosque Medusa: sitio estático + registro de correos para la página gratis.
// Si no hay base de datos (binding DB) el sitio funciona igual y la descarga se entrega.
export default {
  async fetch(request, env) {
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
      if (env.DB) {
        await env.DB.prepare(
          "CREATE TABLE IF NOT EXISTS suscriptores (email TEXT PRIMARY KEY, idioma TEXT, origen TEXT, creado TEXT DEFAULT (datetime('now')))"
        ).run();
        await env.DB.prepare(
          "INSERT OR IGNORE INTO suscriptores (email, idioma, origen) VALUES (?, ?, ?)"
        ).bind(email, lang, "pagina-gratis").run();
      }
      return Response.json({ ok: true });
    }

    return env.ASSETS.fetch(request);
  }
};
