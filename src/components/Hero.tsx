"use client";

import { useStore } from "@/context/StoreContext";

export default function Hero() {
  const { store, lang, t, editMode, setStore } = useStore();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-700 via-blue-600 to-cyan-500 text-white">
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_30%_20%,white,transparent_50%)]" />
      <div className="max-w-6xl mx-auto px-4 py-16 sm:py-24 relative">
        <div className="max-w-2xl">
          {editMode ? (
            <div className="space-y-3">
              <input
                className="w-full px-3 py-2 rounded-lg text-slate-900 text-lg font-bold"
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
                className="w-full px-3 py-2 rounded-lg text-slate-900 text-lg font-bold"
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
                className="w-full px-3 py-2 rounded-lg text-slate-900"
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
                className="w-full px-3 py-2 rounded-lg text-slate-900"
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
              <p className="text-cyan-100 text-sm font-medium mb-2 tracking-wide">
                {store.name.zh}
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4">
                {lang === "fa" ? store.name.fa : store.name.en}
              </h2>
              <p className="text-lg text-blue-100 mb-8">{t(store.tagline)}</p>
            </>
          )}

          <div className="flex flex-wrap gap-3">
            <a
              href={`tel:${store.phone}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-blue-700 font-semibold shadow-lg hover:bg-blue-50 transition"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              {store.phone}
            </a>
            <a
              href={store.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-800/50 text-white font-semibold border border-white/30 hover:bg-blue-800/70 transition"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {lang === "fa" ? "مسیریابی" : "Get Directions"}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
