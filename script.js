// ============================================================
// script.js — Traducciones, setLanguage, i18n, legal pages
// ============================================================

// AOS (por si se carga antes que la librería; guard)
if (window.AOS && typeof window.AOS.init === 'function') {
    AOS.init({ duration: 800, once: false, mirror: true });
}

/* ===== CMS content overrides (owner-editable without changing design) ===== */
window.applyContentOverrides = function () {
    const overrides = window.portfolioContentOverrides || {};
    const file = (location.pathname.split('/').pop() || 'index.html') || 'index.html';
    const lang = (typeof currentLang !== 'undefined' ? currentLang : (localStorage.getItem('jp_lang') || 'es'));
    const values = overrides?.[file]?.[lang] || {};
    Object.entries(values).forEach(([key, value]) => {
         if (file === 'index.html' && ['hero.subtitle', 'hero.greeting', 'hero.name', 'hero.description'].includes(key)) return;
        document.querySelectorAll(`[data-i18n="${CSS.escape(key)}"]`).forEach(el => {
            el.innerHTML = String(value ?? '');
        });
        document.querySelectorAll(`[data-i18n-placeholder="${CSS.escape(key)}"]`).forEach(el => {
            el.setAttribute('placeholder', String(value ?? ''));
        });
    });
};

/* ===== IDIOMA ACTUAL (declarado ANTES de usarse — fix TDZ) ===== */
let currentLang = 'es';

