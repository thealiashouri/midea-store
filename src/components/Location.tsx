"use client";

import { useStore } from "@/context/StoreContext";

export default function Location() {
  const { store, lang, t, editMode, setStore } = useStore();

  const embedSrc = `https://maps.google.com/maps?q=${store.coordinates.lat},${store.coordinates.lng}&z=16&output=embed`;

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-1 h-8 rounded-full bg-gradient-to-b from-sky-600 to-cyan-400" />
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {lang === "fa" ? "موقعیت مکانی" : "Location"}
          </h2>
        </div>
        <p className="text-slate-500 mb-8 font-medium ms-4">
          {editMode ? (
            <input
              className="w-full max-w-xl px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500/30"
              value={store.address.en}
              onChange={(e) =>
                setStore((s) => ({
                  ...s,
                  address: { ...s.address, en: e.target.value },
                }))
              }
            />
          ) : (
            t(store.address)
          )}
        </p>

        <div className="rounded-2xl overflow-hidden shadow-xl shadow-slate-200/60 border border-slate-200 aspect-[16/9] max-h-[440px]">
          <iframe
            title="Store location"
            src={embedSrc}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-4">
          <a
            href={store.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-700 to-cyan-600 text-white text-sm font-bold hover:from-sky-800 hover:to-cyan-700 transition shadow-md shadow-sky-700/20"
          >
            {lang === "fa" ? "باز کردن در گوگل مپ" : "Open in Google Maps"}
          </a>
          <span className="text-sm text-slate-400 font-medium tabular-nums">
            {store.coordinates.lat.toFixed(5)}, {store.coordinates.lng.toFixed(5)}
          </span>
        </div>
      </div>
    </section>
  );
}
