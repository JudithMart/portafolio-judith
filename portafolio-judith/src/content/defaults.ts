import type { SiteContent } from "./types";

// Contenido de respaldo: se muestra si Sanity no está configurado o no responde.
// También es el contenido inicial que carga studio/scripts/seed.ts.
// Los campos terminados en Es son la versión en español; sin ella se ve el inglés.
// Para el día a día, edita el contenido en el panel de Sanity, no aquí.
export const defaultContent: SiteContent = {
  profile: {
    greeting: "Hi, I´m Agui Martínez",
    greetingEs: "Hola, soy Agui Martínez",
    headline: "Frontend Developer",
    headlineEs: "Frontend Developer",
    aboutTitle: "I´m Agui Judith Martínez Gutiérrez",
    aboutTitleEs: "Soy Agui Judith Martínez Gutiérrez",
    about: [
      "Frontend-focused Full-Stack Developer with experience building responsive web applications using JavaScript/TypeScript, React, Next.js, and Vue/Nuxt.js. Experienced in creating reusable, component-based interfaces, managing relational databases, and implementing unit tests. Proficient in Node.js, Express, PostgreSQL, Prisma, Git, and Agile methodologies, applied across web projects and collaborative development environments.",
      "I like simple things—for example, drinking Americano coffee, listening to music, and watching movies—and, most importantly, I love my dogs and my family.",
    ],
    aboutEs: [
      "Full-Stack Developer con enfoque en Frontend y experiencia en el desarrollo de aplicaciones web responsivas con JavaScript/TypeScript, React, Next.js y Vue/Nuxt.js. Experiencia en la creación de interfaces reutilizables basadas en componentes, la gestión de bases de datos relacionales y la implementación de pruebas unitarias. Manejo de Node.js, Express, PostgreSQL, Prisma, Git y metodologías ágiles, aplicado en proyectos web y entornos de desarrollo colaborativo.",
      "Me gustan las cosas sencillas, como tomar café americano, escuchar música y ver películas, y lo más importante: amo a mis perros y a mi familia.",
    ],
  },
  resume: {
    name: "Agui Judith Martínez Gutiérrez",
    headline: "Frontend-focused Full-Stack Developer",
    headlineEs: "Full-Stack Developer con enfoque en Frontend",
    location: "Morelia, Michoacán, México",
    phone: "+52 459 123 78 33",
    email: "aguimtz.2003@gmail.com",
    linkedin: "https://linkedin.com/in/aguimartinezg",
    github: "https://github.com/JudithMart",
    pdf: "/resume/Agui_Martinez.pdf",
    summary: [
      "Frontend-focused Full-Stack Developer with experience building responsive web applications using JavaScript, TypeScript, React, Next.js, and Vue/Nuxt.js. Experienced in creating reusable, component-based interfaces, managing relational databases, integrating APIs, implementing authentication, and developing unit tests.",
      "Proficient in Node.js, Express, PostgreSQL, Prisma, Git, and Agile methodologies, applied across web projects and collaborative development environments.",
    ],
    summaryEs: [
      "Full-Stack Developer con enfoque en Frontend y experiencia en el desarrollo de aplicaciones web responsivas con JavaScript, TypeScript, React, Next.js y Vue/Nuxt.js. Experiencia en la creación de interfaces reutilizables basadas en componentes, la gestión de bases de datos relacionales, la integración de APIs, la implementación de autenticación y el desarrollo de pruebas unitarias.",
      "Manejo de Node.js, Express, PostgreSQL, Prisma, Git y metodologías ágiles, aplicado en proyectos web y entornos de desarrollo colaborativo.",
    ],
    experience: [
      {
        company: "ERP SYSTEM – SERVICIOS RAMEZ S.A. DE C.V.",
        companyEs: "SISTEMA ERP – SERVICIOS RAMEZ S.A. DE C.V.",
        role: "Software Developer",
        roleEs: "Desarrollo de software",
        date: "October 2026 – Present",
        dateEs: "Octubre 2026 – Actualidad",
        description: [
          "Developing an ERP system for inventory, product, and warehouse operations management to optimize distribution and order fulfillment processes.",
          "Implementing user interfaces with React and TypeScript, integrating Supabase for authentication, user management, and data access.",
          "Developing authentication features, including user profile retrieval, role- and warehouse-based access control, session management, and validation.",
          "Implementing product management features, barcode validation, and data retrieval using PostgreSQL.",
          "Collaborating on a solution to centralize warehouse operations and improve the organization and management of business data.",
        ],
        descriptionEs: [
          "Desarrollo de un sistema ERP para gestionar inventario, productos y operaciones de almacén, con el fin de optimizar la distribución y el surtido de pedidos.",
          "Implementación de interfaces de usuario con React y TypeScript, integrando Supabase para la autenticación, la gestión de usuarios y el acceso a datos.",
          "Desarrollo de funciones de autenticación: consulta del perfil de usuario, control de acceso por rol y almacén, manejo de sesiones y validaciones.",
          "Implementación de funciones de gestión de productos, validación de códigos de barras y consulta de datos con PostgreSQL.",
          "Colaboración en una solución para centralizar las operaciones de almacén y mejorar la organización y gestión de los datos del negocio.",
        ],
      },
      {
        company: "BiCitas Históricas",
        link: "https://www.bicitashistoricas.com/",
        role: "Interactive Map Web Application",
        roleEs: "Aplicación web de mapa interactivo",
        date: "March 2026 – June 2026",
        dateEs: "Marzo 2026 – Junio 2026",
        description: [
          "Independently developed a web application for a real client using React, JavaScript, Vite, and Tailwind CSS.",
          "Implemented user geolocation, dynamic markers, visual categorization, and route calculation using Mapbox.",
          "Integrated Supabase/PostgreSQL for application data.",
          "Developed an administrative dashboard with authentication, role-based authorization, and protected routes.",
          "Managed the development process using Git and Jira and deployed the application to Vercel.",
        ],
        descriptionEs: [
          "Desarrollo independiente de una aplicación web para un cliente real con React, JavaScript, Vite y Tailwind CSS.",
          "Implementación de geolocalización, marcadores dinámicos, categorización visual y cálculo de rutas con Mapbox.",
          "Integración de Supabase/PostgreSQL para los datos de la aplicación.",
          "Desarrollo de un panel administrativo con autenticación, autorización por roles y rutas protegidas.",
          "Gestión del proceso de desarrollo con Git y Jira, y despliegue de la aplicación en Vercel.",
        ],
      },
      {
        company: "GenCode Tech",
        link: "https://gencodetech.com/",
        role: "Frontend Developer — Professional Residency",
        roleEs: "Frontend Developer — Residencia profesional",
        date: "January 2026 – May 2026",
        dateEs: "Enero 2026 – Mayo 2026",
        description: [
          "Contributed to the redesign and development of the company's corporate website using Nuxt 3 and JavaScript.",
          "Developed responsive interfaces and reusable components following a mobile-first approach.",
          "Implemented dynamic service pages using slug-based routing.",
          "Integrated Sanity as a headless CMS for dynamic blog content.",
          "Worked with Git branches and an issue-based development workflow.",
        ],
        descriptionEs: [
          "Colaboración en el rediseño y desarrollo del sitio web corporativo de la empresa con Nuxt 3 y JavaScript.",
          "Desarrollo de interfaces responsivas y componentes reutilizables con un enfoque mobile-first.",
          "Implementación de páginas de servicios dinámicas con rutas basadas en slugs.",
          "Integración de Sanity como headless CMS para el contenido dinámico del blog.",
          "Trabajo con ramas de Git y un flujo de desarrollo basado en issues.",
        ],
      },
      {
        company: "Pasitos",
        doc: "/projects/pasitos",
        role: "Unity / C# Developer",
        roleEs: "Desarrollo en Unity / C#",
        date: "June 2025 – April 2026",
        dateEs: "Junio 2025 – Abril 2026",
        description: [
          "Contributed to the development of a motor rehabilitation video game for the Virtual Reality Therapy area at CRIT Morelia.",
          "Developed the player's calibration system using Unity, C#, and Orbbec Astra cameras.",
          "Implemented player interactions, collision detection, and gameplay mechanics.",
          "Participated in integrating session-generated data with the existing database.",
        ],
        descriptionEs: [
          "Colaboración en el desarrollo de un videojuego de rehabilitación motriz para el área de Terapia de Realidad Virtual del CRIT Morelia.",
          "Desarrollo del sistema de calibración del jugador con Unity, C# y cámaras Orbbec Astra.",
          "Implementación de las interacciones del jugador, la detección de colisiones y las mecánicas de juego.",
          "Participación en la integración de los datos generados en cada sesión con la base de datos existente.",
        ],
      },
    ],
    projects: [
      {
        title: "Flight Search Engine",
        titleEs: "Buscador de vuelos",
        date: "December 2025",
        dateEs: "Diciembre 2025",
        link: "https://github.com/JudithMart/flight_search_engine",
        description:
          "Full-stack flight search application integrating the Amadeus Flight Offers API.",
        descriptionEs:
          "Aplicación full-stack para buscar vuelos, integrada con la API Amadeus Flight Offers.",
        technologies: "React · Node.js · Express · Jest",
      },
      {
        title: "ChefPick",
        link: "https://chefpick.vercel.app/",
        date: "February 2025 – July 2025",
        dateEs: "Febrero 2025 – Julio 2025",
        description:
          "Recipe discovery platform focused on finding recipes based on available ingredients.",
        descriptionEs:
          "Plataforma para descubrir recetas a partir de los ingredientes disponibles.",
        technologies: "React · Next.js · Tailwind CSS",
      },
      {
        title: "Physical Threat Detection",
        titleEs: "Detección de amenazas físicas",
        date: "May 2025",
        dateEs: "Mayo 2025",
        description:
          "Research project focused on detecting physical threats using computer vision and YOLOv5.",
        descriptionEs:
          "Proyecto de investigación para detectar amenazas físicas con visión por computadora y YOLOv5.",
        technologies: "Python · YOLOv5 · Computer Vision",
        technologiesEs: "Python · YOLOv5 · Visión por computadora",
      },
    ],
    education: [
      {
        school: "Instituto Tecnológico de Morelia",
        degree: "B.S. Computer Systems Engineering",
        degreeEs: "Ingeniería en Sistemas Computacionales",
        detail: "Specialization in Software Development",
        detailEs: "Especialidad en Desarrollo de Software",
        dates: "2021 – 2026 · Graduation pending",
        datesEs: "2021 – 2026 · Titulación pendiente",
      },
    ],
    achievements: [
      {
        year: "2026",
        text: 'Recognition for "Pasitos" Video Game Development — CRIT Morelia',
        textEs:
          'Reconocimiento por el desarrollo del videojuego "Pasitos" — CRIT Morelia',
      },
      {
        year: "2025",
        text: "3rd Place — 7th Undergraduate Technological Research Project Fair",
        textEs:
          "3.er lugar — 7.ª Feria de Proyectos de Investigación Tecnológica de Licenciatura",
      },
      {
        year: "2023",
        text: "5th Place — Coding Cup Michoacán",
        textEs: "5.º lugar — Coding Cup Michoacán",
      },
    ],
    skills: [
      {
        title: "Frontend",
        skills:
          "JavaScript · TypeScript · React · Next.js · Vue.js · Nuxt.js · HTML · CSS · Tailwind CSS · Vite",
      },
      {
        title: "Backend & APIs",
        titleEs: "Backend y APIs",
        skills: "Node.js · PostgreSQL · SQL  · Supabase",
      },
      {
        title: "Testing & Tools",
        titleEs: "Pruebas y herramientas",
        skills: "Git · GitHub · Jira · Vercel · Sanity",
      },
      {
        title: "Other",
        titleEs: "Otros",
        skills: "C# · Unity · Python · Java",
      },
      {
        title: "Languages",
        titleEs: "Idiomas",
        skills: "English — B1",
        skillsEs: "Inglés — B1",
      },
    ],
  },
  courses: [
    {
      image: "/Courses/IA.png",
      pdf: "/Courses/IA.pdf",
      title: "Introduction to Artificial Intelligence",
      titleEs: "Introducción a la Inteligencia Artificial",
    },

    {
      image: "/Courses/Unity.png",
      pdf: "/Courses/Unity.pdf",
      title: "Unity y C# Fundamentals: VideoGame Development 2D",
      titleEs: "Unity y C# fundamental: Desarrollo de videojuegos 2D",
    },
    {
      image: "/Courses/aws.png",
      pdf: "/Courses/aws.pdf",
      title: "Fundamentals of AWS",
      titleEs: "Fundamentos de AWS",
    },
  ],
  projects: [
    {
      image: "/Projects/BiCitas.webp",
      demo: "https://www.bicitashistoricas.com/",
      title: "Interactive Map",
      titleEs: "Mapa interactivo",
      description:
        "Tourism web app with an interactive map, geolocation, route calculation, and an administrative dashboard.",
      descriptionEs:
        "Aplicación web de turismo con mapa interactivo, geolocalización, cálculo de rutas y panel administrativo.",
      github: "https://github.com/JudithMart/BiCiMapa",
      technologies: [
        "JavaScript",
        "React",
        "Mapbox",
        "Supabase",
        "Vite",
        "Tailwind CSS",
      ],
    },

    {
      image: "/Projects/chefPick.webp",
      demo: "https://chefpick.vercel.app/",
      title: "ChefPick",
      description:
        "Recipe discovery platform focused on finding recipes based on available ingredients, with a responsive and reusable interface.",
      descriptionEs:
        "Plataforma para descubrir recetas a partir de los ingredientes disponibles, con una interfaz responsiva y reutilizable.",
      github: "https://github.com/JovanyEquihua/recetarioInteligente-",
      technologies: [
        "JavaScript",
        "React",
        "Node.js",
        "Tailwind CSS",
        "Next.js",
      ],
    },
    {
      image: "/Projects/GenCode.webp",
      demo: "https://gencodetech.com/",
      title: "GenCode Tech",
      description:
        "Responsive corporate website with reusable components, dynamic service pages, and a Sanity-powered blog.",
      descriptionEs:
        "Sitio web corporativo responsivo con componentes reutilizables, páginas de servicios dinámicas y un blog con Sanity.",
      github: "https://github.com/TadeoRM06/Gencode",
      technologies: [
        "JavaScript",
        "Nuxt.js",
        "Tailwind CSS",
        "Vue.js",
        "Sanity CMS",
      ],
    },
    {
      image: "/Projects/Invitacion.webp",
      title: "Wedding Invitation",
      titleEs: "Invitación de boda",
      description:
        "Responsive interactive wedding invitation with reusable sections and personalized event information.",
      descriptionEs:
        "Invitación de boda interactiva y responsiva, con secciones reutilizables e información personalizada del evento.",
      github: "https://github.com/JudithMart/invitation-template",
      technologies: ["JavaScript", "React", "Tailwind CSS"],
    },
    {
      image: "/Projects/Pasitos.webp",
      title: "PASITOS” VIDEO GAME",
      titleEs: "VIDEOJUEGO “PASITOS”",
      description:
        "Motor rehabilitation video game developed in Unity and C#, featuring player calibration and motion-based interactions.",
      descriptionEs:
        "Videojuego de rehabilitación motriz desarrollado en Unity y C#, con calibración del jugador e interacciones basadas en movimiento.",
      github: "https://github.com/jdjesusma/RehabilyTecGames",
      technologies: ["C#", "Unity"],
      doc: "/projects/pasitos",
    },
    {
      image: "/Projects/Vuelos.webp",
      title: "FLIGHT SEARCH ENGINE",
      titleEs: "BUSCADOR DE VUELOS",
      description:
        "Full-stack flight search application integrating the Amadeus API, with filters, data transformation, and tested backend services.",
      descriptionEs:
        "Aplicación full-stack para buscar vuelos, integrada con la API de Amadeus, con filtros, transformación de datos y servicios de backend probados.",
      github: "https://github.com/JudithMart/flight_search_engine",
      technologies: [
        "JavaScript",
        "React",
        "Node.js",
        "Express",
        "Tailwind CSS",
      ],
    },
  ],
  tools: [
    {
      name: "C++",
      level: "Intermediate",
      projects: ["Coding Cup Michoacán", "Programming Competitions"],
      projectsEs: ["Coding Cup Michoacán", "Competencias de programación"],
    },

    {
      name: "C#",
      level: "Basic",
      projects: ["PASITOS — Video Game"],
      projectsEs: ["PASITOS — Videojuego"],
    },

    {
      name: "JavaScript",
      level: "Intermediate",
      projects: [
        "BiCitas Históricas",
        "ChefPick",
        "Wedding Invitation",
        "Flight Search Engine",
      ],
      projectsEs: [
        "BiCitas Históricas",
        "ChefPick",
        "Invitación de boda",
        "Buscador de vuelos",
      ],
    },

    {
      name: "React",
      level: "Intermediate",
      projects: ["All Projects"],
      projectsEs: ["Todos los proyectos"],
    },

    {
      name: "Tailwind CSS",
      level: "Intermediate",
      projects: ["All Projects"],
      projectsEs: ["Todos los proyectos"],
    },

    {
      name: "Next.js",
      level: "Basic",
      projects: ["ChefPick"],
    },

    {
      name: "Vue.js",
      level: "Intermediate",
      projects: ["GenCode Tech"],
    },

    {
      name: "Vite",
      level: "Intermediate",
      projects: ["BiCitas Históricas", "ChefPick"],
    },

    {
      name: "HTML",
      level: "Intermediate",
      projects: [],
    },

    {
      name: "CSS",
      level: "Intermediate",
      projects: ["All Projects"],
      projectsEs: ["Todos los proyectos"],
    },

    {
      name: "Node.js",
      level: "Intermediate",
      projects: ["All Projects"],
      projectsEs: ["Todos los proyectos"],
    },

    {
      name: "PostgreSQL",
      level: "Intermediate",
      projects: [],
    },

    {
      name: "Supabase",
      level: "Intermediate",
      projects: ["BiCitas Históricas"],
    },

    {
      name: "GitHub",
      level: "Intermediate",
      projects: ["All Projects"],
      projectsEs: ["Todos los proyectos"],
    },

    {
      name: "Jira",
      level: "Basic",
      projects: [],
    },

    {
      name: "Java",
      level: "Intermediate",
      projects: ["Programming Competitions"],
      projectsEs: ["Competencias de programación"],
    },

    {
      name: "Python",
      level: "Basic",
      projects: ["Programming Competitions"],
      projectsEs: ["Competencias de programación"],
    },

    {
      name: "Figma",
      level: "Basic",
      projects: ["GenCode Tech", "BiCitas Históricas"],
    },

    {
      name: "Nuxt.js",
      level: "Basic",
      projects: ["GenCode Tech"],
    },

    {
      name: "Unity",
      level: "Basic",
      projects: ["PASITOS — Video Game"],
      projectsEs: ["PASITOS — Videojuego"],
    },
  ],
};
