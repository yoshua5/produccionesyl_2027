import type { Category, L, LList, Service, SiteDoc } from "./types";

const l = (es: string, en: string): L => ({ es, en });

/* ---------- Textos de interfaz (editables desde el panel) ---------- */
export const defaultUi = {
  "nav.home": l("Inicio", "Home"),
  "nav.about": l("Nosotros", "About us"),
  "nav.interactive": l("Interactive Games", "Interactive Games"),
  "nav.touch": l("Touch & Digital", "Touch & Digital"),
  "nav.entertainment": l("Entertainment", "Entertainment"),
  "nav.production": l("Producción", "Production"),
  "nav.projects": l("Proyectos", "Projects"),
  "nav.contact": l("Contacto", "Contact"),
  "nav.quote": l("Cotización", "Quote"),
  "cats.title": l("Descubre lo que podemos crear.", "Discover what we can create."),
  "cats.explore": l("Ver categoría", "View category"),
  "pillars.title": l("Tu evento, con tecnología que conecta.", "Your event, with technology that connects."),
  "brand.play": l("Reproducir video", "Play video"),
  "projects.title": l("Proyectos", "Projects"),
  "projects.text": l(
    "Experiencias y eventos realizados por Producciones YL.",
    "Experiences and events delivered by Producciones YL.",
  ),
  "projects.all": l("Todos", "All"),
  "projects.empty": l(
    "Estamos preparando nuestro portafolio. Mientras tanto, cuéntanos tu idea y la hacemos realidad.",
    "We are preparing our portfolio. In the meantime, tell us your idea and we will make it happen.",
  ),
  "projects.servicesUsed": l("Servicios utilizados", "Services used"),
  "svc.features": l("Características", "Features"),
  "svc.customization": l("Opciones de personalización", "Customization options"),
  "svc.requirements": l("Requerimientos técnicos", "Technical requirements"),
  "svc.eventTypes": l("Eventos recomendados", "Recommended events"),
  "svc.gallery": l("Galería", "Gallery"),
  "svc.related": l("Servicios relacionados", "Related services"),
  "svc.add": l("Agregar a mi cotización", "Add to my quote"),
  "svc.added": l("Agregado a tu cotización", "Added to your quote"),
  "svc.remove": l("Quitar de la cotización", "Remove from quote"),
  "svc.whatsapp": l("Consultar por WhatsApp", "Ask on WhatsApp"),
  "svc.price": l("Desde", "From"),
  "cat.services": l("Servicios de esta categoría", "Services in this category"),
  "cat.back": l("Todas las categorías", "All categories"),
  "quote.title": l("Solicita tu cotización", "Request your quote"),
  "quote.text": l(
    "Selecciona uno o varios servicios y cuéntanos sobre tu evento. Te responderemos con una propuesta a la medida.",
    "Pick one or more services and tell us about your event. We will reply with a tailored proposal.",
  ),
  "quote.name": l("Nombre", "Name"),
  "quote.company": l("Empresa", "Company"),
  "quote.email": l("Correo electrónico", "Email"),
  "quote.phone": l("Teléfono", "Phone"),
  "quote.date": l("Fecha del evento", "Event date"),
  "quote.city": l("Ciudad", "City"),
  "quote.guests": l("Número de invitados", "Number of guests"),
  "quote.eventType": l("Tipo de evento", "Event type"),
  "quote.services": l("Servicios de interés", "Services of interest"),
  "quote.message": l("Comentarios adicionales", "Additional comments"),
  "quote.select": l("Selecciona…", "Select…"),
  "quote.submit": l("Enviar solicitud", "Send request"),
  "quote.sending": l("Enviando…", "Sending…"),
  "quote.success": l(
    "¡Gracias! Recibimos tu solicitud y te contactaremos pronto.",
    "Thank you! We received your request and will contact you soon.",
  ),
  "quote.successWa": l("Continuar por WhatsApp", "Continue on WhatsApp"),
  "quote.error": l(
    "No pudimos enviar la solicitud. Inténtalo de nuevo o escríbenos por WhatsApp.",
    "We could not send your request. Please try again or write to us on WhatsApp.",
  ),
  "quote.required": l("Este campo es obligatorio", "This field is required"),
  "quote.noServices": l("Aún no has agregado servicios.", "You have not added any services yet."),
  "quote.cart": l("Tu solicitud", "Your request"),
  "quote.waNote": l(
    "Al enviar, guardamos tu solicitud y puedes continuar la conversación por WhatsApp.",
    "When you send, we save your request and you can continue the conversation on WhatsApp.",
  ),
  "quote.types.corporate": l("Evento corporativo", "Corporate event"),
  "quote.types.brand": l("Activación de marca", "Brand activation"),
  "quote.types.expo": l("Exposición / feria", "Expo / trade show"),
  "quote.types.social": l("Evento social", "Social event"),
  "quote.types.entertainment": l("Entretenimiento", "Entertainment"),
  "quote.types.other": l("Otro", "Other"),
  "footer.tagline": l("Interactive Experiences & Event Technology", "Interactive Experiences & Event Technology"),
  "footer.explore": l("Explorar", "Explore"),
  "footer.contact": l("Contacto", "Contact"),
  "footer.rights": l("Todos los derechos reservados.", "All rights reserved."),
  "wa.hello": l(
    "Hola Producciones YL, me gustaría cotizar un evento.",
    "Hello Producciones YL, I would like to quote an event.",
  ),
  "notfound.title": l("Esta página no existe", "This page does not exist"),
  "notfound.back": l("Volver al inicio", "Back to home"),
  "lang.switch": l("Cambiar idioma", "Change language"),
  "menu.open": l("Abrir menú", "Open menu"),
  "menu.close": l("Cerrar menú", "Close menu"),
} satisfies Record<string, L>;
export type UiKey = keyof typeof defaultUi;

