"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, ShoppingBag, Check } from "lucide-react";
import { resolveImage } from "../sanity/lib/image";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product, onOpen, index }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const imageUrl = resolveImage(product.image, 800, 1000);
  const soldOut = product.stock === 0;

  const handleAdd = (e) => {
    e.stopPropagation();
    if (soldOut) return;
    addToCart({
      id: product._id,
      name: product.name,
      price: product.price,
      image: imageUrl,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08, ease: "easeOut" }}
      className="group"
    >
      <button
        onClick={() => onOpen(product)}
        className="w-full text-left"
        aria-label={`View ${product.name} details`}
      >
        <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-white shadow-card group-hover:shadow-cardHover transition-shadow duration-500">
          <Image
            src={imageUrl}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
            sizes="(max-width: 768px) 90vw, (max-width: 1200px) 45vw, 30vw"
          />

          <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/10 transition-colors duration-500" />

          {product.category && (
            <span className="absolute top-4 left-4 font-body text-[11px] uppercase tracking-wideish bg-paper/95 text-ink px-3 py-1.5 rounded-full">
              {product.category}
            </span>
          )}

          {soldOut && (
            <span className="absolute top-4 right-4 font-body text-[11px] uppercase tracking-wideish bg-ink/90 text-paper px-3 py-1.5 rounded-full">
              Sold Out
            </span>
          )}

          <span className="absolute bottom-4 right-4 flex items-center gap-2 font-body text-[11px] uppercase tracking-wideish bg-ink text-paper px-3 py-2 rounded-full opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
            <Eye size={13} /> Quick View
          </span>
        </div>

        <div className="mt-4 flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-lg uppercase text-ink leading-tight">
              {product.name}
            </h3>
            {product.tagline && (
              <p className="font-body text-xs text-stone mt-1 line-clamp-1">
                {product.tagline}
              </p>
            )}
          </div>
          <p className="font-body text-base text-gold-dark whitespace-nowrap shrink-0">
            Rs {product.price.toLocaleString("en-IN")}
          </p>
        </div>
      </button>

      <button
        onClick={handleAdd}
        disabled={soldOut}
        className="mt-3 w-full flex items-center justify-center gap-2 font-body text-xs uppercase tracking-wideish border border-ink/15 rounded-full py-2.5 hover:border-gold hover:text-gold-dark transition-colors disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-ink/15 disabled:hover:text-ink"
      >
        <AnimatePresence mode="wait" initial={false}>
          {added ? (
            <motion.span
              key="added"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.15 }}
              className="flex items-center gap-2 text-gold-dark"
            >
              <Check size={14} /> Added
            </motion.span>
          ) : (
            <motion.span
              key="add"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.15 }}
              className="flex items-center gap-2"
            >
              <ShoppingBag size={14} /> {soldOut ? "Sold Out" : "Add to Cart"}
            </motion.span>
          )}
        </AnimatePresence>
      </button>
    </motion.article>
  );
}
