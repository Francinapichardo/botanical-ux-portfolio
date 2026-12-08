const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const langToggle = document.getElementById("langToggle");
const roomCards = Array.from(document.querySelectorAll(".room-card"));

const inspectorBadge = document.getElementById("inspectorBadge");
const inspectorStack = document.getElementById("inspectorStack");
const inspectorTitle = document.getElementById("inspectorTitle");
const inspectorDesc = document.getElementById("inspectorDesc");
const inspectorLink = document.getElementById("inspectorLink");
const inspectorNote = document.getElementById("inspectorNote");

const diagStep1 = document.getElementById("diagStep1");
const diagStep2 = document.getElementById("diagStep2");
const diagStep3 = document.getElementById("diagStep3");

const PORTFOLIO_URL = "https://francinapichardo.github.io/francina-portfolio/";
const ATABEY_URL = "https://francinapichardo.github.io/atabey-coffee/";
const GITHUB_URL = "https://github.com/Francinapichardo/atabey-coffee";

let currentLang = "en";
let activeRoomIndex = 0;

const i18nData = {
  en: {
    topBand: "BOTANICAL CLARITY · SPATIAL UX & FULL-STACK ARCHITECTURE",
    nav: {
      rooms: "ROOMS",
      about: "ABOUT ME",
      process: "UX NOTES",
      contact: "CONTACT"
    },
    kicker: "UX ARCHITECT & FULL-STACK DEVELOPER",
    heroTitle: "Calm, structured digital spaces built around people.",
    heroLead:
      "I’m Francina Pichardo. My work bridges architectural spatial logic, thoughtful UX flows, and hands-on engineering so dense systems feel intuitive, grounded, and clear.",
    roomsHead: "SELECT OR HOVER A ROOM TO PEEK INSIDE",
    rooms: [
      {
        title: "UX & JOURNEY ARCHITECTURE",
        sub: "Reducing friction in complex workflows",
        badge: "01 · UX FLOWS & PORTALS",
        stack: "USER JOURNEYS · WIREFRAMES · PYTHON · DJANGO · SQL",
        inspectorTitle: "Full-Stack Property Portal UX",
        inspectorDesc:
          "Designed user pathways and spatial data views that simplify multi-step property discovery into a guided, low-friction experience.",
        s1: "Dense Filters",
        s2: "Guided Flow",
        s3: "Confident Pick",
        cta: "Explore full portfolio →",
        link: PORTFOLIO_URL,
        note: "ROOM 01 // ACTIVE PEEK"
      },
      {
        title: "SPATIAL & ARCHITECTURAL ROOTS",
        sub: "AutoCAD, Revit & structural layout thinking",
        badge: "02 · SPATIAL LOGIC",
        stack: "AUTOCAD · REVIT · PROPORTION · SIGHTLINES",
        inspectorTitle: "From Architectural Space to Screen Hierarchy",
        inspectorDesc:
          "Applying technical drafting discipline, balance, and visual sightlines from architecture to calm, scannable interfaces.",
        s1: "Spatial Plan",
        s2: "Visual Rhythm",
        s3: "Calm UI",
        cta: "See spatial approach →",
        link: PORTFOLIO_URL,
        note: "ROOM 02 // ACTIVE PEEK"
      },
      {
        title: "ATABEY & INTERACTIVE LAB",
        sub: "Day/night UI, reveal cards & Python pipelines",
        badge: "03 · ATABEY & DATA LAB",
        stack: "HTML5 · CSS3 · JAVASCRIPT · PYTHON · BEAUTIFUL SOUP",
        inspectorTitle: "Atabey Concept & Automated Data Pipelines",
        inspectorDesc:
          "Crafted Atabey with day/night atmosphere shifts, vibe/menu picks, and tap-to-reveal cards—alongside automated Python & Beautiful Soup scraping pipelines.",
        s1: "Mood & Vibe",
        s2: "Interactive UI",
        s3: "Live Build",
        cta: "Open Atabey live ↗",
        link: ATABEY_URL,
        note: "ROOM 03 // ACTIVE PEEK"
      },
      {
        title: "JOURNEY, LEADERSHIP & CODE",
        sub: "15+ mentored, Agile sprints & full-stack craft",
        badge: "04 · HUMAN INSIGHT & LEADERSHIP",
        stack: "15+ MENTORED · ONBOARDING · AGILE COLLABORATION",
        inspectorTitle: "Empathy, Onboarding & Team Execution",
        inspectorDesc:
          "Mentored 15+ team members through onboarding and daily workflows, coordinated busy operational floors, and collaborated in Agile engineering teams.",
        s1: "Real People",
        s2: "Clear Guidance",
        s3: "Shared Flow",
        cta: "Browse GitHub repos ↗",
        link: GITHUB_URL,
        note: "ROOM 04 // ACTIVE PEEK"
      }
    ],
    aboutKicker: "ABOUT FRANCINA",
    aboutQuote:
      "“Good design is invisible. It's the bridge that transforms complex logic into a fluid, human experience.”",
    aboutBioHtml: `My background moves naturally between architectural drafting, UX flow design, and software development. Whether I’m shaping user journeys, building interactive front-end experiences like <a href="${GITHUB_URL}" target="_blank" rel="noopener noreferrer">atabey-coffee</a>, or structuring back-end logic in Python, Django, and SQL, I focus on making complexity feel welcoming.`,
    milestonesKicker: "BACKGROUND & MILESTONES",
    m1Title: "UX & Full-Stack Projects",
    m1Desc:
      "Built property portal user flows, data pipelines, and interactive interfaces with clear hierarchy and responsive layouts.",
    m2Title: "Software Engineering Intern",
    m2Desc:
      "Developed automated scraping helpers, parsed API responses, and partnered with teammates in daily Agile standups.",
    m3Title: "Team Leadership & Mentorship",
    m3Desc:
      "Coached and onboarded 15+ team members while organizing high-volume operations with calm precision.",
    processKicker: "UX PROCESS NOTES",
    projects: {
      portal: "Property Portal",
      atabey: "Atabey",
      scraper: "Scraping Pipeline"
    },
    steps: {
      problem: "Challenge",
      approach: "UX Approach",
      outcome: "Result"
    },
    processNotes: {
      portal: {
        title: "Property Portal UX & Guided Discovery",
        linkText: "Explore full portfolio →",
        linkHref: PORTFOLIO_URL,
        problem:
          "Users exploring property listings often face fragmented filters and heavy data tables that slow down decision-making.",
        approach:
          "Structured clear information hierarchy and guided step flows so users can compare options without cognitive overload.",
        outcome:
          "A cleaner, more intuitive browsing flow connecting user intent to structured property data."
      },
      atabey: {
        title: "Atabey — Botanical Café & Interactive Moods",
        linkText: "Open Atabey repository ↗",
        linkHref: GITHUB_URL,
        problem:
          "Visitors browsing a café, plant shop, and botanical bar can feel stuck on static menus or unsure where to start.",
        approach:
          "Designed an interactive atmosphere toggle, vibe/menu prompts, and tap-to-reveal cards that reward curiosity lightly.",
        outcome:
          "A memorable, expressive interface that keeps exploration effortless and joyful."
      },
      scraper: {
        title: "Automated Data Scraping Pipeline (Python & Beautiful Soup)",
        linkText: "Browse GitHub projects ↗",
        linkHref: GITHUB_URL,
        problem:
          "Collecting and organizing structured data manually across pages is repetitive, slow, and prone to human error.",
        approach:
          "Built modular Python & Beautiful Soup extraction scripts paired with clean parsing and organized data outputs.",
        outcome:
          "Faster, repeatable data collection that supports reliable product and analysis workflows."
      }
    },
    contactKicker: "LET’S BUILD TOGETHER",
    contactTitle: "Open to UX design, spatial product thinking, and full-stack collaboration.",
    contactDesc:
      "Based in Orlando, FL—available for thoughtful UX roles, interactive front-end builds, and teams that care about clarity and craft.",
    ctaPortfolio: "Explore Full Portfolio →",
    ctaAtabey: "Atabey Experience ↗",
    ctaGithub: "GitHub Profile ↗",
    drawerTitle: "PORTFOLIO INDEX",
    drawerLinks: {
      top: "Top & Interactive Rooms",
      about: "About Francina",
      process: "UX Process Notes",
      contact: "Contact & Closing"
    }
  },
  es: {
    topBand: "CLARIDAD BOTÁNICA · UX ESPACIAL Y ARQUITECTURA FULL-STACK",
    nav: {
      rooms: "SALAS",
      about: "SOBRE MÍ",
      process: "NOTAS UX",
      contact: "CONTACTO"
    },
    kicker: "ARQUITECTA UX Y DESARROLLADORA FULL-STACK",
    heroTitle: "Espacios digitales calmados y claros, pensados para personas.",
    heroLead:
      "Soy Francina Pichardo. Uno lógica espacial arquitectónica, flujos UX cuidados y desarrollo para que los sistemas complejos se sientan intuitivos y cercanos.",
    roomsHead: "PASA EL CURSOR O TOCA UNA SALA PARA ASOMARTE",
    rooms: [
      {
        title: "UX Y ARQUITECTURA DE RECORRIDOS",
        sub: "Menos fricción en flujos complejos",
        badge: "01 · FLUJOS UX Y PORTALES",
        stack: "RECORRIDOS DE USUARIO · WIREFRAMES · PYTHON · DJANGO · SQL",
        inspectorTitle: "UX para Portal Inmobiliario Full-Stack",
        inspectorDesc:
          "Diseñé recorridos de usuario y vistas estructuradas de datos para convertir búsquedas de varios pasos en un flujo guiado y claro.",
        s1: "Filtros Densos",
        s2: "Flujo Guiado",
        s3: "Decisión Clara",
        cta: "Ver portafolio completo →",
        link: PORTFOLIO_URL,
        note: "SALA 01 // VISTA ACTIVA"
      },
      {
        title: "RAÍCES ESPACIALES Y ARQUITECTURA",
        sub: "AutoCAD, Revit y criterio de composición",
        badge: "02 · LÓGICA ESPACIAL",
        stack: "AUTOCAD · REVIT · PROPORCIÓN · VISUALES",
        inspectorTitle: "Del Espacio Arquitectónico a la Jerarquía en Pantalla",
        inspectorDesc:
          "Llevo el rigor del dibujo técnico, las proporciones y los recorridos espaciales hacia interfaces limpias y fáciles de leer.",
        s1: "Plano Espacial",
        s2: "Ritmo Visual",
        s3: "UI Calmada",
        cta: "Ver enfoque espacial →",
        link: PORTFOLIO_URL,
        note: "SALA 02 // VISTA ACTIVA"
      },
      {
        title: "ATABEY Y LABORATORIO INTERACTIVO",
        sub: "Modo día/noche, cartas revelables y pipelines en Python",
        badge: "03 · ATABEY Y DATOS",
        stack: "HTML5 · CSS3 · JAVASCRIPT · PYTHON · BEAUTIFUL SOUP",
        inspectorTitle: "Concepto Atabey y Pipelines de Datos Automatizados",
        inspectorDesc:
          "Creé Atabey con cambio de ambiente día/noche, selector de vibra/menú y tarjetas revelables, además de scripts en Python y Beautiful Soup.",
        s1: "Ambiente y Vibra",
        s2: "UI Interactiva",
        s3: "Proyecto Vivo",
        cta: "Abrir Atabey en vivo ↗",
        link: ATABEY_URL,
        note: "SALA 03 // VISTA ACTIVA"
      },
      {
        title: "TRAYECTORIA, LIDERAZGO Y CÓDIGO",
        sub: "15+ personas mentorizadas, sprints Ágiles y desarrollo",
        badge: "04 · EMPATÍA Y LIDERAZGO",
        stack: "15+ MENTORIZADOS · ONBOARDING · TRABAJO ÁGIL",
        inspectorTitle: "Empatía, Acompañamiento y Ejecución en Equipo",
        inspectorDesc:
          "Acompañé y formé a más de 15 compañeros en su adaptación y procesos, coordinando operaciones exigentes y colaborando en equipos Ágiles.",
        s1: "Personas Reales",
        s2: "Guía Clara",
        s3: "Flujo Compartido",
        cta: "Ver repositorios en GitHub ↗",
        link: GITHUB_URL,
        note: "SALA 04 // VISTA ACTIVA"
      }
    ],
    aboutKicker: "SOBRE FRANCINA",
    aboutQuote:
      "“El buen diseño es invisible. Es el puente que transforma la lógica compleja en una experiencia fluida y humana.”",
    aboutBioHtml: `Mi recorrido une el dibujo arquitectónico, el diseño de flujos UX y el desarrollo de software. Ya sea diseñando recorridos de usuario, creando experiencias interactivas como <a href="${GITHUB_URL}" target="_blank" rel="noopener noreferrer">atabey-coffee</a> o estructurando lógica en Python, Django y SQL, busco que lo complejo se sienta cercano.`,
    milestonesKicker: "TRAYECTORIA E HITOS",
    m1Title: "Proyectos UX y Full-Stack",
    m1Desc:
      "Desarrollé flujos de usuario para portales inmobiliarios, pipelines de datos e interfaces interactivas con jerarquía clara y diseño adaptable.",
    m2Title: "Prácticas en Ingeniería de Software",
    m2Desc:
      "Construí utilidades de extracción automatizada, procesé respuestas de API y colaboré en dinámicas Ágiles diarias.",
    m3Title: "Liderazgo y Mentoría",
    m3Desc:
      "Acompañé e incorporé a más de 15 compañeros organizando operaciones de alto ritmo con calma y claridad.",
    processKicker: "NOTAS DE PROCESO UX",
    projects: {
      portal: "Portal Inmobiliario",
      atabey: "Atabey",
      scraper: "Pipeline de Datos"
    },
    steps: {
      problem: "Reto",
      approach: "Enfoque UX",
      outcome: "Resultado"
    },
    processNotes: {
      portal: {
        title: "UX en Portal Inmobiliario y Descubrimiento Guiado",
        linkText: "Ver portafolio completo →",
        linkHref: PORTFOLIO_URL,
        problem:
          "Quienes buscan propiedades suelen encontrarse con filtros fragmentados y tablas densas que frenan la toma de decisiones.",
        approach:
          "Organicé una jerarquía clara y pasos guiados para comparar opciones sin saturar la vista.",
        outcome:
          "Un recorrido más limpio e intuitivo entre lo que la persona busca y los datos estructurados."
      },
      atabey: {
        title: "Atabey — Café Botánico y Ambientes Interactivos",
        linkText: "Abrir repositorio de Atabey ↗",
        linkHref: GITHUB_URL,
        problem:
          "Al entrar a un espacio híbrido de café, plantas y barra botánica, las listas estáticas pueden resultar poco claras o abrumadoras.",
        approach:
          "Diseñé un cambio de ambiente día/noche, dinámicas de vibra/menú y tarjetas revelables que invitan a explorar con calma.",
        outcome:
          "Una experiencia expresiva y cercana que mantiene las acciones claras sin perder personalidad."
      },
      scraper: {
        title: "Pipeline Automatizado de Extracción (Python y Beautiful Soup)",
        linkText: "Ver proyectos en GitHub ↗",
        linkHref: GITHUB_URL,
        problem:
          "Reunir y ordenar datos manualmente entre páginas es repetitivo, lento y propenso a errores.",
        approach:
          "Desarrollé scripts modulares con Python y Beautiful Soup para extraer, limpiar y estructurar información de forma consistente.",
        outcome:
          "Recolección de datos más rápida y repetible para apoyar flujos de producto y análisis."
      }
    },
    contactKicker: "CONSTRUYAMOS JUNTOS",
    contactTitle: "Abierta a roles de UX, diseño con enfoque espacial y colaboración full-stack.",
    contactDesc:
      "Desde Orlando, FL—disponible para proyectos y equipos de UX, front-end interactivo y tecnología que valoren la claridad y el cuidado en el detalle.",
    ctaPortfolio: "Ver Portafolio Completo →",
    ctaAtabey: "Experiencia Atabey ↗",
    ctaGithub: "Perfil de GitHub ↗",
    drawerTitle: "ÍNDICE DEL PORTAFOLIO",
    drawerLinks: {
      top: "Inicio y Salas Interactivas",
      about: "Sobre Francina",
      process: "Notas de Proceso UX",
      contact: "Contacto y Cierre"
    }
  }
};

