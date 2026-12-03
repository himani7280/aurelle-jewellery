"use client";

import React from "react";
import { motion } from "framer-motion";
import { Instagram, Facebook, Youtube, Twitter, LucideIcon } from "lucide-react";
import {
  AURELLE_FONTS,
  SITE_CHROME,
  SocialIconKey,
  getImageSrc,
} from "@/data/data";

const SOCIAL_ICON_MAP: Record<SocialIconKey, LucideIcon> = {
  instagram: Instagram,
  facebook: Facebook,
  youtube: Youtube,
  twitter: Twitter,
};

export default function Footer() {
  const { footer, brand } = SITE_CHROME;
  const logoSrc = getImageSrc(footer.logo);

  const handleSectionLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!href.startsWith("#")) return;
    e.preventDefault();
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

  return (
    <footer className="relative bg-[#2E4540] border-t border-[#C9A253]/50 overflow-hidden">
      <div className="w-full max-w-[1600px] mx-auto px-4 xl:px-6 pt-8 sm:pt-9 pb-6 sm:pb-7">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-7 lg:gap-8">
          {/* Brand column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-4 flex flex-col items-start"
          >
            <a
              href={footer.homeHref}
              onClick={(e) => handleSectionLinkClick(e, footer.homeHref)}
              aria-label={footer.homeAriaLabel}
              className="inline-flex items-center focus:outline-none"
            >
              <img
                src={logoSrc}
                alt={footer.logoAlt}
                className="h-16 sm:h-20 lg:h-24 w-auto object-contain"
              />
            </a>
            <p className="mt-3 text-sm leading-relaxed text-[#D7E6E2] max-w-sm">
              {footer.description}
            </p>

            {/* Social links */}
            <div className="mt-4 flex items-center gap-3">
              {footer.socialLinks.map((item) => {
                const Icon = SOCIAL_ICON_MAP[item.icon];
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${footer.socialAriaPrefix} ${item.label}`}
                    className="w-9 h-9 flex items-center justify-center rounded-full border border-[#C9A253]/65 bg-[#0B0909]/25 text-[#E5C573] hover:bg-[#C9A253] hover:border-[#C9A253] hover:text-[#0B0909] transition-all duration-300"
                  >
                    <Icon className="w-4 h-4" strokeWidth={1.7} />
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* Explore column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-2 lg:col-start-6"
          >
            <h3
              className={`${AURELLE_FONTS.classes.heading} text-base uppercase tracking-[0.12em] text-[#E5C573] mb-3`}
            >
              {footer.exploreTitle}
            </h3>
            <ul className="space-y-2">
              {footer.exploreLinks.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => handleSectionLinkClick(e, item.href)}
                    className="text-sm text-[#FFFFFF]/90 hover:text-[#E5C573] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Maison column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-2"
          >
            <h3
              className={`${AURELLE_FONTS.classes.heading} text-base uppercase tracking-[0.12em] text-[#E5C573] mb-3`}
            >
              {footer.maisonTitle}
            </h3>
            <ul className="space-y-2">
              {footer.maisonLinks.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => handleSectionLinkClick(e, item.href)}
                    className="text-sm text-[#FFFFFF]/90 hover:text-[#E5C573] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Atelier column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-3"
          >
            <h3
              className={`${AURELLE_FONTS.classes.heading} text-base uppercase tracking-[0.12em] text-[#E5C573] mb-3`}
            >
              {footer.atelierTitle}
            </h3>
            <div className="space-y-2 text-sm leading-relaxed text-[#D7E6E2]">
              <p>{brand.fullAddress}</p>
              <p>
                <a
                  href={brand.emailHref}
                  className="text-[#E5C573] hover:text-[#FFFFFF] transition-colors"
                >
                  {brand.email}
                </a>
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Copyright strip */}
      <div className="border-t border-[#C9A253]/30 py-3 px-4 xl:px-6 bg-[#0B0909]/25">
        <p className="text-center text-sm leading-relaxed text-[#D7E6E2]">
          {footer.copyrightPrefix} {new Date().getFullYear()}{" "}
          {footer.copyrightCompany}{" "}
          <span className="mx-1.5 text-[#C9A253]" aria-hidden="true">
            |
          </span>{" "}
          {footer.designedByPrefix}{" "}
          <a
            href={footer.designedByHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#E5C573] font-medium hover:text-[#FFFFFF] underline underline-offset-4 decoration-[#C9A253]/70 transition-colors"
          >
            {footer.designedByName}
          </a>
        </p>
      </div>
    </footer>
  );
}
