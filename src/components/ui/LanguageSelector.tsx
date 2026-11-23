"use client";

import { useLanguage } from "@/contexts/LanguageContext";

const languages = [
  { code: "pt", label: "PT", name: "Português" },
  { code: "en", label: "EN", name: "English" },
] as const;

export default function LanguageSelector() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="lang-toggle" role="group" aria-label="Idioma / Language">
      {languages.map((lang) => (
        <button
          key={lang.code}
          type="button"
          onClick={() => setLanguage(lang.code)}
          aria-pressed={language === lang.code}
          aria-label={lang.name}
        >
          {lang.label}
        </button>
      ))}
    </div>
  );
}