const translations = {
    es: {
        "nav.home": "Inicio",
        "nav.about": "Sobre mí",
        "nav.skills": "Habilidades",
        "nav.services": "Servicios",
        "nav.store": "Tienda",
        "nav.projects": "Proyectos",
        "nav.testimonials": "Testimonios",
        "nav.contact": "Contáctame",
        "nav.contact_short": "Contacto",
        "nav.contact": "Contáctame",
        "nav.contact_short": "Contacto",
        "nav.blog": "Blog",
        "nav.portfolio": "Ver Portafolio",
        "nav.portfolio_short": "Portafolio",
        "hero.subtitle": "Diseño digital pensado para las personas.",
        "hero.greeting": "Diseño y Estrategia",
        "hero.name": "para tu Marca",
        "hero.description": "Soluciones digitales de alto impacto. Combino diseño, tecnología e IA para hacer crecer tu negocio.",
        "hero.btn_projects": "Ver proyectos",
        "hero.btn_contact": "Hablemos",
        "hero.stat_years": "Años de experiencia",
        "hero.stat_projects": "Proyectos realizados",
        "hero.stat_certs": "Certificaciones",
        "about.label": "Conóceme",
        "about.title": "Diseño + Estrategia = Impacto",
        "about.subtitle": "Mi enfoque va más allá de lo estético: construyo experiencias digitales que conectan y generan resultados.",
        "about.heading": "Apasionado por la creación digital",
        "about.p1": "Soy un creador digital con experiencia en diseño web (UI/UX), optimización SEO y marketing basado en datos. Ayudo a empresas y emprendedores a construir una identidad digital fuerte, funcional y memorable.",
        "about.specialty_label": "Especialidad:",
        "about.specialty_text": "Landing pages optimizadas, CMS (WordPress/Webflow), investigación UX y edición con IA.",
        "about.lang_fr": "Francés",
        "about.lang_fr_level": "Nativo",
        "about.lang_ht": "Creole",
        "about.lang_ht_level": "Nativo",
        "about.lang_es": "Español",
        "about.lang_es_level": "Fluido",
        "about.lang_en": "Inglés",
        "about.lang_en_level": "Intermedio-Avanzado",
        "about.experience": "Freelance · JamsLab Studio (2023-2025)",
        "cert.website_title": "Website Design",
        "cert.website_org": "HP LIFE · 2024",
        "cert.ai_title": "AI Technology for Business",
        "cert.ai_org": "HP LIFE · 2024",
        "cert.canva_title": "Canva Design",
        "cert.canva_org": "Canva · 2024",
        "cert.dm_title": "Digital Marketing",
        "cert.dm_org": "HubSpot Academy · 2025",
        "cert.data_title": "Data Analytics",
        "cert.data_org": "Databricks / Simplilearn · 2025",
        "skills.label": "Experiencia técnica",
        "skills.title": "Mis herramientas",
        "skills.subtitle": "Desde diseño y desarrollo hasta estrategia digital y análisis de datos.",
        "skill.responsive": "Responsive Design",
        "skill.ux": "UX Research",
        "skill.landing": "Landing Pages",
        "skill.cms": "CMS Management",
        "skill.ai": "IA & Edición",
        "projects.label": "Portafolio",
        "projects.title": "Proyectos destacados",
        "projects.subtitle": "Casos de éxito donde el diseño y la estrategia digital marcaron la diferencia.",
        "proj1.title": "Santo Sabor · Rediseño de identidad",
        "proj1.desc": "Rediseño de identidad digital para marca local. Experiencia web moderna, funcional y visualmente impactante. Rol: UI/UX Designer & Web Developer.",
        "proj1.result": "+40% tiempo de permanencia · mejora en conversión",
        "proj2.title": "StudyFlow AI · App educativa",
        "proj2.desc": "Aplicación educativa impulsada por IA para hacer el aprendizaje más organizado, intuitivo y personalizado. Arquitectura de información, UI/UX y prototipado.",
        "proj2.result": "Aprendizaje personalizado con IA",
        "proj3.title": "Burger King · Rediseño conceptual",
        "proj3.desc": "Rediseño conceptual de interfaz web para Burger King, enfocado en experiencia moderna, visualmente atractiva y centrada en productos.",
        "proj3.result": "Experiencia moderna y atractiva",
        "proj4.title": "Sabor Urbano · E-commerce conceptual",
        "proj4.desc": "Demo premium para cafetería de especialidad. Interfaz minimalista con efecto glass, carrito funcional, filtros por categoría y sistema de múltiples idiomas integrado.",
        "proj4.result": "Experiencia de usuario fluida y diseño de vanguardia",
        "proj5.title": "Aetheris · Landing page interactiva",
        "proj5.desc": "Experiencia web inmersiva para una marca de computación espacial. Interfaz con efecto glass, animaciones 3D fluidas con Three.js, scroll suave con Lenis y diseño futurista.",
        "proj5.result": "Interactividad 3D y experiencia de usuario de vanguardia",
        "testimonials.label": "Opiniones",
        "testimonials.title": "Lo que dicen mis clientes",
        "testimonials.subtitle": "Personas y empresas que han confiado en mí para potenciar su presencia digital.",
        "testimonial1.text": "\"Jamsle transformó por completo nuestra web. El diseño es impecable y nuestras ventas online se dispararon. Muy profesional y atento a cada detalle.\"",
        "testimonial1.name": "María Gómez",
        "testimonial1.role": "Directora de EcoGreen",
        "testimonial2.text": "\"Excelente trabajo en el rediseño de nuestro spa. El nuevo sitio es moderno, rápido y ha aumentado las reservas de forma significativa. Muy recomendable.\"",
        "testimonial2.name": "Carlos Pérez",
        "testimonial2.role": "Gerente de Bella Vista Spa",
        "testimonial3.text": "\"La estrategia SEO de Jamsle llevó nuestro blog al primer lugar en Google. El tráfico orgánico creció más de un 120% en pocos meses. Un verdadero experto.\"",
        "testimonial3.name": "Laura Díaz",
        "testimonial3.role": "Fundadora de TechLab RD",
        "certs.label": "Formación continua",
        "certs.title": "Certificaciones",
        "contact.label": "Conectemos",
        "contact.title": "¿Hablamos de tu próximo proyecto?",
        "contact.subtitle": "Estoy a un mensaje de distancia. Cuéntame tu idea y la hacemos realidad.",
        "contact.info_title": "Información de contacto",
        "contact.info_desc": "Puedes escribirme por cualquiera de estos medios o a través de mis redes profesionales.",
        "contact.form_name": "Nombre completo",
        "contact.form_email": "Correo electrónico",
        "contact.form_subject": "Asunto",
        "contact.form_message": "Cuéntame sobre tu proyecto...",
        "contact.form_submit": "Enviar mensaje",
        "footer.tagline": "Diseño web & Marketing Digital",
        "footer.copyright": "© 2026 Wilkyjams Dev · Diseño web & Marketing Digital",
        "cart.aria": "Carrito",
        "cart.decrease": "Disminuir cantidad",
        "cart.increase": "Aumentar cantidad",
        "services.hero_label": "Servicios",
        "services.hero_title_prefix": "Soluciones digitales a la medida de tu ",
        "services.hero_title_highlight": "marca",
        "services.hero_title": "Soluciones digitales a la medida de tu marca",
        "services.hero_desc": "Diseño web, marketing digital y estrategia de marca en paquetes claros, o hechos completamente a tu medida.",
        "services.plans_label": "Planes",
        "services.plans_title": "Elige el paquete ideal para ti",
        "services.plans_desc": "Precios de referencia en dólares (USD). Cada proyecto se ajusta según alcance, plazos y contenido.",
        "services.request": "Solicitar",
        "services.popular": "Más elegido",
        "services.custom_prefix": "¿Necesitas algo diferente?",
        "services.custom_link": "Cuéntame tu proyecto",
        "services.custom_suffix": "y armamos una propuesta a tu medida.",
        "services.process_label": "Cómo trabajamos",
        "services.process_title": "De la idea al lanzamiento",
        "services.process_desc": "Un proceso simple y transparente, pensado para que siempre sepas en qué etapa está tu proyecto.",
        "services.cta_title": "¿Listo para empezar tu proyecto?",
        "services.cta_desc": "Escríbeme y conversemos sobre cómo llevar tu marca al siguiente nivel.",
        "services.view": "Ver servicios",
        
"services.home.label": "NUESTRAS ESPECIALIDADES",
"services.home.title": "Soluciones digitales para impulsar tu negocio",
"services.home.desc": "Combinamos tecnología, diseño y estrategia para crear experiencias digitales que aportan valor a las marcas.",
"services.home.web.title": "Web Development",
"services.home.web.desc": "Desarrollamos sitios web profesionales, landing pages y plataformas digitales adaptadas a los objetivos de cada negocio.",
"services.home.uiux.title": "UI/UX Design",
"services.home.uiux.desc": "Diseñamos interfaces intuitivas y experiencias digitales centradas en las necesidades de las personas.",
"services.home.marketing.title": "Digital Marketing",
"services.home.marketing.desc": "Fortalecemos la presencia digital mediante estrategia de contenido, posicionamiento y comunicación de marca.",
"services.home.solutions.title": "Digital Solutions",
"services.home.solutions.desc": "Integramos herramientas, automatizaciones y soluciones digitales para optimizar procesos y conectar servicios.",
"services.home.explore": "Explore All Services",
        "aboutpage.hero_label": "Sobre Wilkyjams Dev",
        "aboutpage.hero_title_prefix": "Soluciones digitales para ",
        "aboutpage.hero_title_highlight": "marcas que quieren avanzar",
        "aboutpage.hero_title": "Detrás de cada diseño hay una historia",
        "aboutpage.hero_desc": "En Wilkyjams Dev transformamos ideas en experiencias digitales que ayudan a las marcas y negocios a proyectar una presencia online sólida. Combinamos desarrollo web, diseño UI/UX y marketing digital para crear soluciones funcionales, atractivas y pensadas para conectar con las personas, fortalecer la identidad de cada marca y apoyar sus objetivos de crecimiento.",
        "aboutpage.bio_title": "Un estudio digital independiente",
        "aboutpage.values_label": "Nuestra filosofía",
        "aboutpage.values_title": "Principios que guían cada proyecto",
        "aboutpage.timeline_label": "Nuestro proceso",
        "aboutpage.timeline_title": "De la idea a una solución digital",
        "aboutpage.cta_title": "Hagamos realidad tu próximo proyecto",
        "aboutpage.cta_desc": "Conoce cómo Wilkyjams Dev puede ayudarte a construir una presencia digital coherente con los objetivos de tu negocio.",
        "contactpage.hero_label": "Conectemos",
        "contactpage.hero_title_prefix": "Hablemos de tu ",
        "contactpage.hero_title_highlight": "próximo proyecto",
        "contactpage.hero_title": "Hablemos de tu próximo proyecto",
        "contactpage.hero_desc": "Elige el canal que prefieras. Normalmente respondo en menos de 24 horas.",
        "contactpage.form_title": "Cuéntame sobre tu proyecto",
        "contactpage.form_desc": "Entre más detalles me des, más rápido podré prepararte una propuesta ajustada a lo que necesitas.",
        "contactpage.faq_label": "Preguntas frecuentes",
        "contactpage.faq_title": "Antes de escribirme",
        "contactpage.modal_title": "¡Mensaje listo para enviar!",
        "contactpage.close": "Cerrar",
        "store.hero_label": "Tienda digital",
        "store.hero_title_prefix": "Productos digitales ",
        "store.hero_title_highlight": "listos para usar",
        "store.hero_title": "Productos digitales listos para usar",
        "store.hero_desc": "Logos, sitios web, landing pages, apps, flyers, tarjetas de presentación y sesiones de fotos — todo lo que tu marca necesita, en un solo lugar.",
        "store.all": "Todos",
        "store.logos": "Logos",
        "store.web": "Sitios Web",
        "store.landing": "Landing Pages",
        "store.apps": "Apps",
        "store.flyers": "Flyers",
        "store.business_cards": "Business Cards",
        "store.photo": "Fotografía",
        "store.how_title": "¿Cómo funciona la compra?",
        "store.how_desc": "Agrega los productos que necesitas al carrito y finaliza tu pedido por WhatsApp. Coordinamos el pago por el canal acordado y te entrego el archivo o proyecto una vez confirmado.",
        "footer.description": "Diseño web, marketing digital y productos digitales listos para hacer crecer tu marca.",
        "footer.navigation": "Navegación",
        "footer.services": "Servicios",
        "footer.contact": "Contacto",
        "footer.web_design": "Diseño web",
        "footer.digital_marketing": "Marketing digital",
        "footer.store": "Tienda de productos",
        "footer.whatsapp": "WhatsApp",
        "plans.per_project": "/ proyecto",
        "plans.landing.title": "Landing Page",
        "plans.landing.desc": "Ideal para lanzar un producto, servicio o campaña específica.",
        "plans.landing.f1": "Diseño de 1 página (una sola sección larga)",
        "plans.landing.f2": "Responsive (móvil, tablet, escritorio)",
        "plans.landing.f3": "Formulario de contacto",
        "plans.landing.f4": "Optimización SEO básica",
        "plans.landing.f5": "Panel de administración",
        "plans.full.title": "Sitio Web Completo",
        "plans.full.desc": "Un sitio multi-página para presentar tu negocio de forma profesional.",
        "plans.full.f1": "Hasta 5 páginas (Inicio, Sobre, Servicios, Contacto...)",
        "plans.full.f2": "Diseño 100% personalizado",
        "plans.full.f3": "Responsive + animaciones",
        "plans.full.f4": "SEO on-page + Google Analytics",
        "plans.full.f5": "1 mes de soporte post-lanzamiento",
        "plans.brand.title": "Marca + Marketing",
        "plans.brand.desc": "Identidad visual, sitio web y estrategia de contenido para escalar tu marca.",
        "plans.brand.f1": "Todo lo del plan Sitio Web Completo",
        "plans.brand.f2": "Diseño de logo + manual de marca",
        "plans.brand.f3": "Plan de contenido para redes (1 mes)",
        "plans.brand.f4": "Estrategia SEO avanzada",
        "plans.brand.f5": "Reunión mensual de seguimiento",
        "process.1.title": "Descubrimiento",
        "process.1.desc": "Conversamos sobre tu marca, objetivos, referencias y público para entender qué necesitas realmente.",
        "process.2.title": "Propuesta y diseño",
        "process.2.desc": "Te presento una propuesta clara de alcance, tiempos e inversión, y empezamos con el diseño visual.",
        "process.3.title": "Desarrollo",
        "process.3.desc": "Construyo el sitio o la pieza de marketing, con revisiones contigo en cada etapa clave.",
        "process.4.title": "Lanzamiento y soporte",
        "process.4.desc": "Publicamos tu proyecto y te acompaño en el periodo posterior para ajustes y dudas.",
        "aboutpage.bio1": "Wilkyjams Dev es un estudio digital independiente enfocado en desarrollar soluciones para la presencia online de negocios y marcas. Nuestro trabajo abarca desarrollo web, diseño UI/UX y marketing digital.",
        "aboutpage.bio2": "Cada proyecto comienza por comprender las necesidades del negocio y de sus usuarios. Prestamos atención a la estructura, la navegación, la presentación del contenido y la experiencia en dispositivos móviles.",
        "aboutpage.bio3": "Nuestro enfoque combina diseño funcional, desarrollo cuidadoso y comunicación clara durante el proceso. Buscamos entregar soluciones digitales coherentes con los objetivos de cada negocio y útiles para las personas que las utilizan.",
        "values.communication.title": "Comunicación clara",
        "values.communication.desc": "Mantenemos una comunicación transparente y explicamos cada decisión de diseño de forma clara y comprensible.",
        "values.results.title": "Funcionalidad y resultados",
        "values.results.desc": "Cada solución se desarrolla teniendo en cuenta los objetivos del negocio, la experiencia del usuario y la utilidad del sitio web.",
        "values.delivery.title": "Compromiso con la entrega",
        "values.delivery.desc": "Trabajamos con planificación y atención a los plazos acordados, manteniendo una comunicación clara durante el desarrollo.",
        "values.detail.title": "Atención al detalle",
        "values.detail.desc": "Cuidamos la estructura, los espacios, los colores, la tipografía y las interacciones para lograr una experiencia digital coherente.",
        "timeline.2023.title": "Inicios como freelancer",
        "timeline.2023.desc": "Comencé a tomar mis primeros proyectos de diseño web y marketing digital, fundando lo que hoy es JamsLab Studio.",
        "timeline.2024.title": "Certificaciones en diseño e IA",
        "timeline.2024.desc": "Completé certificaciones en Website Design, AI Technology for Business y Canva Design, ampliando mis herramientas de trabajo.",
        "timeline.2025.title": "Especialización en marketing y datos",
        "timeline.2025.desc": "Sumé Digital Marketing (HubSpot Academy) y Data Analytics (Databricks/Simplilearn) para tomar decisiones de diseño basadas en datos reales.",
        "timeline.2026.title": "De portafolio a estudio digital",
        "timeline.2026.desc": "JamsLab Studio se convierte en un espacio completo: servicios de diseño, marketing y una tienda de productos digitales listos para usar.",
        "contactpage.whatsapp": "WhatsApp",
        "contactpage.email": "Correo",
        "contactpage.call": "Llamada",
        "contactpage.fiverr": "Fiverr",
        "faq.1.q": "¿Cuánto tiempo toma un proyecto de sitio web?",
        "faq.1.a": "Depende del alcance: una landing page suele tomar de 5 a 7 días, mientras que un sitio completo puede tomar entre 2 y 4 semanas.",
        "faq.2.q": "¿Cómo funcionan los pagos?",
        "faq.2.a": "Trabajo con un adelanto del 50% para iniciar y el 50% restante contra entrega. Los productos de la tienda se coordinan por WhatsApp para gestionar el pago y la entrega.",
        "faq.3.q": "¿Ofreces soporte después de la entrega?",
        "faq.3.a": "Sí. Los planes de Sitio Web Completo y Marca + Marketing incluyen soporte post-lanzamiento; también ofrezco mantenimiento mensual por separado.",
        "faq.4.q": "¿Puedo pedir un proyecto que no está en los planes?",
        "faq.4.a": "Claro. Los planes son una guía de referencia — cuéntame tu idea y armamos una propuesta 100% a tu medida.",
        "faq.5.q": "¿Trabajas con clientes fuera de República Dominicana?",
        "faq.5.a": "Sí, trabajo de forma remota con clientes en cualquier parte del mundo, coordinando por videollamada, WhatsApp o correo.",
        "budget.1": "Presupuesto: menos de $200",
        "budget.2": "Presupuesto: $200 - $500",
        "budget.3": "Presupuesto: $500 - $1,000",
        "budget.4": "Presupuesto: más de $1,000",
        "blog.hero_label": "Recursos & Ideas",
        "blog.hero_title": "El Blog de Wilkyjams",
        "blog.hero_desc": "Artículos sobre diseño web, UI/UX, marketing digital e inteligencia artificial.",
        "blog.all": "Todos",
        "blog.read_more": "Leer más",
        "blog.empty": "No hay artículos en esta categoría.",
        "blog.loading": "Cargando artículos...",
        "blog.error": "No se pudieron cargar los artículos.",
        "blog.back": "Volver al blog",
        "lang.es": "Español",
        "lang.en": "English",
        "lang.fr": "Français",
        "lang.pt": "Português",
        "page.title.home": "Wilkyjams Dev · Experiencias Digitales",
        "page.title.about": "Wilkyjams Dev · Sobre el estudio",
        "page.title.services": "Wilkyjams Dev · Servicios",
        "page.title.contact": "Wilkyjams Dev · Contacto",
        "page.title.store": "Wilkyjams Dev · Tienda",
        "page.title.privacy": "Privacidad · Wilkyjams Dev",
        "page.title.terms": "Términos · Wilkyjams Dev",
        "page.title.cookies": "Cookies · Wilkyjams Dev",
        "page.title.help": "Centro de ayuda · Wilkyjams Dev",
        "page.description.home": "Diseño web, UI/UX y marketing digital de Wilkyjams Dev. Portafolio de proyectos, servicios y soluciones digitales.",
        "page.description.about": "Conoce Wilkyjams Dev, un estudio digital independiente especializado en desarrollo web, diseño UI/UX y marketing digital para negocios y marcas.",
        "page.description.services": "Servicios de diseño web, marketing digital y estrategia de marca a medida.",
        "page.description.contact": "Contacta a Jamsle Porcena para proyectos de diseño web, UI/UX, desarrollo y marketing digital.",
        "page.description.store": "Productos digitales listos para usar: logos, sitios web, landing pages, apps, flyers y más.",
        "page.description.privacy": "Política de privacidad de Wilkyjams Dev.",
        "page.description.terms": "Términos de uso de Wilkyjams Dev.",
        "page.description.cookies": "Política de cookies de Wilkyjams Dev.",
        "page.description.help": "Centro de ayuda de Wilkyjams Dev.",
        "services.catalog.eyebrow": "SERVICIOS DIGITALES · WILKYJAMS DEV",
        "services.catalog.hero_prefix": "Soluciones digitales para",
        "services.catalog.hero_highlight": "llevar tu marca más lejos.",
        "services.catalog.hero_description": "Desde el desarrollo web hasta el diseño de marca, la creatividad visual y el marketing digital. Encuentra el servicio que necesitas y descubre cómo podemos ayudarte.",
        "services.catalog.explore": "Explorar servicios",
        "services.catalog.contact": "Cuéntanos tu proyecto",
        "services.catalog.hero_note": "Soluciones personalizadas · Atención directa · Propuestas a medida",
    },
    en: {
        "nav.home": "Home",
        "nav.about": "About",
        "nav.skills": "Skills",
        "nav.services": "Services",
        "nav.store": "Store",
        "nav.projects": "Projects",
        "nav.testimonials": "Testimonials",
        "nav.contact": "Contact me",
        "nav.contact_short": "Contact",
        "nav.contact": "Contact me",
        "nav.contact_short": "Contact",
        "nav.blog": "Blog",
        "nav.portfolio": "View Portfolio",
        "nav.portfolio_short": "Portfolio",
        "hero.subtitle": "Digital design made for people.",
        "hero.greeting": "Design and Strategy",
        "hero.name": "for your Brand",
        "hero.description": "High-impact digital solutions. I combine design, technology, and AI to grow your business.",
        "hero.btn_projects": "View projects",
        "hero.btn_contact": "Let's talk",
        "hero.stat_years": "Years of experience",
        "hero.stat_projects": "Projects completed",
        "hero.stat_certs": "Certifications",
        "about.label": "About me",
        "about.title": "Design + Strategy = Impact",
        "about.subtitle": "My approach goes beyond aesthetics: I build digital experiences that connect and deliver results.",
        "about.heading": "Passionate about digital creation",
        "about.p1": "I'm a digital creator with experience in web design (UI/UX), SEO optimization and data-driven marketing. I help businesses and entrepreneurs build a strong, functional and memorable digital identity.",
        "about.specialty_label": "Specialty:",
        "about.specialty_text": "Optimized landing pages, CMS (WordPress/Webflow), UX research and AI-assisted editing.",
        "about.lang_fr": "French",
        "about.lang_fr_level": "Native",
        "about.lang_ht": "Creole",
        "about.lang_ht_level": "Native",
        "about.lang_es": "Spanish",
        "about.lang_es_level": "Fluent",
        "about.lang_en": "English",
        "about.lang_en_level": "Intermediate-Advanced",
        "about.experience": "Freelance · JamsLab Studio (2023-2025)",
        "cert.website_title": "Website Design",
        "cert.website_org": "HP LIFE · 2024",
        "cert.ai_title": "AI Technology for Business",
        "cert.ai_org": "HP LIFE · 2024",
        "cert.canva_title": "Canva Design",
        "cert.canva_org": "Canva · 2024",
        "cert.dm_title": "Digital Marketing",
        "cert.dm_org": "HubSpot Academy · 2025",
        "cert.data_title": "Data Analytics",
        "cert.data_org": "Databricks / Simplilearn · 2025",
        "skills.label": "Technical experience",
        "skills.title": "My tools",
        "skills.subtitle": "From design and development to digital strategy and data analytics.",
        "skill.responsive": "Responsive Design",
        "skill.ux": "UX Research",
        "skill.landing": "Landing Pages",
        "skill.cms": "CMS Management",
        "skill.ai": "AI & Editing",
        "projects.label": "Portfolio",
        "projects.title": "Featured projects",
        "projects.subtitle": "Success stories where design and digital strategy made the difference.",
        "proj1.title": "Santo Sabor · Identity Redesign",
        "proj1.desc": "Digital identity redesign for a local brand. Modern, functional and visually impactful web experience. Role: UI/UX Designer & Web Developer.",
        "proj1.result": "+40% time on site · conversion improvement",
        "proj2.title": "StudyFlow AI · Educational App",
        "proj2.desc": "AI-powered educational app to make learning more organized, intuitive and personalized. Information architecture, UI/UX and prototyping.",
        "proj2.result": "Personalized learning with AI",
        "proj3.title": "Burger King · Conceptual Redesign",
        "proj3.desc": "Conceptual web interface redesign for Burger King, focused on a modern, visually appealing and product-centered experience.",
        "proj3.result": "Modern and attractive experience",
        "proj4.title": "Sabor Urbano · Conceptual e-commerce",
        "proj4.desc": "Premium demo for a specialty coffee shop. Minimalist interface with glass effect, functional cart, category filters and integrated multilingual system.",
        "proj4.result": "Smooth user experience and cutting-edge design",
        "proj5.title": "Aetheris · Interactive Landing Page",
        "proj5.desc": "Immersive web experience for a spatial computing brand. Glass-effect interface, fluid 3D animations with Three.js, smooth scrolling with Lenis and futuristic design.",
        "proj5.result": "3D interactivity and cutting-edge user experience",
        "testimonials.label": "Testimonials",
        "testimonials.title": "What my clients say",
        "testimonials.subtitle": "People and companies that have trusted me to boost their digital presence.",
        "testimonial1.text": "\"Jamsle completely transformed our website. The design is flawless and our online sales skyrocketed. Very professional and attentive to every detail.\"",
        "testimonial1.name": "María Gómez",
        "testimonial1.role": "Director at EcoGreen",
        "testimonial2.text": "\"Excellent work on our spa redesign. The new site is modern, fast and has significantly increased bookings. Highly recommended.\"",
        "testimonial2.name": "Carlos Pérez",
        "testimonial2.role": "Manager at Bella Vista Spa",
        "testimonial3.text": "\"Jamsle's SEO strategy took our blog to the top of Google. Organic traffic grew over 120% in just a few months. A true expert.\"",
        "testimonial3.name": "Laura Díaz",
        "testimonial3.role": "Founder of TechLab RD",
        "certs.label": "Continuous learning",
        "certs.title": "Certifications",
        "contact.label": "Let's connect",
        "contact.title": "Ready for your next project?",
        "contact.subtitle": "I'm just a message away. Tell me your idea and we'll make it happen.",
        "contact.info_title": "Contact information",
        "contact.info_desc": "You can reach me through any of these channels or via my professional networks.",
        "contact.form_name": "Full name",
        "contact.form_email": "Email address",
        "contact.form_subject": "Subject",
        "contact.form_message": "Tell me about your project...",
        "contact.form_submit": "Send message",
        "footer.tagline": "Web Design & Digital Marketing",
        "footer.copyright": "© 2026 Wilkyjams Dev · Web Design & Digital Marketing",
        "cart.aria": "Cart",
        "cart.decrease": "Decrease quantity",
        "cart.increase": "Increase quantity",
        "services.hero_label": "Services",
        "services.hero_title_prefix": "Tailored digital solutions for your ",
        "services.hero_title_highlight": "brand",
        "services.hero_title": "Tailored digital solutions for your brand",
        "services.hero_desc": "Web design, digital marketing and brand strategy in clear packages, or completely tailored to your needs.",
        "services.plans_label": "Plans",
        "services.plans_title": "Choose the ideal package for you",
        "services.plans_desc": "Reference prices in US dollars (USD). Each project is adjusted according to scope, timeline and content.",
        "services.request": "Request",
        "services.popular": "Most chosen",
        "services.custom_prefix": "Need something different?",
        "services.custom_link": "Tell me about your project",
        "services.custom_suffix": "and we'll build a tailored proposal.",
        "services.process_label": "How we work",
        "services.process_title": "From idea to launch",
        "services.process_desc": "A simple and transparent process designed so you always know which stage your project is in.",
        "services.cta_title": "Ready to start your project?",
        "services.cta_desc": "Write to me and let's discuss how to take your brand to the next level.",
        "services.view": "View services",

        "services.home.label": "OUR SPECIALTIES",
"services.home.title": "Digital solutions to move your business forward",
"services.home.desc": "We combine technology, design, and strategy to create digital experiences that deliver value to brands.",
"services.home.web.title": "Web Development",
"services.home.web.desc": "We develop professional websites, landing pages, and digital platforms tailored to each business's goals.",
"services.home.uiux.title": "UI/UX Design",
"services.home.uiux.desc": "We design intuitive interfaces and digital experiences centered on people's needs.",
"services.home.marketing.title": "Digital Marketing",
"services.home.marketing.desc": "We strengthen digital presence through content strategy, positioning, and brand communication.",
"services.home.solutions.title": "Digital Solutions",
"services.home.solutions.desc": "We integrate tools, automations, and digital solutions to optimize processes and connect services.",
"services.home.explore": "Explore All Services",
        "aboutpage.hero_label": "About Wilkyjams Dev",
        "aboutpage.hero_title_prefix": "Digital solutions for ",
        "aboutpage.hero_title_highlight": "brands ready to grow",
        "aboutpage.hero_title": "Digital solutions for brands ready to grow",
        "aboutpage.hero_desc": "Wilkyjams Dev is an independent digital studio specializing in web development, UI/UX design and digital marketing. We create functional, carefully crafted digital experiences aligned with each brand's goals.",
        "aboutpage.bio_title": "An independent digital studio",
        "aboutpage.bio1": "Wilkyjams Dev is an independent digital studio focused on developing solutions for businesses and brands to strengthen their online presence. Our work covers web development, UI/UX design and digital marketing.",
        "aboutpage.bio2": "Every project begins with understanding the needs of the business and its users. We pay attention to structure, navigation, content presentation and the experience across mobile devices.",
        "aboutpage.bio3": "Our approach combines functional design, careful development and clear communication throughout the process. We aim to deliver digital solutions that align with business goals and serve the people who use them.",
        "aboutpage.values_label": "Our philosophy",
        "aboutpage.values_title": "Principles that guide every project",
        "aboutpage.timeline_label": "Our process",
        "aboutpage.timeline_title": "From idea to digital solution",
        "aboutpage.cta_title": "Let's bring your next project to life",
        "aboutpage.cta_desc": "Discover how Wilkyjams Dev can help you build a digital presence aligned with your business goals.",
        "contactpage.hero_label": "Let's connect",
        "contactpage.hero_title_prefix": "Let's talk about your ",
        "contactpage.hero_title_highlight": "next project",
        "contactpage.hero_title": "Let's talk about your next project",
        "contactpage.hero_desc": "Choose the channel you prefer. I usually reply within 24 hours.",
        "contactpage.form_title": "Tell me about your project",
        "contactpage.form_desc": "The more details you provide, the faster I can prepare a proposal tailored to what you need.",
        "contactpage.faq_label": "Frequently asked questions",
        "contactpage.faq_title": "Before you write",
        "contactpage.modal_title": "Message ready to send!",
        "contactpage.close": "Close",
        "store.hero_label": "Digital store",
        "store.hero_title_prefix": "Digital products ",
        "store.hero_title_highlight": "ready to use",
        "store.hero_title": "Digital products ready to use",
        "store.hero_desc": "Logos, websites, landing pages, apps, flyers, business cards and photo sessions — everything your brand needs, in one place.",
        "store.all": "All",
        "store.logos": "Logos",
        "store.web": "Websites",
        "store.landing": "Landing Pages",
        "store.apps": "Apps",
        "store.flyers": "Flyers",
        "store.business_cards": "Business Cards",
        "store.photo": "Photography",
        "store.how_title": "How does the purchase work?",
        "store.how_desc": "Add the products you need to your cart and complete your order through WhatsApp. We coordinate payment through the agreed channel and deliver the file or project once confirmed.",
        "footer.description": "Web design, digital marketing and digital products ready to help your brand grow.",
        "footer.navigation": "Navigation",
        "footer.services": "Services",
        "footer.contact": "Contact",
        "footer.web_design": "Web design",
        "footer.digital_marketing": "Digital marketing",
        "footer.store": "Product store",
        "footer.whatsapp": "WhatsApp",
        "plans.per_project": "/ project",
        "plans.landing.title": "Landing Page",
        "plans.landing.desc": "Ideal to launch a product, service or specific campaign.",
        "plans.landing.f1": "1-page design (single long section)",
        "plans.landing.f2": "Responsive (mobile, tablet, desktop)",
        "plans.landing.f3": "Contact form",
        "plans.landing.f4": "Basic SEO optimization",
        "plans.landing.f5": "Admin panel",
        "plans.full.title": "Complete Website",
        "plans.full.desc": "A multi-page site to present your business professionally.",
        "plans.full.f1": "Up to 5 pages (Home, About, Services, Contact...)",
        "plans.full.f2": "100% custom design",
        "plans.full.f3": "Responsive + animations",
        "plans.full.f4": "On-page SEO + Google Analytics",
        "plans.full.f5": "1 month post-launch support",
        "plans.brand.title": "Brand + Marketing",
        "plans.brand.desc": "Visual identity, website and content strategy to scale your brand.",
        "plans.brand.f1": "Everything in the Complete Website plan",
        "plans.brand.f2": "Logo design + brand manual",
        "plans.brand.f3": "Social content plan (1 month)",
        "plans.brand.f4": "Advanced SEO strategy",
        "plans.brand.f5": "Monthly follow-up meeting",
        "process.1.title": "Discovery",
        "process.1.desc": "We talk about your brand, goals, references and audience to understand what you really need.",
        "process.2.title": "Proposal and design",
        "process.2.desc": "I present a clear proposal of scope, timing and investment, and we start with the visual design.",
        "process.3.title": "Development",
        "process.3.desc": "I build the site or marketing piece, with reviews with you at each key stage.",
        "process.4.title": "Launch and support",
        "process.4.desc": "We publish your project and I accompany you in the following period for adjustments and questions.",
        "aboutpage.bio1": "I grew up between cultures —French, Haitian and Dominican— and that mix is part of how I understand design: as a bridge between what a brand wants to say and how people actually perceive it.",
        "aboutpage.bio2": "I started programming simple pages out of curiosity, and over time that curiosity became a career focused on web design (UI/UX), SEO optimization and data-driven marketing.",
        "aboutpage.bio3": "Off-screen, I keep learning constantly: every certification, every project and every client teaches me something new that I bring to the next job.",
        "values.communication.title": "Clear communication",
        "values.communication.desc": "We maintain transparent communication and explain every design decision in a clear and accessible way.",
        "values.results.title": "Functionality and results",
        "values.results.desc": "Every solution considers business objectives, user experience and website usability.",
        "values.delivery.title": "Commitment to delivery",
        "values.delivery.desc": "We work with careful planning and respect agreed deadlines, maintaining clear communication throughout development.",
        "values.detail.title": "Attention to detail",
        "values.detail.desc": "We carefully consider structure, spacing, colors, typography and interactions to create a cohesive digital experience.",
        "timeline.2023.title": "Freelance beginnings",
        "timeline.2023.desc": "I started taking my first web design and digital marketing projects, founding what is now JamsLab Studio.",
        "timeline.2024.title": "Design and AI certifications",
        "timeline.2024.desc": "I completed certifications in Website Design, AI Technology for Business and Canva Design, expanding my toolkit.",
        "timeline.2025.title": "Specialization in marketing and data",
        "timeline.2025.desc": "I added Digital Marketing (HubSpot Academy) and Data Analytics (Databricks/Simplilearn) to make design decisions based on real data.",
        "timeline.2026.title": "From portfolio to digital studio",
        "timeline.2026.desc": "JamsLab Studio becomes a complete space: design services, marketing and a store of ready-to-use digital products.",
        "contactpage.whatsapp": "WhatsApp",
        "contactpage.email": "Email",
        "contactpage.call": "Call",
        "contactpage.fiverr": "Fiverr",
        "faq.1.q": "How long does a website project take?",
        "faq.1.a": "It depends on the scope: a landing page usually takes 5 to 7 days, while a complete site can take 2 to 4 weeks.",
        "faq.2.q": "How do payments work?",
        "faq.2.a": "I work with a 50% advance to start and the remaining 50% on delivery. Store products are coordinated via WhatsApp to manage payment and delivery.",
        "faq.3.q": "Do you offer support after delivery?",
        "faq.3.a": "Yes. The Complete Website and Brand + Marketing plans include post-launch support; I also offer monthly maintenance separately.",
        "faq.4.q": "Can I request a project that isn't in the plans?",
        "faq.4.a": "Of course. The plans are a reference guide — tell me your idea and we'll build a 100% tailored proposal.",
        "faq.5.q": "Do you work with clients outside the Dominican Republic?",
        "faq.5.a": "Yes, I work remotely with clients anywhere in the world, coordinating by video call, WhatsApp or email.",
        "budget.1": "Budget: under $200",
        "budget.2": "Budget: $200 - $500",
        "budget.3": "Budget: $500 - $1,000",
        "budget.4": "Budget: over $1,000",
        "blog.hero_label": "Resources & Ideas",
        "blog.hero_title": "The Wilkyjams Blog",
        "blog.hero_desc": "Articles on web design, UI/UX, digital marketing and artificial intelligence.",
        "blog.all": "All",
        "blog.read_more": "Read more",
        "blog.empty": "No articles in this category.",
        "blog.loading": "Loading articles...",
        "blog.error": "Could not load articles.",
        "blog.back": "Back to blog",
        "lang.es": "Español",
        "lang.en": "English",
        "lang.fr": "Français",
        "lang.pt": "Português",
        "page.title.home": "Wilkyjams Dev · Digital Experiences",
        "page.title.about": "Wilkyjams Dev · About the Studio",
        "page.title.services": "Wilkyjams Dev · Services",
        "page.title.contact": "Wilkyjams Dev · Contact",
        "page.title.store": "Wilkyjams Dev · Store",
        "page.title.privacy": "Privacy · Wilkyjams Dev",
        "page.title.terms": "Terms · Wilkyjams Dev",
        "page.title.cookies": "Cookies · Wilkyjams Dev",
        "page.title.help": "Help Center · Wilkyjams Dev",
        "page.description.home": "Web design, UI/UX and digital marketing by Wilkyjams Dev. Portfolio of projects, services and digital solutions.",
        "page.description.about": "Discover Wilkyjams Dev, an independent digital studio specializing in web development, UI/UX design and digital marketing for businesses and brands.",
        "page.description.services": "Web design, digital marketing and tailored brand strategy services.",
        "page.description.contact": "Contact Jamsle Porcena for web design, UI/UX, development and digital marketing projects.",
        "page.description.store": "Ready-to-use digital products: logos, websites, landing pages, apps, flyers and more.",
        "page.description.privacy": "Wilkyjams Dev privacy policy.",
        "page.description.terms": "Wilkyjams Dev terms of use.",
        "page.description.cookies": "Wilkyjams Dev cookie policy.",
        "page.description.help": "Wilkyjams Dev help center.",
        "services.catalog.eyebrow": "DIGITAL SERVICES · WILKYJAMS DEV",
        "services.catalog.hero_prefix": "Digital solutions to",
        "services.catalog.hero_highlight": "take your brand further.",
        "services.catalog.hero_description": "From web development to brand design, visual creativity, and digital marketing. Find the service you need and discover how we can help.",
        "services.catalog.explore": "Explore services",
        "services.catalog.contact": "Tell us about your project",
        "services.catalog.hero_note": "Tailored solutions · Direct communication · Custom proposals",
    },
    fr: {
        "nav.home": "Accueil",
        "nav.about": "À propos",
        "nav.skills": "Compétences",
        "nav.services": "Services",
        "nav.store": "Boutique",
        "nav.projects": "Projets",
        "nav.testimonials": "Témoignages",
        "nav.contact": "Contactez-moi",
        "nav.contact_short": "Contact",
        "nav.club": "Club VIP",
        "nav.club_resources": "Recursos VIP",
        "nav.blog": "Blog",
        "nav.portfolio": "Voir le portfolio",
        "nav.portfolio_short": "Portfolio",
        "hero.subtitle": "Le design numérique pensé pour les personnes.",
        "hero.greeting": "Design et Stratégie",
        "hero.name": "pour votre Marque",
        "hero.description": "Solutions numériques à fort impact. Je combine design, technologie et IA pour faire croître votre entreprise.",
        "hero.btn_projects": "Voir les projets",
        "hero.btn_contact": "Parlons-en",
        "hero.stat_years": "Années d'expérience",
        "hero.stat_projects": "Projets réalisés",
        "hero.stat_certs": "Certifications",
        "about.label": "À propos",
        "about.title": "Design + Stratégie = Impact",
        "about.subtitle": "Mon approche va au-delà de l'esthétique : je crée des expériences numériques qui connectent et génèrent des résultats.",
        "about.heading": "Passionné par la création numérique",
        "about.p1": "Je suis un créateur numérique avec une expérience en conception web (UI/UX), optimisation SEO et marketing axé sur les données. J'aide les entreprises et les entrepreneurs à construire une identité numérique forte, fonctionnelle et mémorable.",
        "about.specialty_label": "Spécialité :",
        "about.specialty_text": "Landing pages optimisées, CMS (WordPress/Webflow), recherche UX et édition assistée par IA.",
        "about.lang_fr": "Français",
        "about.lang_fr_level": "Natif",
        "about.lang_ht": "Créole",
        "about.lang_ht_level": "Natif",
        "about.lang_es": "Espagnol",
        "about.lang_es_level": "Courant",
        "about.lang_en": "Anglais",
        "about.lang_en_level": "Intermédiaire-Avancé",
        "about.experience": "Freelance · JamsLab Studio (2023-2025)",
        "cert.website_title": "Conception de sites web",
        "cert.website_org": "HP LIFE · 2024",
        "cert.ai_title": "IA pour les entreprises",
        "cert.ai_org": "HP LIFE · 2024",
        "cert.canva_title": "Design Canva",
        "cert.canva_org": "Canva · 2024",
        "cert.dm_title": "Marketing numérique",
        "cert.dm_org": "HubSpot Academy · 2025",
        "cert.data_title": "Analyse de données",
        "cert.data_org": "Databricks / Simplilearn · 2025",
        "skills.label": "Expérience technique",
        "skills.title": "Mes outils",
        "skills.subtitle": "Du design et du développement à la stratégie numérique et à l'analyse de données.",
        "skill.responsive": "Responsive Design",
        "skill.ux": "Recherche UX",
        "skill.landing": "Pages d'atterrissage",
        "skill.cms": "Gestion CMS",
        "skill.ai": "IA & Édition",
        "projects.label": "Portfolio",
        "projects.title": "Projets vedettes",
        "projects.subtitle": "Des réussites où le design et la stratégie numérique ont fait la différence.",
        "proj1.title": "Santo Sabor · Refonte d'identité",
        "proj1.desc": "Refonte de l'identité numérique pour une marque locale. Expérience web moderne, fonctionnelle et visuellement percutante. Rôle : UI/UX Designer & Web Developer.",
        "proj1.result": "+40% de temps passé · amélioration des conversions",
        "proj2.title": "StudyFlow AI · App éducative",
        "proj2.desc": "Application éducative propulsée par l'IA pour rendre l'apprentissage plus organisé, intuitif et personnalisé. Architecture de l'information, UI/UX et prototypage.",
        "proj2.result": "Apprentissage personnalisé avec IA",
        "proj3.title": "Burger King · Refonte conceptuelle",
        "proj3.desc": "Refonte conceptuelle de l'interface web pour Burger King, axée sur une expérience moderne, visuellement attrayante et centrée sur les produits.",
        "proj3.result": "Expérience moderne et attrayante",
        "proj4.title": "Sabor Urbano · E-commerce conceptuel",
        "proj4.desc": "Démo premium pour un café de spécialité. Interface minimaliste avec effet verre, panier fonctionnel, filtres par catégorie et système multilingue intégré.",
        "proj4.result": "Expérience utilisateur fluide et design avant-gardiste",
        "proj5.title": "Aetheris · Landing page interactive",
        "proj5.desc": "Expérience web immersive pour une marque de informatique spatiale. Interface avec effet verre, animations 3D fluides avec Three.js, défilement fluide avec Lenis et design futuriste.",
        "proj5.result": "Interactivité 3D et expérience utilisateur de pointe",
        "testimonials.label": "Témoignages",
        "testimonials.title": "Ce que disent mes clients",
        "testimonials.subtitle": "Des personnes et des entreprises qui m'ont fait confiance pour booster leur présence numérique.",
        "testimonial1.text": "\"Jamsle a complètement transformé notre site. Le design est impeccable et nos ventes en ligne ont décollé. Très professionnel et attentif à chaque détail.\"",
        "testimonial1.name": "María Gómez",
        "testimonial1.role": "Directrice d'EcoGreen",
        "testimonial2.text": "\"Excellent travail sur la refonte de notre spa. Le nouveau site est moderne, rapide et a augmenté les réservations de manière significative. Je le recommande vivement.\"",
        "testimonial2.name": "Carlos Pérez",
        "testimonial2.role": "Gérant de Bella Vista Spa",
        "testimonial3.text": "\"La stratégie SEO de Jamsle a propulsé notre blog en première page de Google. Le trafic organique a augmenté de plus de 120% en quelques mois. Un véritable expert.\"",
        "testimonial3.name": "Laura Díaz",
        "testimonial3.role": "Fondatrice de TechLab RD",
        "certs.label": "Formation continue",
        "certs.title": "Certifications",
        "contact.label": "Connectons-nous",
        "contact.title": "Prêt pour votre prochain projet ?",
        "contact.subtitle": "Je suis à un message de vous. Dites-moi votre idée et nous la concrétiserons.",
        "contact.info_title": "Coordonnées",
        "contact.info_desc": "Vous pouvez me joindre par l'un de ces canaux ou via mes réseaux professionnels.",
        "contact.form_name": "Nom complet",
        "contact.form_email": "Adresse e-mail",
        "contact.form_subject": "Sujet",
        "contact.form_message": "Parlez-moi de votre projet...",
        "contact.form_submit": "Envoyer le message",
        "footer.tagline": "Web Design & Marketing Digital",
        "footer.copyright": "© 2026 Wilkyjams Dev · Web Design & Marketing Digital",
        "cart.aria": "Panier",
        "cart.decrease": "Diminuer la quantité",
        "cart.increase": "Augmenter la quantité",
        "services.hero_label": "Services",
        "services.hero_title_prefix": "Des solutions numériques sur mesure pour votre ",
        "services.hero_title_highlight": "marque",
        "services.hero_title": "Des solutions numériques sur mesure pour votre marque",
        "services.hero_desc": "Design web, marketing numérique et stratégie de marque dans des forfaits clairs ou entièrement personnalisés.",
        "services.plans_label": "Forfaits",
        "services.plans_title": "Choisissez le forfait idéal pour vous",
        "services.plans_desc": "Prix indicatifs en dollars américains (USD). Chaque projet est adapté selon la portée, les délais et le contenu.",
        "services.request": "Demander",
        "services.popular": "Le plus choisi",
        "services.custom_prefix": "Besoin de quelque chose de différent ?",
        "services.custom_link": "Parlez-moi de votre projet",
        "services.custom_suffix": "et nous préparerons une proposition sur mesure.",
        "services.process_label": "Comment nous travaillons",
        "services.process_title": "De l'idée au lancement",
        "services.process_desc": "Un processus simple et transparent pour que vous sachiez toujours à quelle étape se trouve votre projet.",
        "services.cta_title": "Prêt à commencer votre projet ?",
        "services.cta_desc": "Écrivez-moi et discutons de la manière de faire passer votre marque au niveau supérieur.",
        "services.view": "Voir les services",

        "services.home.label": "NOS SPÉCIALITÉS",
"services.home.title": "Des solutions numériques pour développer votre activité",
"services.home.desc": "Nous combinons technologie, design et stratégie pour créer des expériences numériques qui apportent de la valeur aux marques.",
"services.home.web.title": "Web Development",
"services.home.web.desc": "Nous développons des sites web professionnels, des landing pages et des plateformes numériques adaptées aux objectifs de chaque entreprise.",
"services.home.uiux.title": "UI/UX Design",
"services.home.uiux.desc": "Nous concevons des interfaces intuitives et des expériences numériques centrées sur les besoins des utilisateurs.",
"services.home.marketing.title": "Digital Marketing",
"services.home.marketing.desc": "Nous renforçons la présence numérique grâce à une stratégie de contenu, de positionnement et de communication de marque.",
"services.home.solutions.title": "Digital Solutions",
"services.home.solutions.desc": "Nous intégrons des outils, des automatisations et des solutions numériques pour optimiser les processus et connecter les services.",
"services.home.explore": "Découvrir tous les services",
        "aboutpage.hero_label": "Mon histoire",
        "aboutpage.hero_title_prefix": "Derrière chaque design, il y a une ",
        "aboutpage.hero_title_highlight": "histoire",
        "aboutpage.hero_title": "Derrière chaque design, il y a une histoire",
        "aboutpage.hero_desc": "Je suis Jamsle Porcena : designer web et spécialiste du marketing numérique, passionné par l'idée d'aider les marques à trouver leur voix numérique.",
        "aboutpage.bio_title": "Des Caraïbes au monde numérique",
        "aboutpage.values_label": "Ma façon de travailler",
        "aboutpage.values_title": "Les valeurs derrière chaque projet",
        "aboutpage.timeline_label": "Parcours",
        "aboutpage.timeline_title": "Mon parcours jusqu'à aujourd'hui",
        "aboutpage.cta_title": "Restons en contact",
        "aboutpage.cta_desc": "J'aimerais découvrir votre projet et voir comment je peux vous aider à le concrétiser.",
        "contactpage.hero_label": "Restons en contact",
        "contactpage.hero_title_prefix": "Parlons de votre ",
        "contactpage.hero_title_highlight": "prochain projet",
        "contactpage.hero_title": "Parlons de votre prochain projet",
        "contactpage.hero_desc": "Choisissez le canal que vous préférez. Je réponds généralement en moins de 24 heures.",
        "contactpage.form_title": "Parlez-moi de votre projet",
        "contactpage.form_desc": "Plus vous me donnez de détails, plus vite je pourrai préparer une proposition adaptée à vos besoins.",
        "contactpage.faq_label": "Questions fréquentes",
        "contactpage.faq_title": "Avant de m'écrire",
        "contactpage.modal_title": "Message prêt à être envoyé !",
        "contactpage.close": "Fermer",
        "store.hero_label": "Boutique numérique",
        "store.hero_title_prefix": "Produits numériques ",
        "store.hero_title_highlight": "prêts à l'emploi",
        "store.hero_title": "Produits numériques prêts à l'emploi",
        "store.hero_desc": "Logos, sites web, landing pages, applications, flyers, cartes de visite et séances photo — tout ce dont votre marque a besoin, au même endroit.",
        "store.all": "Tous",
        "store.logos": "Logos",
        "store.web": "Sites web",
        "store.landing": "Landing pages",
        "store.apps": "Applications",
        "store.flyers": "Flyers",
        "store.business_cards": "Cartes de visite",
        "store.photo": "Photographie",
        "store.how_title": "Comment fonctionne l'achat ?",
        "store.how_desc": "Ajoutez les produits dont vous avez besoin au panier et finalisez votre commande via WhatsApp. Nous coordonnons le paiement via le canal convenu et je livre le fichier ou le projet une fois confirmé.",
        "footer.description": "Design web, marketing numérique et produits numériques prêts à faire grandir votre marque.",
        "footer.navigation": "Navigation",
        "footer.services": "Services",
        "footer.contact": "Contact",
        "footer.web_design": "Design web",
        "footer.digital_marketing": "Marketing numérique",
        "footer.store": "Boutique de produits",
        "footer.whatsapp": "WhatsApp",
        "plans.per_project": "/ projet",
        "plans.landing.title": "Landing Page",
        "plans.landing.desc": "Idéal pour lancer un produit, un service ou une campagne spécifique.",
        "plans.landing.f1": "Design d'une page (une seule longue section)",
        "plans.landing.f2": "Responsive (mobile, tablette, ordinateur)",
        "plans.landing.f3": "Formulaire de contact",
        "plans.landing.f4": "Optimisation SEO de base",
        "plans.landing.f5": "Panneau d'administration",
        "plans.full.title": "Site Web Complet",
        "plans.full.desc": "Un site multi-pages pour présenter votre entreprise de manière professionnelle.",
        "plans.full.f1": "Jusqu'à 5 pages (Accueil, À propos, Services, Contact...)",
        "plans.full.f2": "Design 100% personnalisé",
        "plans.full.f3": "Responsive + animations",
        "plans.full.f4": "SEO on-page + Google Analytics",
        "plans.full.f5": "1 mois de support après le lancement",
        "plans.brand.title": "Marque + Marketing",
        "plans.brand.desc": "Identité visuelle, site web et stratégie de contenu pour développer votre marque.",
        "plans.brand.f1": "Tout ce qui est dans le plan Site Web Complet",
        "plans.brand.f2": "Création de logo + manuel de marque",
        "plans.brand.f3": "Plan de contenu pour les réseaux (1 mois)",
        "plans.brand.f4": "Stratégie SEO avancée",
        "plans.brand.f5": "Réunion mensuelle de suivi",
        "process.1.title": "Découverte",
        "process.1.desc": "Nous parlons de votre marque, de vos objectifs, de vos références et de votre public pour comprendre ce dont vous avez vraiment besoin.",
        "process.2.title": "Proposition et design",
        "process.2.desc": "Je vous présente une proposition claire de portée, de délais et d'investissement, et nous commençons par le design visuel.",
        "process.3.title": "Développement",
        "process.3.desc": "Je construis le site ou la pièce marketing, avec des révisions avec vous à chaque étape clé.",
        "process.4.title": "Lancement et support",
        "process.4.desc": "Nous publions votre projet et je vous accompagne dans la période suivante pour les ajustements et les questions.",
        "aboutpage.bio1": "J'ai grandi entre les cultures —française, haïtienne et dominicaine— et ce mélange fait partie de ma façon de comprendre le design : comme un pont entre ce qu'une marque veut dire et la façon dont les gens le perçoivent réellement.",
        "aboutpage.bio2": "J'ai commencé à programmer des pages simples par curiosité, et avec le temps cette curiosité est devenue une carrière axée sur le design web (UI/UX), l'optimisation SEO et le marketing basé sur les données.",
        "aboutpage.bio3": "Hors écran, je continue d'apprendre constamment : chaque certification, chaque projet et chaque client m'apprend quelque chose de nouveau que j'apporte au travail suivant.",
        "values.communication.title": "Communication claire",
        "values.communication.desc": "Sans jargon inutile : je vous explique chaque décision de design dans un langage que vous comprenez.",
        "values.results.title": "Des résultats, pas seulement de l'esthétique",
        "values.results.desc": "Chaque design vise un objectif mesurable : plus de conversions, plus de temps sur le site, plus de ventes.",
        "values.delivery.title": "Livraison ponctuelle",
        "values.delivery.desc": "Les délais convenus sont respectés. Si quelque chose change, je vous préviens à l'avance.",
        "values.detail.title": "Souci du détail",
        "values.detail.desc": "Les petits détails —espacements, couleurs, microcopies— font la différence.",
        "timeline.2023.title": "Débuts en freelance",
        "timeline.2023.desc": "J'ai commencé à prendre mes premiers projets de design web et de marketing numérique, fondant ce qui est aujourd'hui JamsLab Studio.",
        "timeline.2024.title": "Certifications en design et IA",
        "timeline.2024.desc": "J'ai complété des certifications en Website Design, AI Technology for Business et Canva Design, élargissant ma boîte à outils.",
        "timeline.2025.title": "Spécialisation en marketing et données",
        "timeline.2025.desc": "J'ai ajouté Digital Marketing (HubSpot Academy) et Data Analytics (Databricks/Simplilearn) pour prendre des décisions de design basées sur des données réelles.",
        "timeline.2026.title": "Du portfolio au studio numérique",
        "timeline.2026.desc": "JamsLab Studio devient un espace complet : services de design, marketing et une boutique de produits numériques prêts à l'emploi.",
        "contactpage.whatsapp": "WhatsApp",
        "contactpage.email": "E-mail",
        "contactpage.call": "Appel",
        "contactpage.fiverr": "Fiverr",
        "faq.1.q": "Combien de temps prend un projet de site web ?",
        "faq.1.a": "Cela dépend de la portée : une landing page prend généralement 5 à 7 jours, tandis qu'un site complet peut prendre 2 à 4 semaines.",
        "faq.2.q": "Comment fonctionnent les paiements ?",
        "faq.2.a": "Je travaille avec un acompte de 50% pour commencer et les 50% restants à la livraison. Les produits de la boutique sont coordonnés via WhatsApp pour gérer le paiement et la livraison.",
        "faq.3.q": "Offrez-vous un support après la livraison ?",
        "faq.3.a": "Oui. Les plans Site Web Complet et Marque + Marketing incluent un support après le lancement ; j'offre aussi une maintenance mensuelle séparément.",
        "faq.4.q": "Puis-je demander un projet qui n'est pas dans les plans ?",
        "faq.4.a": "Bien sûr. Les plans sont un guide de référence — parlez-moi de votre idée et nous construirons une proposition 100% sur mesure.",
        "faq.5.q": "Travaillez-vous avec des clients hors de la République Dominicaine ?",
        "faq.5.a": "Oui, je travaille à distance avec des clients partout dans le monde, en coordonnant par appel vidéo, WhatsApp ou e-mail.",
        "budget.1": "Budget : moins de 200 $",
        "budget.2": "Budget : 200 $ - 500 $",
        "budget.3": "Budget : 500 $ - 1 000 $",
        "budget.4": "Budget : plus de 1 000 $",
        "blog.hero_label": "Ressources & Idées",
        "blog.hero_title": "Le Blog de Wilkyjams",
        "blog.hero_desc": "Articles sur le design web, l'UI/UX, le marketing numérique et l'intelligence artificielle.",
        "blog.all": "Tous",
        "blog.read_more": "Lire plus",
        "blog.empty": "Aucun article dans cette catégorie.",
        "blog.loading": "Chargement des articles...",
        "blog.error": "Impossible de charger les articles.",
        "blog.back": "Retour au blog",
        "lang.es": "Español",
        "lang.en": "English",
        "lang.fr": "Français",
        "lang.pt": "Português",
        "page.title.home": "Wilkyjams Dev · Expériences Numériques",
        "page.title.about": "Wilkyjams Dev · À propos",
        "page.title.services": "Wilkyjams Dev · Services",
        "page.title.contact": "Wilkyjams Dev · Contact",
        "page.title.store": "Wilkyjams Dev · Boutique",
        "page.title.privacy": "Confidentialité · Wilkyjams Dev",
        "page.title.terms": "Conditions · Wilkyjams Dev",
        "page.title.cookies": "Cookies · Wilkyjams Dev",
        "page.title.help": "Centre d'aide · Wilkyjams Dev",
        "page.description.home": "Design web, UI/UX et marketing numérique par Wilkyjams Dev. Portfolio de projets, services et solutions numériques.",
        "page.description.about": "Rencontrez Jamsle Porcena, designer web et spécialiste du marketing numérique, UI/UX et intelligence artificielle.",
        "page.description.services": "Services de design web, marketing numérique et stratégie de marque sur mesure.",
        "page.description.contact": "Contactez Jamsle Porcena pour des projets de design web, UI/UX, développement et marketing numérique.",
        "page.description.store": "Produits numériques prêts à l'emploi : logos, sites web, landing pages, applications, flyers et plus encore.",
        "page.description.privacy": "Politique de confidentialité de Wilkyjams Dev.",
        "page.description.terms": "Conditions d'utilisation de Wilkyjams Dev.",
        "page.description.cookies": "Politique relative aux cookies de Wilkyjams Dev.",
        "page.description.help": "Centre d'aide de Wilkyjams Dev.",
        "services.catalog.eyebrow": "SERVICES NUMÉRIQUES · WILKYJAMS DEV",
        "services.catalog.hero_prefix": "Des solutions numériques pour",
        "services.catalog.hero_highlight": "faire grandir votre marque.",
        "services.catalog.hero_description": "Du développement web au design de marque, en passant par la création visuelle et le marketing numérique. Trouvez le service dont vous avez besoin et découvrez comment nous pouvons vous aider.",
        "services.catalog.explore": "Explorer les services",
        "services.catalog.contact": "Parlez-nous de votre projet",
        "services.catalog.hero_note": "Solutions personnalisées · Contact direct · Propositions sur mesure",
    },
    pt: {
        "nav.home": "Início",
        "nav.about": "Sobre mim",
        "nav.skills": "Habilidades",
        "nav.services": "Serviços",
        "nav.store": "Loja",
        "nav.projects": "Projetos",
        "nav.testimonials": "Depoimentos",
        "nav.contact": "Fale comigo",
        "nav.contact_short": "Contato",
        "nav.club": "Clube VIP",
        "nav.club_resources": "Recursos VIP",
        "nav.blog": "Blog",
        "nav.portfolio": "Ver Portfólio",
        "nav.portfolio_short": "Portfólio",
        "hero.subtitle": "Design digital pensado para pessoas.",
        "hero.greeting": "Design e Estratégia",
        "hero.name": "para sua Marca",
        "hero.description": "Soluções digitais de alto impacto. Combino design, tecnologia e IA para fazer crescer o seu negócio.",
        "hero.btn_projects": "Ver projetos",
        "hero.btn_contact": "Vamos conversar",
        "hero.stat_years": "Anos de experiência",
        "hero.stat_projects": "Projetos realizados",
        "hero.stat_certs": "Certificações",
        "about.label": "Conheça-me",
        "about.title": "Design + Estratégia = Impacto",
        "about.subtitle": "Minha abordagem vai além do estético: construo experiências digitais que conectam e geram resultados.",
        "about.heading": "Apaixonado pela criação digital",
        "about.p1": "Sou um criador digital com experiência em design web (UI/UX), otimização SEO e marketing baseado em dados. Ajudo empresas e empreendedores a construir uma identidade digital forte, funcional e memorável.",
        "about.specialty_label": "Especialidade:",
        "about.specialty_text": "Landing pages otimizadas, CMS (WordPress/Webflow), pesquisa UX e edição com IA.",
        "about.lang_fr": "Francês",
        "about.lang_fr_level": "Nativo",
        "about.lang_ht": "Crioulo",
        "about.lang_ht_level": "Nativo",
        "about.lang_es": "Espanhol",
        "about.lang_es_level": "Fluente",
        "about.lang_en": "Inglês",
        "about.lang_en_level": "Intermediário-Avançado",
        "about.experience": "Freelance · JamsLab Studio (2023-2025)",
        "cert.website_title": "Website Design",
        "cert.website_org": "HP LIFE · 2024",
        "cert.ai_title": "AI Technology for Business",
        "cert.ai_org": "HP LIFE · 2024",
        "cert.canva_title": "Canva Design",
        "cert.canva_org": "Canva · 2024",
        "cert.dm_title": "Digital Marketing",
        "cert.dm_org": "HubSpot Academy · 2025",
        "cert.data_title": "Data Analytics",
        "cert.data_org": "Databricks / Simplilearn · 2025",
        "skills.label": "Experiência técnica",
        "skills.title": "Minhas ferramentas",
        "skills.subtitle": "Do design e desenvolvimento à estratégia digital e análise de dados.",
        "skill.responsive": "Design Responsivo",
        "skill.ux": "Pesquisa UX",
        "skill.landing": "Landing Pages",
        "skill.cms": "Gestão de CMS",
        "skill.ai": "IA & Edição",
        "projects.label": "Portfólio",
        "projects.title": "Projetos em destaque",
        "projects.subtitle": "Casos de sucesso onde o design e a estratégia digital fizeram a diferença.",
        "proj1.title": "Santo Sabor · Redesign de identidade",
        "proj1.desc": "Redesign de identidade digital para marca local. Experiência web moderna, funcional e visualmente impactante. Função: UI/UX Designer & Web Developer.",
        "proj1.result": "+40% de tempo de permanência · melhoria na conversão",
        "proj2.title": "StudyFlow AI · App educacional",
        "proj2.desc": "Aplicativo educacional impulsionado por IA para tornar o aprendizado mais organizado, intuitivo e personalizado. Arquitetura de informação, UI/UX e prototipagem.",
        "proj2.result": "Aprendizado personalizado com IA",
        "proj3.title": "Burger King · Redesign conceitual",
        "proj3.desc": "Redesign conceitual de interface web para o Burger King, focado em uma experiência moderna, visualmente atraente e centrada em produtos.",
        "proj3.result": "Experiência moderna e atraente",
        "proj4.title": "Sabor Urbano · E-commerce conceitual",
        "proj4.desc": "Demo premium para cafeteria de especialidade. Interface minimalista com efeito glass, carrinho funcional, filtros por categoria e sistema multilíngue integrado.",
        "proj4.result": "Experiência de usuário fluida e design de vanguarda",
        "proj5.title": "Aetheris · Landing page interativa",
        "proj5.desc": "Experiência web imersiva para uma marca de computação espacial. Interface com efeito glass, animações 3D fluidas com Three.js, scroll suave com Lenis e design futurista.",
        "proj5.result": "Interatividade 3D e experiência de usuário de vanguarda",
        "testimonials.label": "Depoimentos",
        "testimonials.title": "O que dizem meus clientes",
        "testimonials.subtitle": "Pessoas e empresas que confiaram em mim para impulsionar sua presença digital.",
        "testimonial1.text": "\"Jamsle transformou completamente nosso site. O design é impecável e nossas vendas online dispararam. Muito profissional e atento a cada detalhe.\"",
        "testimonial1.name": "María Gómez",
        "testimonial1.role": "Diretora da EcoGreen",
        "testimonial2.text": "\"Excelente trabalho no redesign do nosso spa. O novo site é moderno, rápido e aumentou significativamente as reservas. Altamente recomendado.\"",
        "testimonial2.name": "Carlos Pérez",
        "testimonial2.role": "Gerente do Bella Vista Spa",
        "testimonial3.text": "\"A estratégia de SEO da Jamsle levou nosso blog ao topo do Google. O tráfego orgânico cresceu mais de 120% em poucos meses. Um verdadeiro especialista.\"",
        "testimonial3.name": "Laura Díaz",
        "testimonial3.role": "Fundadora da TechLab RD",
        "certs.label": "Formação contínua",
        "certs.title": "Certificações",
        "contact.label": "Vamos conectar",
        "contact.title": "Vamos falar sobre o seu próximo projeto?",
        "contact.subtitle": "Estou a uma mensagem de distância. Conte-me a sua ideia e vamos torná-la realidade.",
        "contact.info_title": "Informações de contato",
        "contact.info_desc": "Você pode me escrever por qualquer um destes meios ou através das minhas redes profissionais.",
        "contact.form_name": "Nome completo",
        "contact.form_email": "E-mail",
        "contact.form_subject": "Assunto",
        "contact.form_message": "Conte-me sobre o seu projeto...",
        "contact.form_submit": "Enviar mensagem",
        "footer.tagline": "Design web & Marketing Digital",
        "footer.copyright": "© 2026 Wilkyjams Dev · Design web & Marketing Digital",
        "cart.aria": "Carrinho",
        "cart.decrease": "Diminuir quantidade",
        "cart.increase": "Aumentar quantidade",
        "services.hero_label": "Serviços",
        "services.hero_title_prefix": "Soluções digitais sob medida para a sua ",
        "services.hero_title_highlight": "marca",
        "services.hero_title": "Soluções digitais sob medida para a sua marca",
        "services.hero_desc": "Design web, marketing digital e estratégia de marca em pacotes claros, ou feitos completamente sob medida para você.",
        "services.plans_label": "Planos",
        "services.plans_title": "Escolha o pacote ideal para você",
        "services.plans_desc": "Preços de referência em dólares (USD). Cada projeto é ajustado conforme escopo, prazos e conteúdo.",
        "services.request": "Solicitar",
        "services.popular": "Mais escolhido",
        "services.custom_prefix": "Precisa de algo diferente?",
        "services.custom_link": "Conte-me sobre seu projeto",
        "services.custom_suffix": "e montamos uma proposta sob medida.",
        "services.process_label": "Como trabalhamos",
        "services.process_title": "Da ideia ao lançamento",
        "services.process_desc": "Um processo simples e transparente, pensado para que você saiba sempre em qual etapa está seu projeto.",
        "services.cta_title": "Pronto para começar seu projeto?",
        "services.cta_desc": "Escreva para mim e conversemos sobre como levar sua marca ao próximo nível.",
        "services.view": "Ver serviços",

        "services.home.label": "NOSSAS ESPECIALIDADES",
"services.home.title": "Soluções digitais para impulsionar seu negócio",
"services.home.desc": "Combinamos tecnologia, design e estratégia para criar experiências digitais que agregam valor às marcas.",
"services.home.web.title": "Web Development",
"services.home.web.desc": "Desenvolvemos sites profissionais, landing pages e plataformas digitais adaptadas aos objetivos de cada negócio.",
"services.home.uiux.title": "UI/UX Design",
"services.home.uiux.desc": "Criamos interfaces intuitivas e experiências digitais centradas nas necessidades das pessoas.",
"services.home.marketing.title": "Digital Marketing",
"services.home.marketing.desc": "Fortalecemos a presença digital por meio de estratégias de conteúdo, posicionamento e comunicação de marca.",
"services.home.solutions.title": "Digital Solutions",
"services.home.solutions.desc": "Integramos ferramentas, automações e soluções digitais para otimizar processos e conectar serviços.",
"services.home.explore": "Explorar todos os serviços",
        "aboutpage.hero_label": "Minha história",
        "aboutpage.hero_title_prefix": "Por trás de cada design existe uma ",
        "aboutpage.hero_title_highlight": "história",
        "aboutpage.hero_title": "Por trás de cada design existe uma história",
        "aboutpage.hero_desc": "Sou Jamsle Porcena: designer web, especialista em marketing digital e, acima de tudo, alguém apaixonado por ajudar marcas a encontrar sua voz digital.",
        "aboutpage.bio_title": "Do Caribe ao mundo digital",
        "aboutpage.values_label": "Como trabalho",
        "aboutpage.values_title": "Os valores por trás de cada projeto",
        "aboutpage.timeline_label": "Trajetória",
        "aboutpage.timeline_title": "Meu caminho até hoje",
        "aboutpage.cta_title": "Vamos conectar?",
        "aboutpage.cta_desc": "Adoraria conhecer seu projeto e ver como posso ajudar a torná-lo realidade.",
        "contactpage.hero_label": "Vamos conectar",
        "contactpage.hero_title_prefix": "Vamos falar sobre o seu ",
        "contactpage.hero_title_highlight": "próximo projeto",
        "contactpage.hero_title": "Vamos falar sobre o seu próximo projeto",
        "contactpage.hero_desc": "Escolha o canal que preferir. Normalmente respondo em menos de 24 horas.",
        "contactpage.form_title": "Conte-me sobre seu projeto",
        "contactpage.form_desc": "Quanto mais detalhes você me der, mais rápido poderei preparar uma proposta ajustada ao que você precisa.",
        "contactpage.faq_label": "Perguntas frequentes",
        "contactpage.faq_title": "Antes de me escrever",
        "contactpage.modal_title": "Mensagem pronta para enviar!",
        "contactpage.close": "Fechar",
        "store.hero_label": "Loja digital",
        "store.hero_title_prefix": "Produtos digitais ",
        "store.hero_title_highlight": "prontos para usar",
        "store.hero_title": "Produtos digitais prontos para usar",
        "store.hero_desc": "Logos, sites, landing pages, apps, flyers, cartões de visita e sessões de fotos — tudo o que sua marca precisa, em um só lugar.",
        "store.all": "Todos",
        "store.logos": "Logos",
        "store.web": "Sites",
        "store.landing": "Landing Pages",
        "store.apps": "Apps",
        "store.flyers": "Flyers",
        "store.business_cards": "Cartões de visita",
        "store.photo": "Fotografia",
        "store.how_title": "Como funciona a compra?",
        "store.how_desc": "Adicione os produtos que precisa ao carrinho e finalize seu pedido pelo WhatsApp. Coordenamos o pagamento pelo canal acordado e entregamos o arquivo ou projeto após a confirmação.",
        "footer.description": "Design web, marketing digital e produtos digitais prontos para fazer crescer sua marca.",
        "footer.navigation": "Navegação",
        "footer.services": "Serviços",
        "footer.contact": "Contato",
        "footer.web_design": "Design web",
        "footer.digital_marketing": "Marketing digital",
        "footer.store": "Loja de produtos",
        "footer.whatsapp": "WhatsApp",
        "plans.per_project": "/ projeto",
        "plans.landing.title": "Landing Page",
        "plans.landing.desc": "Ideal para lançar um produto, serviço ou campanha específica.",
        "plans.landing.f1": "Design de 1 página (uma única seção longa)",
        "plans.landing.f2": "Responsivo (celular, tablet, desktop)",
        "plans.landing.f3": "Formulário de contato",
        "plans.landing.f4": "Otimização SEO básica",
        "plans.landing.f5": "Painel de administração",
        "plans.full.title": "Site Completo",
        "plans.full.desc": "Um site multi-página para apresentar seu negócio de forma profissional.",
        "plans.full.f1": "Até 5 páginas (Início, Sobre, Serviços, Contato...)",
        "plans.full.f2": "Design 100% personalizado",
        "plans.full.f3": "Responsivo + animações",
        "plans.full.f4": "SEO on-page + Google Analytics",
        "plans.full.f5": "1 mês de suporte pós-lançamento",
        "plans.brand.title": "Marca + Marketing",
        "plans.brand.desc": "Identidade visual, site e estratégia de conteúdo para escalar sua marca.",
        "plans.brand.f1": "Tudo do plano Site Completo",
        "plans.brand.f2": "Design de logo + manual de marca",
        "plans.brand.f3": "Plano de conteúdo para redes (1 mês)",
        "plans.brand.f4": "Estratégia SEO avançada",
        "plans.brand.f5": "Reunião mensal de acompanhamento",
        "process.1.title": "Descoberta",
        "process.1.desc": "Conversamos sobre sua marca, objetivos, referências e público para entender o que você realmente precisa.",
        "process.2.title": "Proposta e design",
        "process.2.desc": "Apresento uma proposta clara de escopo, prazos e investimento, e começamos com o design visual.",
        "process.3.title": "Desenvolvimento",
        "process.3.desc": "Construo o site ou a peça de marketing, com revisões com você em cada etapa chave.",
        "process.4.title": "Lançamento e suporte",
        "process.4.desc": "Publicamos seu projeto e te acompanho no período seguinte para ajustes e dúvidas.",
        "aboutpage.bio1": "Cresci entre culturas —francesa, haitiana e dominicana— e essa mistura faz parte de como entendo o design: como uma ponte entre o que uma marca quer dizer e como as pessoas realmente percebem.",
        "aboutpage.bio2": "Comecei programando páginas simples por curiosidade, e com o tempo essa curiosidade se tornou uma carreira focada em design web (UI/UX), otimização SEO e marketing baseado em dados.",
        "aboutpage.bio3": "Fora da tela, continuo aprendendo constantemente: cada certificação, cada projeto e cada cliente me ensina algo novo que levo para o próximo trabalho.",
        "values.communication.title": "Comunicação clara",
        "values.communication.desc": "Sem jargões desnecessários: explico cada decisão de design em uma linguagem que você entende.",
        "values.results.title": "Resultados, não apenas estética",
        "values.results.desc": "Cada design busca um objetivo mensurável: mais conversões, mais tempo no site, mais vendas.",
        "values.delivery.title": "Entrega pontual",
        "values.delivery.desc": "Os prazos acordados são cumpridos. Se algo mudar, aviso com antecedência.",
        "values.detail.title": "Cuidado com o detalhe",
        "values.detail.desc": "Os pequenos detalhes —espaçamentos, cores, microcopys— são o que fazem a diferença.",
        "timeline.2023.title": "Inícios como freelancer",
        "timeline.2023.desc": "Comecei a pegar meus primeiros projetos de design web e marketing digital, fundando o que hoje é o JamsLab Studio.",
        "timeline.2024.title": "Certificações em design e IA",
        "timeline.2024.desc": "Completei certificações em Website Design, AI Technology for Business e Canva Design, ampliando minhas ferramentas de trabalho.",
        "timeline.2025.title": "Especialização em marketing e dados",
        "timeline.2025.desc": "Adicionei Digital Marketing (HubSpot Academy) e Data Analytics (Databricks/Simplilearn) para tomar decisões de design baseadas em dados reais.",
        "timeline.2026.title": "De portfólio a estúdio digital",
        "timeline.2026.desc": "O JamsLab Studio se torna um espaço completo: serviços de design, marketing e uma loja de produtos digitais prontos para usar.",
        "contactpage.whatsapp": "WhatsApp",
        "contactpage.email": "E-mail",
        "contactpage.call": "Ligação",
        "contactpage.fiverr": "Fiverr",
        "faq.1.q": "Quanto tempo leva um projeto de site?",
        "faq.1.a": "Depende do escopo: uma landing page geralmente leva de 5 a 7 dias, enquanto um site completo pode levar de 2 a 4 semanas.",
        "faq.2.q": "Como funcionam os pagamentos?",
        "faq.2.a": "Trabalho com um adiantamento de 50% para iniciar e os 50% restantes na entrega. Os produtos da loja são coordenados pelo WhatsApp para gerenciar o pagamento e a entrega.",
        "faq.3.q": "Você oferece suporte após a entrega?",
        "faq.3.a": "Sim. Os planos Site Completo e Marca + Marketing incluem suporte pós-lançamento; também ofereço manutenção mensal separadamente.",
        "faq.4.q": "Posso pedir um projeto que não está nos planos?",
        "faq.4.a": "Claro. Os planos são um guia de referência — conte-me sua ideia e montamos uma proposta 100% sob medida.",
        "faq.5.q": "Você trabalha com clientes fora da República Dominicana?",
        "faq.5.a": "Sim, trabalho remotamente com clientes em qualquer parte do mundo, coordenando por videochamada, WhatsApp ou e-mail.",
        "budget.1": "Orçamento: menos de $200",
        "budget.2": "Orçamento: $200 - $500",
        "budget.3": "Orçamento: $500 - $1.000",
        "budget.4": "Orçamento: mais de $1.000",
        "blog.hero_label": "Recursos & Ideias",
        "blog.hero_title": "O Blog do Wilkyjams",
        "blog.hero_desc": "Artigos sobre design web, UI/UX, marketing digital e inteligência artificial.",
        "blog.all": "Todos",
        "blog.read_more": "Ler mais",
        "blog.empty": "Não há artigos nesta categoria.",
        "blog.loading": "Carregando artigos...",
        "blog.error": "Não foi possível carregar os artigos.",
        "blog.back": "Voltar ao blog",
        "lang.es": "Español",
        "lang.en": "English",
        "lang.fr": "Français",
        "lang.pt": "Português",
        "page.title.home": "Wilkyjams Dev · Experiências Digitais",
        "page.title.about": "Wilkyjams Dev · Sobre mim",
        "page.title.services": "Wilkyjams Dev · Serviços",
        "page.title.contact": "Wilkyjams Dev · Contato",
        "page.title.store": "Wilkyjams Dev · Loja",
        "page.title.privacy": "Privacidade · Wilkyjams Dev",
        "page.title.terms": "Termos · Wilkyjams Dev",
        "page.title.cookies": "Cookies · Wilkyjams Dev",
        "page.title.help": "Central de Ajuda · Wilkyjams Dev",
        "page.description.home": "Design web, UI/UX e marketing digital por Wilkyjams Dev. Portfólio de projetos, serviços e soluções digitais.",
        "page.description.about": "Conheça Jamsle Porcena, designer web e especialista em marketing digital, UI/UX e inteligência artificial.",
        "page.description.services": "Serviços de design web, marketing digital e estratégia de marca sob medida.",
        "page.description.contact": "Entre em contato com Jamsle Porcena para projetos de design web, UI/UX, desenvolvimento e marketing digital.",
        "page.description.store": "Produtos digitais prontos para usar: logos, sites, landing pages, apps, flyers e muito mais.",
        "page.description.privacy": "Política de privacidade da Wilkyjams Dev.",
        "page.description.terms": "Termos de uso da Wilkyjams Dev.",
        "page.description.cookies": "Política de cookies da Wilkyjams Dev.",
        "page.description.help": "Central de ajuda da Wilkyjams Dev.",
        "services.catalog.eyebrow": "SERVIÇOS DIGITAIS · WILKYJAMS DEV",
        "services.catalog.hero_prefix": "Soluções digitais para",
        "services.catalog.hero_highlight": "levar sua marca mais longe.",
        "services.catalog.hero_description": "Do desenvolvimento web ao design de marca, passando pela criatividade visual e pelo marketing digital. Encontre o serviço de que precisa e descubra como podemos ajudar.",
        "services.catalog.explore": "Explorar serviços",
        "services.catalog.contact": "Conte-nos sobre seu projeto",
        "services.catalog.hero_note": "Soluções personalizadas · Atendimento direto · Propostas sob medida",
    }
};

