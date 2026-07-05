"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";

const WHATSAPP_NUMBER = "9779708553492";

export default function CartDrawer() {
  const {
    items,
    isOpen,
    setIsOpen,
    updateQty,
    removeFromCart,
    totalCount,
    totalPrice,
  } = useCart();

  const checkoutMessage = () => {
    const lines = items.map(
      (i) =>
        `${i.name} x${i.qty} — Rs ${(i.price * i.qty).toLocaleString("en-IN")}`
    );
    const text = `Hi Bagify Nepal! I'd like to order:\n${lines.join(
      "\n"
    )}\n\nTotal: Rs ${totalPrice.toLocaleString("en-IN")}`;
    return encodeURIComponent(text);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-ink/60 backdrop-blur-sm z-[70]"
            onClick={() => setIsOpen(false)}
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-paper z-[80] shadow-cardHover flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-hairline">
              <h3 className="font-display text-xl uppercase text-ink">
                Your Cart ({totalCount})
              </h3>
              <button
                onClick={() => setIsOpen(false)}
                aria-label="Close cart"
                className="p-2 hover:text-gold-dark transition-colors"
              >
                <X size={22} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center gap-3 text-stone">
                  <ShoppingBag size={40} className="text-stone/40" />
                  <p className="font-body text-sm">Your cart is empty.</p>
                </div>
              ) : (
                <ul className="space-y-5">
                  {items.map((item) => (
                    <li key={item.id} className="flex gap-4">
                      <div className="relative w-20 h-24 rounded-xl overflow-hidden bg-white shrink-0">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 flex flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <p className="font-display text-sm uppercase text-ink leading-tight">
                            {item.name}
                          </p>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            aria-label={`Remove ${item.name}`}
                            className="text-stone hover:text-gold-dark transition-colors"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                        <p className="font-body text-xs text-gold-dark mt-1">
                          Rs {item.price.toLocaleString("en-IN")}
                        </p>
                        <div className="mt-auto flex items-center gap-3">
                          <button
                            onClick={() => updateQty(item.id, item.qty - 1)}
                            aria-label={`Decrease ${item.name} quantity`}
                            className="w-7 h-7 rounded-full border border-hairline flex items-center justify-center hover:border-gold transition-colors"
                          >
                            <Minus size={13} />
                          </button>
                          <span className="font-body text-sm w-4 text-center">
                            {item.qty}
                          </span>
                          <button
                            onClick={() => updateQty(item.id, item.qty + 1)}
                            aria-label={`Increase ${item.name} quantity`}
                            className="w-7 h-7 rounded-full border border-hairline flex items-center justify-center hover:border-gold transition-colors"
                          >
                            <Plus size={13} />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-hairline px-6 py-5">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-body text-sm text-stone">Subtotal</span>
                  <span className="font-display text-xl text-ink">
                    Rs {totalPrice.toLocaleString("en-IN")}
                  </span>
                </div>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${checkoutMessage()}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center font-body text-sm uppercase tracking-wideish bg-[#25D366] text-white px-6 py-3.5 rounded-full hover:opacity-90 transition-opacity"
                >
                  Checkout on WhatsApp
                </a>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
