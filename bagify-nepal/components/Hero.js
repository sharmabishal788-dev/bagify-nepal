"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import ArchMark from "./ArchMark";
import { resolveImage } from "../sanity/lib/image";

const DEFAULT_SUBHEADING =
  "Premium backpacks and side bags engineered for city life, campus days and every everyday adventure — built tough, priced fair, made for Nepal.";

export default function Hero({ banner, productCount = 9 }) {
  const heading = banner?.heading || "Carry Your Ambition";
  const [firstWord, ...restWords] = heading.split(" ");
  const restOfHeading = restWords.join(" ");

  const subheading = banner?.subheading || DEFAULT_SUBHEADING;
  const ctaText = banner?.ctaText || "Shop The Collection";
  const ctaLink = banner?.ctaLink || "#shop";
  const heroImageUrl = banner?.image
    ? resolveImage(banner.image, 1000, 1250)
    : "/images/urban-ranger.png";

  return (
    <section id="top" className="relative pt-40 pb-24 md:pt-48 md:pb-32 overflow-hidden">
      {/* faint oversized arch watermark, echoing the logo mark */}
      <div className="pointer-events-none absolute -top-24 right-[-10%] w-[520px] h-[520px] opacity-[0.05] hidden lg:block">
        <svg viewBox="0 0 200 200" fill="none">
          <path
            d="M10 200 C10 90, 60 10, 100 10 C140 10, 190 90, 190 200"
            stroke="#0B0B0C"
            strokeWidth="14"
          />
        </svg>
      </div>

      <div className="container-x grid md:grid-cols-2 gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div className="flex items-center gap-4 mb-6">
            <Image
              src="/images/logo.png"
              alt="Bagify Nepal logo"
              width={56}
              height={56}
              className="h-12 w-12 object-contain"
              priority
            />
            <span className="font-body text-xs uppercase tracking-widest2 text-stone">
              Bagify Nepal &mdash; Est. Kathmandu
            </span>
          </div>

          <h1 className="font-display text-[13vw] leading-[0.92] md:text-[4.6rem] text-ink uppercase">
            {firstWord}
            {restOfHeading && (
              <>
                <br />
                {restOfHeading}
              </>
            )}
          </h1>

          <Image
            src="/images/logo.png"
            alt="Bagify Nepal logo"
            width={140}
            height={140}
            className="h-24 w-24 md:h-28 md:w-28 object-contain mt-6"
          />

          <ArchMark className="my-6" />

          <p className="font-body text-base md:text-lg text-stone max-w-md mb-9">
            {subheading}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={ctaLink}
              className="font-body text-sm uppercase tracking-wideish bg-ink text-paper px-8 py-4 rounded-full hover:bg-gold hover:text-ink transition-colors duration-300"
            >
              {ctaText}
            </a>
            <a
              href="https://wa.me/9779708553492"
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-sm uppercase tracking-wideish text-ink px-8 py-4 rounded-full border border-ink/20 hover:border-gold hover:text-gold transition-colors duration-300"
            >
              Order on WhatsApp
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
          className="relative"
        >
          <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden bg-white shadow-cardHover">
            <Image
              src={heroImageUrl}
              alt="Bagify Nepal signature backpack"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="absolute -bottom-6 -left-6 bg-ink text-paper rounded-2xl px-6 py-4 shadow-gold hidden sm:block">
            <p className="font-display text-2xl leading-none">{productCount}</p>
            <p className="font-body text-[11px] uppercase tracking-wideish text-gold-light mt-1">
              Signature Bags
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