/* v8 — Legal/help pages: complete body + navigation translations. */
window.LEGAL_CONTENT = {
  es:{
    'privacy.html':{title:'Política de privacidad · Wilkyjams Dev',desc:'Información sobre los datos que se recopilan y cómo se utilizan.'},
    'terms.html':{title:'Términos de uso · Wilkyjams Dev',desc:'Condiciones generales para el uso del sitio y la contratación de servicios.'},
    'cookies.html':{title:'Política de cookies · Wilkyjams Dev',desc:'Cómo utiliza este sitio almacenamiento local y tecnologías similares.'},
    'help.html':{title:'Centro de ayuda · Wilkyjams Dev',desc:'Ayuda para encontrar servicios, proyectos, tienda y contacto.'}
  },
  en:{
    'privacy.html':{title:'Privacy Policy · Wilkyjams Dev',desc:'Information about data collected and how it is used.'},
    'terms.html':{title:'Terms of Use · Wilkyjams Dev',desc:'General conditions for using the site and hiring services.'},
    'cookies.html':{title:'Cookie Policy · Wilkyjams Dev',desc:'How this site uses local storage and similar technologies.'},
    'help.html':{title:'Help Center · Wilkyjams Dev',desc:'Help finding services, projects, store, contact and payments.'}
  },
  fr:{
    'privacy.html':{title:'Politique de confidentialité · Wilkyjams Dev',desc:'Informations sur les données collectées et leur utilisation.'},
    'terms.html':{title:"Conditions d'utilisation · Wilkyjams Dev",desc:"Conditions générales d'utilisation du site et de commande de services."},
    'cookies.html':{title:'Politique relative aux cookies · Wilkyjams Dev',desc:'Utilisation du stockage local et de technologies similaires.'},
    'help.html':{title:"Centre d'aide · Wilkyjams Dev",desc:'Aide pour trouver les services, projets, boutique et contact.'}
  },
  pt:{
    'privacy.html':{title:'Política de privacidade · Wilkyjams Dev',desc:'Informações sobre os dados coletados e como são utilizados.'},
    'terms.html':{title:'Termos de uso · Wilkyjams Dev',desc:'Condições gerais para o uso do site e contratação de serviços.'},
    'cookies.html':{title:'Política de cookies · Wilkyjams Dev',desc:'Como este site utiliza armazenamento local e tecnologias similares.'},
    'help.html':{title:'Central de ajuda · Wilkyjams Dev',desc:'Ajuda para encontrar serviços, projetos, loja e contato.'}
  }
};