function setText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

function applyLanguage() {
  const dict = i18nData[currentLang];
  root.setAttribute("lang", currentLang);

  setText("i18nTopBand", dict.topBand);
  setText("navRooms", dict.nav.rooms);
  setText("navAbout", dict.nav.about);
  setText("navProcess", dict.nav.process);
  setText("navContact", dict.nav.contact);

  setText("i18nKicker", dict.kicker);
  setText("i18nHeroTitle", dict.heroTitle);
  setText("i18nHeroLead", dict.heroLead);
  setText("i18nRoomsHead", dict.roomsHead);

  roomCards.forEach((card, idx) => {
    const item = dict.rooms[idx];
    if (!item) return;
    const strong = card.querySelector(".room-left strong");
    const p = card.querySelector(".room-left p");
    if (strong) strong.textContent = item.title;
    if (p) p.textContent = item.sub;
  });

  setText("i18nAboutKicker", dict.aboutKicker);
  setText("i18nAboutQuote", dict.aboutQuote);
  const aboutBio = document.getElementById("i18nAboutBio");
  if (aboutBio) aboutBio.innerHTML = dict.aboutBioHtml;

  setText("i18nMilestonesKicker", dict.milestonesKicker);
  setText("m1Title", dict.m1Title);
  setText("m1Desc", dict.m1Desc);
  setText("m2Title", dict.m2Title);
  setText("m2Desc", dict.m2Desc);
  setText("m3Title", dict.m3Title);
  setText("m3Desc", dict.m3Desc);

  setText("i18nProcessKicker", dict.processKicker);
  document.querySelectorAll(".chip").forEach((chip) => {
    const key = chip.dataset.project;
    if (dict.projects[key]) chip.textContent = dict.projects[key];
  });
  document.querySelectorAll(".stage-btn").forEach((btn) => {
    const key = btn.dataset.step;
    if (dict.steps[key]) btn.textContent = dict.steps[key];
  });

  setText("i18nContactKicker", dict.contactKicker);
  setText("i18nContactTitle", dict.contactTitle);
  setText("i18nContactDesc", dict.contactDesc);
  setText("i18nCtaPortfolio", dict.ctaPortfolio);
  setText("i18nCtaAtabey", dict.ctaAtabey);
  setText("i18nCtaGithub", dict.ctaGithub);

  setText("i18nDrawerTitle", dict.drawerTitle);
  setText("dLinkTop", dict.drawerLinks.top);
  setText("dLinkAbout", dict.drawerLinks.about);
  setText("dLinkProcess", dict.drawerLinks.process);
  setText("dLinkContact", dict.drawerLinks.contact);

  selectRoomByIndex(activeRoomIndex);
  updateProcess(true);
}

