import React, { useEffect, useState } from "react";
import { translations, type Language } from "./translations";
import { LanguageContext } from "./useLanguage";

const STORAGE_KEY = "language";

const isLanguage = (value: string | null): value is Language =>
  value === "en" || value === "es";

// ?lang=es permite compartir un enlace directo en español. Sin él, se usa lo
// último que eligió la persona y, si nunca ha elegido, inglés.
const initialLanguage = (): Language => {
  const fromUrl = new URLSearchParams(window.location.search).get("lang");
  if (isLanguage(fromUrl)) return fromUrl;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isLanguage(saved)) return saved;
  } catch {
    // El navegador puede bloquear localStorage; el sitio funciona sin él.
  }
  return "en";
};

const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [language, setLanguage] = useState(initialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = translations[language].documentTitle;

    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Sin localStorage, la elección dura hasta recargar la página.
    }

    // Que un ?lang= anterior no contradiga la elección al recargar.
    const url = new URL(window.location.href);
    if (url.searchParams.has("lang")) {
      url.searchParams.set("lang", language);
      window.history.replaceState(window.history.state, "", url);
    }
  }, [language]);

  return (
    <LanguageContext value={{ language, setLanguage }}>
      {children}
    </LanguageContext>
  );
};

export default LanguageProvider;