window.applyLegalLanguage = function(){
  const file=location.pathname.split('/').pop(); const lang=(typeof currentLang!=='undefined'?currentLang:(localStorage.getItem('jp_lang')||'es'));
  if(!window.LEGAL_CONTENT[lang]?.[file]) return;
  const data=window.LEGAL_CONTENT[lang][file]; document.title=data.title; const meta=document.querySelector('meta[name="description"]'); if(meta)meta.content=data.desc;
  const nav={es:['Inicio','Sobre mí','Servicios','Tienda','Contacto'],en:['Home','About','Services','Store','Contact'],fr:['Accueil','À propos','Services','Boutique','Contact'],pt:['Início','Sobre mim','Serviços','Loja','Contato']};
  document.querySelectorAll('.nav-links a').forEach((a,i)=>{if(nav[lang]?.[i])a.textContent=nav[lang][i];});
  const footNav=lang==='fr'?['Accueil','À propos','Services','Boutique de produits','Confidentialité','Conditions','Cookies','Centre d’aide']:lang==='en'?['Home','About','Services','Store products','Privacy','Terms','Cookies','Help Center']:lang==='pt'?['Início','Sobre mim','Serviços','Loja de produtos','Privacidade','Termos','Cookies','Central de ajuda']:['Inicio','Sobre mí','Servicios','Tienda de productos','Privacidad','Términos','Cookies','Centro de ayuda'];
  document.querySelectorAll('footer ul a').forEach((a,i)=>{if(footNav[i])a.textContent=footNav[i];});
  const legal={
  es:{privacy:['Política de privacidad','Responsable del sitio: Wilkyjams Dev','Contacto: porcenatjamsle07@gmail.com · +1 (809) 999-59-04','Datos que podemos recibir','Cuando envías un formulario podemos recibir tu nombre, correo, asunto, tipo de proyecto, presupuesto y mensaje. Cuando realizas un pedido podemos recibir los datos necesarios para gestionar la solicitud y los productos seleccionados.','Finalidad','Usamos estos datos para responder consultas, gestionar pedidos, prestar servicios, mejorar el sitio y mantener registros operativos.','Analítica','El sitio registra eventos técnicos de navegación mediante un identificador de sesión generado en el navegador. No se almacena la dirección IP en nuestra tabla de analítica.','Servicios externos','El sitio puede utilizar Supabase para almacenamiento y WhatsApp para comunicación cuando el visitante elige ese canal. Cada servicio procesa información conforme a sus propias políticas.','Conservación y derechos','Conservamos la información durante el tiempo razonablemente necesario para atender la relación o cumplir obligaciones aplicables. Puedes solicitar acceso, corrección o eliminación escribiendo al correo de contacto.'],
  terms:['Términos de uso','Uso del sitio','El contenido del sitio se ofrece para informar sobre servicios, proyectos y productos de Wilkyjams Dev. No está permitido utilizarlo de forma fraudulenta o para vulnerar derechos de terceros.','Servicios','El alcance, precio, plazos, revisiones y entregables de cada proyecto se acuerdan con el cliente antes de iniciar el trabajo. Los textos de la web no sustituyen una propuesta o contrato específico.','Productos y pagos','Los productos de la tienda pueden solicitarse por WhatsApp para coordinar el pedido y el pago. Un pedido se considera confirmado cuando el pago o las condiciones acordadas hayan sido verificadas.','Propiedad intelectual','Los elementos del portafolio y los materiales propios del sitio no pueden copiarse, revenderse o reutilizarse sin autorización, salvo los recursos de terceros sujetos a sus respectivas licencias.','Contacto','Para dudas sobre un pedido o servicio, utiliza Contacto o el canal de WhatsApp indicado en el sitio.'],
  cookies:['Política de cookies','Este sitio prioriza tecnologías esenciales para que sus funciones trabajen correctamente.','Almacenamiento local','El carrito y la preferencia de idioma pueden guardarse en el almacenamiento local del navegador. Esto permite conservar el carrito y recordar el idioma entre páginas.','Cookies de terceros','Algunos recursos externos, como fuentes, iconos o contenido integrado, pueden aplicar sus propias tecnologías según su configuración. El sitio no utiliza estas tecnologías para crear perfiles publicitarios propios.','Preferencias','Puedes borrar el almacenamiento local y las cookies desde la configuración de tu navegador. Algunas funciones, como el carrito o el idioma guardado, podrían reiniciarse.'],
  help:['Centro de ayuda','¿Qué estás buscando?','Servicios','Consulta planes, precios y formas de solicitar un proyecto.','Tienda','Explora productos digitales, agrégalos al carrito y continúa por WhatsApp.','Contacto','Envía una consulta o inicia una conversación directa.','Navegación','Usa el menú del sitio para encontrar rápidamente cada sección.','Pedidos','El carrito permite preparar tu pedido y continuar por WhatsApp para coordinar el pago.','¿No encuentras algo?','Escríbeme y te ayudaré a encontrar la información correcta.']}
 };
  const arr=legal[lang]?.[file]; if(!arr) return;
  const main = document.querySelector('main .container .section-header') || document.querySelector('main .section-header') || document.querySelector('main'); if(!main) return;
  if(file==='privacy.html'||file==='terms.html'||file==='cookies.html'){main.innerHTML=arr.map((v,i)=>i===0?`<h1>${v}</h1>`:i%2===1?`<p>${v}</p>`:`<h2>${v}</h2>`).join('')+`<p><em>${lang==='fr'?'Cette page fournit des informations générales et ne remplace pas un avis juridique.':lang==='en'?'This page is general information and does not replace legal advice.':lang==='pt'?'Esta página fornece informações gerais e não substitui aconselhamento jurídico.':'Esta página es información general y no sustituye asesoramiento jurídico.'}</em></p>`;}
  else {main.innerHTML=`<h1>${arr[0]}</h1><p>${arr[1]}</p><div class="values-grid"><div class="value-card"><i class="fas fa-briefcase"></i><h3>${arr[2]}</h3><p>${arr[3]}</p><a class="btn-secondary" href="servicios.html">${lang==='fr'?'Voir les services':lang==='en'?'View services':lang==='pt'?'Ver serviços':'Ver servicios'}</a></div><div class="value-card"><i class="fas fa-store"></i><h3>${arr[4]}</h3><p>${arr[5]}</p><a class="btn-secondary" href="tienda.html">${lang==='fr'?'Ouvrir la boutique':lang==='en'?'Open store':lang==='pt'?'Abrir loja':'Abrir tienda'}</a></div><div class="value-card"><i class="fas fa-envelope"></i><h3>${arr[6]}</h3><p>${arr[7]}</p><a class="btn-secondary" href="contacto.html">${lang==='fr'?'Contacter':lang==='en'?'Contact':lang==='pt'?'Contatar':'Contactar'}</a></div><div class="value-card"><i class="fas fa-robot"></i><h3>${arr[8]}</h3><p>${arr[9]}</p></div></div><h2>${arr[10]}</h2><p>${arr[11]}</p><h2>${arr[12]}</h2><p>${arr[13]}</p>`;}
};


