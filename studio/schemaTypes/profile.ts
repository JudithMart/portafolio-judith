import { UserIcon } from "@sanity/icons/User";
import { defineField, defineType } from "sanity";
import { bilingual, paragraphs } from "./fields";

export const profile = defineType({
  name: "profile",
  title: "Inicio y Sobre mí",
  type: "document",
  icon: UserIcon,
  fields: [
    ...bilingual(
      defineField({
        name: "greeting",
        title: "Saludo de la página de inicio",
        type: "string",
        validation: (rule) => rule.required(),
      }),
    ),
    ...bilingual(
      defineField({
        name: "headline",
        title: "Puesto",
        description: "Aparece en Inicio y en Sobre mí.",
        type: "string",
        validation: (rule) => rule.required(),
      }),
    ),
    ...bilingual(
      defineField({
        name: "aboutTitle",
        title: "Título de Sobre mí",
        type: "string",
        validation: (rule) => rule.required(),
      }),
    ),
    ...bilingual(paragraphs("about", "Texto de Sobre mí")),
  ],
  preview: { prepare: () => ({ title: "Inicio y Sobre mí" }) },
});
