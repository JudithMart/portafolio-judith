import { WrenchIcon } from "@sanity/icons/Wrench";
import { defineArrayMember, defineField, defineType } from "sanity";
import { bilingual } from "./fields";

export const tools = defineType({
  name: "tools",
  title: "Herramientas",
  type: "document",
  icon: WrenchIcon,
  fields: [
    defineField({
      name: "items",
      title: "Herramientas",
      description: "Arrastra para cambiar el orden.",
      type: "array",
      of: [
        defineArrayMember({
          name: "tool",
          title: "Herramienta",
          type: "object",
          fields: [
            defineField({
              name: "name",
              title: "Nombre",
              description:
                "Si el sitio no tiene un ícono para esta herramienta, muestra sus iniciales.",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "level",
              title: "Nivel",
              type: "string",
              options: {
                layout: "radio",
                list: [
                  { title: "Básico", value: "Basic" },
                  { title: "Intermedio", value: "Intermediate" },
                  { title: "Avanzado", value: "Advanced" },
                ],
              },
              validation: (rule) => rule.required(),
            }),
            ...bilingual(
              defineField({
                name: "projects",
                title: "Proyectos donde la usaste",
                type: "array",
                of: [{ type: "string" }],
              }),
            ),
          ],
          preview: { select: { title: "name", subtitle: "level" } },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Herramientas" }) },
});
