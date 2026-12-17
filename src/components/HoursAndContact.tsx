"use client";

import { useState } from "react";
import { useStore } from "@/context/StoreContext";

export default function HoursAndContact() {
  const {
    store,
    setStore,
    lang,
    t,
    editMode,
    addContact,
    contacts,
    clearAllContacts,
  } = useStore();

  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    addContact(form);
    setForm({ name: "", phone: "", message: "" });
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-14">
        {/* Hours */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-1 h-8 rounded-full bg-gradient-to-b from-sky-600 to-cyan-400" />
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              {lang === "fa" ? "ساعات کاری" : "Opening Hours"}
            </h2>
          </div>
          <div className="space-y-3">
            {store.hours.map((h, i) => (
              <div
                key={i}
                className="flex justify-between items-center p-4 rounded-2xl bg-white border border-slate-100 shadow-sm"
              >
                {editMode ? (
                  <>
                    <input
                      className="px-3 py-1.5 border border-slate-200 rounded-lg text-sm flex-1 me-2 focus:ring-2 focus:ring-sky-500/30"
                      value={h.day.fa}
                      onChange={(e) =>
                        setStore((s) => {
                          const hours = [...s.hours];
                          hours[i] = {
                            ...hours[i],
                            day: { ...hours[i].day, fa: e.target.value },
                          };
                          return { ...s, hours };
                        })
                      }
                    />
                    <input
                      className="px-3 py-1.5 border border-slate-200 rounded-lg text-sm w-32 focus:ring-2 focus:ring-sky-500/30"
                      value={h.hours}
                      onChange={(e) =>
                        setStore((s) => {
                          const hours = [...s.hours];
                          hours[i] = { ...hours[i], hours: e.target.value };
                          return { ...s, hours };
                        })
                      }
                    />
                  </>
                ) : (
                  <>
                    <span className="font-semibold text-slate-800">{t(h.day)}</span>
                    <span className="text-sky-700 font-bold tabular-nums">{h.hours}</span>
                  </>
                )}
              </div>
            ))}
          </div>

          <div className="mt-8 p-6 rounded-2xl bg-gradient-to-br from-sky-800 to-cyan-700 text-white shadow-lg shadow-sky-900/20">
            <h3 className="font-bold text-cyan-100 mb-2 text-sm uppercase tracking-wider">
              {lang === "fa" ? "تماس مستقیم" : "Direct Contact"}
            </h3>
            {editMode ? (
              <input
                className="w-full px-3 py-2 rounded-xl border-0 text-slate-900 font-bold"
                value={store.phone}
                onChange={(e) =>
                  setStore((s) => ({ ...s, phone: e.target.value }))
                }
              />
            ) : (
              <a
                href={`tel:${store.phone}`}
                className="text-2xl sm:text-3xl font-extrabold hover:text-cyan-200 transition tracking-tight"
              >
                {store.phone}
              </a>
            )}
            <p className="text-sm text-sky-100/80 mt-3 font-medium leading-relaxed">
              {editMode ? (
                <textarea
                  className="w-full px-3 py-2 rounded-xl border-0 text-slate-900 text-sm mt-1"
                  value={store.address.fa}
                  onChange={(e) =>
                    setStore((s) => ({
                      ...s,
                      address: { ...s.address, fa: e.target.value },
                    }))
                  }
                />
              ) : (
                t(store.address)
              )}
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-1 h-8 rounded-full bg-gradient-to-b from-sky-600 to-cyan-400" />
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              {lang === "fa" ? "پیام به فروشگاه" : "Contact the Store"}
            </h2>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                {lang === "fa" ? "نام" : "Name"}
              </label>
              <input
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-sky-500/40 focus:border-sky-400 transition"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                {lang === "fa" ? "شماره تماس" : "Phone"}
              </label>
              <input
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-sky-500/40 focus:border-sky-400 transition"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                {lang === "fa" ? "پیام" : "Message"}
              </label>
              <textarea
                rows={4}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-sky-500/40 focus:border-sky-400 transition resize-none"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </div>
            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-sky-700 to-cyan-600 text-white font-bold hover:from-sky-800 hover:to-cyan-700 transition shadow-lg shadow-sky-700/25 active:scale-[0.98]"
            >
              {sent
                ? lang === "fa"
                  ? "✓ ارسال شد (ذخیره در دستگاه)"
                  : "✓ Sent (saved locally)"
                : lang === "fa"
                ? "ارسال پیام"
                : "Send Message"}
            </button>
            <p className="text-xs text-slate-400 text-center font-medium">
              {lang === "fa"
                ? "پیام‌ها فقط در مرورگر شما (localStorage) ذخیره می‌شوند"
                : "Messages are saved only in your browser (localStorage)"}
            </p>
          </form>

          {editMode && contacts.length > 0 && (
            <div className="mt-10">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-slate-800">
                  {lang === "fa" ? "پیام‌های دریافتی" : "Received Messages"} ({contacts.length})
                </h3>
                <button
                  onClick={clearAllContacts}
                  className="text-sm font-semibold text-red-500 hover:text-red-600 transition"
                >
                  {lang === "fa" ? "پاک کردن همه" : "Clear all"}
                </button>
              </div>
              <div className="space-y-2.5 max-h-64 overflow-y-auto">
                {contacts.map((c) => (
                  <div
                    key={c.id}
                    className="p-4 rounded-xl bg-white border border-slate-100 text-sm shadow-sm"
                  >
                    <div className="font-bold text-slate-800">{c.name} — {c.phone}</div>
                    <p className="text-slate-600 mt-1.5 font-medium">{c.message}</p>
                    <p className="text-xs text-slate-400 mt-2">
                      {new Date(c.createdAt).toLocaleString(lang === "fa" ? "fa-IR" : "en")}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
