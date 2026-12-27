import { BookIcon } from "@sanity/icons/Book";
import { defineArrayMember, defineField, defineType } from "sanity";
import { bilingual } from "./fields";

export const courses = defineType({
  name: "courses",
  title: "Cursos y certificados",
  type: "document",
  icon: BookIcon,
  fields: [
    defineField({
      name: "items",
      title: "Cursos y certificados",
      description: "Arrastra para cambiar el orden.",
      type: "array",
      of: [
        defineArrayMember({
          name: "course",
          title: "Curso",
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
              description: "Una captura o foto del certificado.",
              type: "image",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "pdf",
              title: "Certificado en PDF",
              description: "Se abre al hacer clic en el curso.",
              type: "file",
              options: { accept: "application/pdf" },
            }),
          ],
          preview: { select: { title: "title", media: "image" } },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Cursos y certificados" }) },
});
