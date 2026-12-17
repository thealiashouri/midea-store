"use client";

import { useStore } from "@/context/StoreContext";

export default function Header() {
  const { store, lang, setLang, t, dir, editMode, setEditMode } = useStore();

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-white font-bold text-lg shrink-0">
            M
          </div>
          <div className="min-w-0">
            <h1 className="font-bold text-slate-900 text-sm sm:text-base truncate">
              {lang === "fa" ? store.name.fa : store.name.en}
            </h1>
            <p className="text-xs text-slate-500 truncate hidden sm:block">
              {t(store.tagline)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setLang(lang === "fa" ? "en" : "fa")}
            className="px-3 py-1.5 rounded-lg text-sm font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
          >
            {lang === "fa" ? "EN" : "FA"}
          </button>
          <button
            onClick={() => setEditMode(!editMode)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${
              editMode
                ? "bg-amber-500 text-white hover:bg-amber-600"
                : "bg-slate-100 hover:bg-slate-200 text-slate-700"
            }`}
          >
            {editMode
              ? lang === "fa"
                ? "خروج از ویرایش"
                : "Exit Edit"
              : lang === "fa"
              ? "ویرایش"
              : "Edit"}
          </button>
        </div>
      </div>
    </header>
  );
}