/* ---------- Categorías ---------- */
const customization: LList = {
  es: [
    "Logotipos",
    "Colores corporativos",
    "Productos",
    "Interfaces",
    "Mecánicas de juego",
    "Sistemas de puntuación",
    "Tablas de ganadores",
    "Contenido audiovisual",
    "Aplicaciones interactivas",
  ],
  en: [
    "Logos",
    "Corporate colors",
    "Products",
    "Interfaces",
    "Game mechanics",
    "Scoring systems",
    "Winner leaderboards",
    "Audiovisual content",
    "Interactive applications",
  ],
};

const categories: Category[] = [
  {
    id: "cat-interactive",
    slug: "interactive-games",
    icon: "gamepad",
    image: "/photos/tiro-beisbol.jpg",
    title: l("Interactive Games", "Interactive Games"),
    summary: l(
      "Juegos con movimiento, sensores y mecánicas personalizadas para tu marca.",
      "Motion-sensing games with mechanics tailored to your brand.",
    ),
    intro: l(
      "Juegos interactivos que convierten a tus invitados en protagonistas y le dan a tu marca un momento memorable.",
      "Interactive games that turn your guests into protagonists and give your brand a memorable moment.",
    ),
    active: true,
    featured: true,
  },
  {
    id: "cat-touch",
    slug: "touch-experiences",
    icon: "touch",
    image: "/photos/dj-booth-touch.png",
    title: l("Touch Experiences", "Touch Experiences"),
    summary: l(
      "Tótems, pantallas y kioscos táctiles con interfaces y aplicaciones a la medida.",
      "Totems, screens and touch kiosks with custom interfaces and applications.",
    ),
    intro: l(
      "Tecnología táctil para presentar tu marca, tus productos y tu contenido de forma interactiva.",
      "Touch technology to present your brand, products and content interactively.",
    ),
    active: true,
    featured: true,
  },
  {
    id: "cat-digital",
    slug: "digital-experiences",
    icon: "image",
    image: "/photos/loteria-virtual.jpg",
    title: l("Digital Experiences", "Digital Experiences"),
    summary: l(
      "Experiencias digitales personalizadas que conectan a tus invitados con tu evento.",
      "Personalized digital experiences that connect your guests with your event.",
    ),
    intro: l(
      "Experiencias digitales que capturan la participación de tus invitados y la transforman en recuerdos.",
      "Digital experiences that capture your guests' participation and turn it into keepsakes.",
    ),
    active: true,
    featured: true,
  },
  {
    id: "cat-simuladores",
    slug: "simuladores",
    icon: "wheel",
    image: "/photos/futbolito.jpg",
    title: l("Simuladores", "Simulators"),
    summary: l(
      "Simuladores de carreras, deportivos y de conducción para activaciones con adrenalina.",
      "Racing, sports and driving simulators for high-adrenaline activations.",
    ),
    intro: l(
      "Simuladores que atraen a los asistentes y generan competencia y emoción en tu evento.",
      "Simulators that draw attendees in and create competition and excitement at your event.",
    ),
    active: true,
    featured: true,
  },
  {
    id: "cat-entertainment",
    slug: "entertainment",
    icon: "coins",
    image: "/photos/casino.jpg",
    title: l("Entertainment", "Entertainment"),
    summary: l(
      "Casino Night, TV Shows, team building, juegos gigantes y eventos temáticos.",
      "Casino Night, TV shows, team building, giant games and themed events.",
    ),
    intro: l(
      "Entretenimiento para todo tipo de eventos: dinámicas, shows y juegos para que todos participen.",
      "Entertainment for every kind of event: activities, shows and games that get everyone involved.",
    ),
    active: true,
    featured: true,
  },
  {
    id: "cat-production",
    slug: "event-production",
    icon: "layers",
    image: "/photos/stands.jpg",
    title: l("Event Production", "Event Production"),
    summary: l(
      "Audio, video, iluminación, pantallas LED y producción integral de eventos.",
      "Audio, video, lighting, LED screens and full event production.",
    ),
    intro: l(
      "Producción audiovisual y técnica para que tu evento se vea y se escuche como lo imaginaste.",
      "Audiovisual and technical production so your event looks and sounds the way you imagined it.",
    ),
    active: true,
    featured: true,
  },
];