function selectRoomByIndex(index) {
  const dict = i18nData[currentLang];
  const item = dict.rooms[index];
  if (!item) return;

  activeRoomIndex = index;
  roomCards.forEach((card, idx) => card.classList.toggle("is-active", idx === index));

  inspectorBadge.textContent = item.badge;
  inspectorStack.textContent = item.stack;
  inspectorTitle.textContent = item.inspectorTitle;
  inspectorDesc.textContent = item.inspectorDesc;
  inspectorLink.textContent = item.cta;
  inspectorLink.href = item.link;
  inspectorNote.textContent = item.note;

  diagStep1.textContent = item.s1;
  diagStep2.textContent = item.s2;
  diagStep3.textContent = item.s3;
}

roomCards.forEach((card, idx) => {
  card.addEventListener("mouseenter", () => selectRoomByIndex(idx));
  card.addEventListener("click", () => selectRoomByIndex(idx));
});

themeToggle.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
});

langToggle.addEventListener("click", () => {
  currentLang = currentLang === "en" ? "es" : "en";
  applyLanguage();
});

const projChips = Array.from(document.querySelectorAll(".chip"));
const stepBtns = Array.from(document.querySelectorAll(".stage-btn"));
const processTitle = document.getElementById("processTitle");
const processNoteStage = document.getElementById("processNoteStage");
const processBody = document.getElementById("processBody");
const processLink = document.getElementById("processLink");

