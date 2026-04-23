"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/LanguageContext";

const PHONE_DISPLAY = "+60 19-773 2988";
const PHONE = "60197732988";
const FACEBOOK =
  "https://www.facebook.com/p/Megalink-System-Computer-Service-100054648151372/";

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-blue-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid md:grid-cols-12 gap-10">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <Image src="/logo-mark.svg" alt="Megalink" width={44} height={44} />
            <div>
              <div className="font-extrabold text-lg">Megalink System</div>
              <div className="text-xs text-white/60">Computer Service · Since 1992</div>
            </div>
          </div>
          <p className="mt-4 text-sm text-white/70 max-w-sm leading-relaxed">{t.footer.tagline}</p>
          <a
            href={FACEBOOK}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm hover:bg-white/20 transition"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M13 22v-8h3l1-4h-4V7.5c0-1 .3-1.8 1.9-1.8H17V2.2C16.6 2.1 15.4 2 14 2c-2.8 0-4.5 1.7-4.5 4.8V10H6v4h3.5v8H13z" />
            </svg>
            Facebook
          </a>
        </div>

        <div className="md:col-span-3">
          <div className="text-xs font-bold uppercase tracking-widest text-white/60">
            {t.footer.quickLinks}
          </div>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href="#home" className="text-white/80 hover:text-white">{t.nav.home}</a></li>
            <li><a href="#services" className="text-white/80 hover:text-white">{t.nav.services}</a></li>
            <li><a href="#about" className="text-white/80 hover:text-white">{t.nav.about}</a></li>
            <li><a href="#contact" className="text-white/80 hover:text-white">{t.nav.contact}</a></li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <div className="text-xs font-bold uppercase tracking-widest text-white/60">
            {t.footer.contact}
          </div>
          <ul className="mt-4 space-y-2 text-sm">
            <li className="text-white/80">17, Jln Sagu 15, Taman Daya,</li>
            <li className="text-white/80">81100 Johor Bahru, Johor</li>
            <li>
              <a href={`tel:+${PHONE}`} className="text-white hover:text-brand-orange-400">
                {PHONE_DISPLAY}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 text-xs text-white/50 flex flex-col md:flex-row gap-2 items-center justify-between">
          <div>© {year} Megalink System. {t.footer.rights}</div>
          <div>Built with ♥ in Johor Bahru</div>
        </div>
      </div>
    </footer>
  );
}
