/* ==========================================================
   Lógica común: sesión, menú lateral, navegación por secciones
   ========================================================== */

const Sesion = {
  KEY: "bme-sesion",
  leer() {
    try { return JSON.parse(sessionStorage.getItem(this.KEY)); } catch (e) { return null; }
  },
  guardar(datos) {
    try { sessionStorage.setItem(this.KEY, JSON.stringify(datos)); } catch (e) { /* sin almacenamiento */ }
  },
  cerrar() {
    try { sessionStorage.removeItem(this.KEY); } catch (e) { /* sin almacenamiento */ }
    window.location.href = "index.html";
  }
};

/* Seguimiento (línea de pasos) del menú izquierdo.
   La lista de equipos solo aparece cuando ya se eligió una tecnología. */
function renderArbol(equipoActual) {
  const cont = document.getElementById("tree");
  if (!cont) return;

  const pasos = [
    { nombre: "Contingencia" },
    { nombre: "UCI" },
    { nombre: "Falla en el sistema HVAC", href: "contingencia.html" }
  ];
  if (equipoActual) pasos.push({ nombre: "Tecnología", href: "contingencia.html#tecnologias", equipos: true });

  cont.innerHTML = pasos.map((p, i) => {
    const actual = i === pasos.length - 1;
    const nombre = p.href && !(actual && !equipoActual)
      ? `<a class="step__name" href="${p.href}">${p.nombre}</a>`
      : `<span class="step__name"${actual ? ' aria-current="page"' : ""}>${p.nombre}</span>`;

    const sub = p.equipos
      ? `<ul class="step__sub">${Object.entries(EQUIPOS).map(([id, eq]) =>
          `<li><a href="tecnologia.html?equipo=${id}"${id === equipoActual ? ' class="is-current" aria-current="page"' : ""}>${eq.nombre}</a></li>`
        ).join("")}</ul>`
      : "";

    return `<li class="step ${actual ? "is-current" : "is-done"}"><span class="step__dot"></span>${nombre}${sub}</li>`;
  }).join("");
}

/* Resalta el botón lateral de la sección visible */
function activarScrollSpy() {
  const links = [...document.querySelectorAll(".rightnav a[href^='#']")];
  const secciones = links.map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  if (!secciones.length) return;

  const marcar = () => {
    const limite = window.innerHeight * 0.35;
    let actual = secciones[0];
    for (const s of secciones) {
      if (s.getBoundingClientRect().top <= limite) actual = s;
    }
    // Si llegamos al final de la página, marcar la última sección
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
      actual = secciones[secciones.length - 1];
    }
    links.forEach(a => a.classList.toggle("is-active", a.getAttribute("href") === "#" + actual.id));
  };

  window.addEventListener("scroll", marcar, { passive: true });
  window.addEventListener("resize", marcar);
  marcar();
}

/* Inicialización común de las páginas internas */
function iniciarPagina({ equipo = null } = {}) {
  const sesion = Sesion.leer();
  if (!sesion) {
    window.location.replace("index.html");
    return false;
  }

  document.getElementById("s-centro").textContent = sesion.centro;
  document.getElementById("s-usuario").textContent = sesion.usuario;

  renderArbol(equipo);
  activarScrollSpy();

  document.querySelectorAll("[data-logout]").forEach(b => b.addEventListener("click", () => Sesion.cerrar()));

  const toggle = document.querySelector(".menu-toggle");
  if (toggle) {
    toggle.addEventListener("click", () => document.body.classList.toggle("nav-open"));
    document.addEventListener("click", e => {
      if (document.body.classList.contains("nav-open") &&
          !e.target.closest(".sidebar") && !e.target.closest(".menu-toggle")) {
        document.body.classList.remove("nav-open");
      }
    });
  }

  document.getElementById("anio").textContent = new Date().getFullYear();
  return true;
}

/* Inserta texto o, si está vacío, un aviso de contenido pendiente */
function textoOPendiente(el, texto, aviso) {
  if (texto && texto.trim()) {
    el.innerHTML = texto.split(/\n\s*\n/).map(p => `<p>${p.trim()}</p>`).join("");
  } else {
    el.innerHTML = `<p class="placeholder">${aviso}</p>`;
  }
}
