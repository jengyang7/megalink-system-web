"use client";

import { useState, useRef, useEffect } from "react";
import { LANGUAGES } from "@/lib/i18n";
import { useLanguage } from "@/lib/LanguageContext";

export default function LanguageSwitcher({ variant = "light" }: { variant?: "light" | "dark" }) {
  const { lang, setLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const current = LANGUAGES.find((l) => l.code === lang)!;

  const buttonClass =
    variant === "light"
      ? "border-white/30 text-white hover:bg-white/10"
      : "border-brand-blue-200 text-brand-blue-900 hover:bg-brand-blue-50";
  const groupClass =
    variant === "light"
      ? "border-white/25 bg-white/10 text-white"
      : "border-brand-blue-200 bg-white/90 text-brand-blue-900";
  const desktopButtonClass = (active: boolean) =>
    variant === "light"
      ? active
        ? "bg-white text-brand-blue-900 shadow-sm"
        : "text-white/90 hover:bg-white/12"
      : active
        ? "bg-brand-blue-900 text-white shadow-sm"
        : "text-brand-blue-900 hover:bg-brand-blue-50";

  return (
    <div ref={ref} className="relative">
      <div className={`hidden md:inline-flex items-center rounded-full border p-1 ${groupClass}`}>
        {LANGUAGES.map((l) => (
          <button
            key={l.code}
            onClick={() => setLang(l.code)}
            className={`min-w-10 rounded-full px-3 py-1.5 text-sm font-semibold transition-colors ${desktopButtonClass(
              l.code === lang
            )}`}
            aria-pressed={l.code === lang}
            title={l.label}
          >
            {l.short}
          </button>
        ))}
      </div>

      <div className="md:hidden">
        <button
          onClick={() => setOpen((v) => !v)}
          className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-semibold transition-colors ${buttonClass}`}
          aria-haspopup="listbox"
          aria-expanded={open}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3a15 15 0 010 18M12 3a15 15 0 000 18" />
          </svg>
          {current.short}
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
        {open && (
          <ul
            role="listbox"
            className="absolute right-0 mt-2 w-40 rounded-xl bg-white shadow-soft ring-1 ring-black/5 overflow-hidden z-50"
          >
            {LANGUAGES.map((l) => (
              <li key={l.code}>
                <button
                  onClick={() => {
                    setLang(l.code);
                    setOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2.5 text-sm hover:bg-brand-blue-50 ${
                    l.code === lang ? "font-semibold text-brand-blue-800 bg-brand-blue-50/60" : "text-slate-700"
                  }`}
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
