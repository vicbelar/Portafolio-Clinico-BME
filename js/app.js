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
  /* Perfil: "biomedica" (versión completa) o "clinico" (médicos, enfermería y staff) */
  perfil() {
    const s = this.leer();
    return s && s.perfil === "clinico" ? "clinico" : "biomedica";
  },
  cambiarPerfil(perfil) {
    const s = this.leer();
    if (s) this.guardar({ ...s, perfil });
  },
  cerrar() {
    try { sessionStorage.removeItem(this.KEY); } catch (e) { /* sin almacenamiento */ }
    window.location.href = "index.html";
  }
};

/* Seguimiento (línea de pasos) del menú izquierdo.
   La lista de equipos solo aparece cuando ya se eligió una tecnología. */
function renderArbol(equipoActual, vista = "biomedica") {
  const cont = document.getElementById("tree");
  if (!cont) return;
  const inicio = vista === "clinico" ? "clinico.html" : "contingencia.html";

  // estado: "done" (recorrido), "current" (donde estoy), "next" (siguiente opción)
  const pasos = [
    { nombre: "Área", estado: "done" },
    { nombre: "UCI", estado: "done" },
    { nombre: "Contingencia", estado: "done" },
    { nombre: "Falla en el sistema HVAC", href: inicio, estado: equipoActual ? "done" : "current" },
    { nombre: "Tecnología", href: vista === "clinico" ? "clinico.html#equipos" : "contingencia.html#tecnologias", estado: equipoActual ? "current" : "next" }
  ];

  cont.innerHTML = pasos.map(p => {
    const esPaginaActual = p.estado === "current" && !equipoActual;
    const nombre = p.href && !esPaginaActual
      ? `<a class="step__name" href="${p.href}">${p.nombre}</a>`
      : `<span class="step__name"${esPaginaActual ? ' aria-current="page"' : ""}>${p.nombre}</span>`;

    // La lista de equipos solo aparece cuando ya se eligió una tecnología
    const sub = p.nombre === "Tecnología" && equipoActual
      ? (() => {
          const link = id => `<li><a href="tecnologia.html?equipo=${id}"${id === equipoActual ? ' class="is-current" aria-current="page"' : ""}>${EQUIPOS[id].nombre}</a></li>`;
          const otras = Object.keys(EQUIPOS).filter(id => !SELECCIONADAS.includes(id));
          return `<ul class="step__sub">
            <li class="step__group">Seleccionadas</li>${SELECCIONADAS.map(link).join("")}
            <li class="step__group">Otras del área</li>${otras.map(link).join("")}
          </ul>`;
        })()
      : "";

    return `<li class="step is-${p.estado}"><span class="step__dot"></span>${nombre}${sub}</li>`;
  }).join("");
}

/* Resalta la pestaña de la sección visible */
function activarScrollSpy() {
  const todos = [...document.querySelectorAll(".tabs a[href^='#']")];
  if (!todos.length) return;

  const marcar = () => {
    // Se recalcula cada vez: algunas secciones se muestran u ocultan según el equipo
    const links = todos.filter(a => !a.hidden);
    const secciones = links.map(a => document.querySelector(a.getAttribute("href"))).filter(s => s && !s.hidden);
    if (!secciones.length) return;
    const limite = window.innerHeight * 0.35;
    let actual = secciones[0];
    for (const s of secciones) {
      if (s.getBoundingClientRect().top <= limite) actual = s;
    }
    // Si llegamos al final de la página, marcar la última sección
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
      actual = secciones[secciones.length - 1];
    }
    links.forEach(a => {
      const activo = a.getAttribute("href") === "#" + actual.id;
      a.classList.toggle("is-active", activo);
      if (activo) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current");
    });

    // En celular las pestañas se desplazan de lado: mantener visible la activa
    const activa = links.find(a => a.classList.contains("is-active"));
    const fila = activa && activa.parentElement;
    if (fila && fila.scrollWidth > fila.clientWidth) {
      const izq = activa.offsetLeft, der = izq + activa.offsetWidth;
      if (izq < fila.scrollLeft || der > fila.scrollLeft + fila.clientWidth) {
        fila.scrollLeft = izq - (fila.clientWidth - activa.offsetWidth) / 2;
      }
    }
  };

  window.addEventListener("scroll", marcar, { passive: true });
  window.addEventListener("resize", marcar);
  window.addEventListener("load", marcar);
  requestAnimationFrame(marcar); // después de que la página termine de cargar su contenido
}

/* Botón "Contingencia activa / inactiva": cambia con cada clic y se recuerda entre páginas */
function activarEstadoContingencia() {
  const btn = document.getElementById("estado-contingencia");
  if (!btn) return;
  const KEY = "bme-contingencia";

  const pintar = activa => {
    btn.textContent = activa ? "Contingencia activa" : "Contingencia inactiva";
    btn.classList.toggle("badge--alert", activa);
    btn.classList.toggle("badge--ok", !activa);
    btn.setAttribute("aria-pressed", String(activa));
  };

  let activa = true;
  try { activa = sessionStorage.getItem(KEY) !== "inactiva"; } catch (e) { /* sin almacenamiento */ }
  pintar(activa);

  btn.addEventListener("click", () => {
    activa = !activa;
    pintar(activa);
    try { sessionStorage.setItem(KEY, activa ? "activa" : "inactiva"); } catch (e) { /* sin almacenamiento */ }
  });
}

