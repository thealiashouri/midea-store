"use client";

import { useStore } from "@/context/StoreContext";

const categoryIcons: Record<string, string> = {
  cooling: "❄️",
  laundry: "🧺",
  kitchen: "🍳",
  smart: "📱",
};

export default function Products() {
  const { store, t, lang, editMode, setStore } = useStore();

  const updateProduct = (
    id: string,
    field: "name" | "description",
    langKey: "fa" | "en",
    value: string
  ) => {
    setStore((s) => ({
      ...s,
      products: s.products.map((p) =>
        p.id === id
          ? { ...p, [field]: { ...p[field], [langKey]: value } }
          : p
      ),
    }));
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-1 h-8 rounded-full bg-gradient-to-b from-sky-600 to-cyan-400" />
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {lang === "fa" ? "محصولات" : "Products"}
          </h2>
        </div>
        <p className="text-slate-500 mb-12 font-medium ms-4">
          {lang === "fa"
            ? "طیف کامل محصولات میدیا در فروشگاه ما"
            : "Full range of Midea products available at our store"}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {store.products.map((p) => (
            <div
              key={p.id}
              className="card-hover group bg-slate-50 rounded-2xl p-6 border border-slate-100 hover:border-sky-200 hover:bg-white transition-colors"
            >
              <div className="w-12 h-12 rounded-2xl bg-white shadow-sm border border-slate-100 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
                {categoryIcons[p.category] || "🏠"}
              </div>
              {editMode ? (
                <div className="space-y-2">
                  <input
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-sky-500/30"
                    value={p.name.fa}
                    onChange={(e) => updateProduct(p.id, "name", "fa", e.target.value)}
                  />
                  <input
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-sky-500/30"
                    value={p.name.en}
                    onChange={(e) => updateProduct(p.id, "name", "en", e.target.value)}
                  />
                  <textarea
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-sm min-h-[60px] focus:ring-2 focus:ring-sky-500/30"
                    value={p.description.fa}
                    onChange={(e) => updateProduct(p.id, "description", "fa", e.target.value)}
                  />
                  <textarea
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-sm min-h-[60px] focus:ring-2 focus:ring-sky-500/30"
                    value={p.description.en}
                    onChange={(e) => updateProduct(p.id, "description", "en", e.target.value)}
                  />
                </div>
              ) : (
                <>
                  <h3 className="text-lg font-bold text-slate-900 mb-2 tracking-tight">
                    {t(p.name)}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed font-medium">
                    {t(p.description)}
                  </p>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
