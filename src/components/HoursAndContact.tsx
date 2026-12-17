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
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Hours */}
        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-6">
            {lang === "fa" ? "ساعات کاری" : "Opening Hours"}
          </h2>
          <div className="space-y-3">
            {store.hours.map((h, i) => (
              <div
                key={i}
                className="flex justify-between items-center p-4 rounded-xl bg-slate-50 border border-slate-100"
              >
                {editMode ? (
                  <>
                    <input
                      className="px-2 py-1 border rounded text-sm flex-1 me-2"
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
                      className="px-2 py-1 border rounded text-sm w-32"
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
                    <span className="font-medium text-slate-800">{t(h.day)}</span>
                    <span className="text-blue-600 font-semibold">{h.hours}</span>
                  </>
                )}
              </div>
            ))}
          </div>

          <div className="mt-8 p-5 rounded-2xl bg-blue-50 border border-blue-100">
            <h3 className="font-semibold text-blue-900 mb-2">
              {lang === "fa" ? "تماس مستقیم" : "Direct Contact"}
            </h3>
            {editMode ? (
              <input
                className="w-full px-3 py-2 rounded-lg border"
                value={store.phone}
                onChange={(e) =>
                  setStore((s) => ({ ...s, phone: e.target.value }))
                }
              />
            ) : (
              <a
                href={`tel:${store.phone}`}
                className="text-2xl font-bold text-blue-700 hover:underline"
              >
                {store.phone}
              </a>
            )}
            <p className="text-sm text-blue-700/80 mt-2">
              {editMode ? (
                <textarea
                  className="w-full px-2 py-1 border rounded text-sm mt-1"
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
          <h2 className="text-2xl font-bold text-slate-900 mb-6">
            {lang === "fa" ? "پیام به فروشگاه" : "Contact the Store"}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                {lang === "fa" ? "نام" : "Name"}
              </label>
              <input
                required
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                {lang === "fa" ? "شماره تماس" : "Phone"}
              </label>
              <input
                required
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                {lang === "fa" ? "پیام" : "Message"}
              </label>
              <textarea
                rows={4}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition shadow-md"
            >
              {sent
                ? lang === "fa"
                  ? "✓ ارسال شد (ذخیره در دستگاه)"
                  : "✓ Sent (saved locally)"
                : lang === "fa"
                ? "ارسال پیام"
                : "Send Message"}
            </button>
            <p className="text-xs text-slate-400 text-center">
              {lang === "fa"
                ? "پیام‌ها فقط در مرورگر شما (localStorage) ذخیره می‌شوند"
                : "Messages are saved only in your browser (localStorage)"}
            </p>
          </form>

          {editMode && contacts.length > 0 && (
            <div className="mt-8">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-slate-800">
                  {lang === "fa" ? "پیام‌های دریافتی" : "Received Messages"} ({contacts.length})
                </h3>
                <button
                  onClick={clearAllContacts}
                  className="text-sm text-red-600 hover:underline"
                >
                  {lang === "fa" ? "پاک کردن همه" : "Clear all"}
                </button>
              </div>
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {contacts.map((c) => (
                  <div
                    key={c.id}
                    className="p-3 rounded-lg bg-slate-50 border text-sm"
                  >
                    <div className="font-medium">{c.name} — {c.phone}</div>
                    <p className="text-slate-600 mt-1">{c.message}</p>
                    <p className="text-xs text-slate-400 mt-1">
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
