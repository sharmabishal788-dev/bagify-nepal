"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Droplets, PackageCheck, Truck } from "lucide-react";
import ArchMark from "./ArchMark";

const values = [
  {
    icon: ShieldCheck,
    title: "Durable & Strong",
    body: "Premium fabrics, reinforced stitching and hardware built to outlast the daily grind.",
  },
  {
    icon: Droplets,
    title: "Water Resistant",
    body: "Weatherproof shells keep your laptop, books and essentials dry on any commute.",
  },
  {
    icon: PackageCheck,
    title: "Smart Storage",
    body: "Multiple compartments and pockets, thought through for how you actually pack.",
  },
  {
    icon: Truck,
    title: "Fast Nepal Delivery",
    body: "Order on WhatsApp and we'll get your bag to your doorstep, anywhere in Nepal.",
  },
];

export default function WhyBagify() {
  return (
    <section id="why" className="py-24 md:py-32 bg-ink text-paper relative overflow-hidden">
      <div className="pointer-events-none absolute -bottom-32 left-1/2 -translate-x-1/2 w-[600px] h-[600px] opacity-[0.06]">
        <svg viewBox="0 0 200 200" fill="none">
          <path d="M10 200 C10 90, 60 10, 100 10 C140 10, 190 90, 190 200" stroke="#C9A227" strokeWidth="14" />
        </svg>
      </div>

      <div className="container-x relative">
        <div className="max-w-xl mb-16">
          <p className="font-body text-xs uppercase tracking-widest2 text-gold-light mb-3">
            Why Bagify Nepal
          </p>
          <h2 className="font-display text-4xl md:text-5xl uppercase leading-none">
            Built To Be Lived In
          </h2>
          <ArchMark animate={false} className="mt-5" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {values.map((v, i) => {
            const Icon = v.icon;
            return (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <div className="w-12 h-12 rounded-full border border-gold/40 flex items-center justify-center mb-5">
                  <Icon size={20} className="text-gold-light" />
                </div>
                <h3 className="font-display text-lg uppercase mb-2">{v.title}</h3>
                <p className="font-body text-sm text-paper/60 leading-relaxed">{v.body}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
