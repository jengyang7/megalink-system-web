"use client";

import { useLanguage } from "@/lib/LanguageContext";

const PHONE_DISPLAY = "+60 19-773 2988";
const PHONE = "60197732988";
const FACEBOOK = "https://www.facebook.com/p/Megalink-System-Computer-Service-100054648151372/";
const MAPS =
  "https://www.google.com/maps/search/?api=1&query=Megalink+System+Computer+Service+17+Jln+Sagu+15+Taman+Daya+Johor+Bahru";
const MAPS_EMBED =
  "https://www.google.com/maps?q=17%20Jalan%20Sagu%2015%2C%20Taman%20Daya%2C%2081100%20Johor%20Bahru&output=embed";

export default function Contact() {
  const { t } = useLanguage();
  const waMsg = encodeURIComponent("Hi Megalink System, I would like to enquire about your services.");

  const cards = [
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      ),
      label: t.contact.addressLabel,
      value: t.contact.address,
      action: { href: MAPS, text: t.contact.directions, external: true },
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.37 1.9.72 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0122 16.92z" />
        </svg>
      ),
      label: t.contact.phoneLabel,
      value: `Mr Kong · ${PHONE_DISPLAY}`,
      action: { href: `tel:+${PHONE}`, text: t.nav.callNow, external: false },
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M20.52 3.48A11.94 11.94 0 0012.04 0C5.5 0 .2 5.3.2 11.84c0 2.09.55 4.12 1.6 5.92L0 24l6.38-1.67a11.82 11.82 0 005.66 1.44h.01c6.54 0 11.84-5.3 11.84-11.84 0-3.16-1.23-6.13-3.37-8.45zM12.05 21.5h-.01a9.66 9.66 0 01-4.93-1.35l-.35-.21-3.78.99 1.01-3.69-.23-.38a9.6 9.6 0 01-1.47-5.12c0-5.32 4.33-9.66 9.66-9.66 2.58 0 5 1.01 6.82 2.83a9.6 9.6 0 012.83 6.83c0 5.33-4.33 9.66-9.55 9.66z" />
        </svg>
      ),
      label: t.contact.whatsappLabel,
      value: PHONE_DISPLAY,
      action: { href: `https://wa.me/${PHONE}?text=${waMsg}`, text: t.contact.message, external: true },
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      ),
      label: t.contact.hoursLabel,
      value: t.contact.hours,
    },
  ];

  return (
    <section id="contact" className="relative py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-sm font-bold tracking-widest uppercase text-brand-orange-600">
            {t.contact.tag}
          </span>
          <h2 className="mt-3 section-title">{t.contact.title}</h2>
          <p className="mt-4 text-lg text-slate-600">{t.contact.subtitle}</p>
        </div>

        <div className="mt-12 grid lg:grid-cols-5 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {cards.map((c) => (
              <div
                key={c.label}
                className="rounded-2xl bg-white ring-1 ring-slate-200 p-5 hover:ring-brand-blue-300 transition"
              >
                <div className="flex gap-4">
                  <div className="shrink-0 inline-flex items-center justify-center w-11 h-11 rounded-xl bg-brand-blue-50 text-brand-blue-800">
                    <span className="w-5 h-5 block">{c.icon}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      {c.label}
                    </div>
                    <div className="mt-1 text-sm text-slate-800 font-medium leading-relaxed">
                      {c.value}
                    </div>
                    {c.action && (
                      <a
                        href={c.action.href}
                        target={c.action.external ? "_blank" : undefined}
                        rel={c.action.external ? "noopener noreferrer" : undefined}
                        className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-orange-600 hover:text-brand-orange-700"
                      >
                        {c.action.text}
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <path d="M5 12h14M13 6l6 6-6 6" />
                        </svg>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
            <a
              href={FACEBOOK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-2xl bg-brand-blue-900 text-white p-5 hover:bg-brand-blue-800 transition"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/10">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M13 22v-8h3l1-4h-4V7.5c0-1 .3-1.8 1.9-1.8H17V2.2C16.6 2.1 15.4 2 14 2c-2.8 0-4.5 1.7-4.5 4.8V10H6v4h3.5v8H13z" />
                  </svg>
                </span>
                <div>
                  <div className="text-xs uppercase tracking-wider opacity-70">{t.contact.facebookLabel}</div>
                  <div className="font-semibold">Megalink System</div>
                </div>
              </div>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M7 17L17 7M9 7h8v8" />
              </svg>
            </a>
          </div>

          <div className="lg:col-span-3">
            <div className="rounded-2xl overflow-hidden ring-1 ring-slate-200 shadow-soft h-full min-h-[420px]">
              <iframe
                title="Megalink System location"
                src={MAPS_EMBED}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
