import { createContext, useContext, useEffect, useState } from "react";
import { translations } from "../translations/translations";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem("vtm-language") || "mr";
  });

  useEffect(() => {
    localStorage.setItem("vtm-language", language);
    document.documentElement.lang = language === "mr" ? "mr" : "en";
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((current) => (current === "mr" ? "en" : "mr"));
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        t: translations[language],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }
  return context;
}