function jpT(key, fallback = key) {
    return (translations[currentLang] && translations[currentLang][key]) || (translations.es[key]) || fallback;
}

function setLanguage(lang) {
    if (!translations[lang]) lang = 'es';
    currentLang = lang;
    document.documentElement.lang = lang;
    const path = location.pathname.toLowerCase();
    const titleKey = path.endsWith('servicios.html') ? 'page.title.services' : path.endsWith('sobre-mi.html') ? 'page.title.about' : path.endsWith('contacto.html') ? 'page.title.contact' : path.endsWith('tienda.html') ? 'page.title.store' : path.endsWith('privacy.html') ? 'page.title.privacy' : path.endsWith('terms.html') ? 'page.title.terms' : path.endsWith('cookies.html') ? 'page.title.cookies' : path.endsWith('help.html') ? 'page.title.help' : 'page.title.home';
    document.title = jpT(titleKey, document.title);
    
    const descriptionKey = path.endsWith('servicios.html') ? 'page.description.services' : path.endsWith('sobre-mi.html') ? 'page.description.about' : path.endsWith('contacto.html') ? 'page.description.contact' : path.endsWith('tienda.html') ? 'page.description.store' : path.endsWith('privacy.html') ? 'page.description.privacy' : path.endsWith('terms.html') ? 'page.description.terms' : path.endsWith('cookies.html') ? 'page.description.cookies' : path.endsWith('help.html') ? 'page.description.help' : 'page.description.home';
    const descriptionMeta = document.querySelector('meta[name="description"]');
    if (descriptionMeta) descriptionMeta.setAttribute('content', jpT(descriptionKey, descriptionMeta.getAttribute('content') || ''));
    
    document.querySelectorAll('.lang-selector button').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === lang);
    });
    
    document.querySelectorAll('[data-i18n-prefix]').forEach(el => {
        const key = el.dataset.i18nPrefix;
        const value = jpT(key);
        if (el.firstChild && el.firstChild.nodeType === Node.TEXT_NODE && value && value !== key) {
            el.firstChild.nodeValue = value;
        }
    });
    
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        const value = jpT(key);
        if (value && value !== key) el.innerHTML = value;
    });
    
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.dataset.i18nPlaceholder;
        const value = jpT(key);
        if (value && value !== key) el.placeholder = value;
    });
    
    document.querySelectorAll('[data-i18n-aria-label]').forEach(el => {
        const key = el.dataset.i18nAriaLabel;
        const value = jpT(key);
        if (value && value !== key) el.setAttribute('aria-label', value);
    });
    
    localStorage.setItem('jp_lang', lang);
    window.dispatchEvent(new CustomEvent('jp-language-changed', { detail: lang }));
    if (typeof window.applyContentOverrides === 'function') window.applyContentOverrides();
}

