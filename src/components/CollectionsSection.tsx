"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  AURELLE_FONTS,
  COLLECTIONS_DATA,
  CONTACT_DATA,
  getImageSrc,
} from "@/data/data";

export default function CollectionsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleContactRedirect = (
    e: React.MouseEvent<HTMLAnchorElement>,
    idx: number
  ) => {
    e.preventDefault();
    setActiveIndex(idx);
    document
      .getElementById(CONTACT_DATA.sectionId)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", `#${CONTACT_DATA.sectionId}`);
  };

  return (
    <section
      id={COLLECTIONS_DATA.sectionId}
      className="relative w-full scroll-mt-[74px] sm:scroll-mt-[84px] xl:scroll-mt-[88px] bg-[#2E4540] overflow-hidden"
    >
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-[1600px] mx-auto px-4 xl:px-6 pt-8 sm:pt-10 pb-2 sm:pb-3"
      >
        <div className="flex flex-col items-center text-center">
          <p className="mb-2 text-sm uppercase tracking-[0.18em] text-[#E5C573] font-medium">
            {COLLECTIONS_DATA.eyebrow}
          </p>
          <h2
            className={`${AURELLE_FONTS.classes.heading} text-[1.75rem] sm:text-[2.25rem] lg:text-[2.65rem] xl:text-[2.75rem] font-normal uppercase tracking-[0.12em] text-[#FFFFFF] leading-tight`}
          >
            {COLLECTIONS_DATA.title}
          </h2>
          <div
            className="mt-2.5 flex flex-col items-center gap-1"
            aria-hidden="true"
          >
            <span className="w-16 h-[1.5px] bg-[#E5C573]" />
            <span className="w-8 h-px bg-[#0B0909]/45" />
          </div>
        </div>
      </motion.div>

      {/* Collection cards */}
      <div className="w-full max-w-[1600px] mx-auto px-4 xl:px-6 py-4 sm:py-6 pb-8 sm:pb-14 lg:pb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 items-start gap-5 lg:gap-6">
          {COLLECTIONS_DATA.items.map((col, idx) => {
            const isActive = idx === activeIndex;
            const isCenterCard = idx === 1;

            return (
              <motion.article
                key={col.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.09,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onMouseEnter={() => setActiveIndex(idx)}
                className={`group relative min-w-0 aspect-[4/3.8] sm:aspect-[4/4.2] lg:aspect-[4/4.4] overflow-hidden bg-[#0B0909] border transition-all duration-500 cursor-pointer ${
                  isCenterCard ? "md:mt-8 lg:mt-10" : ""
                } ${
                  isActive
                    ? "border-[#E5C573] shadow-[0_24px_55px_rgba(11,9,9,0.55)]"
                    : "border-[#C9A253]/40 hover:border-[#E5C573] shadow-[0_14px_34px_rgba(11,9,9,0.4)]"
                }`}
              >
                <a
                  href={`#${CONTACT_DATA.sectionId}`}
                  onClick={(e) => handleContactRedirect(e, idx)}
                  aria-label={`Contact us about ${col.title}`}
                  className="absolute inset-0 block"
                >
                  <img
                    src={getImageSrc(col.image)}
                    alt={col.alt}
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
                  />

                  <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0B0909]/95 via-[#0B0909]/45 to-transparent pointer-events-none" />

                  {isActive && (
                    <motion.div
                      layoutId="collection-active-top-bar"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute inset-x-0 top-0 h-[2px] bg-[#E5C573] z-20 pointer-events-none"
                      aria-hidden="true"
                    />
                  )}

                  <div className="absolute bottom-6 left-6 sm:bottom-7 sm:left-7 z-10 pointer-events-none">
                    <h3
                      className={`${AURELLE_FONTS.classes.heading} text-xl sm:text-[1.45rem] xl:text-[1.65rem] font-normal uppercase tracking-[0.06em] text-[#FFFFFF] group-hover:text-[#E5C573] transition-colors`}
                    >
                      {col.title}
                    </h3>
                    {isActive && (
                      <motion.div
                        layoutId="collection-active-underline"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="mt-2 h-[1.5px] w-14 bg-[#E5C573]"
                      />
                    )}
                  </div>
                </a>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
