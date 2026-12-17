"use client";

import { useStore } from "@/context/StoreContext";

export default function About() {
  const { store, t, editMode, setStore, lang } = useStore();

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-1 h-8 rounded-full bg-gradient-to-b from-sky-600 to-cyan-400" />
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {lang === "fa" ? "درباره فروشگاه" : "About the Store"}
          </h2>
        </div>

        {editMode ? (
          <div className="space-y-3 mb-10">
            <textarea
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 min-h-[110px] focus:ring-2 focus:ring-sky-500/40 focus:border-sky-400"
              value={store.description.fa}
              onChange={(e) =>
                setStore((s) => ({
                  ...s,
                  description: { ...s.description, fa: e.target.value },
                }))
              }
              placeholder="توضیحات فارسی"
            />
            <textarea
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 min-h-[110px] focus:ring-2 focus:ring-sky-500/40 focus:border-sky-400"
              value={store.description.en}
              onChange={(e) =>
                setStore((s) => ({
                  ...s,
                  description: { ...s.description, en: e.target.value },
                }))
              }
              placeholder="English description"
            />
          </div>
        ) : (
          <p className="text-slate-600 leading-relaxed text-lg mb-12 max-w-3xl font-medium">
            {t(store.description)}
          </p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {store.features.map((f, i) => (
            <div
              key={i}
              className="card-hover flex items-start gap-3.5 p-5 rounded-2xl bg-white border border-slate-100 shadow-sm"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-100 to-cyan-50 text-sky-600 flex items-center justify-center shrink-0">
                <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="text-slate-800 font-semibold pt-1.5">{t(f)}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
