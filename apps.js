(function () {
  /**
   * Add new applications here! Each entry renders automatically in the catalog
   * (and the first item with `featured: true` appears in the Featured showcase).
   */
  const APPS = [
    {
      id: "cronicledroid",
      featured: true,
      name: "CronicleDroid",
      packageId: "com.gatobolso.cronicledroid",
      category: "android",
      version: "v1.0",
      minAndroid: "Android 7.0+ (API 24)",
      license: "MIT",
      icon: "assets/cronicledroid/icon.png",
      repoUrl: "https://github.com/gatobolso/CronicleDroid",
      releasesUrl: "https://github.com/gatobolso/CronicleDroid/releases",
      issuesUrl: "https://github.com/gatobolso/CronicleDroid/issues",
      tagline: {
        en: "Native Jetpack Compose & Material 3 Android client for self-hosted Cronicle and Cronicle-Edge schedulers.",
        es: "Cliente Android nativo en Jetpack Compose y Material 3 para servidores autoalojados de Cronicle y Cronicle-Edge."
      },
      summary: {
        en: "Monitor active jobs, inspect live ANSI console output, edit schedules, manage backups, and administer your Cronicle cluster directly from your phone.",
        es: "Supervisa trabajos activos, consulta la consola ANSI en vivo, edita programaciones, gestiona backups y administra tu clúster Cronicle desde el móvil."
      },
      features: {
        en: [
          "Home dashboard with active jobs, upcoming runs, Event Flow chart, and global scheduler toggle",
          "Real-time Socket.IO updates and live ANSI-colored job log viewer with abort controls",
          "Schedule browser with category/plugin/target grouping, dependency graph, and JSON Backup/Restore",
          "Full Event Editor, Completed & Error history, and complete 8-tab Admin panel (RBAC)",
          "Light, Dark, and System themes with zero telemetry or Play Services dependencies"
        ],
        es: [
          "Panel Home con trabajos activos, próximas ejecuciones, gráfico Event Flow e interruptor global",
          "Actualizaciones en tiempo real por Socket.IO y consola en vivo con colores ANSI",
          "Pantalla Schedule con agrupación, gráfico de dependencias y Backup/Restore en JSON",
          "Editor completo de eventos, historial de completados/errores y panel Admin de 8 pestañas",
          "Tema claro, oscuro o del sistema sin telemetría ni dependencias propietarias"
        ]
      },
      requirements: {
        en: "Self-hosted Cronicle or Cronicle-Edge server (HTTP/HTTPS) and a valid user account or API Key.",
        es: "Servidor Cronicle o Cronicle-Edge propio (HTTP/HTTPS) y una cuenta de usuario o API Key válida."
      },
      screenshots: [
        {
          src: "assets/cronicledroid/screen-home.png",
          label: { en: "Home", es: "Home" },
          caption: {
            en: "Home dashboard with Event Flow chart and live active jobs",
            es: "Panel Home con gráfico Event Flow y trabajos activos en tiempo real"
          }
        },
        {
          src: "assets/cronicledroid/screen-schedule.png",
          label: { en: "Schedule", es: "Schedule" },
          caption: {
            en: "Grouped schedule view with search, graph, and JSON Backup/Restore",
            es: "Vista Schedule agrupada con búsqueda, gráfico y Backup/Restore en JSON"
          }
        },
        {
          src: "assets/cronicledroid/screen-completed.png",
          label: { en: "Completed", es: "Completed" },
          caption: {
            en: "Completed executions, error filtering, and per-event statistics",
            es: "Historial de ejecuciones completadas, filtro de errores y estadísticas"
          }
        }
      ]
    }
  ];

  const I18N = {
    en: {
      "nav.featured": "Featured",
      "nav.apps": "Apps",
      "nav.privacy": "Privacy",
      "hero.badge": "FOSS Android & Self-Hosted Tools",
      "hero.title": "Clean, open-source Android apps without bloat.",
      "hero.subtitle":
        "Native Jetpack Compose utilities built for self-hosters and privacy-conscious users. No ads, no trackers, no proprietary services.",
      "hero.ctaPrimary": "Explore CronicleDroid",
      "hero.ctaSecondary": "View All Apps",
      "featured.eyebrow": "Featured Release",
      "featured.heading": "Latest App",
      "catalog.eyebrow": "Catalog",
      "catalog.heading": "Applications",
      "principles.eyebrow": "Standards",
      "principles.heading": "Built with respect for your device",
      "principles.fossTitle": "100% Open Source",
      "principles.fossBody":
        "Published under permissive open-source licenses with reproducible builds ready for F-Droid and direct verification.",
      "principles.privacyTitle": "Zero Telemetry",
      "principles.privacyBody":
        "No analytics SDKs, no crash trackers, no ads, and no Play Services dependencies. Traffic only goes to your servers.",
      "principles.nativeTitle": "Modern Native Android",
      "principles.nativeBody":
        "Written in Kotlin with Jetpack Compose, Material 3, dynamic theming, and lightweight resource usage.",
      "footer.tagline": "Open-source Android software",
      "footer.releases": "Releases",
      "filter.all": "All",
      "filter.android": "Android",
      "filter.selfhosted": "Self-Hosted",
      "ui.downloadApk": "Download APK",
      "ui.sourceCode": "Source Code",
      "ui.copyObtainium": "Obtainium URL",
      "ui.details": "Details",
      "ui.requirements": "Requirements:",
      "ui.screenshotsHint": "Click any screenshot to enlarge",
      "ui.comingSoonTitle": "More apps coming soon",
      "ui.comingSoonDesc":
        "New open-source Android and self-hosted utilities will appear here as they are released.",
      "ui.copiedObtainium": "Repository URL copied for Obtainium!",
      "ui.packageLabel": "Package",
      "ui.licenseLabel": "License"
    },
    es: {
      "nav.featured": "Destacada",
      "nav.apps": "Aplicaciones",
      "nav.privacy": "Privacidad",
      "hero.badge": "Herramientas Android FOSS y Self-Hosted",
      "hero.title": "Apps Android limpias, libres y sin bloat.",
      "hero.subtitle":
        "Utilidades nativas en Jetpack Compose pensadas para servidores propios y usuarios que valoran su privacidad. Sin anuncios, sin rastreadores y sin servicios propietarios.",
      "hero.ctaPrimary": "Ver CronicleDroid",
      "hero.ctaSecondary": "Todas las apps",
      "featured.eyebrow": "Lanzamiento destacado",
      "featured.heading": "Última aplicación",
      "catalog.eyebrow": "Catálogo",
      "catalog.heading": "Aplicaciones",
      "principles.eyebrow": "Principios",
      "principles.heading": "Diseñadas respetando tu dispositivo",
      "principles.fossTitle": "100 % Código Abierto",
      "principles.fossBody":
        "Publicadas bajo licencias libres permisivas, con compilaciones reproducibles listas para F-Droid y verificación directa.",
      "principles.privacyTitle": "Cero Telemetría",
      "principles.privacyBody":
        "Sin SDKs de analítica, sin rastreadores, sin anuncios y sin dependencias de Google Play Services. Solo se conectan a tus servidores.",
      "principles.nativeTitle": "Android Nativo Moderno",
      "principles.nativeBody":
        "Escritas en Kotlin con Jetpack Compose, Material 3, tema claro/oscuro y consumo ligero de recursos.",
      "footer.tagline": "Software Android de código abierto",
      "footer.releases": "Releases",
      "filter.all": "Todas",
      "filter.android": "Android",
      "filter.selfhosted": "Self-Hosted",
      "ui.downloadApk": "Descargar APK",
      "ui.sourceCode": "Código fuente",
      "ui.copyObtainium": "URL Obtainium",
      "ui.details": "Detalles",
      "ui.requirements": "Requisitos:",
      "ui.screenshotsHint": "Pulsa cualquier captura para ampliarla",
      "ui.comingSoonTitle": "Más apps próximamente",
      "ui.comingSoonDesc":
        "Aquí irán apareciendo nuevas aplicaciones Android y utilidades libres para servidores propios.",
      "ui.copiedObtainium": "¡URL del repositorio copiada para Obtainium!",
      "ui.packageLabel": "Paquete",
      "ui.licenseLabel": "Licencia"
    }
  };

  let currentLang = localStorage.getItem("gb_lang") || (navigator.language && navigator.language.toLowerCase().startsWith("es") ? "es" : "en");
  let currentTheme = localStorage.getItem("gb_theme") || (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
  let currentFilter = "all";

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;
  }

  function applyTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("gb_theme", theme);
    const icon = document.getElementById("theme-icon");
    if (icon) icon.textContent = theme === "dark" ? "☀️" : "🌙";
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", theme === "dark" ? "#111418" : "#f4f6fa");
  }

  function applyStaticI18n() {
    document.documentElement.lang = currentLang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key) el.textContent = t(key);
    });
    const langLabel = document.getElementById("lang-label");
    if (langLabel) langLabel.textContent = currentLang === "en" ? "ES" : "EN";
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  }

  function copyObtainiumUrl(url) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(() => showToast(t("ui.copiedObtainium")));
    } else {
      window.prompt("Obtainium URL:", url);
    }
  }

  function renderFeatured() {
    const container = document.getElementById("featured-card");
    if (!container) return;
    const app = APPS.find((a) => a.featured) || APPS[0];
    if (!app) return;

    const featuresHtml = app.features[currentLang]
      .map((item) => `<li><span class="feature-check" aria-hidden="true">✓</span><span>${escapeHtml(item)}</span></li>`)
      .join("");

    const shotsHtml = app.screenshots
      .map(
        (shot, idx) => `
        <button class="screenshot-thumb" type="button" data-shot-app="${app.id}" data-shot-index="${idx}" aria-label="${escapeHtml(shot.caption[currentLang])}">
          <img src="${shot.src}" alt="${escapeHtml(shot.caption[currentLang])}" loading="lazy" />
          <span class="screenshot-label">${escapeHtml(shot.label[currentLang])}</span>
        </button>`
      )
      .join("");

    container.innerHTML = `
      <div>
        <div class="app-header">
          <img src="${app.icon}" alt="${escapeHtml(app.name)} icon" class="app-icon-lg" width="72" height="72" />
          <div class="app-title-wrap">
            <h3>${escapeHtml(app.name)}</h3>
            <div class="app-meta">
              <span class="badge badge-blue">${escapeHtml(app.version)}</span>
              <span class="badge badge-green">${escapeHtml(app.license)}</span>
              <span class="badge">${escapeHtml(app.minAndroid)}</span>
            </div>
          </div>
        </div>

        <p class="app-tagline">${escapeHtml(app.tagline[currentLang])}</p>

        <ul class="feature-list">${featuresHtml}</ul>

        <div class="featured-actions">
          <a class="btn btn-primary" href="${app.releasesUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("ui.downloadApk"))} ↗</a>
          <a class="btn btn-secondary" href="${app.repoUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("ui.sourceCode"))}</a>
          <button class="btn btn-secondary" type="button" data-obtainium="${app.repoUrl}">${escapeHtml(t("ui.copyObtainium"))}</button>
        </div>

        <div class="requirements-box">
          <strong>${escapeHtml(t("ui.requirements"))}</strong> ${escapeHtml(app.requirements[currentLang])}
        </div>
      </div>

      <div class="screenshots-panel">
        <div class="screenshots-grid">${shotsHtml}</div>
        <p class="screenshots-hint">${escapeHtml(t("ui.screenshotsHint"))}</p>
      </div>
    `;
  }

  function renderFilters() {
    const holder = document.getElementById("catalog-filters");
    if (!holder) return;
    const filters = [
      { id: "all", label: t("filter.all") },
      { id: "android", label: t("filter.android") }
    ];
    holder.innerHTML = filters
      .map(
        (f) =>
          `<button class="filter-pill ${currentFilter === f.id ? "active" : ""}" type="button" data-filter="${f.id}">${escapeHtml(f.label)}</button>`
      )
      .join("");
  }

  function renderCatalog() {
    const grid = document.getElementById("apps-grid");
    if (!grid) return;

    const list = APPS.filter((a) => currentFilter === "all" || a.category === currentFilter);

    const cardsHtml = list
      .map(
        (app) => `
      <article class="app-card">
        <div class="app-card-top">
          <img src="${app.icon}" alt="${escapeHtml(app.name)}" class="app-icon-md" width="54" height="54" />
          <div>
            <h3>${escapeHtml(app.name)}</h3>
            <div class="app-card-tags">
              <span class="badge badge-blue">${escapeHtml(app.version)}</span>
              <span class="badge badge-green">${escapeHtml(app.license)}</span>
            </div>
          </div>
        </div>
        <p>${escapeHtml(app.summary[currentLang])}</p>
        <div class="app-card-actions">
          <a class="btn btn-primary btn-sm" href="${app.releasesUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("ui.downloadApk"))}</a>
          <a class="btn btn-secondary btn-sm" href="${app.repoUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("ui.sourceCode"))}</a>
          <button class="btn btn-secondary btn-sm" type="button" data-open-app="${app.id}">${escapeHtml(t("ui.details"))}</button>
        </div>
      </article>`
      )
      .join("");

    const placeholderHtml = `
      <article class="app-card app-card-placeholder">
        <div class="app-card-top">
          <div class="app-icon-placeholder" aria-hidden="true">+</div>
          <div>
            <h3>${escapeHtml(t("ui.comingSoonTitle"))}</h3>
            <div class="app-card-tags">
              <span class="badge">FOSS</span>
            </div>
          </div>
        </div>
        <p>${escapeHtml(t("ui.comingSoonDesc"))}</p>
      </article>
    `;

    grid.innerHTML = cardsHtml + placeholderHtml;
  }

  function openLightbox(appId, shotIndex) {
    const app = APPS.find((a) => a.id === appId);
    const shot = app && app.screenshots && app.screenshots[shotIndex];
    if (!shot) return;
    const modal = document.getElementById("lightbox");
    const img = document.getElementById("lightbox-img");
    const cap = document.getElementById("lightbox-caption");
    img.src = shot.src;
    img.alt = shot.caption[currentLang];
    cap.textContent = shot.caption[currentLang];
    modal.hidden = false;
  }

  function openAppModal(appId) {
    const app = APPS.find((a) => a.id === appId);
    if (!app) return;
    const modal = document.getElementById("app-modal");
    const content = document.getElementById("app-modal-content");
    const featuresHtml = app.features[currentLang]
      .map((item) => `<li><span class="feature-check" aria-hidden="true">✓</span><span>${escapeHtml(item)}</span></li>`)
      .join("");

    content.innerHTML = `
      <div class="app-header">
        <img src="${app.icon}" alt="${escapeHtml(app.name)}" class="app-icon-lg" width="64" height="64" />
        <div class="app-title-wrap">
          <h3 id="app-modal-title">${escapeHtml(app.name)}</h3>
          <div class="app-meta">
            <span class="badge badge-blue">${escapeHtml(app.version)}</span>
            <span class="badge badge-green">${escapeHtml(t("ui.licenseLabel"))}: ${escapeHtml(app.license)}</span>
            <span class="badge">${escapeHtml(app.minAndroid)}</span>
          </div>
        </div>
      </div>
      <p class="app-tagline">${escapeHtml(app.tagline[currentLang])}</p>
      <p style="font-size:0.86rem;color:var(--text-muted);margin-top:-8px;">
        <strong>${escapeHtml(t("ui.packageLabel"))}:</strong> <code>${escapeHtml(app.packageId)}</code>
      </p>
      <ul class="feature-list">${featuresHtml}</ul>
      <div class="requirements-box" style="margin-bottom:18px;">
        <strong>${escapeHtml(t("ui.requirements"))}</strong> ${escapeHtml(app.requirements[currentLang])}
      </div>
      <div class="featured-actions" style="margin-bottom:0;">
        <a class="btn btn-primary" href="${app.releasesUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("ui.downloadApk"))} ↗</a>
        <a class="btn btn-secondary" href="${app.repoUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("ui.sourceCode"))}</a>
        <button class="btn btn-secondary" type="button" data-obtainium="${app.repoUrl}">${escapeHtml(t("ui.copyObtainium"))}</button>
      </div>
    `;
    modal.hidden = false;
  }

  function closeModals() {
    document.getElementById("lightbox").hidden = true;
    document.getElementById("app-modal").hidden = true;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderAll() {
    applyStaticI18n();
    renderFeatured();
    renderFilters();
    renderCatalog();
  }

  document.addEventListener("click", (e) => {
    const shotBtn = e.target.closest("[data-shot-app]");
    if (shotBtn) {
      openLightbox(shotBtn.getAttribute("data-shot-app"), Number(shotBtn.getAttribute("data-shot-index")));
      return;
    }

    const detailBtn = e.target.closest("[data-open-app]");
    if (detailBtn) {
      openAppModal(detailBtn.getAttribute("data-open-app"));
      return;
    }

    const obtBtn = e.target.closest("[data-obtainium]");
    if (obtBtn) {
      copyObtainiumUrl(obtBtn.getAttribute("data-obtainium"));
      return;
    }

    const filterBtn = e.target.closest("[data-filter]");
    if (filterBtn) {
      currentFilter = filterBtn.getAttribute("data-filter");
      renderFilters();
      renderCatalog();
      return;
    }

    if (e.target.id === "lightbox" || e.target.id === "lightbox-close" || e.target.id === "app-modal" || e.target.id === "app-modal-close") {
      closeModals();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModals();
  });

  document.getElementById("lang-toggle").addEventListener("click", () => {
    currentLang = currentLang === "en" ? "es" : "en";
    localStorage.setItem("gb_lang", currentLang);
    renderAll();
  });

  document.getElementById("theme-toggle").addEventListener("click", () => {
    applyTheme(currentTheme === "dark" ? "light" : "dark");
  });

  applyTheme(currentTheme);
  renderAll();
})();
