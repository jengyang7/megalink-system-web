"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/LanguageContext";

const PHONE = "60197732988";
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Megalink+System+Computer+Service+17+Jln+Sagu+15+Taman+Daya+Johor+Bahru";
const WA_MSG = encodeURIComponent(
  "Hi Megalink System, I would like to enquire about your services."
);

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section id="home" className="relative hero-gradient text-white overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-[0.06]" aria-hidden>
        <svg width="100%" height="100%">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="grid md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-7 animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur px-4 py-1.5 text-xs md:text-sm font-semibold uppercase tracking-wider ring-1 ring-white/20">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-brand-orange-400" />
              {t.hero.since}
            </span>
            <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-extrabold leading-[1.05] tracking-tight">
              {t.hero.title1}
              <br />
              <span className="swoosh-underline">{t.hero.title2}</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-white/80 max-w-2xl leading-relaxed">
              {t.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${PHONE}?text=${WA_MSG}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.52 3.48A11.94 11.94 0 0012.04 0C5.5 0 .2 5.3.2 11.84c0 2.09.55 4.12 1.6 5.92L0 24l6.38-1.67a11.82 11.82 0 005.66 1.44h.01c6.54 0 11.84-5.3 11.84-11.84 0-3.16-1.23-6.13-3.37-8.45zM12.05 21.5h-.01a9.66 9.66 0 01-4.93-1.35l-.35-.21-3.78.99 1.01-3.69-.23-.38a9.6 9.6 0 01-1.47-5.12c0-5.32 4.33-9.66 9.66-9.66 2.58 0 5 1.01 6.82 2.83a9.6 9.6 0 012.83 6.83c0 5.33-4.33 9.66-9.55 9.66zm5.55-7.23c-.3-.15-1.79-.88-2.07-.98-.28-.1-.48-.15-.68.15-.2.3-.78.98-.95 1.18-.18.2-.35.23-.65.08-.3-.15-1.27-.47-2.42-1.49-.89-.79-1.49-1.77-1.67-2.07-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.08-.15-.68-1.64-.93-2.24-.24-.58-.49-.5-.68-.51l-.58-.01c-.2 0-.53.08-.8.38-.28.3-1.05 1.03-1.05 2.51 0 1.48 1.08 2.91 1.23 3.11.15.2 2.13 3.25 5.17 4.55.72.31 1.29.5 1.73.64.72.23 1.38.2 1.9.12.58-.09 1.79-.73 2.04-1.44.25-.7.25-1.3.18-1.44-.07-.13-.27-.2-.57-.35z"/>
                </svg>
                {t.hero.ctaWhatsapp}
              </a>
              <a href={`tel:+${PHONE}`} className="btn-ghost">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.37 1.9.72 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0122 16.92z" />
                </svg>
                {t.hero.ctaCall}
              </a>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
                  <path d="M12 21s6-5.33 6-11a6 6 0 10-12 0c0 5.67 6 11 6 11z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
                {t.contact.directions}
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-4 text-sm text-white/90">
              {[t.hero.badge1, t.hero.badge2, t.hero.badge3].map((b) => (
                <div key={b} className="inline-flex items-center gap-2">
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-brand-orange-500/90">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                      <path d="M5 12l5 5L20 7" />
                    </svg>
                  </span>
                  {b}
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-5 animate-fade-up">
            <div className="relative mx-auto max-w-md">
              <div className="absolute -inset-6 bg-brand-orange-500/20 blur-3xl rounded-full" />
              <div className="relative rounded-3xl bg-white/10 backdrop-blur ring-1 ring-white/20 p-6 shadow-soft">
                <div className="rounded-2xl bg-white/95 text-slate-900 p-6">
                  <div className="flex items-center gap-3">
                    <Image src="/logo-mark.svg" alt="" width={44} height={44} />
                    <div>
                      <div className="font-extrabold text-brand-blue-900">Megalink System</div>
                      <div className="text-xs text-slate-500">{t.hero.cardTagline}</div>
                    </div>
                  </div>
                  <hr className="my-4 border-slate-200" />
                  <ul className="space-y-2.5 text-sm">
                    {t.hero.cardItems.map((s) => (
                      <li key={s} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-orange-500" />
                        {s}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 rounded-xl bg-brand-blue-50 p-3 text-xs text-brand-blue-900">
                    <span className="font-bold">Mr Kong</span> · +60 19-773 2988
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-b from-transparent to-white pointer-events-none" />
    </section>
  );
}
