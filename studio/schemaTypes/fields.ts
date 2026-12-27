import { defineField, type FieldDefinition } from "sanity";

// Un campo que se traduce: el original queda en inglés y a su lado aparece la
// versión en español, con el mismo nombre terminado en Es (title → titleEs).
export const bilingual = (field: FieldDefinition): FieldDefinition[] => [
  { ...field, title: `${field.title} (inglés)` },
  {
    ...field,
    name: `${field.name}Es`,
    title: `${field.title} (español)`,
    description: "Si lo dejas vacío, el sitio en español muestra el de inglés.",
    validation: undefined,
  } as FieldDefinition,
];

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
