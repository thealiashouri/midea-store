"use client";

import { useStore } from "@/context/StoreContext";

export default function Hero() {
  const { store, lang, t, editMode, setStore } = useStore();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-sky-900 via-sky-800 to-cyan-700 text-white">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-30 bg-[radial-gradient(ellipse_at_top_right,rgba(6,182,212,0.4),transparent_50%)]" />
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-50 to-transparent" />
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="absolute -bottom-16 -left-16 w-72 h-72 rounded-full bg-sky-500/15 blur-3xl" />

      <div className="max-w-6xl mx-auto px-4 py-20 sm:py-28 relative">
        <div className="max-w-2xl">
          {editMode ? (
            <div className="space-y-3">
              <input
                className="w-full px-4 py-2.5 rounded-xl text-slate-900 text-lg font-bold shadow-sm"
                value={store.name.fa}
                onChange={(e) =>
                  setStore((s) => ({
                    ...s,
                    name: { ...s.name, fa: e.target.value },
                  }))
                }
                placeholder="نام فارسی"
              />
              <input
                className="w-full px-4 py-2.5 rounded-xl text-slate-900 text-lg font-bold shadow-sm"
                value={store.name.en}
                onChange={(e) =>
                  setStore((s) => ({
                    ...s,
                    name: { ...s.name, en: e.target.value },
                  }))
                }
                placeholder="English name"
              />
              <input
                className="w-full px-4 py-2.5 rounded-xl text-slate-900 shadow-sm"
                value={store.tagline.fa}
                onChange={(e) =>
                  setStore((s) => ({
                    ...s,
                    tagline: { ...s.tagline, fa: e.target.value },
                  }))
                }
                placeholder="شعار فارسی"
              />
              <input
                className="w-full px-4 py-2.5 rounded-xl text-slate-900 shadow-sm"
                value={store.tagline.en}
                onChange={(e) =>
                  setStore((s) => ({
                    ...s,
                    tagline: { ...s.tagline, en: e.target.value },
                  }))
                }
                placeholder="English tagline"
              />
            </div>
          ) : (
            <>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-cyan-100 text-xs font-medium mb-5 backdrop-blur-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-300 animate-pulse" />
                {store.name.zh}
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.15] mb-5 tracking-tight">
                {lang === "fa" ? store.name.fa : store.name.en}
              </h2>
              <p className="text-lg sm:text-xl text-sky-100/90 mb-10 font-medium leading-relaxed">
                {t(store.tagline)}
              </p>
            </>
          )}

          <div className="flex flex-wrap gap-3">
            <a
              href={`tel:${store.phone}`}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-white text-sky-800 font-bold shadow-xl shadow-sky-900/20 hover:bg-cyan-50 hover:scale-[1.02] transition-all active:scale-[0.98]"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              {store.phone}
            </a>
            <a
              href={store.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-white/10 text-white font-semibold border border-white/25 backdrop-blur-sm hover:bg-white/20 hover:scale-[1.02] transition-all active:scale-[0.98]"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {lang === "fa" ? "مسیریابی" : "Get Directions"}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
