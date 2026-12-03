"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X, ArrowUp, ArrowRight } from "lucide-react";
import {
  SITE_CHROME,
  PAGE_SECTION_ORDER,
  getImageSrc,
} from "@/data/data";

export default function Navbar() {
  const { header, scrollToTop } = SITE_CHROME;
  const [activeSection, setActiveSection] = useState<string>(
    PAGE_SECTION_ORDER[0] ?? "home"
  );
  const [scrolled, setScrolled] = useState(false);
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  const leftNavItems = header.navLinks.slice(0, 4);
  const rightNavItems = header.navLinks.slice(4);
  const logoSrc = getImageSrc(header.logo);

  // Track scroll progress and active section
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setShowTopBtn(y > 320);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(
        docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0
      );

      if (y < 200) {
        setActiveSection(PAGE_SECTION_ORDER[0] ?? "home");
        return;
      }

      if (docHeight > 0 && y >= docHeight - 60) {
        setActiveSection(
          PAGE_SECTION_ORDER[PAGE_SECTION_ORDER.length - 1] ?? "contact"
        );
        return;
      }

      const triggerPoint = y + window.innerHeight * 0.35;
      let current = PAGE_SECTION_ORDER[0] ?? "home";
      for (const id of PAGE_SECTION_ORDER) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= triggerPoint) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Close mobile drawer on Escape
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const handleScrollToTop = () => {
    setActiveSection(PAGE_SECTION_ORDER[0] ?? "home");
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.history.replaceState(null, "", header.homeHref);
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string,
    href: string,
    closeMobile = false
  ) => {
    if (!href.startsWith("#")) return;
    e.preventDefault();
    setActiveSection(sectionId);
    if (closeMobile) {
      setMobileOpen(false);
    }

    const targetId = href.slice(1);
    if (targetId === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      document
        .getElementById(targetId)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    window.history.replaceState(null, "", href);
  };

  const wingSurface = scrolled
    ? "bg-[#2E4540]/95 backdrop-blur-xl border-[#C9A253]/50 shadow-[0_12px_32px_rgba(11,9,9,0.5)]"
    : "bg-[#2E4540]/85 backdrop-blur-md border-[#C9A253]/40";

  return (
    <>
      {/* Top scroll progress bar */}
      <div
        className="fixed top-0 inset-x-0 h-[3px] z-[60] bg-[#0B0909]/60 pointer-events-none"
        aria-hidden="true"
      >
        <motion.div
          className="w-full h-full origin-left bg-gradient-to-r from-[#C9A253] via-[#E5C573] to-[#C9A253]"
          initial={false}
          animate={{ scaleX: scrollProgress }}
          transition={{ duration: 0.12, ease: "easeOut" }}
        />
      </div>

      <header className="fixed top-5 sm:top-6 inset-x-0 z-50 overflow-visible">
        {/* Mobile and tablet bar */}
        <div
          className={`xl:hidden w-full max-w-full h-[54px] sm:h-[60px] px-4 sm:px-6 flex items-center justify-between border-y overflow-hidden transition-all duration-500 ${wingSurface}`}
        >
          <a
            href={header.homeHref}
            onClick={(e) => handleNavClick(e, "home", header.homeHref)}
            aria-label={header.homeAriaLabel}
            className="inline-flex items-center py-0 focus:outline-none shrink-0"
          >
            <img
              src={logoSrc}
              alt={header.logoAlt}
              className="h-12 sm:h-[52px] w-auto object-contain"
            />
          </a>

          <div className="flex items-center gap-3 sm:gap-4">
            <a
              href={header.contactCta.href}
              onClick={(e) =>
                handleNavClick(e, "contact", header.contactCta.href)
              }
              className="hidden sm:inline-flex items-center gap-2.5 bg-[#C9A253] hover:bg-[#E5C573] text-[#0B0909] px-5 py-2.5 text-sm font-semibold uppercase tracking-[0.14em] whitespace-nowrap transition-colors cursor-pointer"
            >
              <span>{header.contactCta.label}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center border border-[#C9A253]/55 bg-[#0B0909]/30 text-[#E5C573] hover:bg-[#C9A253] hover:text-[#0B0909] transition-colors cursor-pointer"
              aria-label={header.openMenuAriaLabel}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Desktop split navigation */}
        <div className="hidden xl:flex relative w-full max-w-[1600px] mx-auto px-0 h-[64px] items-center justify-center overflow-visible">
          <nav
            aria-label={header.leftNavAriaLabel}
            className={`relative z-10 flex flex-1 min-w-0 h-full items-center justify-between gap-3 xl:gap-4 2xl:gap-6 pl-4 xl:pl-6 2xl:pl-10 pr-4 xl:pr-6 2xl:pr-8 border-y overflow-hidden transition-all duration-500 ${wingSurface}`}
          >
            {leftNavItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.id, item.href)}
                  className={`relative py-1 text-sm uppercase tracking-[0.07em] 2xl:tracking-[0.1em] whitespace-nowrap transition-colors duration-300 ${
                    isActive
                      ? "text-[#E5C573] font-semibold"
                      : "text-[#FFFFFF]/90 hover:text-[#E5C573] font-normal"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      initial={{ opacity: 0, scaleX: 0 }}
                      animate={{ opacity: 1, scaleX: 1 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="absolute left-0 right-0 -bottom-1 h-[1.5px] bg-[#E5C573] rounded-full origin-center"
                      aria-hidden="true"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Center brand logo */}
          <div className="relative z-30 shrink-0 mx-2 flex items-center justify-center overflow-visible">
            <a
              href={header.homeHref}
              onClick={(e) => handleNavClick(e, "home", header.homeHref)}
              aria-label={header.homeAriaLabel}
              className="group relative flex items-center justify-center focus:outline-none"
            >
              <img
                src={logoSrc}
                alt={header.logoAlt}
                className="h-[92px] 2xl:h-[98px] w-auto max-w-none object-contain transition-transform duration-500 group-hover:scale-[1.04]"
              />
            </a>
          </div>

          <nav
            aria-label={header.rightNavAriaLabel}
            className={`relative z-10 flex flex-1 min-w-0 h-full items-center justify-between gap-3 xl:gap-4 2xl:gap-6 pl-4 xl:pl-6 2xl:pl-8 pr-4 xl:pr-6 2xl:pr-10 border-y overflow-hidden transition-all duration-500 ${wingSurface}`}
          >
            {rightNavItems.map((item) => {
              const isActive = activeSection === item.id;
              if (item.id === "contact") {
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.id, item.href)}
                    className={`inline-flex items-center gap-2.5 px-5 py-2.5 text-sm uppercase tracking-[0.14em] whitespace-nowrap font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? "bg-[#FFFFFF] text-[#0B0909]"
                        : "bg-[#C9A253] text-[#0B0909] hover:bg-[#E5C573]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                );
              }
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.id, item.href)}
                  className={`relative py-1 text-sm uppercase tracking-[0.07em] 2xl:tracking-[0.1em] whitespace-nowrap transition-colors duration-300 ${
                    isActive
                      ? "text-[#E5C573] font-semibold"
                      : "text-[#FFFFFF]/90 hover:text-[#E5C573] font-normal"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      initial={{ opacity: 0, scaleX: 0 }}
                      animate={{ opacity: 1, scaleX: 1 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="absolute left-0 right-0 -bottom-1 h-[1.5px] bg-[#E5C573] rounded-full origin-center"
                      aria-hidden="true"
                    />
                  )}
                </a>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Drawer backdrop */}
      <div
        onClick={() => setMobileOpen(false)}
        aria-hidden={!mobileOpen}
        className={`xl:hidden fixed inset-0 z-[65] bg-[#0B0909]/70 backdrop-blur-sm transition-opacity duration-300 ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Left slide-in drawer */}
      <aside
        aria-label={header.mobileNavAriaLabel}
        aria-hidden={!mobileOpen}
        className={`xl:hidden fixed inset-y-0 left-0 z-[70] w-[300px] sm:w-[340px] max-w-[85vw] bg-[#0B0909] border-r border-[#C9A253]/45 shadow-[24px_0_60px_rgba(0,0,0,0.75)] flex flex-col justify-between transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="min-h-0 flex-1 flex flex-col">
          <div className="bg-[#2E4540] px-4 py-1.5 border-b border-[#C9A253]/40 flex items-center justify-between shrink-0">
            <a
              href={header.homeHref}
              onClick={(e) => handleNavClick(e, "home", header.homeHref, true)}
              className="inline-flex items-center py-0 focus:outline-none"
            >
              <img
                src={logoSrc}
                alt={header.logoAlt}
                className="h-12 w-auto object-contain"
              />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label={header.closeMenuAriaLabel}
              className="w-8 h-8 rounded-full border border-[#C9A253]/65 bg-[#0B0909]/35 text-[#E5C573] hover:bg-[#C9A253] hover:text-[#0B0909] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <nav className="px-4 py-2 flex flex-col overflow-y-auto">
            {header.navLinks
              .filter((item) => item.id !== "contact")
              .map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) =>
                      handleNavClick(e, item.id, item.href, true)
                    }
                    className={`group flex items-center justify-between py-2 px-1.5 border-b border-[#2E4540]/70 transition-all duration-300 ${
                      isActive
                        ? "text-[#E5C573] font-semibold"
                        : "text-[#FFFFFF]/90 hover:text-[#E5C573] hover:pl-2.5"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-[#C9A253]/75 font-medium">
                        0{idx + 1}
                      </span>
                      <span className="text-sm uppercase tracking-[0.14em]">
                        {item.label}
                      </span>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 transition-transform duration-300 ${
                        isActive
                          ? "text-[#E5C573] translate-x-0"
                          : "text-[#C9A253]/60 group-hover:text-[#E5C573] group-hover:translate-x-1"
                      }`}
                    />
                  </a>
                );
              })}
          </nav>
        </div>

        {/* Drawer contact CTA */}
        <div className="px-4 py-4 bg-[#2E4540]/35 border-t border-[#C9A253]/30 shrink-0">
          <a
            href={header.contactCta.href}
            onClick={(e) =>
              handleNavClick(e, "contact", header.contactCta.href, true)
            }
            className="w-full inline-flex items-center justify-center gap-2.5 py-3 px-6 bg-[#C9A253] hover:bg-[#E5C573] text-[#0B0909] text-sm font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
          >
            <span>{header.contactCta.label}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </aside>

      {/* Scroll-to-top button */}
      <button
        type="button"
        onClick={handleScrollToTop}
        aria-label={scrollToTop.ariaLabel}
        className={`fixed bottom-3 right-4 sm:bottom-3.5 sm:right-5 z-50 w-10 h-10 rounded-full border border-[#C9A253] bg-[#2E4540]/95 text-[#E5C573] hover:bg-[#C9A253] hover:text-[#0B0909] shadow-[0_10px_28px_rgba(0,0,0,0.55)] flex items-center justify-center transition-all duration-300 cursor-pointer ${
          showTopBtn
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </>
  );
}