/* ---------- Servicios ---------- */
type Row = [slug: string, es: string, en: string];
const rows: Record<string, Row[]> = {
  "cat-interactive": [
    ["futbol-interactivo", "Fútbol interactivo", "Interactive soccer"],
    ["tenis-interactivo", "Tenis interactivo", "Interactive tennis"],
    ["pong", "PONG", "PONG"],
    ["juegos-deportivos-digitales", "Juegos deportivos digitales", "Digital sports games"],
    ["juegos-con-sensores-de-movimiento", "Juegos con sensores de movimiento", "Motion-sensor games"],
    ["juegos-de-memoria", "Juegos de memoria", "Memory games"],
    ["juegos-de-precision", "Juegos de precisión", "Precision games"],
    ["juegos-personalizados", "Juegos personalizados", "Custom games"],
  ],
  "cat-touch": [
    ["totems-touch", "Tótems touch", "Touch totems"],
    ["pantallas-tactiles", "Pantallas táctiles", "Touch screens"],
    ["kioscos-interactivos", "Kioscos interactivos", "Interactive kiosks"],
    ["juegos-touch", "Juegos touch", "Touch games"],
    ["catalogos-digitales", "Catálogos digitales", "Digital catalogs"],
    ["experiencias-para-exposiciones", "Experiencias para exposiciones", "Experiences for expos"],
    ["aplicaciones-personalizadas", "Aplicaciones personalizadas", "Custom applications"],
  ],
  "cat-digital": [
    ["complices", "Complices", "Complices"],
    ["photo-mosaic", "Photo Mosaic", "Photo Mosaic"],
    ["photo-sketch", "Photo Sketch", "Photo Sketch"],
    ["photo-stand", "Photo Stand", "Photo Stand"],
    ["audio-guest-book", "Audio Guest Book", "Audio Guest Book"],
    ["video-guest-book", "Video Guest Book", "Video Guest Book"],
    ["experiencias-digitales-personalizadas", "Experiencias digitales personalizadas", "Custom digital experiences"],
  ],
  "cat-simuladores": [
    ["simuladores-de-carreras", "Simuladores de carreras", "Racing simulators"],
    ["simuladores-deportivos", "Simuladores deportivos", "Sports simulators"],
    ["experiencias-de-conduccion", "Experiencias de conducción", "Driving experiences"],
    ["juegos-de-competencia", "Juegos de competencia", "Competition games"],
    ["mesas-de-juego", "Mesas de juego y arcades", "Game tables & arcades"],
  ],
  "cat-entertainment": [
    ["casino-night", "Casino Night", "Casino Night"],
    ["team-building", "Team Building", "Team Building"],
    ["tv-shows", "TV Shows", "TV Shows"],
    ["trivia", "Trivia", "Trivia"],
    ["jeopardy", "Jeopardy", "Jeopardy"],
    ["family-feud", "Family Feud", "Family Feud"],
    ["minute-to-win-it", "Minute to Win It", "Minute to Win It"],
    ["juegos-gigantes", "Juegos gigantes", "Giant games"],
    ["kermesses", "Kermesses", "Kermesses"],
    ["eventos-tematicos", "Eventos temáticos", "Themed events"],
    ["eventos-virtuales", "Eventos virtuales", "Virtual events"],
    ["juegos-inflables", "Juegos inflables", "Inflatable games"],
    ["shows-y-performance", "Shows y performance", "Shows & performance"],
  ],
  "cat-production": [
    ["audio-profesional", "Audio profesional", "Professional audio"],
    ["video", "Video", "Video"],
    ["iluminacion", "Iluminación", "Lighting"],
    ["pantallas-led", "Pantallas LED", "LED screens"],
    ["escenografia", "Escenografía", "Set design"],
    ["produccion-audiovisual", "Producción audiovisual", "Audiovisual production"],
    ["produccion-integral-de-eventos", "Producción integral de eventos", "Full event production"],
  ],
};

