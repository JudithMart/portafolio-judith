// Textos fijos de la interfaz (menú, botones, títulos y la página de Pasitos).
// El CV, los cursos, los proyectos y las herramientas se traducen en Sanity.
const en = {
  documentTitle: "Agui`s projects",
  switchLanguage: "Ver en español",
  whatsappMessage:
    "Hello Agui, I saw your portfolio and I'm interested in speaking with you.",
  nav: {
    about: "About",
    resume: "Resume",
    contact: "Contact",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  sections: { courses: "COURSES", projects: "PROJECTS", tools: "TOOLS" },
  home: { mega: "Hello I´m Mega", megaAlt: "Mega, my dog" },
  projects: { technologies: "Technologies", live: "Live", details: "Details" },
  tools: {
    level: "Level",
    projects: "Projects",
    // Las claves son los valores que guarda Sanity.
    levels: {
      Basic: "Basic",
      Intermediate: "Intermediate",
      Advanced: "Advanced",
    } as Record<string, string>,
  },
  resume: {
    summary: "Professional Summary",
    experience: "Professional Experience",
    projects: "Projects",
    education: "Education",
    achievements: "Achievements",
    skills: "Technical Skills",
    download: "DOWNLOAD RESUME",
    downloadFallback: "DOWNLOAD RESUME",
  },
  contact: {
    title: "Interested in working together?",
    subtitle: "Have a project or opportunity in mind? Let's talk.",
    formTitle: "Let's work together",
    formSubtitle: "Send me a message and I'll get back to you.",
    name: "Name",
    namePlaceholder: "Your name",
    email: "Email",
    emailPlaceholder: "you@email.com",
    message: "Message",
    messagePlaceholder: "Tell me about your project or opportunity...",
    send: "SEND MESSAGE",
    sending: "SENDING...",
    sentTitle: "Message sent!",
    sentText: "Thank you for reaching out. I'll get back to you soon.",
    error: "Your message couldn't be sent. Please try again.",
    errorEmail: "You can also write to me at",
    close: "Close",
  },
  notFound: {
    title: "Page not found",
    text: "The page you're looking for doesn't exist or was moved.",
    home: "HOME",
  },
  footer: {
    title: ["Let's", "talk"],
    by: "BY AGUI",
    role: "Frontend-focused Full-Stack Developer",
    backToTop: "Back to top",
  },
  pasitos: {
    title: "PASITOS — VIDEO GAME",
    intro:
      "Pasitos is a 3D therapeutic video game developed as part of the RehabilyTec suite to support motor rehabilitation for children at CRIT Michoacán. The game transforms physical therapy exercises into an interactive experience where patients control the game using real body movements.",
    howItWorks: "HOW IT WORKS",
    steps: [
      {
        title: "Motion capture",
        text: "With the Orbbec Astra + Nuitrack system, the child's body dimensions are automatically captured and used to track their movements during gameplay.",
      },
      {
        title: "Player movement",
        text: "Children use real body movements to dodge obstacles: moving left or right, raising their heels, and crouching.",
      },
      {
        title: "Gameplay",
        text: "The game features two environments — forest and city — with different obstacles that players must dodge to earn points.",
      },
      {
        title: "Session data",
        text: "Each session records successful dodges, collisions, and other gameplay metrics to track the player's performance.",
      },
    ],
    presented: "PRESENTED AT CRIT MICHOACÁN",
    noVideo: "Your browser does not support the video tag.",
    contribution: "MY CONTRIBUTION",
    contributionText:
      "I contributed to the development of the player calibration system in Unity and C#. I also worked on gameplay interactions, collision behavior, visual assets, and the integration of session-generated data with the existing platform.",
    manual: "USER MANUAL",
    manualTitle: "Pasitos — User Manual",
    manualText: "Technical and gameplay instructions for therapists.",
    openManual: "Open Manual",
    gallery: "PASITOS IN ACTION",
    galleryText: "Project presentation and testing at CRIT Michoacán.",
  },
};

export type Translations = typeof en;

const es: Translations = {
  documentTitle: "Proyectos de Agui",
  switchLanguage: "View in English",
  whatsappMessage: "Hola, Agui. Vi tu portafolio y me interesa hablar contigo.",
  nav: {
    about: "Sobre mí",
    resume: "CV",
    contact: "Contacto",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
  },
  sections: {
    courses: "CURSOS",
    projects: "PROYECTOS",
    tools: "HERRAMIENTAS",
  },
  home: { mega: "Hola, soy Mega", megaAlt: "Mega, mi perro" },
  projects: {
    technologies: "Tecnologías",
    live: "Ver sitio",
    details: "Detalles",
  },
  tools: {
    level: "Nivel",
    projects: "Proyectos",
    levels: {
      Basic: "Básico",
      Intermediate: "Intermedio",
      Advanced: "Avanzado",
    },
  },
  resume: {
    summary: "Resumen profesional",
    experience: "Experiencia profesional",
    projects: "Proyectos",
    education: "Educación",
    achievements: "Logros",
    skills: "Habilidades técnicas",
    download: "DESCARGAR CV",
    downloadFallback: "DESCARGAR CV (EN INGLÉS)",
  },
  contact: {
    title: "¿Te interesa que trabajemos en equipo?",
    subtitle: "¿Tienes un proyecto o una oportunidad en mente? Hablemos.",
    formTitle: "Trabajemos en equipo",
    formSubtitle: "Envíame un mensaje y te responderé.",
    name: "Nombre",
    namePlaceholder: "Tu nombre",
    email: "Correo",
    emailPlaceholder: "tu@correo.com",
    message: "Mensaje",
    messagePlaceholder: "Cuéntame sobre tu proyecto u oportunidad...",
    send: "ENVIAR MENSAJE",
    sending: "ENVIANDO...",
    sentTitle: "¡Mensaje enviado!",
    sentText: "Gracias por escribirme. Te responderé pronto.",
    error: "No se pudo enviar tu mensaje. Inténtalo de nuevo.",
    errorEmail: "También puedes escribirme a",
    close: "Cerrar",
  },
  notFound: {
    title: "Página no encontrada",
    text: "La página que buscas no existe o cambió de lugar.",
    home: "INICIO",
  },
  footer: {
    title: ["Di", "hola"],
    by: "POR AGUI",
    role: "Full-Stack Developer con enfoque en Frontend",
    backToTop: "Volver arriba",
  },
  pasitos: {
    title: "PASITOS — VIDEOJUEGO",
    intro:
      "Pasitos es un videojuego terapéutico en 3D desarrollado como parte de la suite RehabilyTec para apoyar la rehabilitación motriz de niñas y niños en el CRIT Michoacán. El juego transforma los ejercicios de terapia física en una experiencia interactiva que los pacientes controlan con movimientos reales de su cuerpo.",
    howItWorks: "CÓMO FUNCIONA",
    steps: [
      {
        title: "Captura de movimiento",
        text: "Con el sistema Orbbec Astra + Nuitrack, las dimensiones del cuerpo se capturan automáticamente y se usan para seguir los movimientos durante el juego.",
      },
      {
        title: "Movimiento del jugador",
        text: "Las niñas y los niños esquivan obstáculos con movimientos reales: se mueven a la izquierda o a la derecha, levantan los talones y se agachan.",
      },
      {
        title: "Juego",
        text: "Hay dos escenarios, bosque y ciudad, con distintos obstáculos que se deben esquivar para ganar puntos.",
      },
      {
        title: "Datos de la sesión",
        text: "Cada sesión registra los obstáculos esquivados, las colisiones y otras métricas para dar seguimiento al desempeño.",
      },
    ],
    presented: "PRESENTACIÓN EN EL CRIT MICHOACÁN",
    noVideo: "Tu navegador no puede reproducir este video.",
    contribution: "MI CONTRIBUCIÓN",
    contributionText:
      "Contribuí al desarrollo del sistema de calibración del jugador en Unity y C#. También trabajé en las interacciones del juego, el comportamiento de las colisiones, los recursos visuales y la integración de los datos de cada sesión con la plataforma existente.",
    manual: "MANUAL DE USUARIO",
    manualTitle: "Pasitos — Manual de usuario",
    manualText: "Instrucciones técnicas y de juego para terapeutas.",
    openManual: "Abrir manual",
    gallery: "PASITOS EN ACCIÓN",
    galleryText: "Presentación y pruebas del proyecto en el CRIT Michoacán.",
  },
};

export const translations = { en, es };
export type Language = keyof typeof translations;
