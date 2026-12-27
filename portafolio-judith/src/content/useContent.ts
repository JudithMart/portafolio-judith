import { createContext, use } from "react";
import type { SiteContent } from "./types";

export const ContentContext = createContext<Promise<SiteContent> | null>(null);

export const useContent = (): SiteContent => {
  const content = use(ContentContext);
  if (!content) throw new Error("useContent necesita un ContentContext");
  return use(content);
};
