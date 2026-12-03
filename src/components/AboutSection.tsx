"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  ABOUT_DATA,
  AURELLE_FONTS,
  AboutStatItem,
  getImageSrc,
} from "@/data/data";

function StatCounter({ target, suffix, line1, line2 }: AboutStatItem) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1600;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, target]);

  return (
    <div ref={ref}>
      <p
        className={`${AURELLE_FONTS.classes.accent} text-2xl sm:text-[1.9rem] leading-tight tracking-[0.03em] text-[#E5C573] font-semibold whitespace-nowrap`}
      >
        {count}
        {suffix}
      </p>
      <p className="mt-1 text-sm leading-snug text-[#C4DBD5]">
        <span className="block">{line1}</span>
        <span className="block">{line2}</span>
      </p>
    </div>
  );
}

export default function AboutSection() {
  const { images, stats, cta } = ABOUT_DATA;

  return (
    <section
      id={ABOUT_DATA.sectionId}
      className="relative w-full scroll-mt-[74px] sm:scroll-mt-[84px] xl:scroll-mt-[88px] bg-[#0B0909] border-t border-[#C9A253]/30 overflow-hidden"
    >
      <div className="w-full max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-2 lg:divide-x lg:divide-[#2E4540]/70 min-h-0 lg:min-h-[540px] xl:min-h-[600px]">
        {/* Editorial copy column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0 bg-[#0B0909] flex items-center justify-start pl-4 xl:pl-6 pr-4 lg:pr-10 xl:pr-12 py-9 sm:py-12 lg:py-16"
        >
          <div className="w-full max-w-[520px]">
            <div className="flex items-center gap-4 mb-6">
              <span className="text-sm uppercase tracking-[0.18em] text-[#E5C573] font-medium">
                {ABOUT_DATA.eyebrow}
              </span>
              <span className="w-14 h-[1.5px] bg-[#C9A253]" aria-hidden="true" />
            </div>

            <h2
              className={`${AURELLE_FONTS.classes.heading} text-[1.75rem] sm:text-[2.25rem] lg:text-[2.65rem] xl:text-[2.75rem] font-normal uppercase leading-[1.12] tracking-[0.06em] text-[#FFFFFF]`}
            >
              <span className="block">{ABOUT_DATA.titleLine1}</span>
              <span className="block mt-1">{ABOUT_DATA.titleLine2}</span>
            </h2>

            <p
              className={`mt-6 ${AURELLE_FONTS.classes.accent} italic text-xl sm:text-[1.45rem] leading-snug text-[#E5C573] font-normal`}
            >
              {ABOUT_DATA.tagline}
            </p>

            <p className="mt-4 text-sm sm:text-[15px] leading-[1.8] text-[#C8D6D2] font-light max-w-[460px]">
              {ABOUT_DATA.description}
            </p>

            <div className="w-full h-px bg-[#2E4540] my-9" />

            {/* Stats counter bar */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-6">
              {stats.map((stat, idx) => (
                <div
                  key={stat.id}
                  className={
                    idx === 0
                      ? "pr-2 sm:pr-4 border-r border-[#2E4540]"
                      : idx === 1
                        ? "px-1 sm:px-3 border-r border-[#2E4540]"
                        : "pl-1 sm:pl-2"
                  }
                >
                  <StatCounter {...stat} />
                </div>
              ))}
            </div>

            <div className="mt-10">
              <a
                href={cta.href}
                className="group inline-flex items-center gap-3 pb-2 border-b border-[#C9A253]/75 hover:border-[#E5C573] text-sm uppercase tracking-[0.16em] text-[#FFFFFF] hover:text-[#E5C573] font-medium transition-colors cursor-pointer"
              >
                <span>{cta.label}</span>
                <ArrowRight className="w-4 h-4 text-[#E5C573] transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Atelier photo collage */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="relative min-w-0 bg-[#0B0909] flex items-center justify-center lg:justify-end pl-4 lg:pl-10 xl:pl-12 pr-4 xl:pr-6 py-8 sm:py-12 lg:py-14 overflow-hidden"
        >
          <div className="relative w-full max-w-[620px]">
            <motion.div
              initial={{ opacity: 0, y: 22, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-[92%]"
            >
              <div className="relative border border-[#C9A253]/55 overflow-hidden bg-[#0B0909] shadow-[0_20px_50px_rgba(0,0,0,0.75)]">
                <img
                  src={getImageSrc(images.sketch.key)}
                  alt={images.sketch.alt}
                  className="w-full aspect-[16/10.4] object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </motion.div>

            <div className="relative z-10 flex items-start justify-between gap-4 sm:gap-7 -mt-8 sm:-mt-11 pl-3 sm:pl-7">
              <motion.div
                initial={{ opacity: 0, y: 26, x: -12 }}
                whileInView={{ opacity: 1, y: 0, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.75, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-[44%] shrink-0"
              >
                <div className="relative border border-[#C9A253]/55 overflow-hidden bg-[#0B0909] shadow-[0_20px_48px_rgba(0,0,0,0.8)]">
                  <img
                    src={getImageSrc(images.tools.key)}
                    alt={images.tools.alt}
                    className="w-full aspect-[4/3.3] object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 28, x: 12 }}
                whileInView={{ opacity: 1, y: 0, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.75, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-[49%] shrink-0 mt-8 sm:mt-12"
              >
                <div className="relative border border-[#C9A253]/55 overflow-hidden bg-[#0B0909] shadow-[0_20px_48px_rgba(0,0,0,0.8)]">
                  <img
                    src={getImageSrc(images.ring.key)}
                    alt={images.ring.alt}
                    className="w-full aspect-[4/3.3] object-cover object-center scale-125 transition-transform duration-700 hover:scale-[1.32]"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
