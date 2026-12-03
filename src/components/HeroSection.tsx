"use client";

import React from "react";
import { motion } from "framer-motion";
import { HERO_DATA, getVideoSrc } from "@/data/data";

export default function HeroSection() {
  const videoSrc = getVideoSrc(HERO_DATA.video);

  return (
    <section
      id={HERO_DATA.sectionId}
      aria-label={HERO_DATA.ariaLabel}
      className="relative w-full scroll-mt-0 h-[54dvh] sm:h-[66dvh] md:h-[76dvh] lg:h-dvh min-h-[320px] sm:min-h-[420px] lg:min-h-[600px] max-h-[560px] sm:max-h-[680px] lg:max-h-[900px] pt-[54px] sm:pt-[60px] xl:pt-20 bg-[#000000] overflow-hidden flex items-center justify-center"
    >
      {/* Hero video stage */}
      <motion.div
        initial={{ opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-[1600px] mx-auto h-full flex items-center justify-center overflow-hidden"
      >
        <motion.div
          className="w-full h-full flex items-center justify-center will-change-transform"
          animate={{
            scale: [1.08, 1.48, 1.56, 1.04, 1.46, 1.24, 1.08],
            x: ["-10%", "12%", "-14%", "8%", "-11%", "10%", "-10%"],
            y: ["4%", "-7%", "7%", "-5%", "6%", "-6%", "4%"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
            times: [0, 0.16, 0.34, 0.52, 0.7, 0.86, 1],
          }}
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="w-full h-full object-contain object-center brightness-105 contrast-110 saturate-105"
          >
            <source src={videoSrc} type={HERO_DATA.videoType} />
          </video>
        </motion.div>
      </motion.div>

      {/* Bottom gold divider */}
      <div
        className="absolute inset-x-0 bottom-0 h-[2px] z-[2] pointer-events-none bg-gradient-to-r from-transparent via-[#C9A253]/85 to-transparent"
        aria-hidden="true"
      />
    </section>
  );
}
