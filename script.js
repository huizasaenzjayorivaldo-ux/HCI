document.addEventListener("DOMContentLoaded", () => {
  /* ========================================================================
     1. RELOJ EN VIVO DEL BOLETÍN (DEMO)
     ======================================================================== */
  const clockEl = document.getElementById("clock-display");
  function refreshClock() {
    if (!clockEl) return;
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    clockEl.textContent = `${hh}:${mm} (Hora local · Demo)`;
  }
  refreshClock();
  setInterval(refreshClock, 30000);

  /* ========================================================================
     2. NAVEGACIÓN ENTRE SECCIONES Y MENÚ RESPONSIVO
     ======================================================================== */
  const navBtns = document.querySelectorAll(".nav-btn");
  const views = document.querySelectorAll(".view-panel");
  const mobileToggle = document.getElementById("mobile-toggle");
  const mainNav = document.getElementById("main-nav");
  const jumpBtns = document.querySelectorAll("[data-jump], .brand[data-section]");

  function openSection(sectionId) {
    views.forEach((panel) => {
      panel.classList.toggle("active", panel.id === sectionId);
    });

    navBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.section === sectionId);
    });

    mainNav.classList.remove("open");
    mobileToggle.setAttribute("aria-expanded", "false");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  navBtns.forEach((btn) => {
    btn.addEventListener("click", () => openSection(btn.dataset.section));
  });

  jumpBtns.forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      const target = el.dataset.jump || el.dataset.section;
      if (target) openSection(target);
    });
  });

  mobileToggle.addEventListener("click", () => {
    const expanded = mainNav.classList.toggle("open");
    mobileToggle.setAttribute("aria-expanded", String(expanded));
  });

  /* ========================================================================
     3. RESPALDO VISUAL SVG PARA IMÁGENES (SI FALLA CARGA EXTERNA)
     ======================================================================== */
  const fallbackDataUri = {
    river:
      "data:image/svg+xml;charset=UTF-8," +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="400" viewBox="0 0 800 400"><rect width="800" height="400" fill="#0c2d4e"/><path d="M0 240 Q 200 180 400 240 T 800 220 L 800 400 L 0 400 Z" fill="#0f4c81"/><path d="M0 275 Q 220 225 440 275 T 800 255 L 800 400 L 0 400 Z" fill="#38bdf8" opacity="0.45"/><text x="40" y="65" fill="#e0f2fe" font-family="Arial,sans-serif" font-size="24" font-weight="bold">INUNDAALERTA · Monitoreo de Cauce (Demo)</text><text x="40" y="100" fill="#bae6fd" font-family="Arial,sans-serif" font-size="16">Referencia visual de vigilancia hidrológica en el Perú</text></svg>`
      ),
    shelter:
      "data:image/svg+xml;charset=UTF-8," +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="400" viewBox="0 0 800 400"><rect width="800" height="400" fill="#14532d"/><polygon points="220,250 320,160 420,250" fill="#dcfce7"/><rect x="245" y="250" width="150" height="65" fill="#bbf7d0"/><polygon points="460,250 550,175 640,250" fill="#86efac"/><rect x="480" y="250" width="140" height="65" fill="#4ade80"/><text x="40" y="65" fill="#dcfce7" font-family="Arial,sans-serif" font-size="24" font-weight="bold">INUNDAALERTA · Zona de Refugio Temporal (Demo)</text><text x="40" y="100" fill="#bbf7d0" font-family="Arial,sans-serif" font-size="16">Espacio seguro de acogida y asistencia básica</text></svg>`
      )
  };

  document.querySelectorAll("img[data-fallback]").forEach((img) => {
    img.addEventListener("error", () => {
      const key = img.dataset.fallback;
      if (fallbackDataUri[key]) {
        img.src = fallbackDataUri[key];
      }
    });
  });

  /* ========================================================================
     4. MAPA CON GOOGLE MAPS REAL Y ZONAS DEMOSTRATIVAS DEL PERÚ
     ======================================================================== */
  const peruZones = {
    rimac: {
      title: "Río Rímac – Tramo Centro / Chosica (Demo)",
      badgeText: "Zona de Riesgo Alto",
      badgeClass: "badge-danger",
      desc: "Escenario demostrativo sobre la cuenca del río Rímac ante lluvias intensas en la sierra central, donde se vigilan incrementos de caudal, márgenes estrechas y activación de quebradas.",
      type: "Riesgo de Desborde",
      safe: "Cotas altas y locales comunales",
      incident: "Aumento de caudal y turbidez; vigilancia preventiva en ribera y accesos viales.",
      query: "Rio Rimac Chosica Lima Peru"
    },
    lima_sur: {
      title: "Lima Sur – Villa El Salvador / Zonas Altas (Demo)",
      badgeText: "Zona Segura Referencial",
      badgeClass: "badge-success",
      desc: "Sector demostrativo en Lima Sur con áreas elevadas y corredores de referencia alejados de cauces fluviales mayores, útil para puntos de encuentro y evacuación.",
      type: "Zona Segura / Elevada",
      safe: "Complejos y zonas altas habilitadas",
      incident: "Sin desborde fluvial reportado; monitoreo preventivo de acumulación pluvial local.",
      query: "Villa El Salvador Lima Peru"
    },
    piura: {
      title: "Valle del Río Piura – Bajo Piura (Demo)",
      badgeText: "Incidencia / Riesgo Alto",
      badgeClass: "badge-danger",
      desc: "Escenario demostrativo inspirado en zonas históricamente sensibles de la costa norte peruana ante eventos de lluvias intensas y crecidas estacionales del río Piura.",
      type: "Zona de Riesgo y Vigilancia",
      safe: "Albergues y zonas altas señalizadas",
      incident: "Monitoreo de niveles de agua y puntos de drenaje en sectores bajos.",
      query: "Rio Piura Piura Peru"
    },
    chillon: {
      title: "Río Chillón – Lima Norte (Demo)",
      badgeText: "Incidencia Activa",
      badgeClass: "badge-warning",
      desc: "Sector demostrativo en la cuenca del río Chillón con vigilancia ante crecidas y posible estrechamiento de cauce o acumulación de agua en vías cercanas.",
      type: "Incidencia / Monitoreo",
      safe: "Vías altas y centros de acopio",
      incident: "Acumulación pluvial moderada y revisión de puntos críticos en ribera.",
      query: "Rio Chillon Lima Peru"
    }
  };

  const zoneChips = document.querySelectorAll(".zone-chip");
  const gmapFrame = document.getElementById("google-map-frame");
  const mapZoneTitle = document.getElementById("map-zone-title");
  const mapZoneBadge = document.getElementById("map-zone-badge");
  const mapZoneDesc = document.getElementById("map-zone-desc");
  const mapZoneType = document.getElementById("map-zone-type");
  const mapZoneSafe = document.getElementById("map-zone-safe");
  const mapZoneIncident = document.getElementById("map-zone-incident");
  const mapExternalLink = document.getElementById("map-external-link");

  function updateZone(zoneKey) {
    const zone = peruZones[zoneKey];
    if (!zone) return;

    zoneChips.forEach((chip) => {
      chip.classList.toggle("active", chip.dataset.zone === zoneKey);
    });

    const encodedQuery = encodeURIComponent(zone.query);
    gmapFrame.src = `https://maps.google.com/maps?q=${encodedQuery}&t=m&z=13&ie=UTF8&iwloc=&output=embed`;
    mapExternalLink.href = `https://www.google.com/maps/search/?api=1&query=${encodedQuery}`;

    mapZoneTitle.textContent = zone.title;
    mapZoneBadge.innerHTML = `<span class="badge ${zone.badgeClass}">${zone.badgeText}</span>`;
    mapZoneDesc.textContent = zone.desc;
    mapZoneType.textContent = zone.type;
    mapZoneSafe.textContent = zone.safe;
    mapZoneIncident.textContent = zone.incident;
  }

  zoneChips.forEach((chip) => {
    chip.addEventListener("click", () => updateZone(chip.dataset.zone));
  });

  /* ========================================================================
     5. RUTAS Y REFUGIOS HABILITADOS (DATOS DEMOSTRATIVOS)
     ======================================================================== */
  const shelters = [
    {
      name: "Complejo Deportivo Alto Mirador (Demo)",
      location: "Lima Este / Chosica · Zona Alta",
      status: "Habilitado",
      badgeClass: "badge-success",
      capacity: "Capacidad estimada: 220 personas (Demo)",
      description: "Espacio abierto en cota elevada con acceso desde vías altas, punto de agua segura y orientación de brigadas.",
      image: "https://portal.andina.pe/EDPfotografia3/Thumbnail/2017/03/20/000411036M.webp",
      fallback: "shelter"
    },
    {
      name: "Centro Comunal Las Colinas (Demo)",
      location: "Lima Sur · Sector Alto Seguro",
      status: "Habilitado",
      badgeClass: "badge-success",
      capacity: "Capacidad estimada: 150 personas (Demo)",
      description: "Punto de refugio temporal demostrativo con área techada, iluminación básica y apoyo para familias.",
      image: "https://portal.andina.pe/EDPfotografia3/Thumbnail/2017/03/20/000411036M.webp",
      fallback: "shelter"
    },
    {
      name: "Coliseo Cerrado del Valle (Demo)",
      location: "Piura / Zona Elevada · Sector Seguro",
      status: "Atención Activa",
      badgeClass: "badge-warning",
      capacity: "Capacidad estimada: 300 personas (Demo)",
      description: "Infraestructura temporal demostrativa para acogida preventiva y coordinación de ayuda humanitaria.",
      image: "https://elcomercio.pe/resizer/VLquMW0cKfDC8v-N_2t7V1tDOlk=/980x528/smart/filters:format(jpeg):quality(75)/arc-anglerfish-arc2-prod-elcomercio.s3.amazonaws.com/public/E33IYYGYOZEYLMHXSRY7NDFOTU.jpg",
      fallback: "river"
    }
  ];

  const sheltersListEl = document.getElementById("shelters-list");

  function renderShelters() {
    if (!sheltersListEl) return;
    sheltersListEl.innerHTML = shelters
      .map(
        (s) => `
        <article class="shelter-card">
          <img src="${s.image}" alt="${s.name}" class="shelter-img" data-fallback="${s.fallback}">
          <div class="shelter-body">
            <div class="shelter-meta-row">
              <span class="badge ${s.badgeClass}">${s.status}</span>
              <span class="tag-demo-inline">Demo</span>
            </div>
            <h3>${s.name}</h3>
            <div class="shelter-loc">📍 ${s.location}</div>
            <p class="shelter-desc">${s.description}</p>
            <div class="shelter-cap">${s.capacity}</div>
          </div>
        </article>
      `
      )
      .join("");

    sheltersListEl.querySelectorAll("img[data-fallback]").forEach((img) => {
      img.addEventListener("error", () => {
        const k = img.dataset.fallback;
        if (fallbackDataUri[k]) img.src = fallbackDataUri[k];
      });
    });
  }

  renderShelters();

  /* ========================================================================
     6. FORMULARIO DE REPORTE DE INCIDENCIA Y CONFIRMACIÓN VISUAL
     ======================================================================== */
  const STORAGE_KEY = "inundaalerta_incidents_demo_v1";

  const initialIncidents = [
    {
      location: "Av. Central cdra. 8, Chosica, Lima (Demo)",
      severity: "Grave",
      description: "Arrastre de lodo y agua en vía auxiliar cercana a quebrada; tránsito restringido.",
      time: "Hoy · Registro Demo"
    },
    {
      location: "Av. Universitaria cruce con Chillón, Lima (Demo)",
      severity: "Moderado",
      description: "Acumulación de agua de lluvia en calzada con drenajes parcialmente saturados.",
      time: "Hoy · Registro Demo"
    }
  ];

  function loadIncidents() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [...initialIncidents];
    } catch {
      return [...initialIncidents];
    }
  }

  function saveIncidents(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      // Sin almacenamiento disponible
    }
  }

  let incidents = loadIncidents();
  const reportForm = document.getElementById("report-form");
  const confirmationBox = document.getElementById("confirmation-box");
  const confirmationDetail = document.getElementById("confirmation-detail");
  const incidentsFeed = document.getElementById("incidents-feed");
  const resetBtn = document.getElementById("btn-reset-reports");

  function severityBadge(sev) {
    if (sev === "Grave") return "badge-danger";
    if (sev === "Moderado") return "badge-warning";
    return "badge-success";
  }

  function escapeText(text) {
    const span = document.createElement("span");
    span.textContent = text;
    return span.innerHTML;
  }

  function renderIncidents() {
    if (!incidentsFeed) return;
    incidentsFeed.innerHTML = incidents
      .map(
        (item) => `
        <article class="incident-card">
          <div class="incident-top">
            <strong>${escapeText(item.location)}</strong>
            <span class="badge ${severityBadge(item.severity)}">${escapeText(item.severity)}</span>
          </div>
          <p>${escapeText(item.description)}</p>
          <small>${escapeText(item.time)}</small>
        </article>
      `
      )
      .join("");
  }

  renderIncidents();

  reportForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const locInput = document.getElementById("input-location");
    const sevInput = document.getElementById("input-severity");
    const descInput = document.getElementById("input-description");

    const errLoc = document.getElementById("err-location");
    const errSev = document.getElementById("err-severity");
    const errDesc = document.getElementById("err-description");

    errLoc.textContent = "";
    errSev.textContent = "";
    errDesc.textContent = "";

    let valid = true;
    if (locInput.value.trim().length < 4) {
      errLoc.textContent = "Ingresa la ubicación del incidente.";
      valid = false;
    }
    if (!sevInput.value) {
      errSev.textContent = "Selecciona la gravedad estimada.";
      valid = false;
    }
    if (descInput.value.trim().length < 8) {
      errDesc.textContent = "Escribe una descripción del incidente (mínimo 8 caracteres).";
      valid = false;
    }

    if (!valid) return;

    const now = new Date();
    const hora = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    const ubicacionTexto = `${locInput.value.trim()} (Demo)`;

    incidents.unshift({
      location: ubicacionTexto,
      severity: sevInput.value,
      description: descInput.value.trim(),
      time: `Hoy a las ${hora} · Registro Demo`
    });

    saveIncidents(incidents);
    renderIncidents();
    reportForm.reset();

    confirmationDetail.textContent = `Registrado en "${ubicacionTexto}" con nivel ${sevInput.value}.`;
    confirmationBox.classList.remove("hidden");

    setTimeout(() => {
      confirmationBox.classList.add("hidden");
    }, 5000);
  });

  resetBtn.addEventListener("click", () => {
    incidents = [...initialIncidents];
    saveIncidents(incidents);
    renderIncidents();
  });
});