// ----- SCROLL SUAVE PARA ENLACES INTERNOS -----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

console.log('[Wilkyjams Dev] Application initialized successfully.');

/* ===== LÓGICA DE NEWSLETTER (Formspree) ===== */
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('newsletterForm');
    const btn = document.getElementById('newsletterBtn');
    const toast = document.getElementById('newsletterToast');

    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const originalText = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
            btn.disabled = true;

            const formData = new FormData(form);
            formData.append('_subject', 'Nuevo suscriptor en Wilkyjams Dev!');

            try {
                const response = await fetch('https://formspree.io/f/mkjoappw', {
                    method: 'POST',
                    body: formData,
                    headers: { 'Accept': 'application/json' }
                });

                if (response.ok) {
                    form.reset();
                    toast.classList.add('show');
                    setTimeout(() => toast.classList.remove('show'), 4000);
                } else {
                    alert('Hubo un problema. Inténtalo de nuevo.');
                }
            } catch (error) {
                alert('Error de conexión. Revisa tu internet.');
            } finally {
                btn.innerHTML = originalText;
                btn.disabled = false;
            }
        });
    }
});

/* ===== LÓGICA DEL MODAL DE DETALLES (TIENDA) — fallback ===== */
document.addEventListener('DOMContentLoaded', () => {
    const storeGrid = document.getElementById('storeGrid');
    if (!storeGrid) return;
    // store.js ya maneja el modal con openProductDetails; este bloque solo evita doble listener.
    // Se conserva por compatibilidad si store.js no cargara.
});

