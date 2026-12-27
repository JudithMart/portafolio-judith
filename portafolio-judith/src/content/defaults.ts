import type { SiteContent } from "./types";

// Contenido de respaldo: se muestra si Sanity no está configurado o no responde.
// También es el contenido inicial que carga studio/scripts/seed.ts.
// Para el día a día, edita el contenido en el panel de Sanity, no aquí.
export const defaultContent: SiteContent = {
  profile: {
    greeting: "Hi, I´m Agui Martínez",
    headline: "Frontend Developer",
    aboutTitle: "I´m Agui Judith Martínez Gutiérrez",
    about: [
      "Frontend-focused Full-Stack Developer with experience building responsive web applications using JavaScript/TypeScript, React, Next.js, and Vue/Nuxt.js. Experienced in creating reusable, component-based interfaces, managing relational databases, and implementing unit tests. Proficient in Node.js, Express, PostgreSQL, Prisma, Git, and Agile methodologies, applied across web projects and collaborative development environments.",
      "I like simple things—for example, drinking Americano coffee, listening to music, and watching movies—and, most importantly, I love my dogs and my family.",
    ],
  },
  resume: {
    name: "Agui Judith Martínez Gutiérrez",
    headline: "Frontend-focused Full-Stack Developer",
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
    experience: [
      {
        company: "ERP SYSTEM – SERVICIOS RAMEZ S.A. DE C.V.",
        role: "Software Developer",
        date: "October 2026 – Present",
        description: [
          "Developing an ERP system for inventory, product, and warehouse operations management to optimize distribution and order fulfillment processes.",
          "Implementing user interfaces with React and TypeScript, integrating Supabase for authentication, user management, and data access.",
          "Developing authentication features, including user profile retrieval, role- and warehouse-based access control, session management, and validation.",
          "Implementing product management features, barcode validation, and data retrieval using PostgreSQL.",
          "Collaborating on a solution to centralize warehouse operations and improve the organization and management of business data.",
        ],
      },
      {
        company: "BiCitas Históricas",
        link: "https://www.bicitashistoricas.com/",
        role: "Interactive Map Web Application",
        date: "March 2026 – June 2026",
        description: [
          "Independently developed a web application for a real client using React, JavaScript, Vite, and Tailwind CSS.",
          "Implemented user geolocation, dynamic markers, visual categorization, and route calculation using Mapbox.",
          "Integrated Supabase/PostgreSQL for application data.",
          "Developed an administrative dashboard with authentication, role-based authorization, and protected routes.",
          "Managed the development process using Git and Jira and deployed the application to Vercel.",
        ],
      },
      {
        company: "GenCode Tech",
        link: "https://gencodetech.com/",
        role: "Frontend Developer — Professional Residency",
        date: "January 2026 – May 2026",
        description: [
          "Contributed to the redesign and development of the company's corporate website using Nuxt 3 and JavaScript.",
          "Developed responsive interfaces and reusable components following a mobile-first approach.",
          "Implemented dynamic service pages using slug-based routing.",
          "Integrated Sanity as a headless CMS for dynamic blog content.",
          "Worked with Git branches and an issue-based development workflow.",
        ],
      },
      {
        company: "Pasitos",
        doc: "/projects/pasitos",
        role: "Unity / C# Developer",
        date: "June 2025 – April 2026",
        description: [
          "Contributed to the development of a motor rehabilitation video game for the Virtual Reality Therapy area at CRIT Morelia.",
          "Developed the player's calibration system using Unity, C#, and Orbbec Astra cameras.",
          "Implemented player interactions, collision detection, and gameplay mechanics.",
          "Participated in integrating session-generated data with the existing database.",
        ],
      },
    ],
    projects: [
      {
        title: "Flight Search Engine",
        date: "December 2025",
        link: "https://github.com/JudithMart/flight_search_engine",
        description:
          "Full-stack flight search application integrating the Amadeus Flight Offers API.",
        technologies: "React · Node.js · Express · Jest",
      },
      {
        title: "ChefPick",
        link: "https://chefpick.vercel.app/",
        date: "February 2025 – July 2025",
        description:
          "Recipe discovery platform focused on finding recipes based on available ingredients.",
        technologies: "React · Next.js · Tailwind CSS",
      },
      {
        title: "Physical Threat Detection",
        date: "May 2025",
        description:
          "Research project focused on detecting physical threats using computer vision and YOLOv5.",
        technologies: "Python · YOLOv5 · Computer Vision",
      },
    ],
    education: [
      {
        school: "Instituto Tecnológico de Morelia",
        degree: "B.S. Computer Systems Engineering",
        detail: "Specialization in Software Development",
        dates: "2021 – 2026 · Graduation pending",
      },
    ],
    achievements: [
      {
        year: "2026",
        text: 'Recognition for "Pasitos" Video Game Development — CRIT Morelia',
      },
      {
        year: "2025",
        text: "3rd Place — 7th Undergraduate Technological Research Project Fair",
      },
      { year: "2023", text: "5th Place — Coding Cup Michoacán" },
    ],
    skills: [
      {
        title: "Frontend",
        skills:
          "JavaScript · TypeScript · React · Next.js · Vue.js · Nuxt.js · HTML · CSS · Tailwind CSS · Vite",
      },
      {
        title: "Backend & APIs",
        skills: "Node.js · PostgreSQL · SQL  · Supabase",
      },
      {
        title: "Testing & Tools",
        skills: "Git · GitHub · Jira · Vercel · Sanity",
      },
      { title: "Other", skills: "C# · Unity · Python · Java" },
      { title: "Languages", skills: "English — B1" },
    ],
  },
  courses: [
    {
      image: "/Courses/IA.png",
      pdf: "/Courses/IA.pdf",
      title: "Introduction to Artificial Intelligence",
    },

    {
      image: "/Courses/Unity.png",
      pdf: "/Courses/Unity.pdf",
      title: "Unity y C# Fundamentals: VideoGame Development 2D",
    },
    {
      image: "/Courses/aws.png",
      pdf: "/Courses/aws.pdf",
      title: "Fundamentals of AWS",
    },
  ],
  projects: [
    {
      image: "/Projects/BiCitas.png",
      demo: "https://www.bicitashistoricas.com/",
      title: "Interactive Map",
      description:
        "Tourism web app with an interactive map, geolocation, route calculation, and an administrative dashboard.",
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
      image: "/Projects/chefPick.png",
      demo: "https://chefpick.vercel.app/",
      title: "ChefPick",
      description:
        "Recipe discovery platform focused on finding recipes based on available ingredients, with a responsive and reusable interface.",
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
      image: "/Projects/GenCode.png",
      demo: "https://gencodetech.com/",
      title: "GenCode Tech",
      description:
        "Responsive corporate website with reusable components, dynamic service pages, and a Sanity-powered blog.",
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
      image: "/Projects/Invitacion.png",
      title: "Wedding Invitation",
      description:
        "Responsive interactive wedding invitation with reusable sections and personalized event information.",
      github: "https://github.com/JudithMart/invitation-template",
      technologies: ["JavaScript", "React", "Tailwind CSS"],
    },
    {
      image: "/Projects/Pasitos.png",
      title: "PASITOS” VIDEO GAME",
      description:
        "Motor rehabilitation video game developed in Unity and C#, featuring player calibration and motion-based interactions.",
      github: "https://github.com/jdjesusma/RehabilyTecGames",
      technologies: ["C#", "Unity"],
      doc: "/projects/pasitos",
    },
    {
      image: "/Projects/Vuelos.png",
      title: "FLIGHT SEARCH ENGINE",
      description:
        "Full-stack flight search application integrating the Amadeus API, with filters, data transformation, and tested backend services.",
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
    },

    {
      name: "C#",
      level: "Basic",
      projects: ["PASITOS — Video Game"],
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
    },

    {
      name: "React",
      level: "Intermediate",
      projects: ["All Projects"],
    },

    {
      name: "Tailwind CSS",
      level: "Intermediate",
      projects: ["All Projects"],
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
    },

    {
      name: "Node.js",
      level: "Intermediate",
      projects: ["All Projects"],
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
    },

    {
      name: "Python",
      level: "Basic",
      projects: ["Programming Competitions"],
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
    },
  ],
};
