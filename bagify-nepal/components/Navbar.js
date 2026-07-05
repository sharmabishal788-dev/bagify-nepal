"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";

const links = [
  { label: "Shop", href: "#shop" },
  { label: "Why Bagify", href: "#why" },
  { label: "Contact", href: "#footer" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { totalCount, setIsOpen: setCartOpen } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-paper/90 backdrop-blur-md shadow-[0_1px_0_0_#E4E2DC]"
          : "bg-transparent"
      }`}
    >
      <div className="container-x flex items-center justify-between h-20">
        <a href="#top" className="flex items-center gap-3">
          <Image
            src="/images/logo.png"
            alt="Bagify Nepal"
            width={40}
            height={40}
            className="h-9 w-9 object-contain"
            priority
          />
          <span className="font-display text-lg tracking-widest2 text-ink">
            BAGIFY <span className="text-gold">NEPAL</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-body text-sm uppercase tracking-wideish text-ink/80 hover:text-gold transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#shop"
            className="font-body text-sm uppercase tracking-wideish bg-ink text-paper px-6 py-2.5 rounded-full hover:bg-gold hover:text-ink transition-colors duration-300"
          >
            Shop Now
          </a>
          <button
            onClick={() => setCartOpen(true)}
            aria-label="Open cart"
            className="relative text-ink hover:text-gold-dark transition-colors"
          >
            <ShoppingBag size={22} />
            {totalCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-gold text-ink text-[10px] font-body w-5 h-5 rounded-full flex items-center justify-center">
                {totalCount}
              </span>
            )}
          </button>
        </nav>

        <div className="flex items-center gap-4 md:hidden">
          <button
            onClick={() => setCartOpen(true)}
            aria-label="Open cart"
            className="relative text-ink"
          >
            <ShoppingBag size={24} />
            {totalCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-gold text-ink text-[10px] font-body w-5 h-5 rounded-full flex items-center justify-center">
                {totalCount}
              </span>
            )}
          </button>
          <button
            className="text-ink"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden overflow-hidden bg-paper border-t border-hairline"
          >
            <div className="container-x flex flex-col py-6 gap-5">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="font-body text-base uppercase tracking-wideish text-ink"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#shop"
                onClick={() => setOpen(false)}
                className="font-body text-sm uppercase tracking-wideish bg-ink text-paper px-6 py-3 rounded-full text-center"
              >
                Shop Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
