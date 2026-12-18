(() => {
  "use strict";

  // ---------- Idioma ----------
  const T = {
    en: {
      skip: "Skip to content", nav_free: "Free page", nav_buy: "Buy the book",
      hero_lead: "A coloring book about a forest where jellyfish float between giant mushrooms, palm trees and fireflies.",
      hero_detail: "45 original illustrations, one per page, printed on one side so your markers never ruin the next drawing.",
      hero_buy: "Buy it on Amazon", hero_free: "Get a free printable page", hero_note: "Paperback, 8.5 x 11 in, 9.99 USD on Amazon.com.", hero_try: "Or color a page right here.",
      inside_buy: "Get the whole book on Amazon",
      hero_mx: "Ships from Amazon.com to many countries.",
      try_title: "Color a page right here",
      try_text: "Pick a color and tap any space in the drawing. This is page 32 of the book: Medu releasing the last jellyfish lantern.",
      palette_label: "Colors", undo: "Undo", reset: "Start over", save: "Save my page",
      inside_title: "A walk through the forest",
      inside_text: "The book follows Medu through five places, from the entrance of the forest to its ancient heart.",
      hero_alt: "The Bosque Medusa coloring book: the cover, and an open copy with a blank back page and the page of Medu and the turtle half colored with markers.",
      z1: "The entrance", z2: "The palm oasis", z3: "The mushroom kingdom", z4: "The forest at night", z5: "The heart of the forest",
      a1: "Medu with a giant turtle in the palm oasis",
      a2: "Medu meeting Lumo for the first time",
      a3: "A village of mushroom houses seen from above",
      a4: "Medu shopping at a tiny mushroom market run by gnomes",
      a5: "Medu and an owl watching the full moon from a branch",
      a6: "Medu sleeping in a burrow with a family of foxes",
      a7: "The great ancient tree with tiny doors in its roots",
      a8: "Medu, Lumo and El Sabio together in the heart of the forest",
      cast_title: "Who lives here",
      sabio: "Guards the forest and knows every story in it.",
      medu: "The spirit of the Bosque Medusa. She never touches the ground.",
      lumo: "A little explorer who never goes anywhere without his lantern.",
      free_title: "Print a free page",
      free_text: "Leave your email and get the lanterns page as a printable PDF, letter size. We will also let you know when a new book comes out.",
      email_label: "Your email", email_ph: "you@email.com", free_btn: "Get my free page",
      download: "Download the PDF",
      ok_mail: "Done! We just sent it to your email (check spam or promotions just in case). You can also download it right here.",
      ok: "Done! Download your page here.", bad_email: "Check your email address: it needs an @ and a domain, like name@gmail.com.",
      footer: "Original illustrations. Made in Chihuahua, México.",
      title: "Bosque Medusa · A Magical Jellyfish Forest Coloring Book",
      file: "bosque-medusa-my-page.png",
      colors: ["Jellyfish aqua", "Lavender", "Moss green", "Blush pink", "Sunlight", "Night blue", "Coral", "Peach skin", "Eraser"]
    },
    es: {
      skip: "Ir al contenido", nav_free: "Página gratis", nav_buy: "Comprar el libro",
      hero_lead: "Un libro para colorear sobre un bosque donde las medusas flotan entre hongos gigantes, palmeras y luciérnagas.",
      hero_detail: "45 ilustraciones originales, una por hoja e impresas de un solo lado para que tus plumones nunca arruinen el siguiente dibujo.",
      hero_buy: "Cómpralo en Amazon", hero_free: "Descarga una página gratis", hero_note: "Pasta blanda, tamaño carta, 9.99 USD en Amazon.com.", hero_try: "O colorea una página aquí mismo.",
      inside_buy: "Llévate el libro completo en Amazon",
      hero_mx: "¿Estás en Latinoamérica? Se compra en Amazon Estados Unidos y llega a tu país (el envío se paga aparte). En México, ábrelo en el navegador o cambia tu app de Amazon a Estados Unidos (Configuración → País e idioma).",
      try_title: "Colorea una página aquí mismo",
      try_text: "Elige un color y toca cualquier espacio del dibujo. Es la página 32 del libro: Medu suelta la última linterna de medusa.",
      palette_label: "Colores", undo: "Deshacer", reset: "Empezar de nuevo", save: "Guardar mi página",
      inside_title: "Un paseo por el bosque",
      inside_text: "El libro sigue a Medu por cinco lugares, desde la entrada del bosque hasta su antiguo corazón.",
      hero_alt: "El libro Bosque Medusa: la portada y un ejemplar abierto con la hoja de atrás en blanco y la página de Medu con la tortuga a medio colorear.",
      z1: "La entrada", z2: "El oasis de las palmeras", z3: "El reino de los hongos", z4: "El bosque de noche", z5: "El corazón del bosque",
      a1: "Medu con una tortuga gigante en el oasis de las palmeras",
      a2: "Medu conoce a Lumo por primera vez",
      a3: "Una aldea de casas de hongo vista desde arriba",
      a4: "Medu de compras en un mercadito de hongos atendido por gnomos",
      a5: "Medu y un búho miran la luna llena desde una rama",
      a6: "Medu duerme en una madriguera con una familia de zorros",
      a7: "El gran árbol antiguo con puertitas en las raíces",
      a8: "Medu, Lumo y El Sabio juntos en el corazón del bosque",
      cast_title: "Quién vive aquí",
      sabio: "Cuida el bosque y conoce todas sus historias.",
      medu: "El espíritu del Bosque Medusa. Nunca toca el suelo.",
      lumo: "Un pequeño explorador que no va a ningún lado sin su linterna.",
      free_title: "Imprime una página gratis",
      free_text: "Deja tu correo y recibe la página de las linternas en PDF tamaño carta, lista para imprimir. También te avisamos cuando salga un libro nuevo.",
      email_label: "Tu correo", email_ph: "tu@correo.com", free_btn: "Quiero mi página gratis",
      download: "Descargar el PDF",
      ok_mail: "¡Listo! Te la acabamos de mandar a tu correo (revisa spam o promociones por si acaso). También puedes descargarla aquí.",
      ok: "¡Listo! Descarga tu página aquí.", bad_email: "Revisa tu correo: necesita una @ y un dominio, como nombre@gmail.com.",
      footer: "Ilustraciones originales. Hecho en Chihuahua, México.",
      title: "Bosque Medusa · Libro para colorear del bosque mágico de las medusas",
      file: "bosque-medusa-mi-pagina.png",
      colors: ["Aqua medusa", "Lavanda", "Verde musgo", "Rosa", "Sol", "Azul noche", "Coral", "Durazno", "Borrador"]
    }
  };

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* sin almacenamiento */ } }
  };
  const fromUrl = new URLSearchParams(location.search).get("lang");
  let lang = fromUrl || store.get("bm-lang") || ((navigator.language || "en").toLowerCase().startsWith("es") ? "es" : "en");
  if (!T[lang]) lang = "en";

  function applyLang(l) {
    lang = l;
    const t = T[l];
    document.documentElement.lang = l;
    document.title = t.title;
    document.querySelectorAll("[data-i18n]").forEach(el => { const k = el.dataset.i18n; if (t[k]) el.textContent = t[k]; });
    document.querySelectorAll("[data-i18n-alt]").forEach(el => { const k = el.dataset.i18nAlt; if (t[k]) el.alt = t[k]; });
    document.querySelectorAll("[data-src-es]").forEach(el => { if (!el.dataset.srcEn) el.dataset.srcEn = el.getAttribute("src"); el.src = l === "es" ? el.dataset.srcEs : el.dataset.srcEn; });
    document.querySelectorAll("[data-href-es]").forEach(el => { if (!el.dataset.hrefEn) el.dataset.hrefEn = el.getAttribute("href"); el.href = l === "es" ? el.dataset.hrefEs : el.dataset.hrefEn; });
    document.querySelectorAll("[data-i18n-ph]").forEach(el => { const k = el.dataset.i18nPh; if (t[k]) el.placeholder = t[k]; });
    document.querySelectorAll("[data-i18n-aria]").forEach(el => { const k = el.dataset.i18nAria; if (t[k]) el.setAttribute("aria-label", t[k]); });
    document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === l)));
    document.querySelectorAll(".swatch").forEach((s, i) => s.setAttribute("aria-label", t.colors[i]));
    store.set("bm-lang", l);
  }
  document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => applyLang(b.dataset.lang)));

  // ---------- Colorear ----------
  const COLORS = ["#4FC3C9", "#A58BD8", "#7BA05B", "#F29BB4", "#F2C14E", "#4A6FB3", "#F28C6B", "#F6D5C0", "#FFFFFF"];
  const palette = document.querySelector(".palette");
  let current = 0;
  COLORS.forEach((c, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "swatch";
    b.style.background = c;
    b.setAttribute("role", "radio");
    b.setAttribute("aria-checked", String(i === 0));
    b.addEventListener("click", () => {
      current = i;
      palette.querySelectorAll(".swatch").forEach((s, j) => s.setAttribute("aria-checked", String(j === i)));
    });
    palette.appendChild(b);
  });
  applyLang(lang);

  const canvas = document.getElementById("lienzo");
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const W = canvas.width, H = canvas.height;
  let lineMask, labels, regionColor, frame;
  const history = [];

  const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];

  const img = new Image();
  img.src = "/img/colorea-32.png";
  img.onload = () => {
    ctx.drawImage(img, 0, 0, W, H);
    const d = ctx.getImageData(0, 0, W, H).data;
    lineMask = new Uint8Array(W * H);
    for (let i = 0; i < W * H; i++) lineMask[i] = d[i * 4] < 128 ? 1 : 0;
    // Cierra huecos chicos entre líneas (radio 2 px) para que el color no se escape
    // del cielo al bosque. Se etiqueta cada espacio una sola vez; después pintar es instantáneo.
    const R = 2, wall = new Uint8Array(W * H);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      if (!lineMask[y * W + x]) continue;
      for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) {
        if (dx * dx + dy * dy > R * R + 1) continue;
        const xx = x + dx, yy = y + dy;
        if (xx >= 0 && xx < W && yy >= 0 && yy < H) wall[yy * W + xx] = 1;
      }
    }
    labels = new Int32Array(W * H).fill(-1);
    let n = 0;
    const stack = new Int32Array(W * H);
    const grow = (seedTest) => {
      for (let s = 0; s < W * H; s++) {
        if (!seedTest(s) || labels[s] !== -1) continue;
        let top = 0; stack[top++] = s; labels[s] = n;
        while (top) {
          const p = stack[--top], x = p % W;
          const nb = [x > 0 ? p - 1 : -1, x < W - 1 ? p + 1 : -1, p - W, p + W];
          for (const q of nb) {
            if (q < 0 || q >= W * H || !seedTest(q) || labels[q] !== -1) continue;
            labels[q] = n; stack[top++] = q;
          }
        }
        n++;
      }
    };
    grow(p => !wall[p]);
    // Los pixeles blancos pegados a las líneas toman la región más cercana
    let queue = [];
    for (let p = 0; p < W * H; p++) if (labels[p] !== -1) queue.push(p);
    while (queue.length) {
      const nextQ = [];
      for (const p of queue) {
        const x = p % W;
        const nb = [x > 0 ? p - 1 : -1, x < W - 1 ? p + 1 : -1, p - W, p + W];
        for (const q of nb) {
          if (q < 0 || q >= W * H || lineMask[q] || labels[q] !== -1) continue;
          labels[q] = labels[p]; nextQ.push(q);
        }
      }
      queue = nextQ;
    }
    // Espacios muy chiquitos que quedaron sin región: su propia región
    grow(p => !lineMask[p]);
    regionColor = new Array(n).fill(null);
    frame = ctx.createImageData(W, H);
    render();
  };

  function render() {
    const out = frame.data;
    for (let i = 0; i < W * H; i++) {
      const o = i * 4;
      if (lineMask[i]) { out[o] = 34; out[o + 1] = 31; out[o + 2] = 51; }
      else {
        const c = regionColor[labels[i]];
        if (c) { out[o] = c[0]; out[o + 1] = c[1]; out[o + 2] = c[2]; }
        else { out[o] = 255; out[o + 1] = 255; out[o + 2] = 255; }
      }
      out[o + 3] = 255;
    }
    ctx.putImageData(frame, 0, 0);
  }

  canvas.addEventListener("click", e => {
    if (!labels) return;
    const r = canvas.getBoundingClientRect();
    let x = Math.floor((e.clientX - r.left) * W / r.width);
    let y = Math.floor((e.clientY - r.top) * H / r.height);
    // si tocó justo una línea, busca el espacio más cercano
    let p = y * W + x;
    if (lineMask[p]) {
      let found = -1;
      for (let d = 1; d < 6 && found < 0; d++)
        for (const [dx, dy] of [[d, 0], [-d, 0], [0, d], [0, -d]]) {
          const q = (y + dy) * W + (x + dx);
          if (q >= 0 && q < W * H && !lineMask[q]) { found = q; break; }
        }
      if (found < 0) return;
      p = found;
    }
    const l = labels[p];
    const next = COLORS[current] === "#FFFFFF" ? null : hex(COLORS[current]);
    history.push([l, regionColor[l]]);
    if (history.length > 200) history.shift();
    regionColor[l] = next;
    render();
  });

  document.getElementById("deshacer").addEventListener("click", () => {
    const h = history.pop();
    if (!h) return;
    regionColor[h[0]] = h[1];
    render();
  });
  document.getElementById("borrar").addEventListener("click", () => {
    if (!regionColor) return;
    regionColor.fill(null);
    history.length = 0;
    render();
  });
  document.getElementById("descargar").addEventListener("click", () => {
    canvas.toBlob(b => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(b);
      a.download = T[lang].file;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    }, "image/png");
  });

  // ---------- Página gratis ----------
  const form = document.getElementById("form-gratis");
  const msg = document.getElementById("form-msg");
  const link = document.getElementById("link-pdf");
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const email = form.email.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      msg.textContent = T[lang].bad_email; msg.className = "form-msg error"; form.email.focus(); return;
    }
    msg.className = "form-msg";
    let enviado = false;
    try {
      const r = await fetch("/api/suscribir", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email, lang }) });
      enviado = !!(await r.json()).enviado;
    } catch { /* si falla el registro, igual entregamos la página */ }
    msg.textContent = enviado ? T[lang].ok_mail : T[lang].ok;
    link.hidden = false;
    link.focus();
  });
})();
