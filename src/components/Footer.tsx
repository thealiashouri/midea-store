"use client";

import { useStore } from "@/context/StoreContext";

export default function Footer() {
  const { store, lang, resetToDefault, editMode } = useStore();

  return (
    <footer className="bg-slate-900 text-slate-300 py-12">
      <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-start">
          <div className="flex items-center gap-3 justify-center sm:justify-start mb-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-600 to-cyan-500 flex items-center justify-center text-white font-extrabold text-sm">
              M
            </div>
            <p className="font-bold text-white tracking-tight">
              {lang === "fa" ? store.name.fa : store.name.en}
            </p>
          </div>
          <p className="text-sm text-slate-400 font-medium">{store.name.zh}</p>
          <p className="text-xs text-slate-500 mt-3 font-medium">
            {lang === "fa"
              ? "همه داده‌ها در localStorage مرورگر شما ذخیره می‌شوند"
              : "All data is stored in your browser's localStorage"}
          </p>
        </div>
        <div className="flex items-center gap-3">
          {editMode && (
            <button
              onClick={() => {
                if (
                  confirm(
                    lang === "fa" ? "بازنشانی به مقادیر پیش‌فرض؟" : "Reset to defaults?"
                  )
                ) {
                  resetToDefault();
                }
              }}
              className="px-4 py-2 text-sm font-semibold rounded-xl bg-red-500/15 text-red-300 hover:bg-red-500/25 transition"
            >
              {lang === "fa" ? "بازنشانی" : "Reset Data"}
            </button>
          )}
          <a
            href={`tel:${store.phone}`}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-600 to-cyan-500 text-white text-sm font-bold hover:from-sky-500 hover:to-cyan-400 transition shadow-lg shadow-sky-900/40"
          >
            {store.phone}
          </a>
        </div>
      </div>
    </footer>
  );
}
