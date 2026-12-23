// Al recargar, quita el # de la sección visitada y vuelve al inicio.
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
if (performance.getEntriesByType('navigation')[0]?.type === 'reload') {
  if (location.hash) history.replaceState(history.state, '', location.pathname + location.search);
  // Vuelve al principio sin animación y restaura el comportamiento anterior del scroll.
  const resetScroll = () => {
    const root = document.documentElement;
    const previousBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    root.style.scrollBehavior = previousBehavior;
  };
  resetScroll();
  addEventListener('load', resetScroll, { once: true });
  addEventListener('pageshow', resetScroll, { once: true });
}

// Reproduce el video del hero sin sonido en navegadores compatibles.
const video = document.querySelector('.hero__video');
if (video) {
  video.muted = true;
  video.play().catch(() => {});
}

// Muestra el botón para volver arriba después de comenzar a desplazarse.
const backToTop = document.querySelector('.back-to-top');
if (backToTop) {
  // Oculta el botón cerca del inicio y lo muestra después de bajar 160 píxeles.
  const updateBackToTop = () => { backToTop.hidden = window.scrollY < 160; };
  addEventListener('scroll', updateBackToTop, { passive: true });
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }));
  updateBackToTop();
}

// Abre y cierra el menú móvil y actualiza sus atributos de accesibilidad.
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('#main-nav');
if (menuToggle && mainNav) {
  // Sincroniza el aspecto del menú con el estado anunciado a lectores de pantalla.
  const setMenu = open => {
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    mainNav.classList.toggle('is-open', open);
    menuToggle.parentElement.classList.toggle('is-open', open);
    menuToggle.closest('.header').classList.toggle('menu-open', open);
  };
  menuToggle.addEventListener('click', () => setMenu(menuToggle.getAttribute('aria-expanded') !== 'true'));
  mainNav.addEventListener('click', event => { if (event.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
      const focusInsideNav = mainNav.contains(document.activeElement);
      setMenu(false);
      if (focusInsideNav) menuToggle.focus();
    }
  });
  addEventListener('resize', () => { if (innerWidth > 700) setMenu(false); });
}

// Categorías y nombres visibles en la sección de tecnologías.
const techGroups = [
  { title: 'Frontend', items: [
    'HTML','CSS','JavaScript','TypeScript','Tailwind CSS','React','Next.js','Angular','Vite'
  ]},
  { title: 'Backend', items: [
    'Node.js','Express','NestJS','Python','FastAPI','Pydantic','Java','Hibernate','Maven'
  ]},
  { title: 'Herramientas', items: [
    'Git','GitHub','IntelliJ IDEA','VS Code','Jira','Trello'
  ]},
  { title: 'Despliegue e infraestructura', items: [
    'GitHub Actions','Docker','Vercel','Dokploy','Cloudflare','Supabase'
  ]},
  { title: 'Inteligencia artificial', items: [
    'LangChain','Claude Code','Codex','OpenCode','Hermes','Antigravity','LM Studio'
  ]},
  { title: 'Automatización y scripting', items: [
    'n8n','Playwright','Selenium','R','Bash','Batch','PowerShell'
  ]},
  { title: 'Bases de datos', items: [
    'PostgreSQL','MySQL','MongoDB','H2','Redis','SQLite'
  ]},
  { title: 'Testing y APIs', items: [
    'Jest','Vitest','pytest','Postman','Swagger UI','Meta API'
  ]}
];

// Relaciona cada tecnología con su logo local y construye las tarjetas.
const techGrid = document.querySelector('#tech-grid');
if (techGrid) {
  const localLogos = {
    'HTML':'html5','CSS':'css3','JavaScript':'javascript','TypeScript':'typescript','Tailwind CSS':'tailwindcss','React':'react','Next.js':'nextjs','Angular':'angular','Vite':'vite',
    'Node.js':'nodejs','Express':'express','NestJS':'nestjs','Python':'python','FastAPI':'fastapi','Pydantic':'pydantic','Java':'java','Hibernate':'hibernate','Maven':'maven',
    'PostgreSQL':'postgresql','MySQL':'mysql','MongoDB':'mongodb','H2':'h2','Redis':'redis','SQLite':'sqlite','Jest':'jest','Vitest':'vitest','pytest':'pytest','Postman':'postman','Swagger UI':'swagger','Meta API':'meta',
    'Git':'git','GitHub':'github','GitHub Actions':'githubactions','Docker':'docker','Vercel':'vercel','Dokploy':'dokploy','Cloudflare':'cloudflare','Supabase':'supabase','IntelliJ IDEA':'intellij','VS Code':'vscode','Jira':'jira','Trello':'trello',
    'n8n':'n8n','Playwright':'playwright','Selenium':'selenium','LangChain':'langchain','Claude Code':'claude','Codex':'codex','OpenCode':'opencode','Hermes':'hermes','Antigravity':'antigravity','LM Studio':'lmstudio','R':'r','Bash':'bash','Batch':'batch','PowerShell':'powershell'
  };
  const lightLogoNames = new Set(['Next.js', 'Express', 'GitHub', 'Vercel', 'Codex', 'Pydantic', 'LangChain', 'Meta API', 'Batch']);
  // Crea una tarjeta por tecnología y usa sus iniciales si no tiene logo asignado.
  const renderTechCard = name => {
    const logoKey = localLogos[name];
    const logoClasses = ['tech__logo', logoKey ? '' : 'tech__logo--fallback', name === 'Dokploy' ? 'tech__logo--white-bg' : ''].filter(Boolean).join(' ');
    const imgClass = lightLogoNames.has(name) ? ' class="tech__logo--light"' : name === 'n8n' ? ' class="tech__logo--n8n"' : '';
    const logoMarkup = logoKey ? `<img src="tech-logos/${logoKey}.svg?v=4" alt="" loading="lazy" decoding="async"${imgClass}>` : '';
    return `<div class="tech" title="${name}"><span class="${logoClasses}" aria-hidden="true" data-mark="${name.slice(0, 2)}">${logoMarkup}</span><span class="tech__name">${name}</span></div>`;
  };
  techGrid.innerHTML = techGroups.map(group => `
    <section class="stack__group"><h3>${group.title}</h3><div class="tech-list">${group.items.map(renderTechCard).join('')}</div></section>
  `).join('');
}