/* ===== APLICAR OVERRIDES AL CARGAR ===== */
document.addEventListener('DOMContentLoaded', () => {
    if (typeof window.applyContentOverrides === 'function') window.applyContentOverrides();
});

/* ===== SERVICES CATALOG — CATEGORY FILTERS ===== */
document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('servicesGrid');
    if (!grid) return;

    const filters = document.querySelectorAll('.service-filter');
    const cards = grid.querySelectorAll('.service-catalog-card');
    const emptyState = document.getElementById('servicesNoResults');

    filters.forEach(filter => {
        filter.addEventListener('click', () => {
            const selectedCategory = filter.dataset.filter;
            let visibleCount = 0;

            filters.forEach(button => {
                const isActive = button === filter;
                button.classList.toggle('is-active', isActive);
                button.setAttribute('aria-pressed', String(isActive));
            });

            cards.forEach(card => {
                const matches =
                    selectedCategory === 'all' ||
                    card.dataset.category === selectedCategory;

                card.hidden = !matches;

                if (matches) visibleCount++;
            });

            if (emptyState) {
                emptyState.hidden = visibleCount > 0;
            }
        });
    });
});

/* ===== SERVICES CATALOG — SERVICE DETAILS MODAL ===== */
document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('servicesGrid');
    const modal = document.getElementById('serviceModal');

    if (!grid || !modal) return;

    const modalImage = document.getElementById('serviceModalImage');
    const modalCategory = document.getElementById('serviceModalCategory');
    const modalTitle = document.getElementById('serviceModalTitle');
    const modalDescription = document.getElementById('serviceModalDescription');
    const modalAudience = document.getElementById('serviceModalAudience');
    const modalIncludes = document.getElementById('serviceModalIncludes');
    const modalDeliverables = document.getElementById('serviceModalDeliverables');
    const modalWhatsApp = document.getElementById('serviceModalWhatsApp');

    const closeButtons = modal.querySelectorAll('[data-close-service]');

    const services = {
        'landing-page': {
            category: 'Desarrollo web',
            title: 'Landing Pages',
            description: 'Páginas de aterrizaje diseñadas para presentar una oferta, comunicar su valor y convertir visitantes en contactos o clientes potenciales.',
            audience: 'Emprendedores, profesionales y empresas que necesitan promocionar un producto, servicio, evento o campaña específica.',
            includes: [
                'Diseño visual alineado con la identidad de tu marca.',
                'Estructura estratégica de contenido y llamadas a la acción.',
                'Diseño adaptable a móviles, tablets y ordenadores.',
                'Formularios o enlaces de contacto según las necesidades.',
                'Optimización básica de rendimiento y SEO on-page.'
            ],
            deliverables: 'Una landing page publicada o preparada para su implementación, con diseño responsive y los elementos acordados para presentar tu oferta.',
            message: 'Hola, Wilkyjams Dev. Me interesa solicitar el servicio de Landing Page. Quisiera compartir los detalles de mi proyecto y conocer cómo podemos desarrollarlo.'
        },

        'corporate-website': {
            category: 'Desarrollo web',
            title: 'Sitios Web Corporativos',
            description: 'Sitios web profesionales que presentan tu empresa, sus servicios, propuesta de valor y canales de contacto mediante una estructura clara y coherente.',
            audience: 'Empresas, negocios, organizaciones y profesionales que necesitan una presencia digital institucional y confiable.',
            includes: [
                'Diseño visual personalizado para tu marca.',
                'Secciones organizadas según las necesidades del negocio.',
                'Diseño responsive para diferentes dispositivos.',
                'Integración de formularios y canales de contacto.',
                'Optimización básica de SEO y rendimiento.'
            ],
            deliverables: 'Un sitio web corporativo con las páginas y funcionalidades definidas durante la planificación del proyecto.',
            message: 'Hola, Wilkyjams Dev. Estoy interesado/a en desarrollar un sitio web corporativo para mi empresa. Me gustaría conversar sobre la estructura, las funcionalidades y el alcance del proyecto.'
        },

        'custom-development': {
            category: 'Desarrollo web',
            title: 'Desarrollo Web a Medida',
            description: 'Soluciones web personalizadas para proyectos que requieren funcionalidades, interfaces o flujos de trabajo específicos.',
            audience: 'Negocios, emprendedores y equipos que necesitan algo más que una página web convencional.',
            includes: [
                'Análisis de necesidades y definición del alcance.',
                'Desarrollo de interfaces y componentes personalizados.',
                'Implementación de funcionalidades acordadas.',
                'Diseño adaptable a distintos dispositivos.',
                'Pruebas y revisión del funcionamiento.'
            ],
            deliverables: 'Una solución web desarrollada conforme a los requisitos y funcionalidades aprobados para el proyecto.',
            message: 'Hola, Wilkyjams Dev. Me interesa el servicio de Desarrollo Web a Medida. Tengo una idea o necesidad específica y quisiera evaluar su viabilidad y alcance.'
        },

        'web-optimization': {
            category: 'Rendimiento web',
            title: 'Optimización y Rendimiento',
            description: 'Mejoras técnicas y de experiencia de usuario para sitios existentes, enfocadas en velocidad, estabilidad, accesibilidad y adaptación móvil.',
            audience: 'Propietarios de sitios web que necesitan mejorar su rendimiento o corregir problemas de experiencia y funcionamiento.',
            includes: [
                'Revisión inicial del estado del sitio.',
                'Identificación de oportunidades de optimización.',
                'Mejoras de carga y recursos cuando sea viable.',
                'Revisión de experiencia móvil y estructura.',
                'Comprobaciones posteriores a los ajustes.'
            ],
            deliverables: 'Un conjunto de mejoras aplicadas y una descripción de los ajustes realizados, según el alcance acordado.',
            message: 'Hola, Wilkyjams Dev. Necesito optimizar un sitio web existente. Quisiera compartir su dirección y conocer qué mejoras podrían realizarse.'
        },

        'seo': {
            category: 'SEO',
            title: 'SEO Técnico y On-Page',
            description: 'Organización y optimización de elementos internos de un sitio web para facilitar su comprensión, rastreo e indexación por los motores de búsqueda.',
            audience: 'Empresas, profesionales y propietarios de sitios web que desean mejorar la base técnica y estructural de su presencia digital.',
            includes: [
                'Revisión de títulos y metadescripciones.',
                'Organización de encabezados y contenido.',
                'Revisión de enlaces internos.',
                'Evaluación de aspectos técnicos básicos.',
                'Recomendaciones de mejora on-page.'
            ],
            deliverables: 'Ajustes SEO internos y recomendaciones relacionadas con el alcance contratado. No se garantizan posiciones específicas en buscadores.',
            message: 'Hola, Wilkyjams Dev. Me interesa el servicio de SEO Técnico y On-Page. Quisiera revisar las necesidades de mi sitio web y conocer las oportunidades de optimización.'
        },

        'logo-design': {
            category: 'Diseño de marca',
            title: 'Logotipos Profesionales',
            description: 'Diseño de logotipos que representan la personalidad de una marca y proporcionan una base visual reconocible para su comunicación.',
            audience: 'Emprendedores, negocios y proyectos que necesitan crear o renovar su logotipo.',
            includes: [
                'Exploración de referencias y dirección visual.',
                'Desarrollo de una propuesta gráfica.',
                'Selección de colores y tipografía.',
                'Ajustes acordados durante la revisión.',
                'Preparación de archivos finales.'
            ],
            deliverables: 'Archivos digitales del logotipo en los formatos y variantes definidos para el proyecto.',
            message: 'Hola, Wilkyjams Dev. Me interesa solicitar un diseño de logotipo profesional. Quisiera compartir información sobre mi marca y su identidad visual.'
        },

        'brand-identity': {
            category: 'Diseño de marca',
            title: 'Identidad Visual de Marca',
            description: 'Un sistema visual coherente que define cómo se presenta una marca mediante colores, tipografías, recursos gráficos y criterios de aplicación.',
            audience: 'Marcas nuevas o negocios que necesitan establecer una identidad visual consistente y profesional.',
            includes: [
                'Definición de dirección visual.',
                'Paleta cromática y combinaciones tipográficas.',
                'Recursos gráficos complementarios.',
                'Criterios básicos de aplicación de marca.',
                'Organización de los elementos de identidad.'
            ],
            deliverables: 'Un conjunto de recursos visuales y lineamientos de identidad adaptados al alcance definido.',
            message: 'Hola, Wilkyjams Dev. Quiero desarrollar una identidad visual para mi marca. Me gustaría conversar sobre su personalidad, estilo y necesidades de comunicación.'
        },

        'business-cards': {
            category: 'Diseño gráfico',
            title: 'Tarjetas de Presentación',
            description: 'Diseño de tarjetas profesionales para comunicar información de contacto y reforzar la presentación visual de un negocio o profesional.',
            audience: 'Emprendedores, empresas, profesionales independientes y representantes comerciales.',
            includes: [
                'Diseño frontal y posterior cuando corresponda.',
                'Organización de datos de contacto.',
                'Aplicación de identidad visual.',
                'Preparación de composición para impresión.',
                'Revisión de legibilidad y distribución.'
            ],
            deliverables: 'Diseño digital preparado para impresión, según las especificaciones acordadas.',
            message: 'Hola, Wilkyjams Dev. Me interesa el diseño de tarjetas de presentación. Quisiera compartir los datos y la identidad visual que deseo utilizar.'
        },

        'flyers': {
            category: 'Diseño gráfico',
            title: 'Flyers y Publicidad',
            description: 'Piezas gráficas para comunicar promociones, anuncios, eventos, lanzamientos y mensajes comerciales de manera visual y directa.',
            audience: 'Negocios, marcas, organizadores de eventos y profesionales que necesitan material promocional.',
            includes: [
                'Composición visual adaptada al objetivo.',
                'Jerarquía de textos e información.',
                'Aplicación de colores y recursos de marca.',
                'Adaptación al formato solicitado.',
                'Preparación del archivo final.'
            ],
            deliverables: 'Piezas gráficas digitales en los formatos y dimensiones acordados para su publicación o impresión.',
            message: 'Hola, Wilkyjams Dev. Quisiera solicitar un diseño de flyer o material publicitario. Me gustaría compartir el objetivo, contenido y formato que necesito.'
        },

        'social-design': {
            category: 'Diseño para redes',
            title: 'Diseño para Redes Sociales',
            description: 'Recursos gráficos para mantener una comunicación visual consistente en perfiles y canales digitales.',
            audience: 'Marcas, creadores, profesionales y negocios que desean mejorar la presentación de sus redes sociales.',
            includes: [
                'Diseño de publicaciones y piezas gráficas.',
                'Diseño de historias y portadas según necesidad.',
                'Aplicación de identidad visual.',
                'Adaptación a formatos de plataformas.',
                'Organización visual del contenido solicitado.'
            ],
            deliverables: 'Diseños digitales listos para publicar en los formatos y cantidades definidos para el proyecto.',
            message: 'Hola, Wilkyjams Dev. Me interesa el servicio de Diseño para Redes Sociales. Quisiera conversar sobre mi marca, las plataformas y las piezas que necesito.'
        },

        'photo-editing': {
            category: 'Creatividad visual',
            title: 'Edición y Retoque Fotográfico',
            description: 'Edición de fotografías para mejorar su presentación mediante ajustes de luz, color, composición y limpieza visual.',
            audience: 'Profesionales, marcas, creadores y negocios que necesitan mejorar fotografías para uso personal o comercial.',
            includes: [
                'Ajustes de iluminación y color.',
                'Correcciones visuales y retoques.',
                'Limpieza de elementos cuando sea viable.',
                'Mejoras de composición.',
                'Exportación en el formato acordado.'
            ],
            deliverables: 'Fotografías editadas en los formatos y dimensiones definidos según el material original y el alcance del trabajo.',
            message: 'Hola, Wilkyjams Dev. Me interesa el servicio de Edición y Retoque Fotográfico. Quisiera compartir las imágenes y explicar el resultado que busco.'
        },

        'ai-photo-kit': {
            category: 'Creatividad con IA',
            title: 'Kits Fotográficos con IA',
            description: 'Creación de conjuntos de imágenes con herramientas de inteligencia artificial, siguiendo una dirección visual y un objetivo definidos.',
            audience: 'Marcas, profesionales y creadores que necesitan recursos visuales conceptuales o creativos para sus proyectos.',
            includes: [
                'Definición de concepto y estilo visual.',
                'Preparación de referencias e indicaciones.',
                'Generación y selección de imágenes.',
                'Ajustes visuales según el alcance.',
                'Preparación de archivos finales.'
            ],
            deliverables: 'Una selección de imágenes generadas o transformadas mediante IA, conforme a las condiciones y el alcance acordados.',
            message: 'Hola, Wilkyjams Dev. Me interesa solicitar un kit fotográfico con inteligencia artificial. Quisiera explicar el estilo, las referencias y el uso que tendrán las imágenes.'
        },

        'professional-cv': {
            category: 'Documentos profesionales',
            title: 'Currículum Profesional',
            description: 'Diseño y organización de currículums para presentar experiencia, formación y competencias de forma clara y profesional.',
            audience: 'Personas que buscan empleo, desean actualizar su CV o necesitan adaptar su presentación profesional a una oportunidad.',
            includes: [
                'Organización de información profesional.',
                'Diseño visual limpio y legible.',
                'Jerarquía clara de secciones.',
                'Adaptación ATS cuando el formato lo permita.',
                'Revisión de presentación y consistencia.'
            ],
            deliverables: 'Un currículum digital en los formatos acordados. La información y experiencia deben ser proporcionadas y verificadas por el cliente.',
            message: 'Hola, Wilkyjams Dev. Me interesa el servicio de Currículum Profesional. Quisiera explicar mi situación y conocer cómo podemos mejorar la presentación de mi perfil.'
        },

        'presentations': {
            category: 'Documentos profesionales',
            title: 'Presentaciones Profesionales',
            description: 'Diseño de presentaciones visuales para comunicar ideas, propuestas, proyectos e información empresarial con claridad.',
            audience: 'Empresas, emprendedores, estudiantes y profesionales que necesitan presentar información de forma estructurada.',
            includes: [
                'Organización visual del contenido.',
                'Diseño coherente de diapositivas.',
                'Jerarquía tipográfica y visual.',
                'Integración de gráficos e imágenes pertinentes.',
                'Adaptación al propósito de la presentación.'
            ],
            deliverables: 'Una presentación digital en el formato acordado, con la cantidad y estructura de diapositivas definidas.',
            message: 'Hola, Wilkyjams Dev. Quisiera solicitar una presentación profesional. Me gustaría compartir el contenido, el propósito y el formato que necesito.'
        },

        'digital-marketing': {
            category: 'Marketing digital',
            title: 'Estrategia de Marketing Digital',
            description: 'Planificación de acciones digitales alineadas con los objetivos, el público y la propuesta de valor de un negocio.',
            audience: 'Negocios y profesionales que desean organizar su presencia digital y definir una dirección de comunicación y marketing.',
            includes: [
                'Revisión de presencia digital actual.',
                'Definición de objetivos y público.',
                'Orientación de canales y comunicación.',
                'Propuesta de acciones prioritarias.',
                'Recomendaciones de seguimiento.'
            ],
            deliverables: 'Una propuesta estratégica documentada y recomendaciones acordes con el alcance definido. Los resultados comerciales no se garantizan.',
            message: 'Hola, Wilkyjams Dev. Me interesa el servicio de Estrategia de Marketing Digital. Quisiera compartir los objetivos de mi negocio y conocer cómo podrían organizarse las acciones.'
        },

        'content-campaigns': {
            category: 'Marketing digital',
            title: 'Contenido y Campañas',
            description: 'Planificación de contenido y recursos creativos para comunicar mensajes de marca y apoyar campañas digitales.',
            audience: 'Negocios y marcas que necesitan organizar publicaciones, promociones o campañas de comunicación.',
            includes: [
                'Definición del objetivo de comunicación.',
                'Organización de temas y conceptos.',
                'Planificación de piezas de contenido.',
                'Orientación de formatos y canales.',
                'Preparación de recursos acordados.'
            ],
            deliverables: 'Un conjunto de materiales o una planificación de contenido según los canales, formatos y alcance acordados.',
            message: 'Hola, Wilkyjams Dev. Me interesa el servicio de Contenido y Campañas. Quisiera explicar mi marca, los objetivos de comunicación y el tipo de contenido que necesito.'
        }
    };

    let lastFocusedElement = null;
    let previousBodyOverflow = '';

    function openModal(serviceId, trigger) {
        const service = services[serviceId];
        if (!service) return;

        const card = trigger.closest('.service-catalog-card');
        const image = card?.querySelector('.service-card-image img');

        modalImage.src = image?.src || '';
        modalImage.alt = image?.alt || service.title;
        modalCategory.textContent = service.category;
        modalTitle.textContent = service.title;
        modalDescription.textContent = service.description;
        modalAudience.textContent = service.audience;
        modalDeliverables.textContent = service.deliverables;

        modalIncludes.replaceChildren();

        service.includes.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            modalIncludes.appendChild(li);
        });

        const whatsappUrl = new URL('https://wa.me/18099995904');
        whatsappUrl.searchParams.set('text', service.message);
        modalWhatsApp.href = whatsappUrl.toString();

        lastFocusedElement = trigger;

        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        previousBodyOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        const closeButton = modal.querySelector('.service-modal-close');
        closeButton?.focus();
    }

    function closeModal() {
        if (!modal.classList.contains('is-open')) return;

        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = previousBodyOverflow;

       if (lastFocusedElement?.isConnected) {
            lastFocusedElement.focus();
        }

        lastFocusedElement = null;
    }

    grid.addEventListener('click', event => {
        const button = event.target.closest('.service-details-button');
        if (!button) return;

        openModal(button.dataset.serviceId, button);
    });

    closeButtons.forEach(button => {
        button.addEventListener('click', closeModal);
    });

     // CIERRE CON ESCAPE + NAVEGACIÓN ACCESIBLE
    document.addEventListener('keydown', event => {
        if (!modal.classList.contains('is-open')) return;

        if (event.key === 'Escape') {
            closeModal();
            return;
        }

        if (event.key !== 'Tab') return;

        const focusable = Array.from(
            modal.querySelectorAll(
                'a[href], button:not([disabled]), input:not([disabled]), ' +
                'select:not([disabled]), textarea:not([disabled]), ' +
                '[tabindex]:not([tabindex="-1"])'
            )
        ).filter(element =>
            element.getClientRects().length > 0 &&
            getComputedStyle(element).visibility !== 'hidden'
        );

        if (!focusable.length) {
            event.preventDefault();
            modal.querySelector('.service-modal-panel')?.focus();
            return;
        }

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && (
            document.activeElement === first ||
            !modal.contains(document.activeElement)
        )) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && (
            document.activeElement === last ||
            !modal.contains(document.activeElement)
        )) {
            event.preventDefault();
            first.focus();
        }
    });
});

