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

  const updateProduct = (id: string, field: "name" | "description", langKey: "fa" | "en", value: string) => {
    setStore((s) => ({
      ...s,
      products: s.products.map((p) =>
        p.id === id
          ? {
              ...p,
              [field]: { ...p[field], [langKey]: value },
            }
          : p
      ),
    }));
  };

  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
          {lang === "fa" ? "محصولات" : "Products"}
        </h2>
        <p className="text-slate-500 mb-10">
          {lang === "fa"
            ? "طیف کامل محصولات میدیا در فروشگاه ما"
            : "Full range of Midea products available at our store"}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {store.products.map((p) => (
            <div
              key={p.id}
              className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition"
            >
              <div className="text-3xl mb-3">{categoryIcons[p.category] || "🏠"}</div>
              {editMode ? (
                <div className="space-y-2">
                  <input
                    className="w-full px-2 py-1 border rounded text-sm"
                    value={p.name.fa}
                    onChange={(e) => updateProduct(p.id, "name", "fa", e.target.value)}
                  />
                  <input
                    className="w-full px-2 py-1 border rounded text-sm"
                    value={p.name.en}
                    onChange={(e) => updateProduct(p.id, "name", "en", e.target.value)}
                  />
                  <textarea
                    className="w-full px-2 py-1 border rounded text-sm min-h-[60px]"
                    value={p.description.fa}
                    onChange={(e) => updateProduct(p.id, "description", "fa", e.target.value)}
                  />
                  <textarea
                    className="w-full px-2 py-1 border rounded text-sm min-h-[60px]"
                    value={p.description.en}
                    onChange={(e) => updateProduct(p.id, "description", "en", e.target.value)}
                  />
                </div>
              ) : (
                <>
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">
                    {t(p.name)}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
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