const featuresByCat: Record<string, LList> = {
  "cat-interactive": {
    es: ["Mecánicas de juego personalizables", "Sistemas de puntuación y tablas de ganadores", "Logotipos y colores de tu marca", "Contenido audiovisual a la medida"],
    en: ["Customizable game mechanics", "Scoring systems and winner leaderboards", "Your brand's logos and colors", "Tailored audiovisual content"],
  },
  "cat-touch": {
    es: ["Interfaces diseñadas para tu marca", "Catálogos y contenido actualizable", "Aplicaciones interactivas a la medida", "Juegos y dinámicas táctiles"],
    en: ["Interfaces designed for your brand", "Updatable catalogs and content", "Custom interactive applications", "Touch games and activities"],
  },
  "cat-digital": {
    es: ["Experiencias personalizadas con tu identidad", "Participación de los invitados en tiempo real", "Recuerdos digitales para compartir", "Contenido audiovisual a la medida"],
    en: ["Experiences personalized with your identity", "Real-time guest participation", "Digital keepsakes to share", "Tailored audiovisual content"],
  },
  "cat-simuladores": {
    es: ["Experiencias de competencia", "Marca y colores personalizables", "Tablas de ganadores", "Ideal para activaciones y exposiciones"],
    en: ["Competitive experiences", "Customizable branding and colors", "Winner leaderboards", "Ideal for activations and expos"],
  },
  "cat-entertainment": {
    es: ["Dinámicas para todo tipo de eventos", "Adaptable a tu público y tu objetivo", "Temáticas y ambientación personalizables", "Participación para todos los invitados"],
    en: ["Activities for every type of event", "Adaptable to your audience and goals", "Customizable themes and ambience", "Participation for every guest"],
  },
  "cat-production": {
    es: ["Producción técnica para tu evento", "Integración con el resto de tus servicios", "Equipo y diseño adaptados al espacio", "Coordinación audiovisual completa"],
    en: ["Technical production for your event", "Integrates with your other services", "Equipment and design adapted to the venue", "Full audiovisual coordination"],
  },
};