/* =========================================================
   WILKYJAMS DEV — ABOUT GLASS CAROUSEL
   Navigation · Indicators · Touch gestures
   ========================================================= */

(() => {
    'use strict';

    const initAboutCarousel = () => {
        const carousel = document.querySelector('[data-about-carousel]');

        if (!carousel || carousel.dataset.initialized === 'true') {
            return;
        }

        const slides = Array.from(
            carousel.querySelectorAll('[data-carousel-slide]')
        );

        const indicators = Array.from(
            carousel.querySelectorAll('[data-carousel-indicator]')
        );

        const prevButton = carousel.querySelector('[data-carousel-prev]');
        const nextButton = carousel.querySelector('[data-carousel-next]');
        const counter = document.querySelector(
            '#bio .about-showcase-counter'
        );

        if (!slides.length) return;

        carousel.dataset.initialized = 'true';

        let currentIndex = Math.max(
            0,
            slides.findIndex(slide => slide.classList.contains('is-active'))
        );

        let touchStartX = 0;
        let touchEndX = 0;

        const totalSlides = slides.length;

        const updateCarousel = (index) => {
            currentIndex = (index + totalSlides) % totalSlides;

            slides.forEach((slide, i) => {
                const isActive = i === currentIndex;

                slide.classList.toggle('is-active', isActive);
                slide.setAttribute('aria-hidden', String(!isActive));
            });

            indicators.forEach((indicator, i) => {
                const isActive = i === currentIndex;

                indicator.classList.toggle('is-active', isActive);

                if (isActive) {
                    indicator.setAttribute('aria-current', 'true');
                } else {
                    indicator.removeAttribute('aria-current');
                }
            });

            if (counter) {
                counter.innerHTML = '';

                const current = document.createTextNode(
                    String(currentIndex + 1).padStart(2, '0') + ' '
                );

                const separator = document.createElement('span');
                separator.textContent = '/';

                const total = document.createTextNode(
                    ' ' + String(totalSlides).padStart(2, '0')
                );

                counter.append(current, separator, total);
            }
        };

        const goNext = () => {
            updateCarousel(currentIndex + 1);
        };

        const goPrev = () => {
            updateCarousel(currentIndex - 1);
        };

        if (nextButton) {
            nextButton.addEventListener('click', goNext);
        }

        if (prevButton) {
            prevButton.addEventListener('click', goPrev);
        }

        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                updateCarousel(index);
            });
        });

        /* TOUCH / SWIPE */

        carousel.addEventListener('touchstart', (event) => {
            touchStartX = event.changedTouches[0].screenX;
        }, { passive: true });

        carousel.addEventListener('touchend', (event) => {
            touchEndX = event.changedTouches[0].screenX;

            const difference = touchStartX - touchEndX;

            if (Math.abs(difference) < 50) return;

            if (difference > 0) {
                goNext();
            } else {
                goPrev();
            }
        }, { passive: true });

        /* KEYBOARD NAVIGATION */

        carousel.addEventListener('keydown', (event) => {
            if (event.key === 'ArrowRight') {
                event.preventDefault();
                goNext();
            }

            if (event.key === 'ArrowLeft') {
                event.preventDefault();
                goPrev();
            }
        });

        updateCarousel(currentIndex);
    };

    if (document.readyState === 'loading') {
        document.addEventListener(
            'DOMContentLoaded',
            initAboutCarousel,
            { once: true }
        );
    } else {
        initAboutCarousel();
    }
})();
