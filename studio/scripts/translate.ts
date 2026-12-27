// Llena los campos en español que estén vacíos con la traducción inicial.
// Uso: npm run translate (con --dry-run solo muestra lo que haría)
// Solo agrega campos "...Es": no modifica ni borra ningún texto existente.
import { getCliClient } from "sanity/cli";
import { defaultContent } from "../../portafolio-judith/src/content/defaults.ts";
import { schemaTypes } from "../schemaTypes";

const client = getCliClient({ apiVersion: "2026-12-01" });
const dryRun = process.argv.includes("--dry-run");

type Fields = Record<string, unknown>;

const isObject = (value: unknown): value is Fields =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const isEmpty = (value: unknown) =>
  value === undefined ||
  value === null ||
  value === "" ||
  (Array.isArray(value) && value.length === 0);

const keyOf = (field: string, value: unknown) =>
  `${field}:${JSON.stringify(value)}`;

const translations = new Map<string, unknown>([
  // Cursos que se agregaron en el panel después de la carga inicial.
  [
    keyOf("title", "Introduction to Claude Cowork"),
    "Introducción a Claude Cowork",
  ],
  [keyOf("title", "Introduction to Claude Tag"), "Introducción a Claude Tag"],
  [
    keyOf("title", "MongoDB Overview: Core Concepts and Architecture"),
    "Panorama de MongoDB: conceptos clave y arquitectura",
  ],
]);

// Cada par title/titleEs del contenido de respaldo es una traducción conocida.
const collect = (value: unknown): void => {
  if (Array.isArray(value)) return value.forEach(collect);
  if (!isObject(value)) return;
  for (const [field, content] of Object.entries(value)) {
    const spanish = value[`${field}Es`];
    if (!isEmpty(spanish)) translations.set(keyOf(field, content), spanish);
    collect(content);
  }
};
collect(defaultContent);

interface SchemaField {
  name: string;
  type?: string;
  of?: { fields?: SchemaField[] }[];
}

const missing: string[] = [];

// Recorre el documento junto con su esquema y reúne lo que hay que agregar.
const findPatches = (
  fields: SchemaField[],
  value: Fields,
  path: string,
): Fields => {
  const patches: Fields = {};
  for (const field of fields) {
    const content = value[field.name];
    const spanishName = `${field.name}Es`;

    if (fields.some(({ name }) => name === spanishName)) {
      if (field.type === "file") continue;
      if (isEmpty(content) || !isEmpty(value[spanishName])) continue;
      const spanish = translations.get(keyOf(field.name, content));
      if (spanish === undefined) {
        missing.push(`${path}${field.name}: ${JSON.stringify(content)}`);
      } else {
        patches[`${path}${spanishName}`] = spanish;
      }
      continue;
    }

    const itemFields = field.of?.[0]?.fields;
    if (!itemFields || !Array.isArray(content)) continue;
    for (const item of content) {
      if (!isObject(item) || typeof item._key !== "string") continue;
      const itemPath = `${path}${field.name}[_key=="${item._key}"].`;
      Object.assign(patches, findPatches(itemFields, item, itemPath));
    }
  }
  return patches;
};

for (const { name, fields } of schemaTypes) {
  const documents = await client.fetch<
    (Fields & { _id: string; _rev: string })[]
  >("*[_id in [$id, 'drafts.' + $id]]", { id: name }, { perspective: "raw" });
  for (const document of documents) {
    const patches = findPatches(fields as SchemaField[], document, "");
    const count = Object.keys(patches).length;
    if (count > 0 && !dryRun) {
      await client
        .patch(document._id)
        .ifRevisionId(document._rev)
        .set(patches)
        .commit();
    }
    console.log(
      `${document._id}: ${count} textos ${dryRun ? "por agregar" : "agregados"}`,
    );
  }
}

if (missing.length > 0) {
  console.log("\nSin traducción; se ven igual en los dos idiomas:");
  for (const text of new Set(missing)) console.log(`  ${text}`);
}