const eventTypes: LList = {
  es: ["Eventos corporativos", "Activaciones de marca", "Exposiciones", "Eventos sociales"],
  en: ["Corporate events", "Brand activations", "Expos & trade shows", "Social events"],
};

const customByCat = (catId: string): LList =>
  catId === "cat-interactive" || catId === "cat-touch" || catId === "cat-digital"
    ? customization
    : { es: ["Logotipos", "Colores corporativos", "Contenido audiovisual", "Ambientación"], en: ["Logos", "Corporate colors", "Audiovisual content", "Ambience"] };


/* Imágenes y resúmenes tomados del sitio actual de Producciones YL (produccionesyl.com) */
const overrides: Record<string, { image?: string; gallery?: string[]; es?: string; en?: string }> = {
  "totems-touch": { image: "/photos/dj-booth-touch.png", gallery: ["/photos/totem-touch.jpg"] },
  "pantallas-tactiles": { image: "/photos/dj-booth-touch.png" },
  "juegos-de-precision": { image: "/photos/tiro-beisbol.jpg" },
  "photo-stand": { image: "/photos/photo-collage.jpg", es: "Soluciones fotográficas interactivas: estaciones con branding para crear recuerdos únicos y compartirlos al instante.", en: "Interactive photo solutions: branded stations to create unique keepsakes and share them instantly." },
  "photo-sketch": { image: "/photos/photo-collage.jpg", es: "Ilustraciones personalizadas en tiempo real para crear recuerdos únicos para tus invitados.", en: "Personalized real-time illustrations that create unique keepsakes for your guests." },
  "casino-night": { image: "/photos/casino.jpg", es: "La emoción de Las Vegas con mesas profesionales y billetes personalizados.", en: "The thrill of Las Vegas with professional tables and custom play money." },
  "team-building": { image: "/photos/team-building.jpg", es: "Programas de integración corporativa diseñados para fortalecer el equipo.", en: "Corporate integration programs designed to strengthen the team." },
  "tv-shows": { image: "/photos/tv-show.jpeg", es: "Concursos dinámicos inspirados en formatos famosos de televisión.", en: "Dynamic contests inspired by famous TV formats." },
  "family-feud": { image: "/photos/tv-show.jpeg" },
  "juegos-gigantes": { image: "/photos/juegos-gigantes.jpg", es: "Los juegos de mesa de siempre, ahora a una escala impresionante.", en: "The classic board games, now at an impressive scale." },
  "kermesses": { image: "/photos/dados-locos.jpg", es: "La magia de la feria tradicional con puestos de juegos y snacks.", en: "The magic of the traditional fair with game stalls and snacks." },
  "eventos-tematicos": { image: "/photos/james-bond.png", es: "Conceptualización y producción total de fiestas con temas exclusivos.", en: "Full concept and production of parties with exclusive themes." },
  "eventos-virtuales": { image: "/photos/loteria-virtual.jpg", es: "Dinámicas interactivas 100% online para integrar equipos remotos.", en: "100% online interactive activities to bring remote teams together." },
  "juegos-inflables": { image: "/photos/tiro-beisbol.jpg", es: "Diversión masiva y segura con un amplio catálogo de inflables temáticos.", en: "Safe, large-scale fun with a wide catalog of themed inflatables." },
  "shows-y-performance": { image: "/photos/stomp.png", es: "Artistas de alto nivel y espectáculos visuales impactantes.", en: "Top-level artists and striking visual shows." },
  "mesas-de-juego": { image: "/photos/futbolito.jpg", es: "Diversión interactiva con arcades, simuladores y juegos tradicionales.", en: "Interactive fun with arcades, simulators and traditional games." },
  "audio-profesional": { image: "/photos/audio-video.jpg", es: "Producción técnica de alta gama para un impacto sensorial completo.", en: "High-end technical production for a full sensory impact." },
  "escenografia": { image: "/photos/stands.jpg", es: "Diseño y construcción de espacios que proyectan la esencia de tu marca.", en: "Design and construction of spaces that project the essence of your brand." },
  "produccion-audiovisual": { image: "/photos/stomp.png" },
};

