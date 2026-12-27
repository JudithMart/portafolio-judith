import { defineField } from "sanity";

export const paragraphs = (name: string, title: string) =>
  defineField({
    name,
    title,
    description: "Cada elemento de la lista es un párrafo.",
    type: "array",
    of: [{ type: "text", rows: 5 }],
  });

export const internalPage = defineField({
  name: "doc",
  title: "Página interna",
  description:
    "Opcional. Solo si el sitio ya tiene una página de detalle, por ejemplo /projects/pasitos",
  type: "string",
  validation: (rule) =>
    rule.custom((value) =>
      !value || value.startsWith("/") ? true : "Debe empezar con /",
    ),
});
