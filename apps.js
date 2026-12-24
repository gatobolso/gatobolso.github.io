(function () {
  /**
   * Add new applications here! Each entry renders automatically in the catalog.
   * `version` is only a fallback: releases.js, updated by a GitHub Actions workflow,
   * provides the published version and changelog.
   */
  const APPS = [
    {
      id: "cronicledroid",
      name: "CronicleDroid",
      packageId: "com.gatobolso.cronicledroid",
      category: "android",
      version: "v1.0",
      minAndroid: "Android 7.0+ (API 24)",
      license: "MIT",
      icon: "assets/cronicledroid/icon.png",
      repoUrl: "https://github.com/gatobolso/CronicleDroid",
      releasesUrl: "https://github.com/gatobolso/CronicleDroid/releases",
      apkUrl: "https://github.com/gatobolso/CronicleDroid/releases/latest/download/app-release.apk",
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
    },
    {
      id: "incusdroid",
      name: "IncusDroid",
      packageId: "com.gatobolso.incusdroid",
      category: "android",
      version: "v1.0",
      minAndroid: "Android 7.0+ (API 24)",
      license: "MIT",
      icon: "assets/incusdroid/icon.svg",
      repoUrl: "https://github.com/gatobolso/IncusDroid",
      releasesUrl: "https://github.com/gatobolso/IncusDroid/releases",
      apkUrl: "https://github.com/gatobolso/IncusDroid/releases/latest/download/app-release.apk",
      issuesUrl: "https://github.com/gatobolso/IncusDroid/issues",
      tagline: {
        en: "Native Jetpack Compose & Material 3 Android client to administer Incus servers and clusters with mTLS and TOFU.",
        es: "Cliente Android nativo en Jetpack Compose y Material 3 para administrar servidores y clústeres Incus con autenticación mTLS y pinning TOFU."
      },
      summary: {
        en: "Manage Incus VMs and containers, inspect OpenMetrics stats, snapshots, and logs, and open interactive xterm.js or SPICE VGA consoles.",
        es: "Gestiona VMs y contenedores Incus, consulta métricas OpenMetrics, snapshots y logs, y accede a consolas interactivas xterm.js o SPICE VGA."
      },
      features: {
        en: [
          "mTLS client certificate management (Trust Token or manual import) and SHA-256 TOFU server pinning",
          "Multi-server profiles, project switcher, VM/container filters, and power lifecycle actions",
          "Real-time WebSocket activity stream (/1.0/events) and OpenMetrics RAM/disk usage (/1.0/metrics)",
          "Instance details with stateful snapshots, configuration/devices browser, and log viewer",
          "Integrated interactive Shell (xterm.js), text console, and graphical SPICE VGA console"
        ],
        es: [
          "Gestión de certificados cliente mTLS (Trust Token o importación manual) y pinning TOFU SHA-256",
          "Perfiles multi-servidor, selector de proyectos, filtros de VMs/contenedores y control de energía",
          "Actividad en tiempo real por WebSocket (/1.0/events) y métricas OpenMetrics de RAM y disco",
          "Detalle de instancia con snapshots (stateful), configuración/dispositivos y visor de logs",
          "Consola Shell interactiva (xterm.js), consola de texto y consola gráfica VGA (SPICE) integradas"
        ]
      },
      requirements: {
        en: "Self-hosted Incus server or cluster accessible over HTTPS with an mTLS client certificate or Trust Token.",
        es: "Servidor o clúster Incus propio accesible por HTTPS con certificado cliente mTLS o Trust Token."
      },
      screenshots: []
    },
    {
      id: "ngmdroid",
      name: "NGMDroid",
      packageId: "com.gatobolso.ngmdroid",
      category: "android",
      version: "v1.0",
      minAndroid: "Android 7.0+ (API 24)",
      license: "MIT",
      icon: "assets/ngmdroid/icon.svg",
      repoUrl: "https://github.com/gatobolso/NGMDroid",
      releasesUrl: "https://github.com/gatobolso/NGMDroid/releases",
      apkUrl: "https://github.com/gatobolso/NGMDroid/releases/latest/download/app-release.apk",
      issuesUrl: "https://github.com/gatobolso/NGMDroid/issues",
      tagline: {
        en: "Native Jetpack Compose & Material 3 Android client for self-hosted Nginx Proxy Manager instances.",
        es: "Cliente Android nativo en Jetpack Compose y Material 3 para administrar servidores propios de Nginx Proxy Manager."
      },
      summary: {
        en: "Manage Proxy Hosts, Redirections, Streams, SSL certificates, Access Lists, 2FA, and live Nginx/Let's Encrypt logs from Android.",
        es: "Gestiona Proxy Hosts, redirecciones, Streams, certificados SSL, listas de acceso, 2FA y logs en vivo de Nginx/Let's Encrypt desde Android."
      },
      features: {
        en: [
          "Multi-server profiles, reverse-proxy base path support, optional LAN TLS trust, and TOTP 2FA",
          "Full management of Proxy Hosts (custom locations & Nginx config), Redirections, TCP/UDP Streams, and 404 Hosts",
          "SSL certificates: Let's Encrypt (HTTP & DNS Challenge), reachability test, custom PEM upload, renewal & ZIP download",
          "Access Lists (auth users & IP rules), Dashboard health alerts, and Users/RBAC administration",
          "Live Log Viewer (System, Let's Encrypt & Host logs), Audit Logs, and 6 UI languages with Light/Dark/System themes"
        ],
        es: [
          "Perfiles multi-servidor, soporte de base path, confianza TLS local opcional y autenticación 2FA (TOTP)",
          "Gestión completa de Proxy Hosts (locations y config Nginx), redirecciones, Streams TCP/UDP y hosts 404",
          "Certificados SSL: Let's Encrypt (HTTP y DNS Challenge), test de conectividad, PEM propio, renovación y descarga ZIP",
          "Access Lists (usuarios y reglas IP), alertas en el Dashboard y administración de usuarios con permisos",
          "Visor de logs en vivo (Sistema, Let's Encrypt y Hosts), auditoría y 6 idiomas con tema claro/oscuro/sistema"
        ]
      },
      requirements: {
        en: "Self-hosted Nginx Proxy Manager server (HTTP/HTTPS) and a valid user account.",
        es: "Servidor Nginx Proxy Manager propio (HTTP/HTTPS) y una cuenta de usuario válida."
      },
      screenshots: []
    },
    {
      id: "updatecontacts",
      name: "UpdateContacts",
      packageId: "com.gatobolso.updatecontacts",
      category: "android",
      version: "v1.2",
      minAndroid: "Android 8.0+ (API 26)",
      license: "MIT",
      icon: "assets/updatecontacts/icon.png",
      repoUrl: "https://github.com/gatobolso/UpdateContacts",
      releasesUrl: "https://github.com/gatobolso/UpdateContacts/releases",
      apkUrl: "https://github.com/gatobolso/UpdateContacts/releases/latest/download/app-release.apk",
      issuesUrl: "https://github.com/gatobolso/UpdateContacts/issues",
      tagline: {
        en: "Native Jetpack Compose & Material 3 Android app that updates your contacts' profile photos from WhatsApp (with or without root) and Telegram (TDLib).",
        es: "App Android nativa en Jetpack Compose y Material 3 que actualiza las fotos de perfil de tus contactos desde WhatsApp (con o sin root) y Telegram (TDLib)."
      },
      summary: {
        en: "Fill in and refresh your address book photos with the pictures your contacts already use on WhatsApp and Telegram, with a before/after preview and duplicate detection.",
        es: "Completa y renueva las fotos de tu agenda con las que tus contactos ya usan en WhatsApp y Telegram, con vista previa antes/después y detección de duplicados."
      },
      features: {
        en: [
          "Read-only root scan of the WhatsApp and WhatsApp Business photo cache, matched to your contacts by phone number and JID",
          "Optional assisted HD download (root + Accessibility Service) in small batches with random pauses, pause/resume, and stop",
          "WhatsApp without root on Android 11+: captures the chat avatar through the Accessibility Service (lower resolution) and skips default silhouettes",
          "Telegram support without root through official TDLib: sign in with your own api_id/api_hash and 2FA",
          "Picks the highest-resolution source per contact, flags photos identical to the current one (perceptual dHash), and lets you switch source",
          "Safe contact updates: writes only to editable accounts and resizes images to stay within ContactsProvider limits"
        ],
        es: [
          "Escaneo con root, en solo lectura, de la caché de fotos de WhatsApp y WhatsApp Business, emparejada con tu agenda por número y JID",
          "Descarga HD asistida opcional (root + servicio de accesibilidad) en lotes pequeños con pausas aleatorias, pausa/reanudar y detener",
          "WhatsApp sin root en Android 11+: captura el avatar del chat con el servicio de accesibilidad (menor resolución) y descarta las siluetas por defecto",
          "Telegram sin root mediante TDLib oficial: inicio de sesión con tu propio api_id/api_hash y 2FA",
          "Elige la fuente de mayor resolución por contacto, marca las fotos iguales a la actual (dHash perceptual) y permite alternar el origen",
          "Actualización segura: solo escribe en cuentas editables y redimensiona las imágenes para respetar los límites de ContactsProvider"
        ]
      },
      requirements: {
        en: "WhatsApp: root (Magisk, KernelSU, KernelSU Next or APatch) for HD photos, or Android 11+ with the Accessibility Service enabled without root. Telegram: your own api_id and api_hash from my.telegram.org. For personal use: automating many WhatsApp profile visits breaks WhatsApp's Terms of Service and may get your account limited, so use small batches.",
        es: "WhatsApp: root (Magisk, KernelSU, KernelSU Next o APatch) para fotos en HD, o Android 11+ con el servicio de accesibilidad activado si no hay root. Telegram: api_id y api_hash propios de my.telegram.org. Para uso personal: automatizar muchas visitas a perfiles de WhatsApp infringe sus Términos de Servicio y puede limitar tu cuenta, así que usa lotes pequeños."
      },
      screenshots: []
    },
    {
      id: "piholedroid",
      name: "PiholeDroid",
      packageId: "com.gatobolso.piholedroid",
      category: "android",
      version: "v1.0",
      minAndroid: "Android 7.0+ (API 24)",
      license: "MIT",
      icon: "assets/piholedroid/icon.png",
      repoUrl: "https://github.com/gatobolso/PiholeDroid",
      releasesUrl: "https://github.com/gatobolso/PiholeDroid/releases",
      apkUrl: "https://github.com/gatobolso/PiholeDroid/releases/latest/download/app-release.apk",
      issuesUrl: "https://github.com/gatobolso/PiholeDroid/issues",
      tagline: {
        en: "Native Jetpack Compose & Material 3 Android client to manage one or more self-hosted Pi-hole v6 servers.",
        es: "Cliente Android nativo en Jetpack Compose y Material 3 para administrar uno o varios servidores propios de Pi-hole v6."
      },
      summary: {
        en: "Check DNS activity, pause blocking, search the query log, and manage domains, lists, groups, and clients on your Pi-hole v6 servers from Android.",
        es: "Consulta la actividad DNS, pausa el bloqueo, busca en el registro de consultas y gestiona dominios, listas, grupos y clientes de tus servidores Pi-hole v6 desde Android."
      },
      features: {
        en: [
          "Multiple Pi-hole instances with quick switching, TOTP 2FA, optional self-signed certificates, and credentials encrypted with Android Keystore",
          "Dashboard with 24-hour activity chart, top domains and clients, upstream servers, and timed or indefinite blocking pause",
          "Query log with filters by status, record type, and client, one-tap allow/deny, and live dnsmasq, FTL, and webserver logs",
          "Full management of exact and regex domains, adlists and allowlists, groups, and clients",
          "Local DNS records, network devices and DHCP leases, Gravity update, diagnostics, settings, and Teleporter backup/restore"
        ],
        es: [
          "Varias instancias de Pi-hole con cambio rápido, 2FA (TOTP), certificados autofirmados opcionales y credenciales cifradas con Android Keystore",
          "Panel con gráfico de actividad de 24 horas, dominios y clientes principales, servidores upstream y pausa del bloqueo temporal o indefinida",
          "Registro de consultas con filtros por estado, tipo y cliente, permitir o bloquear en un toque y logs en vivo de dnsmasq, FTL y webserver",
          "Gestión completa de dominios exactos y regex, listas de bloqueo y permitidas, grupos y clientes",
          "Registros DNS locales, dispositivos de red y concesiones DHCP, actualización de Gravity, diagnóstico, ajustes y copias con Teleporter"
        ]
      },
      requirements: {
        en: "Self-hosted Pi-hole v6 server (HTTP/HTTPS); earlier versions are not supported. Unofficial app, not affiliated with the Pi-hole project.",
        es: "Servidor Pi-hole v6 propio (HTTP/HTTPS); las versiones anteriores no son compatibles. App no oficial, sin relación con el proyecto Pi-hole."
      },
      screenshots: []
    }
  ];

  const RELEASES = window.GB_RELEASES || {};
  APPS.forEach((app) => {
    const release = RELEASES[app.id];
    if (!release) return;
    app.release = release;
    app.version = release.version;
    if (!release.hasApk) app.apkUrl = null;
  });

  const I18N = {
    en: {
      "meta.title": "gatobolso — Open-Source Android Apps",
      "meta.description":
        "Open-source Android and self-hosted tools by gatobolso, including CronicleDroid, IncusDroid, NGMDroid, PiholeDroid, and UpdateContacts built with Jetpack Compose.",
      "nav.skip": "Skip to main content",
      "nav.brandAria": "gatobolso home",
      "nav.primaryAria": "Primary",
      "nav.apps": "Apps",
      "nav.privacy": "Privacy",
      "nav.langAria": "Switch language to Spanish",
      "nav.langTitle": "Switch to Spanish",
      "nav.themeAriaLight": "Switch to light theme",
      "nav.themeAriaDark": "Switch to dark theme",
      "hero.badge": "FOSS Android & Self-Hosted Tools",
      "hero.title": "Clean, open-source Android apps without bloat.",
      "hero.subtitle":
        "Native Jetpack Compose utilities built for self-hosters and privacy-conscious users. No ads, no trackers, no proprietary services.",
      "hero.ctaPrimary": "Explore Apps",
      "hero.ctaSecondary": "View on GitHub ↗",
      "catalog.eyebrow": "Catalog",
      "catalog.heading": "Applications",
      "catalog.filterAria": "Filter applications",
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
      "footer.repositories": "Repositories",
      "filter.all": "All",
      "filter.android": "Android",
      "ui.downloadApk": "Download APK",
      "ui.releases": "Releases",
      "ui.sourceCode": "Source Code",
      "ui.copyObtainium": "Obtainium URL",
      "ui.copiedShort": "URL copied!",
      "ui.details": "Details",
      "ui.requirements": "Requirements:",
      "ui.changelog": "What's new",
      "ui.fullChangelog": "Full changelog ↗",
      "ui.screenshotsHint": "Click any screenshot to enlarge",
      "ui.comingSoonTitle": "More apps coming soon",
      "ui.comingSoonDesc":
        "New open-source Android and self-hosted utilities will appear here as they are released.",
      "ui.copiedObtainium": "Repository URL copied for Obtainium!",
      "ui.packageLabel": "Package",
      "ui.licenseLabel": "License",
      "ui.close": "Close",
      "ui.lightboxAria": "Screenshot preview",
      "ui.prevShot": "Previous screenshot",
      "ui.nextShot": "Next screenshot",
      "ui.notificationsAria": "Notifications"
    },
    es: {
      "meta.title": "gatobolso — Apps Android de código abierto",
      "meta.description":
        "Herramientas Android libres y self-hosted de gatobolso, incluyendo CronicleDroid, IncusDroid, NGMDroid, PiholeDroid y UpdateContacts en Jetpack Compose.",
      "nav.skip": "Saltar al contenido principal",
      "nav.brandAria": "Inicio de gatobolso",
      "nav.primaryAria": "Principal",
      "nav.apps": "Aplicaciones",
      "nav.privacy": "Privacidad",
      "nav.langAria": "Cambiar idioma a inglés",
      "nav.langTitle": "Cambiar a inglés",
      "nav.themeAriaLight": "Cambiar a tema claro",
      "nav.themeAriaDark": "Cambiar a tema oscuro",
      "hero.badge": "Herramientas Android FOSS y Self-Hosted",
      "hero.title": "Apps Android limpias, libres y sin bloat.",
      "hero.subtitle":
        "Utilidades nativas en Jetpack Compose pensadas para servidores propios y usuarios que valoran su privacidad. Sin anuncios, sin rastreadores y sin servicios propietarios.",
      "hero.ctaPrimary": "Explorar aplicaciones",
      "hero.ctaSecondary": "Ver en GitHub ↗",
      "catalog.eyebrow": "Catálogo",
      "catalog.heading": "Aplicaciones",
      "catalog.filterAria": "Filtrar aplicaciones",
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
      "footer.repositories": "Repositorios",
      "filter.all": "Todas",
      "filter.android": "Android",
      "ui.downloadApk": "Descargar APK",
      "ui.releases": "Releases",
      "ui.sourceCode": "Código fuente",
      "ui.copyObtainium": "URL Obtainium",
      "ui.copiedShort": "¡URL copiada!",
      "ui.details": "Detalles",
      "ui.requirements": "Requisitos:",
      "ui.changelog": "Novedades",
      "ui.fullChangelog": "Historial completo ↗",
      "ui.screenshotsHint": "Pulsa cualquier captura para ampliarla",
      "ui.comingSoonTitle": "Más apps próximamente",
      "ui.comingSoonDesc":
        "Aquí irán apareciendo nuevas aplicaciones Android y utilidades libres para servidores propios.",
      "ui.copiedObtainium": "¡URL del repositorio copiada para Obtainium!",
      "ui.packageLabel": "Paquete",
      "ui.licenseLabel": "Licencia",
      "ui.close": "Cerrar",
      "ui.lightboxAria": "Vista previa de captura",
      "ui.prevShot": "Captura anterior",
      "ui.nextShot": "Siguiente captura",
      "ui.notificationsAria": "Notificaciones"
    }
  };

  function getStored(key) {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function setStored(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {}
  }

  function removeStored(key) {
    try {
      localStorage.removeItem(key);
    } catch (e) {}
  }

  const lightQuery = window.matchMedia ? window.matchMedia("(prefers-color-scheme: light)") : null;

  function getSystemTheme() {
    return lightQuery && lightQuery.matches ? "light" : "dark";
  }

  function getStoredThemeOverride() {
    const val = getStored("gb_theme");
    return val === "light" || val === "dark" ? val : null;
  }

  function getRenderedTheme() {
    return getStoredThemeOverride() || getSystemTheme();
  }

  let currentLang = getStored("gb_lang") || (navigator.language && navigator.language.toLowerCase().startsWith("es") ? "es" : "en");
  if (currentLang !== "en" && currentLang !== "es") currentLang = "en";
  let currentFilter = "all";
  let lightboxState = { appId: null, index: 0 };

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;
  }

  function applyThemeState() {
    const override = getStoredThemeOverride();
    const rendered = override || getSystemTheme();

    if (override) {
      document.documentElement.setAttribute("data-theme", override);
    } else {
      document.documentElement.removeAttribute("data-theme");
    }

    const metaScheme = document.querySelector('meta[name="color-scheme"]');
    if (metaScheme) metaScheme.setAttribute("content", override || "light dark");

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", rendered === "dark" ? "#111418" : "#f4f6fa");

    const icon = document.getElementById("theme-icon");
    if (icon) icon.textContent = rendered === "dark" ? "☀️" : "🌙";

    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      const label = t(rendered === "dark" ? "nav.themeAriaLight" : "nav.themeAriaDark");
      themeBtn.setAttribute("aria-label", label);
      themeBtn.setAttribute("title", label);
    }
  }

  function applyStaticI18n() {
    document.documentElement.lang = currentLang;
    document.title = t("meta.title");

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t("meta.description"));

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key) el.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (key) el.setAttribute("aria-label", t(key));
    });

    const langLabel = document.getElementById("lang-label");
    if (langLabel) langLabel.textContent = currentLang === "en" ? "ES" : "EN";

    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.setAttribute("aria-label", t("nav.langAria"));
      langBtn.setAttribute("title", t("nav.langTitle"));
    }

    applyThemeState();
  }

  const supportsPopoverSelector =
    typeof CSS !== "undefined" &&
    typeof CSS.supports === "function" &&
    CSS.supports("selector(:popover-open)");

  function isPopoverOpen(el) {
    if (!supportsPopoverSelector) return false;
    try {
      return el.matches(":popover-open");
    } catch (e) {
      return false;
    }
  }

  function hideToast() {
    const toast = document.getElementById("toast");
    if (!toast) return;
    clearTimeout(showToast._timer);
    if ("hidePopover" in toast && isPopoverOpen(toast)) {
      try {
        toast.hidePopover();
      } catch (e) {}
    }
    toast.classList.remove("is-open");
    toast.hidden = true;
  }

  function scheduleToastDismiss() {
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      const toast = document.getElementById("toast");
      if (toast && toast.contains(document.activeElement)) {
        scheduleToastDismiss();
        return;
      }
      hideToast();
    }, 3000);
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    const toastText = document.getElementById("toast-text");
    if (!toast || !toastText) return;
    toastText.textContent = message;
    toast.hidden = false;
    if ("showPopover" in toast) {
      try {
        if (!isPopoverOpen(toast)) toast.showPopover();
      } catch (e) {
        toast.classList.add("is-open");
      }
    } else {
      toast.classList.add("is-open");
    }
    scheduleToastDismiss();
  }

  function flashButtonCopied(button) {
    if (!button) return;
    clearTimeout(button._copyTimer);
    button.textContent = `✓ ${t("ui.copiedShort")}`;
    button.classList.add("btn-copied");
    button._copyTimer = setTimeout(() => {
      button.textContent = t("ui.copyObtainium");
      button.classList.remove("btn-copied");
    }, 2200);
  }

  function copyObtainiumUrl(url, triggerBtn) {
    const onSuccess = () => {
      flashButtonCopied(triggerBtn);
      if (!triggerBtn || !triggerBtn.closest("dialog[open]")) {
        showToast(t("ui.copiedObtainium"));
      }
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(url)
        .then(onSuccess)
        .catch(() => window.prompt("Obtainium URL:", url));
    } else {
      window.prompt("Obtainium URL:", url);
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderScreenshotsPanel(app) {
    const shots = Array.isArray(app.screenshots) ? app.screenshots : [];
    if (!shots.length) return "";

    const shotsHtml = shots
      .map(
        (shot, idx) => `
        <button class="screenshot-thumb" type="button" data-shot-app="${escapeHtml(app.id)}" data-shot-index="${idx}" aria-label="${escapeHtml(shot.caption[currentLang])}">
          <img src="${escapeHtml(shot.src)}" alt="${escapeHtml(shot.caption[currentLang])}" width="1080" height="2400" loading="lazy" />
          <span class="screenshot-label">${escapeHtml(shot.label[currentLang])}</span>
        </button>`
      )
      .join("");

    return `
      <div class="screenshots-panel modal-screenshots">
        <div class="screenshots-grid">${shotsHtml}</div>
        <p class="screenshots-hint">${escapeHtml(t("ui.screenshotsHint"))}</p>
      </div>
    `;
  }

  function renderAppDetailsMarkup(app) {
    const licenseBadgeHtml = app.license
      ? `<span class="badge badge-green">${escapeHtml(t("ui.licenseLabel"))}: ${escapeHtml(app.license)}</span>`
      : "";

    const featuresHtml = app.features[currentLang]
      .map((item) => `<li><span class="feature-check" aria-hidden="true">✓</span><span>${escapeHtml(item)}</span></li>`)
      .join("");

    return `
      <div class="app-header">
        <img src="${escapeHtml(app.icon)}" alt="${escapeHtml(app.name)} icon" class="app-icon-lg" width="64" height="64" />
        <div class="app-title-wrap">
          <h2 id="app-modal-title">${escapeHtml(app.name)}</h2>
          <div class="app-meta">
            <span class="badge badge-blue">${escapeHtml(app.version)}</span>
            ${licenseBadgeHtml}
            <span class="badge">${escapeHtml(app.minAndroid)}</span>
          </div>
        </div>
      </div>

      <p class="app-tagline">${escapeHtml(app.tagline[currentLang])}</p>
      <p class="app-package"><strong>${escapeHtml(t("ui.packageLabel"))}:</strong> <code>${escapeHtml(app.packageId)}</code></p>

      <ul class="feature-list">${featuresHtml}</ul>

      ${renderScreenshotsPanel(app)}
      ${renderRequirements(app)}
      ${renderActions(app)}
      ${renderChangelog(app)}
    `;
  }

  function renderActions(app) {
    const downloadHref = app.apkUrl || app.releasesUrl;
    const downloadBtn = downloadHref
      ? `<a class="btn btn-primary" href="${escapeHtml(downloadHref)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("ui.downloadApk"))} ↗</a>`
      : "";
    const releasesBtn =
      app.apkUrl && app.releasesUrl
        ? `<a class="btn btn-secondary" href="${escapeHtml(app.releasesUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("ui.releases"))}</a>`
        : "";
    const sourceBtnClass = downloadHref ? "btn btn-secondary" : "btn btn-primary";
    const obtainiumBtn = app.releasesUrl
      ? `<button class="btn btn-secondary" type="button" data-obtainium="${escapeHtml(app.repoUrl)}">${escapeHtml(t("ui.copyObtainium"))}</button>`
      : "";

    return `
      <div class="featured-actions">
        ${downloadBtn}
        ${releasesBtn}
        <a class="${sourceBtnClass}" href="${escapeHtml(app.repoUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("ui.sourceCode"))}</a>
        ${obtainiumBtn}
      </div>
    `;
  }

  // Inline Markdown used in the changelogs: code, bold, italics and https links.
  function renderInline(text) {
    return escapeHtml(text)
      .split(/(`[^`]+`)/)
      .map((part) =>
        part.length > 2 && part.startsWith("`") && part.endsWith("`")
          ? `<code>${part.slice(1, -1)}</code>`
          : part
              .replace(/\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
              .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
              .replace(/\*([^*]+)\*/g, "<em>$1</em>")
      )
      .join("");
  }

  function formatDate(isoDate) {
    return new Intl.DateTimeFormat(currentLang, { dateStyle: "medium", timeZone: "UTC" }).format(new Date(isoDate));
  }

  function renderChangelog(app) {
    const release = app.release;
    if (!release || !release.changelog.length) return "";

    const versionsHtml = release.changelog
      .map((entry, idx) => {
        const date = entry.date ? `<span class="changelog-date">${escapeHtml(formatDate(entry.date))}</span>` : "";
        const intro = entry.intro ? `<p>${renderInline(entry.intro)}</p>` : "";
        const sections = entry.sections
          .map(
            (section) => `
            ${section.title ? `<h4>${escapeHtml(section.title)}</h4>` : ""}
            <ul>${section.items.map((item) => `<li>${renderInline(item)}</li>`).join("")}</ul>`
          )
          .join("");
        return `
        <details class="changelog-version"${idx === 0 ? " open" : ""}>
          <summary><strong>v${escapeHtml(entry.version)}</strong>${date}</summary>
          <div class="changelog-body" lang="${escapeHtml(release.changelogLang)}">${intro}${sections}</div>
        </details>`;
      })
      .join("");

    return `
      <section class="changelog">
        <div class="changelog-head">
          <h3>${escapeHtml(t("ui.changelog"))}</h3>
          <a href="${escapeHtml(release.changelogUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("ui.fullChangelog"))}</a>
        </div>
        ${versionsHtml}
      </section>
    `;
  }

  function renderRequirements(app) {
    return `
      <div class="requirements-box">
        <strong>${escapeHtml(t("ui.requirements"))}</strong> ${escapeHtml(app.requirements[currentLang])}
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
          `<button class="filter-pill" type="button" data-filter="${escapeHtml(f.id)}" aria-pressed="${currentFilter === f.id}">${escapeHtml(f.label)}</button>`
      )
      .join("");
  }

  function renderCatalog() {
    const grid = document.getElementById("apps-grid");
    if (!grid) return;

    const list = APPS.filter((a) => currentFilter === "all" || a.category === currentFilter);

    const cardsHtml = list
      .map((app) => {
        const licenseTag = app.license
          ? `<span class="badge badge-green">${escapeHtml(app.license)}</span>`
          : "";
        const downloadHref = app.apkUrl || app.releasesUrl;
        const downloadBtn = downloadHref
          ? `<a class="btn btn-primary btn-sm" href="${escapeHtml(downloadHref)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("ui.downloadApk"))}</a>`
          : "";
        const sourceBtnClass = downloadHref ? "btn btn-secondary btn-sm" : "btn btn-primary btn-sm";

        return `
      <article class="app-card">
        <div class="app-card-top">
          <img src="${escapeHtml(app.icon)}" alt="${escapeHtml(app.name)}" class="app-icon-md" width="54" height="54" />
          <div>
            <h3>${escapeHtml(app.name)}</h3>
            <div class="app-card-tags">
              <span class="badge badge-blue">${escapeHtml(app.version)}</span>
              ${licenseTag}
            </div>
          </div>
        </div>
        <p>${escapeHtml(app.summary[currentLang])}</p>
        <div class="app-card-actions">
          ${downloadBtn}
          <a class="${sourceBtnClass}" href="${escapeHtml(app.repoUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("ui.sourceCode"))}</a>
          <button class="btn btn-secondary btn-sm" type="button" data-open-app="${escapeHtml(app.id)}">${escapeHtml(t("ui.details"))}</button>
        </div>
      </article>`;
      })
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

  function updateLightboxView() {
    const app = APPS.find((a) => a.id === lightboxState.appId);
    const shots = app && app.screenshots;
    if (!shots || !shots.length) return false;

    const total = shots.length;
    const idx = ((lightboxState.index % total) + total) % total;
    lightboxState.index = idx;

    const shot = shots[idx];
    const img = document.getElementById("lightbox-img");
    const cap = document.getElementById("lightbox-caption");
    const counter = document.getElementById("lightbox-counter");
    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");

    img.src = shot.src;
    img.alt = shot.caption[currentLang];
    cap.textContent = shot.caption[currentLang];
    if (counter) counter.textContent = `${idx + 1} / ${total}`;
    if (prevBtn) prevBtn.hidden = total < 2;
    if (nextBtn) nextBtn.hidden = total < 2;
    return true;
  }

  function openLightbox(appId, shotIndex) {
    lightboxState = { appId, index: shotIndex };
    if (!updateLightboxView()) return;
    const dialog = document.getElementById("lightbox");
    if (!dialog.open) dialog.showModal();
  }

  function stepLightbox(delta) {
    const dialog = document.getElementById("lightbox");
    if (!dialog || !dialog.open) return;
    lightboxState.index += delta;
    updateLightboxView();
  }

  function openAppModal(appId) {
    const app = APPS.find((a) => a.id === appId);
    if (!app) return;
    const dialog = document.getElementById("app-modal");
    const content = document.getElementById("app-modal-content");

    content.innerHTML = renderAppDetailsMarkup(app);

    if (!dialog.open) dialog.showModal();
  }

  function setupLightDismissFallback() {
    if ("closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    document.querySelectorAll('dialog[closedby="any"]').forEach((dialog) => {
      let pressedOutside = false;
      dialog.addEventListener("pointerdown", (e) => {
        pressedOutside = e.target === dialog && isOutside(e, dialog);
      });
      dialog.addEventListener("pointerup", (e) => {
        if (pressedOutside && e.target === dialog && isOutside(e, dialog)) {
          dialog.close();
        }
        pressedOutside = false;
      });
    });
  }

  function renderAll() {
    applyStaticI18n();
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
      copyObtainiumUrl(obtBtn.getAttribute("data-obtainium"), obtBtn);
      return;
    }

    const filterBtn = e.target.closest("[data-filter]");
    if (filterBtn) {
      currentFilter = filterBtn.getAttribute("data-filter");
      renderFilters();
      renderCatalog();
      return;
    }

    if (e.target.closest("#lightbox-prev")) {
      stepLightbox(-1);
      return;
    }

    if (e.target.closest("#lightbox-next")) {
      stepLightbox(1);
      return;
    }

    if (e.target.closest("#toast-close")) {
      hideToast();
      return;
    }

    const closeBtn = e.target.closest(".modal-close");
    if (closeBtn) {
      const dialog = closeBtn.closest("dialog");
      if (dialog && dialog.open) dialog.close();
    }
  });

  document.addEventListener("keydown", (e) => {
    const lightbox = document.getElementById("lightbox");
    if (!lightbox || !lightbox.open) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepLightbox(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      stepLightbox(1);
    }
  });

  const toastEl = document.getElementById("toast");
  if (toastEl) {
    toastEl.addEventListener("focusout", () => {
      if (isPopoverOpen(toastEl) || toastEl.classList.contains("is-open")) {
        scheduleToastDismiss();
      }
    });
  }

  document.getElementById("lang-toggle").addEventListener("click", () => {
    currentLang = currentLang === "en" ? "es" : "en";
    setStored("gb_lang", currentLang);
    renderAll();
  });

  document.getElementById("theme-toggle").addEventListener("click", () => {
    const target = getRenderedTheme() === "dark" ? "light" : "dark";
    if (target === getSystemTheme()) {
      removeStored("gb_theme");
    } else {
      setStored("gb_theme", target);
    }
    applyThemeState();
  });

  if (lightQuery && lightQuery.addEventListener) {
    lightQuery.addEventListener("change", () => {
      if (!getStoredThemeOverride()) {
        applyThemeState();
      }
    });
  }

  window.addEventListener("storage", (e) => {
    if (e.key === "gb_theme") applyThemeState();
    if (e.key === "gb_lang" && (e.newValue === "en" || e.newValue === "es")) {
      currentLang = e.newValue;
      renderAll();
    }
  });

  setupLightDismissFallback();
  renderAll();
})();
