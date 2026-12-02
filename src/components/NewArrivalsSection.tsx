"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  AURELLE_FONTS,
  NEW_ARRIVALS_DATA,
  JewelleryCategory,
  getImageSrc,
} from "@/data/data";

interface NewArrivalsSectionProps {
  selectedCategory: JewelleryCategory;
  onSelectCategory: (category: JewelleryCategory) => void;
}

export default function NewArrivalsSection({
  selectedCategory,
  onSelectCategory,
}: NewArrivalsSectionProps) {
  const [perView, setPerView] = useState(4);
  const [paused, setPaused] = useState(false);
  const [revealedKey, setRevealedKey] = useState<string | null>(null);
  const lastPointerTypeRef = useRef<string>("mouse");

  const items =
    selectedCategory === "All"
      ? NEW_ARRIVALS_DATA.items
      : NEW_ARRIVALS_DATA.items.filter(
          (item) => item.category === selectedCategory
        );

  const total = items.length;
  const canSlide = total > perView;

  const [slideIndex, setSlideIndex] = useState(() => (canSlide ? total : 0));
  const [instantReset, setInstantReset] = useState(false);

  // Sync visible cards with viewport width
  useEffect(() => {
    const updatePerView = () => {
      if (window.innerWidth >= 1024) setPerView(4);
      else if (window.innerWidth >= 640) setPerView(2);
      else setPerView(1);
    };
    updatePerView();
    window.addEventListener("resize", updatePerView);
    return () => window.removeEventListener("resize", updatePerView);
  }, []);

  useEffect(() => {
    setInstantReset(true);
    setSlideIndex(canSlide ? total : 0);
  }, [selectedCategory, canSlide, total]);

  useEffect(() => {
    if (!instantReset) return;
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => setInstantReset(false));
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [instantReset]);

  const handleNext = useCallback(() => {
    if (!canSlide) return;
    setRevealedKey(null);
    setInstantReset(false);
    setSlideIndex((prev) => {
      const maxSafe = total * 3 - perView;
      return prev < maxSafe ? prev + 1 : prev;
    });
  }, [canSlide, total, perView]);

  const handlePrev = useCallback(() => {
    if (!canSlide) return;
    setRevealedKey(null);
    setInstantReset(false);
    setSlideIndex((prev) => (prev > 0 ? prev - 1 : prev));
  }, [canSlide]);

  // Auto-advance carousel when idle
  useEffect(() => {
    if (paused || revealedKey !== null || !canSlide) return;
    const timer = setInterval(handleNext, NEW_ARRIVALS_DATA.autoPlayMs);
    return () => clearInterval(timer);
  }, [paused, revealedKey, canSlide, handleNext]);

  const trackItems = canSlide ? [...items, ...items, ...items] : items;
  const stepPercent = 100 / perView;

  return (
    <section
      id={NEW_ARRIVALS_DATA.sectionId}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative w-full bg-[#2E4540] border-t border-[#C9A253]/40 overflow-hidden"
    >
      <div className="w-full max-w-[1600px] mx-auto px-4 xl:px-6 pt-8 sm:pt-10 lg:pt-12 pb-10 sm:pb-12 lg:pb-14">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex flex-col items-center text-center mb-7 sm:mb-9"
        >
          <p className="mb-2 text-sm uppercase tracking-[0.18em] text-[#E5C573] font-medium">
            {NEW_ARRIVALS_DATA.eyebrow}
          </p>
          <h2
            className={`${AURELLE_FONTS.classes.heading} text-[1.75rem] sm:text-[2.25rem] lg:text-[2.65rem] xl:text-[2.75rem] font-normal uppercase tracking-[0.1em] text-[#FFFFFF] leading-tight`}
          >
            {NEW_ARRIVALS_DATA.title}
          </h2>

          <div
            className="mt-3 flex flex-col items-center gap-1.5"
            aria-hidden="true"
          >
            <span className="w-20 h-[1.5px] bg-[#E5C573]" />
            <span className="w-10 h-px bg-[#0B0909]/45" />
          </div>

          <AnimatePresence>
            {selectedCategory !== "All" && (
              <motion.button
                key="reset-category"
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                type="button"
                onClick={() => onSelectCategory("All")}
                className="mt-5 text-sm uppercase tracking-[0.16em] text-[#E5C573] hover:text-[#FFFFFF] border-b border-[#E5C573] pb-1 transition-colors cursor-pointer"
              >
                {NEW_ARRIVALS_DATA.filterResetPrefix} {selectedCategory}{" "}
                {NEW_ARRIVALS_DATA.filterResetSuffix}
              </motion.button>
            )}
          </AnimatePresence>

          {canSlide && (
            <div className="mt-6 sm:mt-0 sm:absolute sm:right-0 sm:bottom-0 flex items-center gap-2.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label={NEW_ARRIVALS_DATA.controls.prevAriaLabel}
                className="w-9 h-9 flex items-center justify-center border border-[#C9A253]/65 bg-[#0B0909] text-[#E5C573] hover:bg-[#C9A253] hover:border-[#C9A253] hover:text-[#0B0909] transition-all duration-300 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label={NEW_ARRIVALS_DATA.controls.nextAriaLabel}
                className="w-9 h-9 flex items-center justify-center border border-[#C9A253]/65 bg-[#0B0909] text-[#E5C573] hover:bg-[#C9A253] hover:border-[#C9A253] hover:text-[#0B0909] transition-all duration-300 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </motion.div>

        {/* Infinite carousel track */}
        <div className="w-full overflow-hidden">
          <div className="-mx-2.5 lg:-mx-3">
            <motion.div
              className="flex"
              initial={false}
              animate={{ x: `-${slideIndex * stepPercent}%` }}
              transition={
                instantReset
                  ? { duration: 0 }
                  : { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
              }
              onAnimationComplete={() => {
                if (!canSlide) return;
                if (slideIndex >= total * 2) {
                  setInstantReset(true);
                  setSlideIndex((prev) => prev - total);
                } else if (slideIndex < total) {
                  setInstantReset(true);
                  setSlideIndex((prev) => prev + total);
                }
              }}
            >
              {trackItems.map((piece, idx) => {
                const cardKey = `${piece.id}-${idx}`;
                const isRevealed = revealedKey === cardKey;
                return (
                  <div
                    key={cardKey}
                    className="shrink-0 w-full sm:w-1/2 lg:w-1/4 px-2.5 lg:px-3 min-w-0"
                  >
                    <article
                      onPointerEnter={(e) => {
                        if (e.pointerType === "mouse") {
                          setRevealedKey(cardKey);
                        }
                      }}
                      onPointerLeave={(e) => {
                        if (e.pointerType === "mouse") {
                          setRevealedKey((prev) =>
                            prev === cardKey ? null : prev
                          );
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
                          setRevealedKey((prev) =>
                            prev === cardKey ? null : cardKey
                          );
                        }
                      }}
                      className="flex flex-col items-center cursor-pointer select-none"
                    >
                      <div
                        className={`relative w-full aspect-[4/4.1] sm:aspect-[4/4.3] lg:aspect-[4/4.5] overflow-hidden bg-[#0B0909] border shadow-[0_18px_42px_rgba(11,9,9,0.45)] transition-all duration-500 ${
                          isRevealed
                            ? "border-[#E5C573]"
                            : "border-[#C9A253]/40 hover:border-[#E5C573]/80"
                        }`}
                      >
                        <img
                          src={getImageSrc(piece.image)}
                          alt={`${piece.name} — ${piece.subtitle}`}
                          className={`w-full h-full object-cover object-center transition-transform duration-700 ease-out ${
                            isRevealed
                              ? "-translate-x-8 scale-105"
                              : "translate-x-0 scale-100"
                          }`}
                        />
                        <img
                          src={getImageSrc(piece.hoverImage)}
                          alt={`${piece.name} ${NEW_ARRIVALS_DATA.hoverAltSuffix}`}
                          className={`absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isRevealed ? "translate-x-0" : "translate-x-full"
                          }`}
                        />
                      </div>

                      <div className="mt-3 sm:mt-4 w-full text-center px-1">
                        <h3
                          className={`${AURELLE_FONTS.classes.accent} text-[20px] sm:text-[22px] font-medium tracking-[0.02em] transition-colors line-clamp-1 ${
                            isRevealed ? "text-[#E5C573]" : "text-[#FFFFFF]"
                          }`}
                        >
                          {piece.name}
                        </h3>
                        <p className="mt-0.5 text-sm uppercase tracking-[0.08em] text-[#E5C573]/90 font-normal line-clamp-1">
                          {piece.metal}
                        </p>
                      </div>
                    </article>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
