"use client";

import { useLanguage } from "@/lib/LanguageContext";

const GOOGLE_REVIEWS = [
  {
    name: "Lin Da",
    text:
      "I think the computer repair service here is very good. The boss is very sincere to customers and will not haggle with customers on everything. He is also very professional. If there is a problem with the computer next time, I will still bring it back here for repair.",
  },
  {
    name: "Paul Kingsley",
    text: "Fantastic service. Always there to support our computer systems. ✌🏾💯",
  },
  {
    name: "Farah Nabila",
    text: "Great service ever!!",
  },
  {
    name: "Li Ann",
    text: "Superb service\nHighly recommend to everyone!!!!!!!!!!!",
  },
  {
    name: "Quinnie Ooi",
    text:
      "Good knowledge in servicing and repair computer, helpful and professional. Excellent customer service and price reasonable👍",
  },
  {
    name: "Jun Yi",
    text: "Great Service, the boss was helpful and friendly, price was reasonable!",
  },
] as const;

const Stars = () => (
  <div className="flex items-center gap-0.5 text-amber-400" aria-label="5 out of 5 stars">
    {Array.from({ length: 5 }).map((_, i) => (
      <svg key={i} viewBox="0 0 24 24" className="w-4 h-4 fill-current">
        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
      </svg>
    ))}
  </div>
);

export default function About() {
  const { t } = useLanguage();
  return (
    <section id="about" className="relative py-20 md:py-28 bg-brand-blue-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* About text + stats */}
        <div className="grid md:grid-cols-12 gap-10 items-center">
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
          </div>
        </div>

        {/* Google Reviews — full width */}
        <div className="mt-14">
          <div className="flex items-center justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2">
                {/* Google G icon */}
                <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden>
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                <span className="text-xs font-bold tracking-widest uppercase text-slate-500">Google Reviews</span>
              </div>
              <div className="mt-1 text-xl font-extrabold text-brand-blue-900">What our customers say</div>
            </div>
            <div className="hidden sm:flex items-center gap-2 shrink-0">
              <Stars />
              <span className="text-sm font-bold text-slate-700">5.0</span>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {GOOGLE_REVIEWS.map((r) => (
              <div
                key={r.name}
                className="flex flex-col gap-3 rounded-2xl bg-white ring-1 ring-slate-200 p-6 shadow-soft hover:ring-brand-blue-300 transition"
              >
                <Stars />
                <p className="flex-1 text-sm text-slate-700 whitespace-pre-line leading-relaxed">
                  &ldquo;{r.text}&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-3 border-t border-slate-100">
                  <div className="w-8 h-8 rounded-full bg-brand-blue-100 flex items-center justify-center text-sm font-bold text-brand-blue-800 shrink-0">
                    {r.name.charAt(0)}
                  </div>
                  <div className="font-semibold text-slate-900 text-sm">{r.name}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
