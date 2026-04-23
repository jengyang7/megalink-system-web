"use client";

import { useLanguage } from "@/lib/LanguageContext";

export default function About() {
  const { t } = useLanguage();
  return (
    <section id="about" className="relative py-20 md:py-28 bg-brand-blue-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-12 gap-10 items-center">
        <div className="md:col-span-6">
          <span className="text-sm font-bold tracking-widest uppercase text-brand-orange-600">
            {t.about.tag}
          </span>
          <h2 className="mt-3 section-title">{t.about.title}</h2>
          <p className="mt-5 text-lg text-slate-700 leading-relaxed">{t.about.p1}</p>
          <p className="mt-4 text-lg text-slate-700 leading-relaxed">{t.about.p2}</p>
        </div>

        <div className="md:col-span-6">
          <div className="grid grid-cols-3 gap-3">
            {[
              { v: t.about.stat1Value, l: t.about.stat1Label },
              { v: t.about.stat2Value, l: t.about.stat2Label },
              { v: t.about.stat3Value, l: t.about.stat3Label },
            ].map((s) => (
              <div
                key={s.l}
                className="rounded-2xl bg-white ring-1 ring-slate-200 p-5 text-center shadow-soft"
              >
                <div className="text-3xl md:text-4xl font-extrabold text-brand-blue-900">{s.v}</div>
                <div className="mt-1 text-xs md:text-sm text-slate-600 font-medium">{s.l}</div>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-2xl overflow-hidden ring-1 ring-slate-200 shadow-soft">
            <div className="hero-gradient p-6 text-white">
              <div className="text-xs font-bold tracking-widest uppercase text-brand-orange-300">
                Est. 1992
              </div>
              <p className="mt-2 text-lg leading-relaxed">
                “We fix it right, or we tell you straight.”
              </p>
              <div className="mt-4 text-sm opacity-80">— Mr Kong, Founder</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
