"use client";

import { useStore } from "@/context/StoreContext";

export default function Footer() {
  const { store, lang, resetToDefault, editMode } = useStore();

  return (
    <footer className="bg-slate-900 text-slate-300 py-10">
      <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-start">
          <p className="font-semibold text-white">
            {lang === "fa" ? store.name.fa : store.name.en}
          </p>
          <p className="text-sm mt-1">{store.name.zh}</p>
          <p className="text-xs text-slate-500 mt-2">
            {lang === "fa"
              ? "همه داده‌ها در localStorage مرورگر شما ذخیره می‌شوند"
              : "All data is stored in your browser's localStorage"}
          </p>
        </div>
        <div className="flex items-center gap-3">
          {editMode && (
            <button
              onClick={() => {
                if (confirm(lang === "fa" ? "بازنشانی به مقادیر پیش‌فرض؟" : "Reset to defaults?")) {
                  resetToDefault();
                }
              }}
              className="px-3 py-1.5 text-sm rounded-lg bg-red-600/20 text-red-300 hover:bg-red-600/30 transition"
            >
              {lang === "fa" ? "بازنشانی" : "Reset Data"}
            </button>
          )}
          <a
            href={`tel:${store.phone}`}
            className="px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-500 transition"
          >
            {store.phone}
          </a>
        </div>
      </div>
    </footer>
  );
}