const services: Service[] = [];
for (const cat of categories) {
  const list = rows[cat.id] ?? [];
  list.forEach(([slug, es, en], i) => {
    const sibs = list.filter((r) => r[0] !== slug).slice(0, 3);
    const o = overrides[slug] ?? {};
    services.push({
      id: `svc-${slug}`,
      categoryId: cat.id,
      slug,
      title: l(es, en),
      summary: l(
        o.es ?? `${es} para tu evento, adaptado a tu marca y a tus objetivos.`,
        o.en ?? `${en} for your event, adapted to your brand and goals.`,
      ),
      description: l(
        `${es} de Producciones YL: una experiencia pensada para generar participación y recuerdo en tu evento. La adaptamos a tu marca, a tu espacio y al objetivo de tu activación. Cuéntanos tu idea y te preparamos una propuesta a la medida.`,
        `${en} by Producciones YL: an experience designed to drive participation and memories at your event. We adapt it to your brand, your venue and the goal of your activation. Tell us your idea and we will prepare a tailored proposal.`,
      ),
      image: o.image ?? cat.image,
      gallery: o.gallery ?? [],
      features: featuresByCat[cat.id],
      customization: customByCat(cat.id),
      requirements: l(
        "Los requerimientos de espacio, energía eléctrica y conectividad dependen del evento y se confirman en tu cotización.",
        "Space, power and connectivity requirements depend on the event and are confirmed in your quote.",
      ),
      eventTypes,
      related: sibs.map((r) => `svc-${r[0]}`),
      active: true,
      featured: i < 2,
    });
  });
}

