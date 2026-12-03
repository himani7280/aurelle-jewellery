"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  AURELLE_FONTS,
  GOLD_DIAMOND_DATA,
  CONTACT_DATA,
  getImageSrc,
} from "@/data/data";

export default function CraftsmanshipSection() {
  const [activeSide, setActiveSide] = useState<"diamonds" | "gold">(
    GOLD_DIAMOND_DATA.cards[0]?.id ?? "diamonds"
  );

  const scrollToContact = () => {
    document
      .getElementById(CONTACT_DATA.sectionId)
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id={GOLD_DIAMOND_DATA.sectionId}
      className="relative w-full scroll-mt-[74px] sm:scroll-mt-[84px] xl:scroll-mt-[88px] bg-[#0B0909] border-t border-[#2E4540] overflow-hidden"
    >
      {/* Split craftsmanship showcase */}
      <div className="w-full max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[#2E4540]/75">
        {GOLD_DIAMOND_DATA.cards.map((card, idx) => (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.7,
              delay: idx * 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            onMouseEnter={() => setActiveSide(card.id)}
            onClick={scrollToContact}
            className="group relative min-w-0 min-h-[260px] sm:min-h-[340px] md:min-h-[380px] lg:min-h-[430px] xl:min-h-[470px] overflow-hidden bg-[#0B0909] cursor-pointer"
          >
            {activeSide === card.id && (
              <motion.div
                layoutId="craftsmanship-active-accent"
                transition={{ type: "spring", stiffness: 360, damping: 32 }}
                className="absolute inset-x-0 top-0 h-[2px] bg-[#E5C573] z-20 pointer-events-none"
                aria-hidden="true"
              />
            )}

            <img
              src={getImageSrc(card.image)}
              alt={card.alt}
              className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
            />

            <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0B0909] via-[#0B0909]/60 to-transparent pointer-events-none" />

            <div className="absolute bottom-3 sm:bottom-5 lg:bottom-6 left-4 xl:left-6 z-10">
              <p className="text-sm uppercase tracking-[0.16em] text-[#E5C573]">
                {card.eyebrow}
              </p>
              <h2
                className={`mt-1 sm:mt-2 ${AURELLE_FONTS.classes.heading} text-[1.75rem] sm:text-[2.25rem] lg:text-[2.65rem] xl:text-[2.75rem] font-normal uppercase tracking-[0.06em] text-[#FFFFFF] leading-none`}
              >
                {card.title}
              </h2>
              <a
                href={card.ctaHref}
                onClick={(e) => {
                  e.stopPropagation();
                }}
                className="mt-2 sm:mt-3.5 inline-flex items-center gap-2 text-sm uppercase tracking-[0.12em] text-[#E5C573] group-hover:text-[#FFFFFF] transition-colors"
              >
                <span>{card.ctaLabel}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
