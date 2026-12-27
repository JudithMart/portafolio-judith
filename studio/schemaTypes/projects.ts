import { ProjectsIcon } from "@sanity/icons/Projects";
import { defineArrayMember, defineField, defineType } from "sanity";
import { bilingual, internalPage } from "./fields";

export const projects = defineType({
  name: "projects",
  title: "Proyectos",
  type: "document",
  icon: ProjectsIcon,
  fields: [
    defineField({
      name: "items",
      title: "Proyectos",
      description: "Arrastra para cambiar el orden.",
      type: "array",
      of: [
        defineArrayMember({
          name: "project",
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
            defineField({
              name: "image",
              title: "Imagen",
              type: "image",
              validation: (rule) => rule.required(),
            }),
            ...bilingual(
              defineField({
                name: "description",
                title: "Descripción",
                description: "Una o dos frases, para que quepa en la tarjeta.",
                type: "text",
                rows: 3,
              }),
            ),
            defineField({
              name: "technologies",
              title: "Tecnologías",
              description:
                "Escribe una y presiona Enter. Las que no tienen ícono en el sitio se muestran con su nombre.",
              type: "array",
              of: [{ type: "string" }],
              options: { layout: "tags" },
            }),
            defineField({
              name: "demo",
              title: "Enlace al sitio",
              type: "url",
            }),
            defineField({
              name: "github",
              title: "Enlace a GitHub",
              type: "url",
            }),
            internalPage,
          ],
          preview: {
            select: { title: "title", subtitle: "description", media: "image" },
          },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Proyectos" }) },
});