export const seedDoc: SiteDoc = {
  version: 1,
  settings: {
    brand: { name: "Producciones YL", logo: "" },
    contact: {
      whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "526648365290",
      email: "produccionesyl@gmail.com",
      phone: "+52 664 836 5290",
      phone2: "+1 858 740 4047",
      address: l("", ""),
      hours: l("", ""),
    },
    social: { instagram: "https://www.instagram.com/produccionesyl/", facebook: "https://www.facebook.com/produccionesyl/", tiktok: "", youtube: "", linkedin: "" },
    theme: {
      accent: "#7c5cff",
      accent2: "#3b82f6",
      cyan: "#22d3ee",
      bg: "#05060f",
      fontDisplay: "space-grotesk",
      fontBody: "inter",
    },
    showPrices: false,
  },
  ui: defaultUi,
  hero: {
    eyebrow: l("ENTERTAINMENT · TECHNOLOGY · EXPERIENCES", "ENTERTAINMENT · TECHNOLOGY · EXPERIENCES"),
    titleLead: l("No solo producimos eventos. Creamos", "We don't just produce events. We create"),
    titleAccent: l("experiencias.", "experiences."),
    text: l(
      "Fusionamos creatividad, tecnología y entretenimiento para transformar la manera en que las personas interactúan.",
      "We blend creativity, technology and entertainment to transform the way people interact.",
    ),
    ctaPrimary: l("Explora experiencias", "Explore experiences"),
    ctaSecondary: l("Cotiza tu evento", "Quote your event"),
    slides: [
      { id: "s1", image: "/photos/hero-people.png", label: l("Experiencias interactivas", "Interactive experiences") },
      { id: "s2", image: "/photos/dj-booth-touch.png", label: l("Tecnología táctil", "Touch technology") },
      { id: "s3", image: "/photos/tv-show.jpeg", label: l("TV Shows y dinámicas", "TV shows & game formats") },
      { id: "s4", image: "/photos/team-building.jpg", label: l("Team building", "Team building") },
    ],
  },
  pillars: [
    { id: "p1", icon: "gamepad", title: l("Juegos interactivos", "Interactive games"), text: l("que sorprenden", "that surprise") },
    { id: "p2", icon: "layers", title: l("Experiencias digitales", "Digital experiences"), text: l("personalizadas", "tailor-made") },
    { id: "p3", icon: "users", title: l("Entretenimiento", "Entertainment"), text: l("para todo tipo de eventos", "for every kind of event") },
    { id: "p4", icon: "play", title: l("Producción integral", "Full production"), text: l("con tecnología de alto nivel", "with high-end technology") },
  ],
  custom: {
    title: l("Tu imaginación. Nuestra tecnología.", "Your imagination. Our technology."),
    text: l(
      "Diseñamos y desarrollamos experiencias interactivas personalizadas para conectar a las personas con tu marca.",
      "We design and develop custom interactive experiences that connect people with your brand.",
    ),
    items: customization,
    button: l("Desarrollemos tu idea", "Let's develop your idea"),
    whatsappButton: l("Hablemos de tu próximo evento", "Let's talk about your next event"),
  },
  brand: {
    eyebrow: "PRODUCCIONES YL",
    title1: l("BEYOND", "BEYOND"),
    title2: l("ENTERTAINMENT.", "ENTERTAINMENT."),
    subtitle: l("Interactive Experiences & Event Technology", "Interactive Experiences & Event Technology"),
    video: "",
    poster: "/photos/stands.jpg",
  },
  about: {
    eyebrow: l("NUESTRA HISTORIA", "OUR STORY"),
    title: l("Más de 35 años creando experiencias", "Over 35 years creating experiences"),
    paragraphs: [
      l(
        "En Producciones YL, no solo organizamos eventos; diseñamos momentos que perduran en la memoria. Con más de tres décadas de trayectoria, nos hemos consolidado como líderes en la industria de la producción de eventos en México.",
        "At Producciones YL we don't just organize events; we design moments that last. With more than three decades of experience, we have become leaders in event production in Mexico.",
      ),
      l(
        "Nuestra filosofía se basa en la excelencia operativa y la innovación constante. Contamos con equipo propio de audio, video, iluminación y una vasta gama de servicios de entretenimiento que nos permiten garantizar el éxito de cada proyecto, desde íntimas reuniones sociales hasta masivas convenciones corporativas.",
        "Our philosophy is built on operational excellence and constant innovation. We own our audio, video and lighting equipment and offer a wide range of entertainment services, so we can ensure the success of every project, from intimate social gatherings to massive corporate conventions.",
      ),
    ],
    stats: [
      { id: "st1", value: "35+", label: l("Años de éxito", "Years of success") },
      { id: "st2", value: "5000+", label: l("Eventos realizados", "Events delivered") },
    ],
    image: "/photos/stomp.png",
  },
  categories,
  services,
  projects: [],
  projectFilters: [
    { id: "interactive", label: l("Juegos interactivos", "Interactive games") },
    { id: "brand", label: l("Activaciones de marca", "Brand activations") },
    { id: "corporate", label: l("Eventos corporativos", "Corporate events") },
    { id: "expo", label: l("Exposiciones", "Expos") },
    { id: "entertainment", label: l("Entretenimiento", "Entertainment") },
    { id: "av", label: l("Producción audiovisual", "Audiovisual production") },
    { id: "social", label: l("Eventos sociales", "Social events") },
  ],
  pages: {
    home: {
      title: l("Producciones YL | Experiencias interactivas y tecnología para eventos", "Producciones YL | Interactive experiences & event technology"),
      description: l(
        "Juegos interactivos, tótems touch, experiencias digitales, simuladores, entretenimiento y producción de eventos.",
        "Interactive games, touch totems, digital experiences, simulators, entertainment and event production.",
      ),
    },
    projects: {
      title: l("Proyectos | Producciones YL", "Projects | Producciones YL"),
      description: l("Portafolio de eventos y experiencias de Producciones YL.", "Portfolio of events and experiences by Producciones YL."),
    },
    quote: {
      title: l("Cotiza tu evento | Producciones YL", "Quote your event | Producciones YL"),
      description: l("Solicita una cotización para tu evento con uno o varios servicios.", "Request a quote for your event with one or several services."),
    },
  },
};
