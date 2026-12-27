import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { dataset, projectId } from "./project";
import { schemaTypes, sections } from "./schemaTypes";

const sectionIds = new Set<string>(sections.map((section) => section.id));

export default defineConfig({
  name: "portafolio",
  title: "Portafolio",
  projectId,
  dataset,
  plugins: [
    structureTool({
      title: "Contenido",
      structure: (S) =>
        S.list()
          .title("Contenido")
          .items(
            sections.map(({ id, title, icon }) =>
              S.listItem()
                .id(id)
                .title(title)
                .icon(icon)
                .child(S.document().schemaType(id).documentId(id).title(title)),
            ),
          ),
    }),
  ],
  schema: {
    types: schemaTypes,
    // Cada sección es un documento único: no se pueden crear más.
    templates: (templates) =>
      templates.filter(({ schemaType }) => !sectionIds.has(schemaType)),
  },
  document: {
    actions: (actions, { schemaType }) =>
      sectionIds.has(schemaType)
        ? actions.filter(
            ({ action }) =>
              action !== "delete" &&
              action !== "duplicate" &&
              action !== "unpublish",
          )
        : actions,
  },
});
