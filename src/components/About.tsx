"use client";

import { useStore } from "@/context/StoreContext";

export default function About() {
  const { store, t, editMode, setStore, lang } = useStore();

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-6">
          {lang === "fa" ? "درباره فروشگاه" : "About the Store"}
        </h2>

        {editMode ? (
          <div className="space-y-3 mb-8">
            <textarea
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-slate-900 min-h-[100px]"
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
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-slate-900 min-h-[100px]"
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
          <p className="text-slate-600 leading-relaxed text-lg mb-10 max-w-3xl">
            {t(store.description)}
          </p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {store.features.map((f, i) => (
            <div
              key={i}
              className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-100"
            >
              <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="text-slate-800 font-medium">{t(f)}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
