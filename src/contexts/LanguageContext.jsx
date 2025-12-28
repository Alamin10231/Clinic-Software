import { createContext, useContext, useState, useEffect } from "react";
import { translations } from "../utils/translations";

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  // Read from localStorage or default to EN
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem("app_lang") || "EN";
  });

  useEffect(() => {
    localStorage.setItem("app_lang", language);
  }, [language]);

  // Toggle or Set Language
  const switchLanguage = (lang) => {
    if (lang === "EN" || lang === "ES") {
      setLanguage(lang);
    }
  };

  // Get the current dictionary based on selected language
  const t = translations[language];

  const value = {
    language,
    switchLanguage,
    t,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
