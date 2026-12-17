"use client";

import { useStore } from "@/context/StoreContext";

export default function Location() {
  const { store, lang, t, editMode, setStore } = useStore();

  const embedSrc = `https://maps.google.com/maps?q=${store.coordinates.lat},${store.coordinates.lng}&z=16&output=embed`;

  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
          {lang === "fa" ? "موقعیت مکانی" : "Location"}
        </h2>
        <p className="text-slate-500 mb-6">
          {editMode ? (
            <input
              className="w-full max-w-xl px-3 py-2 border rounded-lg"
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

        <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-200 aspect-[16/9] max-h-[420px]">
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

        <div className="mt-4 flex flex-wrap gap-3">
          <a
            href={store.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition"
          >
            {lang === "fa" ? "باز کردن در گوگل مپ" : "Open in Google Maps"}
          </a>
          <span className="text-sm text-slate-500 self-center">
            {store.coordinates.lat.toFixed(5)}, {store.coordinates.lng.toFixed(5)}
          </span>
        </div>
      </div>
    </section>
  );
}
