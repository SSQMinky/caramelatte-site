"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Check, Copy, ExternalLink, Mail } from "lucide-react";
import { siteConfig } from "@/data/site";
import { useMotionPreset } from "@/components/MotionProvider";
import { BackButton } from "@/components/BackButton";
import { SiteFooter } from "@/components/SiteFooter";

function YouTubeIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.55A3.02 3.02 0 0 0 .5 6.19 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.81 3.02 3.02 0 0 0 2.12 2.14c1.88.55 9.38.55 9.38.55s7.5 0 9.38-.55a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.81ZM9.55 15.57V8.43L15.82 12l-6.27 3.57Z" />
    </svg>
  );
}

export function ContactClient() {
  const { isPlayful, reduced } = useMotionPreset();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    if (!siteConfig.email) return;
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${siteConfig.email}`;
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-milk">
      <div className="mx-auto w-full max-w-5xl flex-1 flex flex-col justify-center px-5 sm:px-8 py-10 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Expressive Figma Stacked Headline */}
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42 }}
            className="lg:col-span-6 space-y-5"
          >
            <h1 className="sr-only">
              Collaborate, commission me, or follow my works — let&apos;s
              connect!
            </h1>

            <div className="space-y-1.5">
              <p className="font-display text-base sm:text-lg font-semibold uppercase tracking-wide text-cocoa">
                IF YOU WANT TO:
              </p>
              <p className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-cocoa-deep leading-tight">
                COLLABORATE,
              </p>
              <p className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-cocoa-deep leading-tight">
                COMMISSION ME,
              </p>
            </div>

            <div className="space-y-1.5">
              <p className="font-display text-base sm:text-lg font-semibold uppercase tracking-wide text-cocoa">
                OR TO SIMPLY
              </p>
              <p className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-cocoa-deep leading-tight">
                FOLLOW MY WORKS,
              </p>
            </div>

            <p className="pt-2 font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-cocoa-deep">
              LET&apos;S CONNECT!
            </p>

            {/* Optional Commission Status + Email Copy Row */}
            {(siteConfig.commissionStatus.show || siteConfig.email) && (
              <div className="pt-4 border-t border-soft-border/70 space-y-3">
                {siteConfig.commissionStatus.show && (
                  <div className="space-y-1">
                    <p className="inline-flex items-center gap-2 text-sm font-bold text-cocoa-deep">
                      <span
                        className={`h-2.5 w-2.5 rounded-full ${
                          siteConfig.commissionStatus.open
                            ? "bg-emerald-600"
                            : "bg-amber-600"
                        }`}
                      />
                      {siteConfig.commissionStatus.label}
                    </p>
                    <p className="text-xs sm:text-sm text-cocoa-muted">
                      {siteConfig.commissionStatus.note}
                    </p>
                  </div>
                )}

                {siteConfig.email && (
                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <a
                      href={`mailto:${siteConfig.email}`}
                      id="contact-email-link"
                      className="inline-flex items-center gap-2 rounded-full bg-cream border border-soft-border px-4 py-2 text-xs sm:text-sm font-bold text-cocoa-deep hover:bg-pill/80 transition-colors"
                    >
                      <Mail className="h-4 w-4" />
                      {siteConfig.email}
                    </a>
                    <button
                      type="button"
                      id="contact-copy-email"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 rounded-full border border-soft-border bg-white px-3.5 py-2 text-xs font-bold text-cocoa-muted hover:text-cocoa-deep hover:border-caramel-border transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-700" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy
                        </>
                      )}
                    </button>
                    <a
                      href={siteConfig.youtube.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      id="contact-youtube-link"
                      className="inline-flex items-center gap-1.5 rounded-full bg-cream border border-soft-border px-4 py-2 text-xs sm:text-sm font-bold text-cocoa-deep hover:bg-pill/80 transition-colors"
                    >
                      <YouTubeIcon className="h-4 w-4" />
                      {siteConfig.youtube.handle}
                    </a>
                  </div>
                )}
              </div>
            )}
          </motion.div>

          {/* Right Column: Figma Peach Pill Social Cards */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            {siteConfig.socials.map((social, idx) => (
              <motion.a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                id={`contact-social-${social.id}`}
                initial={
                  reduced
                    ? { opacity: 1 }
                    : isPlayful
                    ? { opacity: 0, x: 24, scale: 0.95 }
                    : { opacity: 0, y: 14 }
                }
                animate={{ opacity: 1, x: 0, scale: 1, y: 0 }}
                transition={
                  reduced
                    ? { duration: 0 }
                    : isPlayful
                    ? {
                        type: "spring",
                        stiffness: 320,
                        damping: 20,
                        delay: 0.1 + idx * 0.1,
                      }
                    : { duration: 0.4, delay: 0.1 + idx * 0.08 }
                }
                whileHover={
                  reduced
                    ? undefined
                    : isPlayful
                    ? { y: -4, scale: 1.025, rotate: idx % 2 === 0 ? -0.8 : 0.8 }
                    : { y: -2, scale: 1.01 }
                }
                whileTap={{ scale: 0.98 }}
                className="group flex items-center gap-5 rounded-[22px] bg-contact-card hover:bg-pill/85 border border-soft-border/80 hover:border-caramel-border px-5 py-5 sm:px-6 sm:py-6 shadow-[0_8px_22px_-12px_rgba(119,76,50,0.2)] hover:shadow-[0_14px_30px_-12px_rgba(119,76,50,0.28)] transition-colors duration-250 focus:outline-none focus-visible:ring-2 focus-visible:ring-cocoa"
              >
                <div className="relative h-16 w-16 sm:h-20 sm:w-20 shrink-0 overflow-hidden rounded-2xl shadow-sm transition-transform duration-300 group-hover:scale-105">
                  <Image
                    src={social.icon}
                    alt={`${social.platform} icon`}
                    fill
                    sizes="80px"
                    draggable={false}
                    className="object-cover select-none"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-cocoa-muted">
                    {social.platform}
                  </p>
                  <p className="mt-0.5 font-display text-xl sm:text-2xl font-bold text-cocoa-deep truncate">
                    {social.handle}
                  </p>
                  <p className="mt-0.5 text-xs sm:text-sm text-cocoa-muted line-clamp-1">
                    {social.description}
                  </p>
                </div>

                <ExternalLink className="h-5 w-5 shrink-0 text-cocoa-muted group-hover:text-cocoa-deep group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </motion.a>
            ))}
          </div>
        </div>

        {/* Faithful Figma BACK Button */}
        <div className="mt-12 sm:mt-14 flex justify-center">
          <BackButton href="/" id="contact-back-btn" />
        </div>
      </div>

      <SiteFooter align="left" />
    </div>
  );
}
