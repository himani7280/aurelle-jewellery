"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { AURELLE_FONTS, BRIDAL_DATA, getImageSrc } from "@/data/data";

export default function BridalSection() {
  const [zoomState, setZoomState] = useState<{
    active: boolean;
    nx: number;
    ny: number;
  }>({ active: false, nx: 0.5, ny: 0.5 });

  const zoomScale = BRIDAL_DATA.zoomScale;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const ny = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    setZoomState({ active: true, nx, ny });
  };

  const handleMouseLeave = () => {
    setZoomState({ active: false, nx: 0.5, ny: 0.5 });
  };

  const panX = zoomState.active
    ? `${(0.5 - zoomState.nx) * (zoomScale - 1) * 100}%`
    : "0%";
  const panY = zoomState.active
    ? `${(0.5 - zoomState.ny) * (zoomScale - 1) * 100}%`
    : "0%";

  return (
    <section
      id={BRIDAL_DATA.sectionId}
      className="relative w-full scroll-mt-[74px] sm:scroll-mt-[84px] xl:scroll-mt-[88px] bg-[#0B0909] border-t border-[#2E4540] overflow-hidden"
    >
      <div className="w-full max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 min-h-[340px] sm:min-h-[400px] md:min-h-[440px] lg:min-h-[480px] xl:min-h-[520px]">
        {/* Bridal zoom visual */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative min-w-0 lg:col-span-8 min-h-[240px] sm:min-h-[320px] lg:min-h-full overflow-hidden bg-[#0B0909] cursor-zoom-in"
        >
          <motion.img
            src={getImageSrc(BRIDAL_DATA.image)}
            alt={BRIDAL_DATA.imageAlt}
            initial={false}
            animate={{
              scale: zoomState.active ? zoomScale : 1,
              x: panX,
              y: panY,
            }}
            transition={
              zoomState.active
                ? { duration: 0.14, ease: "easeOut" }
                : { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
            }
            className="absolute inset-0 w-full h-full object-cover object-center origin-center will-change-transform"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0909]/20 via-transparent to-[#0B0909]/40 pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0B0909]/55 to-transparent pointer-events-none" />
        </motion.div>

        {/* Bridal info panel */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="relative min-w-0 lg:col-span-4 bg-[#0B0909] border-t lg:border-t-0 lg:border-l border-[#C9A253]/40 px-4 xl:px-6 py-7 sm:py-10 lg:py-12 flex flex-col items-center justify-center text-center"
        >
          <h2
            className={`${AURELLE_FONTS.classes.heading} text-[1.75rem] sm:text-[2.25rem] lg:text-[2.65rem] xl:text-[2.75rem] font-normal uppercase tracking-[0.1em] text-[#FFFFFF] leading-none`}
          >
            {BRIDAL_DATA.title}
          </h2>

          <span
            className="w-12 h-[1.5px] bg-[#C9A253] my-4 sm:my-5"
            aria-hidden="true"
          />

          <p
            className={`${AURELLE_FONTS.classes.accent} italic text-lg sm:text-[1.25rem] tracking-[0.03em] text-[#D7E6E2]`}
          >
            {BRIDAL_DATA.tagline}
          </p>

          <a
            href={BRIDAL_DATA.cta.href}
            className="group mt-7 sm:mt-8 inline-flex items-center gap-3 px-6 py-3 border border-[#C9A253]/80 bg-[#2E4540] hover:bg-[#C9A253] text-[#E5C573] hover:text-[#0B0909] text-sm font-semibold uppercase tracking-[0.14em] transition-all duration-300 cursor-pointer"
          >
            <span>{BRIDAL_DATA.cta.label}</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
