"use client";

import { useLanguage } from "@/lib/LanguageContext";

const ICONS = [
  // Laptop repair
  <svg key="laptop" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <rect x="3" y="5" width="18" height="12" rx="2" />
    <path d="M2 19h20" />
    <path d="M9 9l3 3-3 3M13 12h3" />
  </svg>,
  // AutoCount / spreadsheet
  <svg key="accounting" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <path d="M3 9h18M9 4v16M3 14h18" />
  </svg>,
  // Printer
  <svg key="printer" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M6 9V4h12v5" />
    <rect x="4" y="9" width="16" height="8" rx="2" />
    <rect x="7" y="15" width="10" height="6" />
    <circle cx="17" cy="12" r="0.8" fill="currentColor" />
  </svg>,
  // Parts / chip
  <svg key="parts" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <rect x="6" y="6" width="12" height="12" rx="2" />
    <path d="M9 9h6v6H9z" />
    <path d="M3 9h3M3 15h3M18 9h3M18 15h3M9 3v3M15 3v3M9 18v3M15 18v3" />
  </svg>,
  // Recycle / trade-in
  <svg key="trade" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M7 7h10l-2-3M17 17H7l2 3M3 12l3-5M21 12l-3 5" />
  </svg>,
  // Monitor
  <svg key="monitor" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <rect x="3" y="4" width="18" height="12" rx="2" />
    <path d="M8 20h8M12 16v4" />
  </svg>,
];

export default function Services() {
  const { t } = useLanguage();

  return (
    <section id="services" className="relative py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-sm font-bold tracking-widest uppercase text-brand-orange-600">
            {t.services.tag}
          </span>
          <h2 className="mt-3 section-title">{t.services.title}</h2>
          <p className="mt-4 text-lg text-slate-600">{t.services.subtitle}</p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {t.services.items.map((item, i) => (
            <article
              key={item.title}
              className="group relative rounded-2xl bg-white p-6 ring-1 ring-slate-200 hover:ring-brand-blue-300 hover:shadow-soft transition-all"
            >
              <div className="absolute top-0 left-6 right-6 h-1 rounded-b-full bg-gradient-to-r from-brand-orange-400 to-brand-orange-600 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-brand-blue-50 text-brand-blue-800">
                <span className="w-6 h-6 block">{ICONS[i % ICONS.length]}</span>
              </div>
              <h3 className="mt-5 text-lg font-bold text-brand-blue-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
