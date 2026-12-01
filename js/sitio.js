/* =========================================================
   CREPARÍS — encabezado, pie, aviso y menú
   (No hace falta tocar este archivo para cambiar contenido:
    eso vive en /datos/menu.js y /datos/sitio.js)
   ========================================================= */
(function () {
  const S = window.SITIO;
  const PAGINAS = [
    ["index.html", "Home"],
    ["menu.html", "Menú"],
    ["eventos.html", "Eventos"],
    ["unete.html", "Únete"],
    ["historia.html", "Historia"],
    ["contacto.html", "Contacto"]
  ];
  const actual = (location.pathname.split("/").pop() || "index.html").replace(/\.html$/, "") || "index";

  const ICONO = {
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8h3V4h-3c-2.8 0-4 1.8-4 4.3V10H7v4h3v8h4v-8h3l1-4h-4V8.6c0-.4.3-.6.6-.6z"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.5 3c.4 2.2 1.8 3.6 4 3.8v3.3c-1.5 0-2.9-.4-4-1.2v6.3a6 6 0 1 1-6-6h.5v3.4a2.6 2.6 0 1 0 2.1 2.6V3z"/></svg>',
    queso: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M3 13 20 6l9 7v13H3z"/><path d="M3 13h26"/><circle cx="9" cy="19" r="1.8"/><circle cx="16" cy="22" r="1.5"/><circle cx="22" cy="18" r="1.8"/></svg>',
    hoja: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 27 26 6"/><path d="M8 24c-3-4-3-9 1-12 1 2 3 3 5 2 0-3 2-5 5-6 0 2 1 4 3 4 2 0 4 2 4 4-2 0-3 2-2 4-3 0-5 2-5 5-2 0-4 2-3 4-3 0-6-1-8-5z"/></svg>',
    favorita: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="m18 3 2.6 5.6 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.4 2.9 1.1-6-4.4-4.2 6-.8z"/><path d="M8 18c-2 2-3 5-2 8 1 2 3 3 5 3M11 22l2 3 4-5"/></svg>'
  };
  const $ = (h) => { const t = document.createElement("template"); t.innerHTML = h.trim(); return t.content; };
  const precio = (n) => `<span class="precio"><sup>$</sup>${n}</span>`;
  const iconos = (lista) => (lista && lista.length) ? `<span class="iconos">${lista.map((i) => ICONO[i] || "").join("")}</span>` : "";
  const redes = () => `<div class="redes">${Object.entries(S.redes).map(([k, u]) => `<a href="${u}" target="_blank" rel="noopener" aria-label="${k}">${ICONO[k]}</a>`).join("")}</div>`;
  const nav = (clase = "") => `<nav class="nav ${clase}">${PAGINAS.map(([u, t]) => `<a href="${u}" class="${u.replace(".html", "") === actual ? "activo" : ""}">${t}</a>`).join("")}</nav>`;

  /* ---------- Encabezado ---------- */
  document.body.prepend($(`
    <header class="encabezado">
      <div class="contenedor">
        <a class="logo" href="index.html"><img src="img/marca/logo.png" alt="Creparís"></a>
        ${nav()}
        <div style="display:flex;gap:14px;align-items:center">
          <span class="pastilla">${S.lema}</span>
          ${redes()}
          <button class="menu-boton" aria-label="Abrir menú"><span></span><span></span><span></span></button>
        </div>
      </div>
    </header>`));
  const btn = document.querySelector(".menu-boton");
  btn.addEventListener("click", () => document.querySelector(".encabezado .nav").classList.toggle("abierto"));

  /* ---------- Pie ---------- */
  document.body.append($(`
    <footer class="pie">
      <div class="contenedor">
        <img class="sello" src="img/marca/sello.png" alt="Creparís, la capital de las crepas">
        <div style="display:flex;gap:14px;align-items:center">${redes()}<span class="pastilla">${S.lema}</span></div>
        ${nav()}
      </div>
      <div class="creditos"><div class="contenedor">© ${new Date().getFullYear()} Creparís. ${S.lema} Desarrollado por <a href="http://www.folk.mx/" target="_blank" rel="noopener">Folk Taller de Diseño</a></div></div>
    </footer>`));

  /* ---------- Aviso emergente (solo en home, una vez por visita) ---------- */
  if (S.aviso && S.aviso.activo && actual === "index" && !sessionStorage.getItem("aviso-visto")) {
    const a = S.aviso;
    document.body.append($(`
      <div class="aviso visible" role="dialog" aria-label="${a.titulo}">
        <div class="caja">
          <img src="${a.foto}" alt="">
          <div class="txt">
            <button class="cerrar" aria-label="Cerrar">×</button>
            <h2>${a.titulo}</h2><h3>${a.subtitulo}</h3><p>${a.texto}</p>
          </div>
        </div>
      </div>`));
    const el = document.querySelector(".aviso");
    const cerrar = () => { el.remove(); sessionStorage.setItem("aviso-visto", "1"); };
    el.querySelector(".cerrar").onclick = cerrar;
    el.addEventListener("click", (e) => { if (e.target === el) cerrar(); });
  }

  /* ---------- Sucursales (contacto) ---------- */
  const suc = document.getElementById("sucursales");
  if (suc) {
    suc.innerHTML = S.sucursales.map((s) => `
      <article class="sucursal">
        <img src="${s.foto}" alt="Sucursal ${s.nombre}">
        <div class="info">
          <span class="sub">Crêparis · Sucursal</span>
          <h3>${s.nombre}</h3>
          <p>${s.direccion}</p>
          <a class="tel" href="tel:${s.telefono.replace(/\s/g, "")}">T. ${s.telefono}</a>
          <div class="acciones">
            <a class="boton oscuro" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Creparis " + s.direccion)}" target="_blank" rel="noopener">Cómo llegar</a>
          </div>
        </div>
      </article>`).join("");
  }

  /* ---------- Animaciones de entrada (igual que Wix: al entrar en pantalla, una vez) ---------- */
  document.querySelector(".encabezado .nav").setAttribute("data-anim", "float");
  document.querySelectorAll(".sucursal").forEach((el) => el.setAttribute("data-anim", "float"));
  const animados = document.querySelectorAll("[data-anim]");
  animados.forEach((el) => {
    if (el.dataset.delay) el.style.setProperty("--a-delay", el.dataset.delay + "ms");
    if (el.dataset.x) el.style.setProperty("--a-x", el.dataset.x);
  });
  if ("IntersectionObserver" in window) {
    const vista = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("visto"); vista.unobserve(e.target); }
    }), { threshold: 0.12 });
    animados.forEach((el) => vista.observe(el));
  } else {
    animados.forEach((el) => el.classList.add("visto"));
  }

  /* ---------- Menú ---------- */
  const raiz = document.getElementById("menu");
  if (!raiz || !window.MENU) return;
  const M = window.MENU;

  document.getElementById("categorias").innerHTML = M.map((c) =>
    `<a class="categoria-tarjeta" href="#${c.id}"><img src="${c.portada}" alt="${c.etiqueta} ${c.titulo}" loading="lazy"></a>`).join("");
  document.getElementById("nav-menu").innerHTML = M.map((c) =>
    `<a href="#${c.id}">${c.etiqueta && c.etiqueta !== "Crepas" ? "" : ""}${c.titulo}</a>`).join("");

  const sec = {
    arma: (s) => `
      <div class="bloque">
        <div class="chip-precio"><span class="chip">${s.titulo}</span>${precio(s.precio)}</div>
        <p class="nota">${s.nota}</p>
        <span class="destacado">${s.destacado}</span>
      </div>`,
    lista: (s) => `
      <div class="bloque extras">
        <h3>${s.titulo}<span class="bola">$${s.precio}</span></h3>
        ${s.grupos.map((g) => `${g.titulo ? `<div class="grupo-titulo">${g.titulo}</div>` : ""}<ul>${g.items.map((i) => `<li>${i.replace(/\(([^)]+)\)/, '<span style="opacity:.6;font-size:.88em">($1)</span>')}</li>`).join("")}</ul>`).join("")}
      </div>`,
    renglones: (s) => `
      ${s.titulo ? `<h3 class="sub-titulo">${s.titulo}</h3>` : ""}
      <div class="renglones">${s.items.map((i) => `
        <div class="renglon">
          <div class="izq"><span class="nombre">${i.nombre}</span> ${i.porcion ? `<span class="porcion">(${i.porcion})</span>` : ""}${i.detalle ? `<span class="detalle">${i.detalle}</span>` : ""}</div>
          <span class="relleno"></span>${precio(i.precio)}
        </div>`).join("")}</div>`,
    platillos: (s, c) => {
      const conFoto = s.items.filter((i) => i.foto);
      const sinFoto = s.items.filter((i) => !i.foto);
      const estilo = (c && c.estilo) || "centrado";
      return `
        ${s.titulo ? `<h3 class="sub-titulo">${s.titulo}</h3>` : ""}
        <div class="platillos">${conFoto.map((i) => `
          <article class="platillo ${estilo}">
            <img src="${i.foto}" alt="${i.nombre}" loading="lazy">
            <div class="info">
              ${estilo === "linea"
                ? `<div class="cabeza"><h4>${i.nombre}</h4>${i.porcion ? `<span class="porcion">(${i.porcion})</span>` : ""}<span class="raya"></span>${precio(i.precio)}</div>`
                : `<div class="cabeza">${iconos(i.iconos)}<h4>${i.nombre}</h4>${i.porcion ? `<span class="porcion">(${i.porcion})</span>` : ""}${precio(i.precio)}</div>`}
              ${i.descripcion ? `<p>${i.descripcion}</p>` : ""}
            </div>
          </article>`).join("")}</div>
        ${sinFoto.length ? `<div class="renglones" style="margin-top:22px">${sinFoto.map((i) => `
          <div class="renglon">
            <div class="izq"><span class="nombre">${i.nombre}</span> ${i.porcion ? `<span class="porcion">(${i.porcion})</span>` : ""}${i.descripcion ? `<span class="detalle">${i.descripcion}</span>` : ""}</div>
            <span class="relleno"></span>${precio(i.precio)}
          </div>`).join("")}</div>` : ""}`;
    },
    vinos: (s) => `
      <table class="vinos">
        <thead><tr><th></th>${s.columnas.map((c) => `<th>${c}</th>`).join("")}</tr></thead>
        <tbody>${s.items.map((v) => `
          <tr><td><span class="nombre">${v.nombre}</span><span class="uva">${v.uva} · ${v.pais}</span></td><td>${precio(v.copa)}</td><td>${precio(v.botella)}</td></tr>`).join("")}</tbody>
      </table>`,
    leyenda: (s) => `<div class="leyenda">${s.items.map((l) => `<div>${ICONO[l.icono]}<span>${l.texto}</span></div>`).join("")}</div>`
  };

  raiz.innerHTML = M.map((c) => {
    let html = "", i = 0;
    const ss = c.secciones;
    while (i < ss.length) {
      // "arma" + "lista" van lado a lado
      if (ss[i].tipo === "arma" && ss[i + 1] && ss[i + 1].tipo === "lista") {
        html += `<div class="arma">${sec.arma(ss[i])}${sec.lista(ss[i + 1])}</div>`; i += 2; continue;
      }
      html += sec[ss[i].tipo](ss[i], c); i++;
    }
    return `
      <section class="cat" id="${c.id}">
        <div class="contenedor">
          <div class="cat-titulo">
            ${c.etiqueta ? `<span class="etiqueta">${c.etiqueta}</span>` : ""}
            <h2>${c.titulo}</h2>
            ${c.porcion ? `<span class="porcion">(${c.porcion})</span>` : ""}
          </div>
          ${html}
        </div>
      </section>`;
  }).join("");

  // Resalta la categoría visible en la barra
  const links = [...document.querySelectorAll(".nav-menu a")];
  const obs = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) links.forEach((l) => {
      const on = l.getAttribute("href") === "#" + e.target.id;
      l.classList.toggle("activo", on);
      if (on) { const n = l.parentElement; n.scrollTo({ left: l.offsetLeft - n.clientWidth / 2 + l.clientWidth / 2, behavior: "smooth" }); }
    });
  }), { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll(".cat").forEach((s) => obs.observe(s));

  // Flechas que indican que hay más categorías al deslizar
  const barra = document.getElementById("nav-menu");
  const caja = barra.parentElement;
  const flecha = (lado) => {
    const b = document.createElement("button");
    b.className = "nav-flecha " + lado;
    b.setAttribute("aria-label", lado === "der" ? "Ver más categorías" : "Ver categorías anteriores");
    b.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${lado === "der" ? "M9 5l7 7-7 7" : "M15 5l-7 7 7 7"}"/></svg>`;
    b.addEventListener("click", () => barra.scrollBy({ left: (lado === "der" ? 1 : -1) * barra.clientWidth * 0.7, behavior: "smooth" }));
    caja.appendChild(b);
    return b;
  };
  const izq = flecha("izq"), der = flecha("der");
  const revisar = () => {
    const max = barra.scrollWidth - barra.clientWidth;
    izq.classList.toggle("ver", barra.scrollLeft > 8);
    der.classList.toggle("ver", barra.scrollLeft < max - 8);
  };
  barra.addEventListener("scroll", revisar, { passive: true });
  addEventListener("resize", revisar);
  revisar();
})();

/* Formularios: después de enviar, regresar a gracias.html del mismo sitio */
document.querySelectorAll('input[name="_next"]').forEach((i) => { i.value = new URL("gracias.html", location.href).href; });
