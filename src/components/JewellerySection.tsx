"use client";

import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  AURELLE_FONTS,
  CONTACT_DATA,
  JEWELLERY_DATA,
  getImageSrc,
} from "@/data/data";

export default function JewellerySection() {
  const [activePanel, setActivePanel] = useState<string | null>(null);
  const lastPointerTypeRef = useRef<string>("mouse");

  return (
    <section
      id={JEWELLERY_DATA.sectionId}
      className="w-full scroll-mt-[74px] sm:scroll-mt-[84px] xl:scroll-mt-[88px] bg-[#2E4540] border-t border-[#C9A253]/40 overflow-hidden"
    >
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-[1600px] mx-auto pt-8 sm:pt-11 pb-6 sm:pb-8 px-6 text-center flex flex-col items-center"
      >
        <p className="mb-2.5 text-sm uppercase tracking-[0.18em] text-[#E5C573] font-medium">
          {JEWELLERY_DATA.eyebrow}
        </p>
        <h2
          className={`${AURELLE_FONTS.classes.heading} text-[1.75rem] sm:text-[2.25rem] lg:text-[2.65rem] xl:text-[2.75rem] font-normal uppercase tracking-[0.12em] text-[#FFFFFF] leading-tight`}
        >
          {JEWELLERY_DATA.title}
        </h2>
        <div
          className="mt-3.5 flex flex-col items-center gap-1.5"
          aria-hidden="true"
        >
          <span className="w-20 h-[1.5px] bg-[#E5C573]" />
          <span className="w-10 h-px bg-[#0B0909]/45" />
        </div>
      </motion.div>

      {/* Category gallery */}
      <div className="w-full max-w-[1600px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#C9A253]/25 border-t border-[#C9A253]/30">
        {JEWELLERY_DATA.panels.map((panel, idx) => {
          const isRevealed = activePanel === panel.id;
          return (
            <motion.div
              key={panel.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") {
                  setActivePanel(panel.id);
                }
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === "mouse") {
                  setActivePanel((prev) => (prev === panel.id ? null : prev));
                }
              }}
              onPointerDown={(e) => {
                lastPointerTypeRef.current = e.pointerType;
              }}
              onClick={() => {
                const canHover = window.matchMedia(
                  "(hover: hover) and (pointer: fine)"
                ).matches;
                if (!canHover || lastPointerTypeRef.current !== "mouse") {
                  setActivePanel((prev) =>
                    prev === panel.id ? null : panel.id
                  );
                }
              }}
              className="relative min-w-0 h-[250px] sm:h-[310px] md:h-[350px] lg:h-[390px] xl:h-[430px] overflow-hidden bg-[#0B0909] cursor-pointer select-none"
            >
              <img
                src={getImageSrc(panel.image)}
                alt={panel.alt}
                className={`w-full h-full object-cover object-center transition-transform duration-700 ease-out ${
                  isRevealed
                    ? "-translate-y-6 scale-105"
                    : "translate-y-0 scale-100"
                }`}
              />

              <img
                src={getImageSrc(panel.hoverImage)}
                alt={panel.hoverAlt}
                className={`absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isRevealed ? "translate-y-0" : "translate-y-full"
                }`}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0909]/92 via-[#0B0909]/22 to-transparent pointer-events-none z-10" />

              <div className="absolute bottom-2.5 sm:bottom-3.5 left-4 right-4 xl:left-6 xl:right-6 z-20">
                <div className="flex items-center gap-3">
                  <h3
                    className={`${AURELLE_FONTS.classes.heading} text-2xl sm:text-[1.8rem] font-normal tracking-[0.02em] transition-colors duration-300 ${
                      isRevealed ? "text-[#E5C573]" : "text-[#FFFFFF]"
                    }`}
                  >
                    {panel.title}
                  </h3>
                  <a
                    href={`#${CONTACT_DATA.sectionId}`}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      document
                        .getElementById(CONTACT_DATA.sectionId)
                        ?.scrollIntoView({
                          behavior: "smooth",
                          block: "start",
                        });
                      window.history.replaceState(
                        null,
                        "",
                        `#${CONTACT_DATA.sectionId}`
                      );
                    }}
                    aria-label={`Contact us about ${panel.title}`}
                    className={`w-8 h-8 sm:w-9 sm:h-9 shrink-0 rounded-full border flex items-center justify-center transition-all duration-300 cursor-pointer ${
                      isRevealed
                        ? "border-[#E5C573] bg-[#C9A253] text-[#0B0909] hover:bg-[#E5C573] translate-x-0.5"
                        : "border-[#C9A253]/70 bg-[#0B0909]/45 text-[#E5C573] hover:bg-[#C9A253] hover:border-[#C9A253] hover:text-[#0B0909]"
                    }`}
                  >
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
                {isRevealed ? (
                  <motion.div
                    layoutId="jewellery-active-bar"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="mt-1 h-[1.5px] w-14 bg-[#E5C573]"
                  />
                ) : (
                  <div className="mt-1 h-[1.5px] w-0 bg-[#E5C573]" />
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