let activeProject = "portal";
let activeStep = "problem";
let noteTimer = null;

function updateProcess(instant = false) {
  const dict = i18nData[currentLang];
  const data = dict.processNotes[activeProject];
  if (!data || !processNoteStage || !processBody || !processTitle) return;

  const swapText = () => {
    processTitle.textContent = data.title;
    processBody.textContent = data[activeStep] || "";
    if (processLink) {
      processLink.textContent = data.linkText;
      processLink.href = data.linkHref;
    }
    processNoteStage.classList.remove("is-fading");
    processTitle.classList.remove("is-fading");
  };

  if (instant) {
    swapText();
    return;
  }

  window.clearTimeout(noteTimer);
  processNoteStage.classList.add("is-fading");
  processTitle.classList.add("is-fading");
  noteTimer = window.setTimeout(swapText, 150);
}

projChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    activeProject = chip.dataset.project;
    projChips.forEach((c) => c.classList.toggle("is-active", c === chip));
    updateProcess();
  });
});

stepBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeStep = btn.dataset.step;
    stepBtns.forEach((b) => b.classList.toggle("is-selected", b === btn));
    updateProcess();
  });
});

const drawer = document.getElementById("drawer");
const backdrop = document.getElementById("backdrop");
const drawerOpen = document.getElementById("drawerOpen");
const drawerClose = document.getElementById("drawerClose");
const drawerItems = Array.from(document.querySelectorAll(".drawer-item"));

function toggleDrawer(open) {
  drawer.classList.toggle("is-open", open);
  drawer.setAttribute("aria-hidden", String(!open));
  backdrop.hidden = !open;
}

drawerOpen.addEventListener("click", () => toggleDrawer(true));
drawerClose.addEventListener("click", () => toggleDrawer(false));
backdrop.addEventListener("click", () => toggleDrawer(false));
drawerItems.forEach((item) => item.addEventListener("click", () => toggleDrawer(false)));