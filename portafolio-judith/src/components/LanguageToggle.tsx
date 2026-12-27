import React from "react";
import { useLanguage } from "../i18n/useLanguage";

const LanguageToggle: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const other = language === "en" ? "es" : "en";

  return (
    <button
      type="button"
      lang={other}
      onClick={() => setLanguage(other)}
      aria-label={t.switchLanguage}
      title={t.switchLanguage}
      className="w-9 h-9 flex items-center justify-center rounded-lg bg-white/[0.08] border border-white/[0.08] text-white text-sm font-semibold
        hover:bg-white/[0.15] hover:-translate-y-0.5 transition-all duration-300"
    >
      {other.toUpperCase()}
    </button>
  );
};

export default LanguageToggle;
