"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, Check, ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";
import { resolveImage } from "../sanity/lib/image";
import { useCart } from "../context/CartContext";

const WHATSAPP_NUMBER = "9779708553492";

export default function ProductModal({ product, onClose }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    if (product) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [product, onClose]);

  if (!product) return null;

  const imageUrl = resolveImage(product.image, 1000, 1250);
  const soldOut = product.stock === 0;

  const message = encodeURIComponent(
    `Hi Bagify Nepal! I'd like to order the ${product.name} (Rs ${product.price}). Is it in stock?`
  );

  const handleAdd = () => {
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
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${product.name} details`}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-ink/60 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="relative bg-paper rounded-3xl w-full max-w-3xl max-h-[90vh] overflow-y-auto grid md:grid-cols-2 shadow-cardHover"
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute top-4 right-4 z-10 bg-paper/90 rounded-full p-2 hover:bg-gold hover:text-ink transition-colors"
            >
              <X size={20} />
            </button>

            <div className="relative aspect-[4/5] md:aspect-auto md:h-full bg-white">
              <Image
                src={imageUrl}
                alt={product.name}
                fill
                className="object-cover"
              />
            </div>

            <div className="p-7 md:p-9 flex flex-col">
              {product.category && (
                <span className="font-body text-[11px] uppercase tracking-wideish text-gold-dark mb-2">
                  {product.category}
                </span>
              )}
              <h3 className="font-display text-3xl uppercase text-ink leading-tight">
                {product.name}
              </h3>
              {product.tagline && (
                <p className="font-body text-sm text-stone italic mt-1 mb-4">
                  {product.tagline}
                </p>
              )}

              <p className="font-display text-2xl text-ink mb-5">
                Rs {product.price.toLocaleString("en-IN")}
              </p>

              {product.description && (
                <p className="font-body text-sm text-stone leading-relaxed mb-6">
                  {product.description}
                </p>
              )}

              {product.features?.length > 0 && (
                <ul className="space-y-2 mb-6">
                  {product.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 font-body text-sm text-ink/80">
                      <Check size={15} className="text-gold-dark shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              )}

              {typeof product.stock === "number" && (
                <p className="font-body text-xs text-stone mb-6">
                  {product.stock > 0 ? `${product.stock} in stock` : "Currently sold out"}
                </p>
              )}

              <div className="mt-auto flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleAdd}
                  disabled={soldOut}
                  className="flex-1 flex items-center justify-center gap-2 font-body text-sm uppercase tracking-wideish bg-ink text-paper px-6 py-3.5 rounded-full hover:bg-gold hover:text-ink transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {added ? (
                    <>
                      <Check size={16} /> Added to Cart
                    </>
                  ) : (
                    <>
                      <ShoppingBag size={16} /> {soldOut ? "Sold Out" : "Add to Cart"}
                    </>
                  )}
                </button>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center font-body text-sm uppercase tracking-wideish bg-[#25D366] text-white px-6 py-3.5 rounded-full hover:opacity-90 transition-opacity"
                >
                  Order on WhatsApp
                </a>
              </div>
              <button
                onClick={onClose}
                className="mt-3 font-body text-sm uppercase tracking-wideish text-ink px-6 py-3 rounded-full border border-hairline hover:border-gold hover:text-gold-dark transition-colors"
              >
                Keep Browsing
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
