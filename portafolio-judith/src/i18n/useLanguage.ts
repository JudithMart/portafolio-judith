import { createContext, use } from "react";
import { translations, type Language, type Translations } from "./translations";

interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
}

export const LanguageContext = createContext<LanguageContextValue>({
  language: "en",
  setLanguage: () => {},
});

export const useLanguage = (): LanguageContextValue & { t: Translations } => {
  const value = use(LanguageContext);
  return { ...value, t: translations[value.language] };
};