/* Menú lateral: oculto por defecto, se abre al pasar el cursor por el borde izquierdo.
   El botón "Fijar menú" lo deja abierto (se recuerda en este navegador). */
function activarMenuOcultable() {
  const sidebar = document.querySelector(".sidebar");
  const foot = document.querySelector(".sidebar__foot");
  if (!sidebar || !foot) return;

  const handle = document.createElement("div");
  handle.className = "sidebar__handle";
  handle.setAttribute("aria-hidden", "true");
  handle.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>';
  sidebar.appendChild(handle);

  const KEY = "bme-menu-fijo";
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "pin-btn";
  foot.prepend(btn);

  const pintar = fijo => {
    document.body.classList.toggle("sidebar-pinned", fijo);
    btn.setAttribute("aria-pressed", String(fijo));
    btn.innerHTML = (fijo
      ? '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>Ocultar menú'
      : '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 17v5"/><path d="M9 10.8V5h6v5.8l2 3.2H7z"/><path d="M8 2h8"/></svg>Fijar menú');
  };

  let fijo = false;
  try { fijo = localStorage.getItem(KEY) === "1"; } catch (e) { /* sin almacenamiento */ }
  pintar(fijo);

  btn.addEventListener("click", () => {
    fijo = !fijo;
    pintar(fijo);
    try { localStorage.setItem(KEY, fijo ? "1" : "0"); } catch (e) { /* sin almacenamiento */ }
    if (!fijo) btn.blur(); // para que se esconda al sacar el cursor
  });
}

/* Flecha junto al título de cada sección: al hacer clic muestra
   en qué etapas se basa. Se usa con <h2 data-etapas="Etapas 1 y 2">Título</h2> */
function activarEtapas() {
  document.querySelectorAll("h2[data-etapas]").forEach(h2 => {
    if (h2.querySelector(".etapas-btn")) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "etapas-btn";
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-label", "Ver en qué etapas se basa esta sección");
    btn.innerHTML = '<svg viewBox="0 0 26 18" aria-hidden="true"><path d="M0 0h16l10 9-10 9H0l10-9z"/></svg>';

    const label = document.createElement("span");
    label.className = "etapas-label";
    label.textContent = h2.dataset.etapas;

    btn.addEventListener("click", () => {
      const abierto = h2.classList.toggle("etapas-open");
      btn.setAttribute("aria-expanded", String(abierto));
    });
    h2.append(btn, label);
  });
}

/* Selector de vista arriba del título: Ingeniería biomédica / Personal clínico */
function activarSelectorVista(vista) {
  const hero = document.querySelector(".hero__inner");
  if (!hero) return;
  const nav = document.createElement("nav");
  nav.className = "view-switch";
  nav.setAttribute("aria-label", "Cambiar de versión");
  const opciones = [
    { perfil: "biomedica", href: "contingencia.html", texto: "Ingeniería biomédica" },
    { perfil: "clinico", href: "clinico.html", texto: "Personal clínico" }
  ];
  nav.innerHTML = '<span class="view-switch__label">Versión:</span>' + opciones.map(o =>
    `<a href="${o.href}" data-perfil="${o.perfil}"${o.perfil === vista ? ' class="is-active" aria-current="page"' : ""}>${o.texto}</a>`
  ).join("");
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => Sesion.cambiarPerfil(a.dataset.perfil)));
  hero.prepend(nav);
}

/* Barra superior: flecha para regresar al punto anterior y botón para salir */
function activarBarraSuperior(vista) {
  const topbar = document.querySelector(".topbar");
  if (!topbar || topbar.querySelector(".back-btn")) return;
  const inicio = vista === "clinico" ? "clinico.html" : "contingencia.html";

  const back = document.createElement("button");
  back.type = "button";
  back.className = "back-btn";
  back.setAttribute("aria-label", "Regresar");
  back.title = "Regresar";
  back.innerHTML = '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 18l-6-6 6-6"/></svg><span>Regresar</span>';
  back.addEventListener("click", () => {
    // Regresa al punto anterior (sección o página); si no hay historial del sitio, va al inicio de su versión
    const vieneDelSitio = document.referrer && new URL(document.referrer).origin === location.origin;
    if (history.length > 1 && (vieneDelSitio || location.hash)) history.back();
    else location.href = inicio;
  });

  const salir = document.createElement("button");
  salir.type = "button";
  salir.className = "exit-btn";
  salir.title = "Salir y volver a iniciar sesión";
  salir.innerHTML = '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg><span>Salir</span>';
  salir.addEventListener("click", () => Sesion.cerrar());

  const session = topbar.querySelector(".topbar__session");
  topbar.insertBefore(back, session);
  const derecha = document.createElement("div");
  derecha.className = "topbar__right";
  const badge = topbar.querySelector("#estado-contingencia");
  if (badge) derecha.append(badge);
  derecha.append(salir);
  topbar.append(derecha);
}

/* Inicialización común de las páginas internas */
function iniciarPagina({ equipo = null, vista = "biomedica" } = {}) {
  const sesion = Sesion.leer();
  if (!sesion) {
    window.location.replace("index.html");
    return false;
  }

  document.getElementById("s-centro").textContent = sesion.centro;

  renderArbol(equipo, vista);
  activarSelectorVista(vista);
  activarBarraSuperior(vista);
  activarEstadoContingencia();
  activarMenuOcultable();
  activarEtapas();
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
