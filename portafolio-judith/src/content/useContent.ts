import { createContext, use } from "react";
import { useLanguage } from "../i18n/useLanguage";
import { localize } from "./localize";
import type { SiteContent } from "./types";

export const ContentContext = createContext<Promise<SiteContent> | null>(null);

export const useContent = (): SiteContent => {
  const { language } = useLanguage();
  const content = use(ContentContext);
  if (!content) throw new Error("useContent necesita un ContentContext");
  return localize(use(content), language);
};
