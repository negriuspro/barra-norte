"use client";

import { useState, useMemo } from "react";
import { menuItems, categoryLabels, type Tag, type Category } from "@/lib/menuData";

type FilterMode = "all" | "vg" | "gf";

const filters: { key: FilterMode; label: string; desc: string }[] = [
  { key: "all", label: "Carta completa", desc: "Todos los platos" },
  { key: "vg", label: "Vegetariano", desc: "Sin carne ni pescado" },
  { key: "gf", label: "Sin gluten", desc: "Apto celíacos" },
];

const tagLabels: Record<Tag, string> = {
  vg: "VG",
  gf: "SG",
};

const tagColors: Record<Tag, string> = {
  vg: "border-green-700/60 text-green-500/80",
  gf: "border-amber-700/60 text-amber-500/80",
};

const categories: Category[] = ["tapas", "principales", "postres", "vinos"];

export default function CartaPage() {
  const [filter, setFilter] = useState<FilterMode>("all");

  const filtered = useMemo(() => {
    if (filter === "all") return menuItems;
    return menuItems.filter((item) =>
      item.tags.includes(filter as Tag)
    );
  }, [filter]);

  const byCategory = useMemo(() => {
    return categories.reduce<Record<Category, typeof menuItems>>(
      (acc, cat) => {
        acc[cat] = filtered.filter((i) => i.category === cat);
        return acc;
      },
      { tapas: [], principales: [], postres: [], vinos: [] }
    );
  }, [filtered]);

  return (
    <main className="min-h-screen pt-16">
      {/* Header */}
      <section className="relative py-24 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-carbon-light" />
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=40&auto=format&fit=crop')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-carbon/40 to-carbon-light" />
        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <p className="text-terra text-[11px] uppercase tracking-[0.4em] mb-4">
            Temporada 2025
          </p>
          <h1 className="font-serif text-5xl md:text-6xl text-cream mb-6">
            Nuestra Carta
          </h1>
          <p className="text-cream/50 max-w-lg mx-auto text-sm leading-relaxed">
            Producto de mercado, cocina honesta. Los platos varían según la
            temporada y lo que ofrece el productor cada semana.
          </p>
        </div>
      </section>

      {/* Filtros */}
      <section className="sticky top-16 z-30 bg-carbon/95 backdrop-blur-md border-b border-cream/10 px-6 py-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap gap-2 justify-center md:justify-start items-center">
            <span className="text-[10px] uppercase tracking-[0.2em] text-cream/30 mr-2 hidden md:block">
              Filtrar:
            </span>
            {filters.map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`px-4 py-2 text-[11px] uppercase tracking-[0.15em] border transition-all duration-200 ${
                  filter === f.key
                    ? "border-terra bg-terra text-cream"
                    : "border-cream/20 text-cream/50 hover:border-cream/40 hover:text-cream"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Leyenda */}
      <div className="max-w-6xl mx-auto px-6 pt-6 flex gap-4">
        {(Object.entries(tagLabels) as [Tag, string][]).map(([tag, label]) => (
          <span
            key={tag}
            className={`text-[10px] uppercase tracking-widest border px-2 py-1 ${tagColors[tag]}`}
          >
            {label} ·{" "}
            {tag === "vg" ? "Vegetariano" : "Sin gluten"}
          </span>
        ))}
      </div>

      {/* Categorías */}
      <div className="max-w-6xl mx-auto px-6 py-12 space-y-16">
        {categories.map((cat) => {
          const items = byCategory[cat];
          if (items.length === 0) return null;

          return (
            <section key={cat}>
              {/* Category header */}
              <div className="flex items-center gap-6 mb-8">
                <h2 className="font-serif text-3xl md:text-4xl text-cream">
                  {categoryLabels[cat]}
                </h2>
                <div className="flex-1 h-px bg-cream/10" />
              </div>

              {/* Items grid */}
              {cat === "vinos" ? (
                <div className="grid md:grid-cols-2 gap-px bg-cream/5">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="bg-carbon p-6 hover:bg-carbon-light transition-colors duration-200"
                    >
                      <div className="flex justify-between items-start gap-4 mb-2">
                        <h3 className="font-serif text-lg text-cream leading-tight">
                          {item.name}
                        </h3>
                        <div className="text-right shrink-0">
                          {item.wine && (
                            <>
                              <p className="text-terra text-sm font-medium">
                                {item.wine.glass} copa
                              </p>
                              <p className="text-cream/30 text-xs">
                                {item.wine.bottle} btl
                              </p>
                            </>
                          )}
                        </div>
                      </div>
                      {item.wine && (
                        <p className="text-[10px] uppercase tracking-[0.2em] text-terra/60 mb-2">
                          {item.wine.type} · {item.wine.origin}
                        </p>
                      )}
                      <p className="text-cream/40 text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-0">
                  {items.map((item, idx) => (
                    <div
                      key={item.id}
                      className={`flex justify-between items-start gap-6 py-6 ${
                        idx < items.length - 1
                          ? "border-b border-cream/8"
                          : ""
                      } group hover:bg-carbon-light/50 px-4 -mx-4 transition-colors duration-200`}
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center flex-wrap gap-2 mb-1">
                          <h3 className="font-serif text-lg text-cream group-hover:text-terra transition-colors">
                            {item.name}
                          </h3>
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className={`text-[9px] uppercase tracking-widest border px-1.5 py-0.5 ${tagColors[tag]}`}
                            >
                              {tagLabels[tag]}
                            </span>
                          ))}
                        </div>
                        <p className="text-cream/40 text-sm leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                      <div className="shrink-0 pt-1">
                        <span className="text-terra font-medium text-base">
                          {item.price}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          );
        })}

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-cream/30 font-serif text-2xl mb-3">
              Sin resultados
            </p>
            <p className="text-cream/20 text-sm">
              No hay platos que coincidan con este filtro.
            </p>
            <button
              onClick={() => setFilter("all")}
              className="mt-6 text-terra text-xs uppercase tracking-widest border-b border-terra/40 pb-0.5 hover:border-terra"
            >
              Ver carta completa
            </button>
          </div>
        )}
      </div>

      {/* Alérgenos */}
      <section className="bg-carbon-light border-t border-cream/10 py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-cream/30 text-xs leading-relaxed text-center max-w-2xl mx-auto">
            <strong className="text-cream/50">Información de alérgenos:</strong>{" "}
            Todos nuestros platos pueden contener trazas de gluten, frutos secos,
            lácteos, huevo y marisco. VG = vegetariano · SG = sin gluten. Si
            tienes alguna alergia o intolerancia grave, comunícalo al personal
            antes de pedir.
          </p>
        </div>
      </section>
    </main>
  );
}
