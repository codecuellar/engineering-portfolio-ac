/* ==========================================================================
   Portfolio — Agustin Cuellar
   JS vanilla: render de proyectos, filtros, lightbox, y microinteracciones
   (nav con scroll-spy, cursor glow, tilt de tarjetas, botones magnéticos,
   contadores animados, marquee infinito, reveal on scroll).
   ========================================================================== */

(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouch = window.matchMedia("(hover: none)").matches;

  /* ------------------------------------------------------------------
   * 1. DATA — proyectos
   * ------------------------------------------------------------------ */
  const PROJECTS = [
    {
      id: "acer-5251",
      category: "electronica",
      span: "span-3",
      title: "Acer Aspire 5251 — Batería y Cargador",
      subtitle: "La notebook se apagaba al desconectarla",
      status: "Resuelto",
      desc:
        "La notebook ingresó porque no funcionaba con batería. El diagnóstico encontró un cargador incompatible " +
        "(12V 2A en lugar de 19V 3,42A), una batería agotada y un teclado interno que escribía solo.",
      kv: [
        { k: "Diagnóstico", v: "BatteryInfoView y AIDA64: batería con 91% de desgaste, 5 a 7 minutos de autonomía." },
        { k: "Solución", v: "Cargador LiteOn 19V 65W, batería AS10D41 nueva y teclado interno deshabilitado (se usa uno USB)." },
        { k: "Resultado", v: "Desgaste 0% y autonomía estimada por el sistema de 3 h 27 min." },
      ],
      tags: ["AIDA64", "BatteryInfoView", "Fuente de alimentación", "Windows 7"],
      thumbCols: 2,
      images: [
        { src: "assets/img/acer/bateria-as10d31.jpg", alt: "Batería AS10D31 retirada de la notebook Acer", cap: "Antes — batería AS10D31 agotada" },
        { src: "assets/img/acer/cargador-liteon.jpg", alt: "Cargador LiteOn de 19V 3,42A", cap: "Después — cargador LiteOn 19V 3,42A" },
      ],
    },
    {
      id: "compaq-aio",
      category: "electronica",
      span: "span-3",
      title: "Compaq All-in-One — Recuperación y Upgrade",
      subtitle: "Pantalla negra intermitente, RAM y BIOS Legacy",
      status: "Operativa · línea en el panel",
      desc:
        "Equipo de 2011 con Intel Atom D425 que encendía sin dar video de forma intermitente. " +
        "Se desarmó por completo para ampliar la memoria, se recuperó la configuración de BIOS y se actualizó el sistema.",
      kv: [
        { k: "Memoria", v: "De 2GB a 3GB. El módulo DDR3L de 1,35V no arrancó; funcionó uno DDR3 de 1,5V." },
        { k: "BIOS", v: "Cambio de pila, Clear CMOS y corrección de fecha. Sin arranque desde USB 3.0." },
        { k: "Estado", v: "Windows 8.1 instalado. Persiste una línea vertical, atribuida al panel o su cable LVDS." },
      ],
      tags: ["BIOS Legacy", "DDR3", "Clear CMOS", "Desarmado AIO"],
      thumbCols: 2,
      images: [
        { src: "assets/img/compaq/ram-ddr3.jpg", alt: "Módulo de memoria Hynix de 2GB DDR3", cap: "Módulo DDR3 de 2GB" },
        { src: "assets/img/compaq/windows-linea.jpg", alt: "Windows 8.1 en la pantalla, con una línea vertical", cap: "Windows 8.1 y la línea del panel" },
      ],
    },
    {
      id: "fotocelda",
      category: "electronica",
      span: "span-4",
      title: "Reparación de Fotocélula Crepuscular",
      subtitle: "Circuito de iluminación exterior — falla total por agua de lluvia",
      status: "Resuelto · en servicio",
      desc:
        "Un circuito de dos luminarias exteriores, controlado por fotocélula, dejó de funcionar por completo " +
        "durante una tormenta. El diagnóstico en el techo reveló la causa: los empalmes originales de la " +
        "fotocélula estaban a la intemperie, sin ningún tipo de sellado.",
      kv: [
        { k: "Síntoma", v: "Corte total de energía en el sector de iluminación del fondo y el lateral de la vivienda." },
        { k: "Causa raíz", v: "Empalmes de cableado expuestos a la intemperie (sin protección IP), oxidados/humedecidos por la lluvia." },
        { k: "Solución", v: "Recableado completo con cajas de empalme estancas IP65, circuito derivado a un diferencial dedicado exclusivo de ese sector, y agregado de un selector manual/automático de respaldo." },
      ],
      tags: ["Instalación domiciliaria", "IP65", "Diferencial dedicado", "Selector manual/automático"],
      thumbCols: 4,
      images: [
        { src: "assets/img/fotocelda/empalme-danado-1.jpg", alt: "Empalme original dañado por la lluvia, ángulo 1", cap: "Antes — empalme expuesto (1/2)" },
        { src: "assets/img/fotocelda/empalme-danado-2.jpg", alt: "Empalme original dañado por la lluvia, primer plano", cap: "Antes — empalme expuesto (2/2)" },
        { src: "assets/img/fotocelda/caja-ip65.jpg", alt: "Caja de empalme estanca IP65 instalada", cap: "Después — caja IP65 instalada" },
        { src: "assets/img/fotocelda/selector-manual.jpg", alt: "Selector manual/automático instalado", cap: "Después — selector de respaldo" },
      ],
    },
    {
      id: "asus",
      category: "electronica",
      span: "span-4",
      featured: true,
      title: "Diagnóstico ASUS N56VB",
      subtitle: "Cuelgues de navegador por RAM insuficiente",
      status: "Diagnóstico completo · repuesto instalado",
      desc:
        "Cuelgues recurrentes del navegador en WhatsApp Web y Google Maps. Diagnóstico remoto guiado " +
        "por comandos e Historial de confiabilidad de Windows: 4GB de RAM al límite, agravado por dos " +
        "navegadores Chromium simultáneos.",
      kv: [
        { k: "Causa", v: "RAM insuficiente (4GB), <500MB libres en uso normal; Chrome + Avast Browser compitiendo por memoria." },
        { k: "Solución", v: "Desinstalación del navegador redundante y ampliación a 12GB (módulo SODIMM 8GB adicional)." },
      ],
      tags: ["Diagnóstico remoto", "PowerShell", "Ampliación de RAM"],
      thumbCols: 3,
      images: [
        { src: "assets/img/asus/error-oom.jpg", alt: "Error WerFault 0xc0000142 en pantalla", cap: "Evidencia — error por falta de memoria" },
        { src: "assets/img/asus/desinstalacion-avast.webp", alt: "Desinstalación de Avast Secure Browser", cap: "Eliminando el navegador redundante" },
        { src: "assets/img/asus/modulo-ram.png", alt: "Módulo SODIMM 8GB DDR3 comprado", cap: "Repuesto — SODIMM 8GB DDR3" },
      ],
    },
    {
      id: "tanque",
      category: "ingenieria",
      span: "span-2",
      title: "Automatización de Tanque de Agua — Fase 1",
      subtitle: "Corte automático de bomba por flotante eléctrico",
      status: "Fase 1 instalada y verificada",
      desc:
        "Tanque domiciliario elevado (500L) que se llenaba de forma manual, con riesgo de desborde. " +
        "Se diseñó e instaló un corte automático por flotante eléctrico en serie con la fase de la bomba, " +
        "documentando el proceso completo: selección de componentes, instalación y un diagnóstico " +
        "sistemático de un incidente post-instalación.",
      kv: [
        { k: "Diseño", v: "Flotante Viyilant TI (IP68, microswitch por inclinación) cortando en serie el conductor de fase — el neutro queda intacto." },
        { k: "Incidente", v: "La bomba dejó de responder días después. Descarte metódico (tomacorriente → térmica → bomba → tramos aislados) hasta aislar la falla al mecanismo del flotante." },
        { k: "Causa raíz", v: "Mala calibración de la distancia contrapeso–flotante, agravada por un dato de altura del tanque impreciso (70cm reales vs. ~100cm estimados)." },
        { k: "Solución", v: "Recalibración a las distancias mínimas de fábrica (4cm + 20cm). Corte verificado en ambos sentidos del ciclo (lleno y vacío)." },
      ],
      tags: ["Instrumentación", "Diagnóstico sistemático", "Automatización", "220V"],
      visual: "diagram-tanque",
    },
    {
      id: "netbook",
      category: "electronica",
      span: "span-4",
      featured: true,
      title: "Rescate Netbook Plan Juana Manso",
      subtitle: "SF20-GM7 — desbloqueo y migración de sistema operativo",
      status: "Operativa · entregada",
      desc:
        "Notebook del Plan Juana Manso con traba de seguridad de hardware. Desbloqueo por técnica de " +
        "puente, resolución de un fallo de teclado durante el arranque y migración de Huayra Linux a " +
        "una distribución liviana de Windows optimizada para el hardware limitado del equipo.",
      kv: [
        { k: "Hardware", v: "Intel Celeron N4020, 4GB RAM — resultado en reposo: CPU 7–13%, RAM 45%, SSD 14%." },
        { k: "Proceso", v: "Puente de desbloqueo → prioridad de arranque USB en BIOS → instalación de MiniOS Toolkit + Office." },
      ],
      tags: ["Desbloqueo de hardware", "BIOS/UEFI", "Windows liviano"],
      thumbCols: 3,
      images: [
        { src: "assets/img/netbook/pantalla-login-huayra.jpg", alt: "Pantalla de login del sistema Huayra Linux original", cap: "Sistema original — Huayra GNU/Linux" },
        { src: "assets/img/netbook/menu-grub.jpg", alt: "Menú GRUB de arranque", cap: "Ajuste de prioridad de arranque" },
        { src: "assets/img/netbook/instalacion-windows.jpg", alt: "Instalador de Windows iniciando", cap: "Instalación del nuevo sistema" },
      ],
    },
    {
      id: "joyas",
      category: "web",
      span: "span-3",
      title: "De Troya Accesorios — E-commerce",
      subtitle: "Tienda online para microemprendimiento de joyería artesanal",
      status: "Plantilla lista para producción",
      desc:
        "E-commerce liviano tipo bento grid para un microemprendimiento de joyería. Carrito lateral con " +
        "persistencia en localStorage, checkout directo por WhatsApp con mensaje pre-formateado y " +
        "estructura preparada para leer el catálogo desde una hoja de Google Sheets, sin backend propio.",
      kv: [
        { k: "Stack", v: "HTML5 + CSS3 (Tailwind) + JavaScript vanilla, sin frameworks de build." },
        { k: "Features", v: "Carrito persistente, checkout por WhatsApp, skeleton loaders, modal de producto." },
      ],
      tags: ["E-commerce", "localStorage", "WhatsApp API", "Google Sheets"],
      thumbCols: 4,
      visual: "ecommerce-home",
      images: [
        { src: "assets/img/joyas/de-troya-home.png", alt: "Home del e-commerce De Troya Accesorios con hero, categorías y carrito", cap: "Home del e-commerce — De Troya Accesorios" },
        { src: "assets/img/joyas/anillo.jpg", alt: "Fotografía de producto: anillo", cap: "Catálogo — anillos" },
        { src: "assets/img/joyas/collar.jpg", alt: "Fotografía de producto: collar", cap: "Catálogo — collares" },
        { src: "assets/img/joyas/aritos.jpg", alt: "Fotografía de producto: aritos", cap: "Catálogo — aritos" },
      ],
    },
    {
      id: "novios",
      category: "web",
      span: "span-3",
      title: "Landing Page de Evento — Invitación Digital",
      subtitle: "Página a medida para boda, con RSVP y música ambiente",
      status: "Entregada al cliente",
      desc:
        "Invitación digital personalizada para una boda: cronograma del evento, ubicación, música de " +
        "fondo y confirmación de asistencia. Iterada en varias versiones hasta cerrar el diseño final " +
        "junto con los novios. Por privacidad de los clientes no se muestran fotos personales aquí.",
      kv: [
        { k: "Alcance", v: "Maquetación a medida, RSVP, reproductor de audio embebido, diseño mobile-first." },
        { k: "Proceso", v: "Ciclo iterativo de versiones (v1.0 → v1.6) hasta la aprobación del cliente." },
      ],
      tags: ["Landing a medida", "UX a medida", "Cliente real"],
      visual: "mockup-novios",
    },
    {
      id: "herramientas",
      category: "web",
      span: "span-6",
      title: "Herramientas Web de Cálculo",
      subtitle: "Utilidades JavaScript de un solo archivo, sin dependencias",
      status: "En uso",
      desc:
        "Mini-herramientas web para cálculos rápidos del día a día del taller: conversión de unidades de " +
        "área y multiplicación de medidas para presupuestar materiales, pensadas para abrir y usar al " +
        "instante, sin instalación ni conexión a servidor.",
      kv: [],
      tags: ["JavaScript vanilla", "Sin dependencias", "Offline-first"],
      visual: "code-tools",
    },
    {
      id: "tags-app",
      category: "ingenieria",
      span: "span-4",
      title: "Tags App — Estandarización de Instrumentación",
      subtitle: "Aplicación de escritorio para normalizar tags industriales y preparar datos para control",
      status: "En evolución · empaquetada",
      desc:
        "Aplicación Python/Tkinter para registrar, validar y exportar tags de instrumentación del Ingenio La Florida. " +
        "Convierte nomenclatura técnica en información accionable: propone números libres, traduce tags a lenguaje humano " +
        "y ayuda a completar la estructura de un lazo ISA-5.1.",
      kv: [
        { k: "Producto", v: "Flujo en 5 pasos, base SQLite persistente, selección múltiple y exportación Excel." },
        { k: "Ingeniería", v: "Reglas ISA-5.1, visualización Sensor → Controlador → Actuador y compatibilidad Tag_Studio5000." },
        { k: "Entrega", v: "Repositorio Git selectivo, documentación de mantenimiento y ejecutable Windows con PyInstaller." },
      ],
      tags: ["Python", "Tkinter", "SQLite", "ISA-5.1", "NetworkX", "Excel"],
      thumbCols: 2,
      images: [
        { src: "assets/img/tags-app/logo-header.png", alt: "Identidad visual de Tags App", cap: "Tags App — herramienta de instrumentación" },
        { src: "assets/img/tags-app/logo-balcanes.png", alt: "Marca del proyecto Los Balcanes", cap: "Proyecto desarrollado en Los Balcanes" },
      ],
    },
    {
      id: "atv900",
      category: "ingenieria",
      span: "span-2",
      title: "Integración ATV900 / CCM Trapiche",
      subtitle: "Investigación aplicada sobre redes industriales, variadores y SCADA",
      status: "Bitácora técnica · en investigación",
      desc:
        "Documentación de campo sobre la integración de tres variadores Schneider ATV900 con un PLC Allen-Bradley ControlLogix: " +
        "EtherNet/IP, EDS, CiA402, palabras CMD/ETA, asignación de IPs, pruebas de ping y arquitectura SCADA redundante.",
      kv: [
        { k: "Red", v: "192.168.117.x · VLAN de variadores · prueba físico → enlace → IP → aplicación." },
        { k: "Control", v: "Secuencia hacia Operation Enabled y lectura de velocidad (SPD) y corriente (LCR)." },
      ],
      tags: ["ControlLogix", "EtherNet/IP", "ATV900", "SCADA", "Redundancia"],
      visual: "industrial-flow",
    },
  ];

  const SPECIAL_VISUALS = {
    "diagram-tanque": `
      <div class="diagram-box">
        <svg viewBox="0 0 460 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema del corte automático de la bomba por flotante eléctrico">
          <rect x="30" y="20" width="120" height="150" rx="8" fill="none" stroke="#6ee7a0" stroke-width="2"/>
          <rect x="34" y="70" width="112" height="96" fill="#6ee7a0" fill-opacity="0.12"/>
          <text x="90" y="14" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#9aa7ba">Tanque 500L</text>
          <text x="90" y="196" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="#647087">altura real: 70cm</text>

          <circle cx="90" cy="95" r="9" fill="#ffb454"/>
          <line x1="90" y1="86" x2="90" y2="40" stroke="#ffb454" stroke-width="2" stroke-dasharray="3 3"/>
          <rect x="78" y="26" width="24" height="14" rx="3" fill="#ffb454" fill-opacity="0.25" stroke="#ffb454"/>
          <text x="110" y="36" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#ffb454">contrapeso</text>
          <text x="104" y="99" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#ffb454">flotante</text>

          <path d="M150 30 H 230" stroke="#4fd8e8" stroke-width="2" fill="none"/>
          <text x="190" y="22" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="#4fd8e8">corte en serie (fase)</text>

          <circle cx="270" cy="30" r="20" fill="none" stroke="#4fd8e8" stroke-width="2"/>
          <text x="270" y="35" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" fill="#4fd8e8">M</text>
          <text x="270" y="62" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#9aa7ba">bomba 500W</text>

          <path d="M290 30 H 340" stroke="#647087" stroke-width="2" fill="none"/>
          <rect x="340" y="16" width="34" height="28" rx="4" fill="none" stroke="#647087" stroke-width="1.5"/>
          <text x="357" y="60" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="#647087">220V</text>

          <g font-family="Inter, sans-serif" font-size="10.5" fill="#9aa7ba">
            <text x="30" y="220">① Selección técnica del flotante (IP68, corte por inclinación)</text>
            <text x="30" y="238">② Conexión en serie sobre la fase — neutro intacto</text>
          </g>
          <g font-family="Inter, sans-serif" font-size="10.5" fill="#9aa7ba">
            <text x="250" y="220">③ Incidente: bomba no arrancaba → descarte metódico</text>
            <text x="250" y="238">④ Causa: calibración del contrapeso → recalibrado y verificado</text>
          </g>
        </svg>
      </div>`,
    "mockup-novios": `
      <div class="mockup-visual">
        <div class="mock-chrome"><span></span><span></span><span></span></div>
        <div class="mock-heart">
          ♥
          <small>invitación digital · RSVP · música</small>
        </div>
      </div>`,
    "code-tools": `
      <pre class="code-visual"><code><span class="c-com">// multiplicar mm y mostrar en cm²</span>
<span class="c-kw">function</span> <span class="c-fn">mm2ToCm2</span>(largoMm, anchoMm) {
  <span class="c-kw">const</span> areaMm2 = largoMm * anchoMm;
  <span class="c-kw">return</span> (areaMm2 / <span class="c-str">100</span>).toFixed(<span class="c-str">2</span>); <span class="c-com">// 1cm² = 100mm²</span>
}

<span class="c-com">// calculadora de área — múltiples unidades</span>
<span class="c-kw">const</span> unidades = [<span class="c-str">"mm"</span>, <span class="c-str">"cm"</span>, <span class="c-str">"m"</span>, <span class="c-str">"in"</span>];</code></pre>`,
    "ecommerce-home": `
      <div class="ecommerce-visual">
        <button class="thumb ecommerce-hero-thumb" type="button" data-project="joyas" data-index="0" aria-label="Ampliar imagen: Home del e-commerce — De Troya Accesorios">
          <img src="assets/img/joyas/de-troya-home.png" alt="Home del e-commerce De Troya Accesorios con hero, categorías y carrito" />
          <span class="thumb-cap">Home del e-commerce — De Troya Accesorios</span>
        </button>
      </div>`,
    "industrial-flow": `
      <div class="industrial-visual" role="img" aria-label="Flujo de integración industrial desde la red hasta el control">
        <div class="industrial-node"><b>192.168.117.x</b><small>red VDF</small></div>
        <span class="industrial-arrow">→</span>
        <div class="industrial-node is-accent"><b>ATV900</b><small>CMD · ETA</small></div>
        <span class="industrial-arrow">→</span>
        <div class="industrial-node is-green"><b>SCADA</b><small>datos + respaldo</small></div>
      </div>`,
  };

  /* ------------------------------------------------------------------
   * 2. Render de tarjetas
   * ------------------------------------------------------------------ */
  const grid = document.getElementById("bentoGrid");
  const catLabels = { web: "Web & Software", electronica: "Electrónica & Reparación", ingenieria: "Ingeniería & Sistemas" };

  function kvHtml(kv) {
    if (!kv || !kv.length) return "";
    return `<ul class="kv-list">${kv
      .map((item) => `<li><span class="k">${item.k}</span><span>${item.v}</span></li>`)
      .join("")}</ul>`;
  }

  function tagsHtml(tags) {
    if (!tags || !tags.length) return "";
    return `<div class="tag-row">${tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>`;
  }

  function thumbsHtml(project) {
    if (!project.images || !project.images.length) return "";
    const cols = project.thumbCols === 4 ? "cols-4" : project.thumbCols === 2 ? "cols-2" : "";
    return `<div class="thumb-row ${cols}">
      ${project.images
        .map(
          (img, i) => `
        <button class="thumb" type="button" data-project="${project.id}" data-index="${i}" aria-label="Ampliar imagen: ${img.cap}">
          <img src="${img.src}" alt="${img.alt}" loading="lazy" />
          <span class="thumb-cap">${img.cap}</span>
        </button>`
        )
        .join("")}
    </div>`;
  }

  function cardHtml(project) {
    const visual = project.visual ? SPECIAL_VISUALS[project.visual] || "" : thumbsHtml(project);
    return `
    <article class="card ${project.span}${project.featured ? " featured" : ""} reveal" data-category="${project.category}">
      <div class="card-top">
        <span class="card-cat cat-${project.category}">${catLabels[project.category]}</span>
        <span class="card-status">${project.status}</span>
      </div>
      <h3>${project.title}</h3>
      <p class="subtitle">${project.subtitle}</p>
      <p class="desc">${project.desc}</p>
      ${kvHtml(project.kv)}
      ${tagsHtml(project.tags)}
      ${visual}
    </article>`;
  }

  function renderGrid() {
    grid.innerHTML = PROJECTS.map(cardHtml).join("");
  }

  function updateCounts() {
    const counts = { todos: PROJECTS.length, web: 0, electronica: 0, ingenieria: 0 };
    PROJECTS.forEach((p) => counts[p.category]++);
    document.querySelectorAll("[data-count-for]").forEach((el) => {
      const key = el.getAttribute("data-count-for");
      el.textContent = counts[key] || 0;
    });
  }

  renderGrid();
  updateCounts();

  /* ------------------------------------------------------------------
   * 3. Filtros
   * ------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.getAttribute("data-filter");
      grid.querySelectorAll(".card").forEach((card) => {
        const match = filter === "todos" || card.getAttribute("data-category") === filter;
        card.classList.toggle("hidden", !match);
      });
    });
  });

  /* ------------------------------------------------------------------
   * 4. Lightbox
   * ------------------------------------------------------------------ */
  const lightbox = document.getElementById("lightbox");
  const lbImage = document.getElementById("lbImage");
  const lbCaption = document.getElementById("lbCaption");
  const lbClose = document.getElementById("lbClose");
  const lbPrev = document.getElementById("lbPrev");
  const lbNext = document.getElementById("lbNext");

  let currentProject = null;
  let currentIndex = 0;

  function openLightbox(projectId, index) {
    currentProject = PROJECTS.find((p) => p.id === projectId);
    if (!currentProject || !currentProject.images) return;
    currentIndex = index;
    renderLightbox();
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }

  function renderLightbox() {
    const img = currentProject.images[currentIndex];
    lbImage.src = img.src;
    lbImage.alt = img.alt;
    lbCaption.textContent = `${currentProject.title} — ${img.cap} (${currentIndex + 1}/${currentProject.images.length})`;
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }

  function stepLightbox(delta) {
    if (!currentProject) return;
    const n = currentProject.images.length;
    currentIndex = (currentIndex + delta + n) % n;
    renderLightbox();
  }

  grid.addEventListener("click", (e) => {
    const btn = e.target.closest(".thumb");
    if (!btn) return;
    openLightbox(btn.getAttribute("data-project"), parseInt(btn.getAttribute("data-index"), 10));
  });

  lbClose.addEventListener("click", closeLightbox);
  lbPrev.addEventListener("click", () => stepLightbox(-1));
  lbNext.addEventListener("click", () => stepLightbox(1));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });

  /* ------------------------------------------------------------------
   * 5. Header: shrink on scroll + nav pill scroll-spy con indicador
   * ------------------------------------------------------------------ */
  const header = document.getElementById("siteHeader");
  const navPill = document.getElementById("navPill");
  const navIndicator = document.getElementById("navIndicator");
  const navLinks = navPill ? Array.from(navPill.querySelectorAll("a[data-section]")) : [];
  const sections = navLinks
    .map((a) => document.getElementById(a.getAttribute("data-section")))
    .filter(Boolean);

  function onScrollHeader() {
    header.classList.toggle("scrolled", window.scrollY > 40);
  }
  window.addEventListener("scroll", onScrollHeader, { passive: true });
  onScrollHeader();

  function moveIndicatorTo(link) {
    if (!link || !navIndicator) return;
    navIndicator.style.width = link.offsetWidth + "px";
    navIndicator.style.transform = `translateX(${link.offsetLeft - 4}px)`;
  }

  function setActiveLink(id) {
    let target = navLinks.find((a) => a.getAttribute("data-section") === id);
    if (!target) return;
    navLinks.forEach((a) => a.classList.remove("active"));
    target.classList.add("active");
    moveIndicatorTo(target);
  }

  if (navLinks.length) {
    // posición inicial (sincrónica: el nav ya está en el DOM al correr este script).
    moveIndicatorTo(navLinks[0]);
    // Reintentos por si las fuentes web todavía no cargaron y corren el ancho real.
    window.requestAnimationFrame(() => moveIndicatorTo(navPill.querySelector("a.active") || navLinks[0]));
    window.addEventListener("load", () => moveIndicatorTo(navPill.querySelector("a.active") || navLinks[0]));
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => moveIndicatorTo(navPill.querySelector("a.active") || navLinks[0]));
    }

    if ("IntersectionObserver" in window && sections.length) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveLink(entry.target.id);
          });
        },
        { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
      );
      sections.forEach((s) => spy.observe(s));
    }

    window.addEventListener("resize", () => {
      const active = navPill.querySelector("a.active");
      moveIndicatorTo(active);
    });
  }

  /* ------------------------------------------------------------------
   * 6. Nav móvil
   * ------------------------------------------------------------------ */
  const navToggle = document.getElementById("navToggle");
  const navMenuPanel = document.getElementById("navMenuPanel");
  if (navToggle && navMenuPanel) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenuPanel.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.textContent = isOpen ? "✕" : "☰";
    });
    navMenuPanel.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        navMenuPanel.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.textContent = "☰";
      })
    );
  }

  /* ------------------------------------------------------------------
   * 7. Cursor glow (solo desktop)
   * ------------------------------------------------------------------ */
  const cursorGlow = document.getElementById("cursorGlow");
  if (cursorGlow && !isTouch && !prefersReducedMotion) {
    let gx = window.innerWidth / 2;
    let gy = window.innerHeight / 2;
    let cx = gx;
    let cy = gy;

    window.addEventListener(
      "pointermove",
      (e) => {
        gx = e.clientX;
        gy = e.clientY;
        cursorGlow.classList.add("active");
      },
      { passive: true }
    );
    document.addEventListener("mouseleave", () => cursorGlow.classList.remove("active"));

    function raf() {
      cx += (gx - cx) * 0.14;
      cy += (gy - cy) * 0.14;
      cursorGlow.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }

  /* ------------------------------------------------------------------
   * 8. Botones magnéticos
   * ------------------------------------------------------------------ */
  if (!isTouch && !prefersReducedMotion) {
    document.querySelectorAll(".magnetic").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const r = btn.getBoundingClientRect();
        const relX = e.clientX - r.left - r.width / 2;
        const relY = e.clientY - r.top - r.height / 2;
        btn.style.transform = `translate(${relX * 0.18}px, ${relY * 0.32}px)`;
        const txt = btn.querySelector(".btn-txt, .btn-ico");
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "";
      });
    });
  }

  /* ------------------------------------------------------------------
   * 9. Tilt 3D + glow-follow en tarjetas (.card, .glass-card)
   * ------------------------------------------------------------------ */
  if (!isTouch && !prefersReducedMotion) {
    document.addEventListener("mousemove", (e) => {
      const el = e.target.closest(".card");
      if (!el) return;
      const r = el.getBoundingClientRect();
      const px = ((e.clientX - r.left) / r.width) * 100;
      const py = ((e.clientY - r.top) / r.height) * 100;
      el.style.setProperty("--mx", px + "%");
      el.style.setProperty("--my", py + "%");
      const rotX = ((py - 50) / 50) * -3.5;
      const rotY = ((px - 50) / 50) * 3.5;
      el.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px)`;
    }, { passive: true });

    document.addEventListener("mouseover", (e) => {
      const el = e.target.closest(".card");
      if (el) el.style.transition = "none";
    });

    grid.addEventListener("mouseleave", resetTilt, true);
    document.addEventListener(
      "mouseout",
      (e) => {
        const el = e.target.closest(".card");
        if (el && !el.contains(e.relatedTarget)) {
          el.style.transition = "transform 0.5s var(--ease), box-shadow 0.35s var(--ease), border-color 0.35s ease";
          el.style.transform = "";
        }
      },
      true
    );
    function resetTilt(e) {
      const el = e.target.closest && e.target.closest(".card");
      if (el) el.style.transform = "";
    }
  }

  /* ------------------------------------------------------------------
   * 10. Contadores animados (data-count)
   * ------------------------------------------------------------------ */
  function animateCount(el) {
    const target = parseFloat(el.getAttribute("data-count"));
    const suffix = el.getAttribute("data-suffix") || "";
    if (isNaN(target)) return;
    if (prefersReducedMotion) {
      el.textContent = target + suffix;
      return;
    }
    // Fallback inmediato: si requestAnimationFrame no llega a correr (pestaña
    // en segundo plano, sin foco, etc.) el número igual queda correcto.
    el.textContent = target + suffix;
    const duration = 1400;
    const start = performance.now();
    function tick(now) {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  const countEls = document.querySelectorAll("[data-count]");
  if ("IntersectionObserver" in window) {
    const countIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            countIO.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    countEls.forEach((el) => countIO.observe(el));
  } else {
    countEls.forEach(animateCount);
  }

  /* ------------------------------------------------------------------
   * 11. Marquee infinito (duplica el contenido para el loop)
   * ------------------------------------------------------------------ */
  const marqueeTrack = document.getElementById("marqueeTrack");
  if (marqueeTrack) {
    marqueeTrack.innerHTML += marqueeTrack.innerHTML;
  }

  /* ------------------------------------------------------------------
   * 12. Reveal on scroll (incluye stagger)
   * ------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll(".reveal, .reveal-stagger, .card");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => {
      el.classList.add("reveal");
      io.observe(el);
    });
  } else {
    revealEls.forEach((el) => el.classList.add("in-view"));
  }

  /* ------------------------------------------------------------------
   * 13. Año en footer
   * ------------------------------------------------------------------ */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
