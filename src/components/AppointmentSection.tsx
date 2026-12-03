"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { AURELLE_FONTS, CONTACT_DATA, getImageSrc } from "@/data/data";

export default function AppointmentSection() {
  const { form } = CONTACT_DATA;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id={CONTACT_DATA.sectionId}
      className="w-full scroll-mt-[74px] sm:scroll-mt-[84px] xl:scroll-mt-[88px] bg-[#0B0909] border-t border-[#2E4540] overflow-hidden"
    >
      <div className="w-full max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-2">
        {/* Boutique image */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative min-w-0 w-full min-h-[220px] sm:min-h-[280px] lg:min-h-0 overflow-hidden bg-[#0B0909]"
        >
          <img
            src={getImageSrc(CONTACT_DATA.image)}
            alt={CONTACT_DATA.imageAlt}
            className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out hover:scale-105"
          />
        </motion.div>

        {/* Contact form */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0 bg-[#0B0909] flex items-center justify-center px-4 sm:px-6 lg:px-10 xl:px-14 py-10 sm:py-14 lg:py-16 xl:py-20"
        >
          <div className="w-full max-w-[500px]">
            <div className="mb-6 sm:mb-8">
              <p className="text-sm uppercase tracking-[0.18em] text-[#E5C573] mb-1.5 sm:mb-2 font-medium">
                {CONTACT_DATA.eyebrow}
              </p>
              <h2
                className={`${AURELLE_FONTS.classes.heading} text-[1.75rem] sm:text-[2.25rem] lg:text-[2.65rem] xl:text-[2.75rem] font-normal uppercase tracking-[0.08em] text-[#FFFFFF] leading-none`}
              >
                {CONTACT_DATA.title}
              </h2>
              <span
                className="block mt-3 sm:mt-4 w-14 h-[1.5px] bg-[#C9A253]"
                aria-hidden="true"
              />
            </div>

            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="submitted"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="py-5 sm:py-8 border-y border-[#C9A253]/35"
                >
                  <div className="flex items-center gap-3 text-[#E5C573] mb-2.5">
                    <Check className="w-5 h-5" />
                    <span className="text-sm uppercase tracking-[0.16em] font-medium">
                      {form.successBadge}
                    </span>
                  </div>
                  <p
                    className={`${AURELLE_FONTS.classes.heading} text-2xl text-[#FFFFFF]`}
                  >
                    {form.successGreetingPrefix} {name}.
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#C4DBD5]">
                    {form.successTextBefore}{" "}
                    <span className="text-[#E5C573] font-medium">{email}</span>{" "}
                    {form.successTextAfter}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setEmail("");
                      setMessage("");
                    }}
                    className="mt-5 sm:mt-7 inline-flex items-center gap-2.5 bg-[#C9A253] hover:bg-[#E5C573] text-[#0B0909] px-6 py-2.5 sm:px-7 sm:py-3 text-sm font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
                  >
                    <span>{form.resetLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  onSubmit={handleSubmit}
                  className="space-y-5 sm:space-y-6"
                >
                  <div>
                    <label htmlFor="contact-name" className="sr-only">
                      {form.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={form.namePlaceholder}
                      className="w-full bg-transparent border-b border-[#2E4540] focus:border-[#C9A253] pb-2.5 sm:pb-3 text-sm text-[#FFFFFF] placeholder:text-[#7E9B94] outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="sr-only">
                      {form.emailLabel}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={form.emailPlaceholder}
                      className="w-full bg-transparent border-b border-[#2E4540] focus:border-[#C9A253] pb-2.5 sm:pb-3 text-sm text-[#FFFFFF] placeholder:text-[#7E9B94] outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="sr-only">
                      {form.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={form.messagePlaceholder}
                      className="w-full bg-transparent border-b border-[#2E4540] focus:border-[#C9A253] pb-2.5 sm:pb-3 text-sm text-[#FFFFFF] placeholder:text-[#7E9B94] outline-none transition-colors resize-y"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2.5 bg-[#C9A253] hover:bg-[#E5C573] text-[#0B0909] px-7 py-3 text-sm font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
                    >
                      <span>{form.submitLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
