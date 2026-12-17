"use client";

import { useStore } from "@/context/StoreContext";

export default function Header() {
  const { store, lang, setLang, t, editMode, setEditMode } = useStore();

  return (
    <header className="sticky top-0 z-50 bg-white/85 backdrop-blur-xl border-b border-slate-200/80 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-3.5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-sky-700 to-cyan-500 flex items-center justify-center text-white font-extrabold text-xl shrink-0 shadow-md shadow-sky-700/25">
            M
          </div>
          <div className="min-w-0">
            <h1 className="font-bold text-slate-900 text-sm sm:text-base truncate tracking-tight">
              {lang === "fa" ? store.name.fa : store.name.en}
            </h1>
            <p className="text-xs text-slate-500 truncate hidden sm:block font-medium">
              {t(store.tagline)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setLang(lang === "fa" ? "en" : "fa")}
            className="px-3.5 py-1.5 rounded-xl text-sm font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 transition active:scale-95"
          >
            {lang === "fa" ? "EN" : "FA"}
          </button>
          <button
            onClick={() => setEditMode(!editMode)}
            className={`px-3.5 py-1.5 rounded-xl text-sm font-semibold transition active:scale-95 ${
              editMode
                ? "bg-amber-500 text-white hover:bg-amber-600 shadow-sm shadow-amber-500/30"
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
