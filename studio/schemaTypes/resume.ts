import { DocumentTextIcon } from "@sanity/icons/DocumentText";
import { defineArrayMember, defineField, defineType } from "sanity";
import { bilingual, internalPage, paragraphs } from "./fields";

export const resume = defineType({
  name: "resume",
  title: "CV",
  type: "document",
  icon: DocumentTextIcon,
  groups: [
    { name: "pdf", title: "PDF", default: true },
    { name: "contact", title: "Datos y resumen" },
    { name: "experience", title: "Experiencia" },
    { name: "projects", title: "Proyectos" },
    { name: "education", title: "Educación y logros" },
    { name: "skills", title: "Habilidades" },
  ],
  fields: [
    ...bilingual(
      defineField({
        name: "pdf",
        title: "CV en PDF",
        description:
          "Es el archivo que se descarga con el botón del CV. El texto de la página se edita en las otras pestañas.",
        type: "file",
        options: { accept: "application/pdf" },
        group: "pdf",
      }),
    ),
    defineField({
      name: "name",
      title: "Nombre completo",
      type: "string",
      group: "contact",
      validation: (rule) => rule.required(),
    }),
    ...bilingual(
      defineField({
        name: "headline",
        title: "Puesto",
        type: "string",
        group: "contact",
        validation: (rule) => rule.required(),
      }),
    ),
    defineField({
      name: "location",
      title: "Ubicación",
      type: "string",
      group: "contact",
    }),
    defineField({
      name: "phone",
      title: "Teléfono",
      description: "Es público. Déjalo vacío para no mostrarlo.",
      type: "string",
      group: "contact",
    }),
    defineField({
      name: "email",
      title: "Correo",
      type: "string",
      group: "contact",
      validation: (rule) => rule.email(),
    }),
    defineField({
      name: "linkedin",
      title: "LinkedIn",
      type: "url",
      group: "contact",
    }),
    defineField({
      name: "github",
      title: "GitHub",
      type: "url",
      group: "contact",
    }),
    ...bilingual({
      ...paragraphs("summary", "Resumen profesional"),
      group: "contact",
    }),
    defineField({
      name: "experience",
      title: "Experiencia",
      description: "Arrastra para cambiar el orden.",
      type: "array",
      group: "experience",
      of: [
        defineArrayMember({
          name: "job",
          title: "Experiencia",
          type: "object",
          fields: [
            ...bilingual(
              defineField({
                name: "company",
                title: "Empresa o proyecto",
                type: "string",
                validation: (rule) => rule.required(),
              }),
            ),
            ...bilingual(
              defineField({
                name: "role",
                title: "Puesto",
                type: "string",
                validation: (rule) => rule.required(),
              }),
            ),
            ...bilingual(
              defineField({
                name: "date",
                title: "Fechas",
                description: "Por ejemplo: March 2026 – June 2026",
                type: "string",
                validation: (rule) => rule.required(),
              }),
            ),
            ...bilingual(
              defineField({
                name: "description",
                title: "Actividades",
                description: "Cada elemento es una viñeta.",
                type: "array",
                of: [{ type: "text", rows: 3 }],
              }),
            ),
            defineField({ name: "link", title: "Enlace", type: "url" }),
            internalPage,
          ],
          preview: { select: { title: "company", subtitle: "role" } },
        }),
      ],
    }),
    defineField({
      name: "projects",
      title: "Proyectos del CV",
      description:
        "Son los de la página Resume. La galería de Projects se edita en su propia sección.",
      type: "array",
      group: "projects",
      of: [
        defineArrayMember({
          name: "resumeProject",
          title: "Proyecto",
          type: "object",
          fields: [
            ...bilingual(
              defineField({
                name: "title",
                title: "Nombre",
                type: "string",
                validation: (rule) => rule.required(),
              }),
            ),
            ...bilingual(
              defineField({ name: "date", title: "Fechas", type: "string" }),
            ),
            ...bilingual(
              defineField({
                name: "description",
                title: "Descripción",
                type: "text",
                rows: 3,
              }),
            ),
            ...bilingual(
              defineField({
                name: "technologies",
                title: "Tecnologías",
                description: "Por ejemplo: React · Node.js · Express",
                type: "string",
              }),
            ),
            defineField({ name: "link", title: "Enlace", type: "url" }),
          ],
          preview: { select: { title: "title", subtitle: "date" } },
        }),
      ],
    }),
    defineField({
      name: "education",
      title: "Educación",
      type: "array",
      group: "education",
      of: [
        defineArrayMember({
          name: "school",
          title: "Estudios",
          type: "object",
          fields: [
            defineField({
              name: "school",
              title: "Institución",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            ...bilingual(
              defineField({
                name: "degree",
                title: "Carrera o título",
                type: "string",
              }),
            ),
            ...bilingual(
              defineField({
                name: "detail",
                title: "Especialidad",
                type: "string",
              }),
            ),
            ...bilingual(
              defineField({
                name: "dates",
                title: "Fechas y estado",
                type: "string",
              }),
            ),
          ],
          preview: { select: { title: "school", subtitle: "degree" } },
        }),
      ],
    }),
    defineField({
      name: "achievements",
      title: "Logros",
      type: "array",
      group: "education",
      of: [
        defineArrayMember({
          name: "achievement",
          title: "Logro",
          type: "object",
          fields: [
            defineField({
              name: "year",
              title: "Año",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            ...bilingual(
              defineField({
                name: "text",
                title: "Descripción",
                type: "string",
                validation: (rule) => rule.required(),
              }),
            ),
          ],
          preview: { select: { title: "text", subtitle: "year" } },
        }),
      ],
    }),
    defineField({
      name: "skills",
      title: "Habilidades",
      type: "array",
      group: "skills",
      of: [
        defineArrayMember({
          name: "skillGroup",
          title: "Grupo",
          type: "object",
          fields: [
            ...bilingual(
              defineField({
                name: "title",
                title: "Grupo",
                description: "Por ejemplo: Frontend",
                type: "string",
                validation: (rule) => rule.required(),
              }),
            ),
            ...bilingual(
              defineField({
                name: "skills",
                title: "Habilidades",
                description: "Por ejemplo: React · Next.js · Vue.js",
                type: "text",
                rows: 2,
              }),
            ),
          ],
          preview: { select: { title: "title", subtitle: "skills" } },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "CV" }) },
});
