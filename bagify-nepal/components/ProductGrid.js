"use client";

import { useMemo, useState } from "react";
import ProductCard from "./ProductCard";
import ProductModal from "./ProductModal";
import ArchMark from "./ArchMark";

export default function ProductGrid({ products = [], categories = [] }) {
  const categoryNames = useMemo(
    () => ["All", ...categories.map((c) => c.title)],
    [categories]
  );
  const [active, setActive] = useState("All");
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(
    () =>
      active === "All"
        ? products
        : products.filter((p) => p.category === active),
    [active, products]
  );

  return (
    <section id="shop" className="py-24 md:py-32 bg-paper">
      <div className="container-x">
        <div className="max-w-xl mb-4">
          <p className="font-body text-xs uppercase tracking-widest2 text-gold-dark mb-3">
            The Collection
          </p>
          <h2 className="font-display text-4xl md:text-5xl uppercase text-ink leading-none">
            All Bags. One Standard.
          </h2>
          <ArchMark animate={false} className="mt-5" />
        </div>

        <div className="flex flex-wrap gap-3 mt-10 mb-12">
          {categoryNames.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`font-body text-xs uppercase tracking-wideish px-5 py-2.5 rounded-full border transition-colors duration-300 ${
                active === c
                  ? "bg-ink text-paper border-ink"
                  : "bg-transparent text-ink/70 border-hairline hover:border-gold hover:text-gold-dark"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <p className="font-body text-sm text-stone text-center py-16">
            No products found. Add some in the Sanity Studio at{" "}
            <a href="/studio" className="text-gold-dark underline">
              /studio
            </a>
            .
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
            {filtered.map((product, i) => (
              <ProductCard
                key={product._id}
                product={product}
                index={i}
                onOpen={setSelected}
              />
            ))}
          </div>
        )}
      </div>

      <ProductModal product={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
