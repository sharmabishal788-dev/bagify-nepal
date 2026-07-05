"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import ArchMark from "./ArchMark";

export default function Testimonials({ testimonials = [] }) {
  if (!testimonials.length) return null;

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-paper">
      <div className="container-x">
        <div className="max-w-xl mb-16">
          <p className="font-body text-xs uppercase tracking-widest2 text-gold-dark mb-3">
            Testimonials
          </p>
          <h2 className="font-display text-4xl md:text-5xl uppercase text-ink leading-none">
            Loved Across Nepal
          </h2>
          <ArchMark animate={false} className="mt-5" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t._id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-white rounded-2xl p-7 shadow-card"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    size={15}
                    className={
                      idx < (t.rating || 5)
                        ? "fill-gold text-gold"
                        : "text-hairline"
                    }
                  />
                ))}
              </div>
              <p className="font-body text-sm text-stone leading-relaxed mb-5">
                &ldquo;{t.message}&rdquo;
              </p>
              <p className="font-display text-sm uppercase text-ink">{t.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
