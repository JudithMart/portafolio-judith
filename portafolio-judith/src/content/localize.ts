import type { Language } from "../i18n/translations";

const hasText = (value: unknown) =>
  Array.isArray(value) ? value.length > 0 : Boolean(value);

// En español, cada campo con una versión "...Es" (title → titleEs) usa esa
// versión. Si está vacía, se queda el texto en inglés.
export const localize = <T>(content: T, language: Language): T => {
  if (language === "en") return content;
  if (Array.isArray(content)) {
    return content.map((item) => localize(item, language)) as T;
  }
  if (content === null || typeof content !== "object") return content;

  const fields = content as Record<string, unknown>;
  return Object.fromEntries(
    Object.entries(fields).map(([key, value]) => {
      const spanish = fields[`${key}Es`];
      return [key, hasText(spanish) ? spanish : localize(value, language)];
    }),
  ) as T;
};