// Sincroniza los fotogramas del fondo con la posición del scroll.
const journey = document.querySelector('.journey');
const canvas = document.querySelector('.journey__canvas');
if (journey && canvas) {
  const contexto = canvas.getContext('2d');
  const experience = document.querySelector('#experiencia');
  const totalFotogramas = 40;
  const fotogramas = new Map();
  let fotogramaActual = 1;
  let actualizacionPendiente = false;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  // Dibuja la imagen centrada y la ajusta para cubrir el fondo sin deformarla.
  function dibujarFotograma(image) {
    const width = canvas.clientWidth, height = canvas.clientHeight;
    if (!width || !height) return;
    const ratio = Math.min(devicePixelRatio || 1, 2);
    const targetWidth = Math.round(width * ratio);
    const targetHeight = Math.round(height * ratio);
    if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
      canvas.width = targetWidth;
      canvas.height = targetHeight;
    }
    const scale = Math.max(canvas.width / image.width, canvas.height / image.height);
    const scaledWidth = image.width * scale, scaledHeight = image.height * scale;
    contexto.drawImage(image, (canvas.width - scaledWidth) / 2, (canvas.height - scaledHeight) / 2, scaledWidth, scaledHeight);
  }
  // Carga cada imagen una sola vez y la reutiliza al volver hacia arriba.
  // Solo dibuja la imagen si sigue correspondiendo a la posición actual.
  function cargarFotograma(index) {
    if (fotogramas.has(index)) { const image = fotogramas.get(index); if (image.complete && image.naturalWidth && index === fotogramaActual) dibujarFotograma(image); return; }
    const image = new Image(); fotogramas.set(index, image);
    image.onload = () => { if (index === fotogramaActual) dibujarFotograma(image); };
    image.onerror = () => { fotogramas.delete(index); };
    image.src = `frames/${String(index).padStart(3, '0')}.jpg?v=2`;
  }
  // Calcula el progreso del scroll y lo traduce al número de fotograma.
  // La posición de experiencia determina cuándo comienza y termina la explosión.
  function update() {
    actualizacionPendiente = false;
    const rect = journey.getBoundingClientRect();
    const earlyStart = innerHeight * .55;
    const distance = Math.max(1, journey.offsetHeight - innerHeight + earlyStart);
    const position = Math.max(0, Math.min(distance, -rect.top + earlyStart));
    const experienceTop = experience ? experience.getBoundingClientRect().top - rect.top : distance;
    const start = Math.max(1, Math.min(distance - 3, experienceTop - innerHeight * .65 + earlyStart));
    const peak = Math.max(start + 1, Math.min(distance - 2, experienceTop - innerHeight * .2 + earlyStart));
    const end = Math.max(peak + 1, Math.min(distance, experienceTop + (experience?.offsetHeight || 0) * .8 - innerHeight * .25 + earlyStart));
    // La explosión termina durante la experiencia; luego se mantiene el último fotograma.
    // Adelanta el movimiento durante las primeras secciones sin cambiar el momento de la explosión.
    const progress = position < start ? .62 * Math.pow(position / start, .7)
      : position < peak ? .62 + .13 * (position - start) / (peak - start)
      : position < end ? .75 + .25 * (position - peak) / (end - peak) : 1;
    fotogramaActual = reducedMotion.matches ? 1 : Math.min(totalFotogramas, 1 + Math.round(progress * (totalFotogramas - 1)));
    cargarFotograma(fotogramaActual);
    // Adelanta la carga de los fotogramas cercanos para suavizar el recorrido.
    if (!reducedMotion.matches) for (let offset = 1; offset <= 2; offset++) { if (fotogramaActual + offset <= totalFotogramas) cargarFotograma(fotogramaActual + offset); if (fotogramaActual - offset >= 1) cargarFotograma(fotogramaActual - offset); }
  }
  // Agrupa los eventos de scroll y redimensionado en una actualización por cuadro.
  function programarActualizacion() { if (!actualizacionPendiente) { actualizacionPendiente = true; requestAnimationFrame(update); } }
  addEventListener('scroll', programarActualizacion, { passive: true });
  addEventListener('resize', programarActualizacion);
  reducedMotion.addEventListener('change', programarActualizacion);
  update();
}
