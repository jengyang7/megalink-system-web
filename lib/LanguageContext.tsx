"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { Dictionary, Language, dictionaries } from "./i18n";

type Ctx = {
  lang: Language;
  setLang: (l: Language) => void;
  t: Dictionary;
};

const LanguageContext = createContext<Ctx | null>(null);

const STORAGE_KEY = "megalink.lang";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>("en");

  useEffect(() => {
    const saved = typeof window !== "undefined"
      ? (localStorage.getItem(STORAGE_KEY) as Language | null)
      : null;
    if (saved && (saved === "en" || saved === "zh" || saved === "ms")) {
      setLangState(saved);
    }
  }, []);

  const setLang = (l: Language) => {
    setLangState(l);
    try {
      localStorage.setItem(STORAGE_KEY, l);
      document.documentElement.lang = l === "zh" ? "zh-CN" : l === "ms" ? "ms" : "en";
    } catch {}
  };

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : lang === "ms" ? "ms" : "en";
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: dictionaries[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
