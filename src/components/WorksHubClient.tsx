"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { useMotionPreset } from "@/components/MotionProvider";
import { BackButton } from "@/components/BackButton";
import { SiteFooter } from "@/components/SiteFooter";

const galleryCategories = [
  {
    id: "fan-works",
    label: "FAN WORKS",
    href: "/works/fan-works",
    icon: "/assets/ui/icon-fan-works.png",
    count: "18 pieces",
  },
  {
    id: "originals",
    label: "ORIGINALS",
    href: "/works/originals",
    icon: "/assets/ui/icon-originals.png",
    count: "9 pieces",
  },
  {
    id: "designs",
    label: "DESIGNS",
    href: "/works/designs",
    icon: "/assets/ui/icon-designs.png",
    count: "Coming soon",
  },
  {
    id: "video-edits",
    label: "VIDEO EDITS",
    href: "/works/video-edits",
    icon: "/assets/ui/icon-video-edits.png",
    count: "4 videos",
  },
];

export function WorksHubClient() {
  const { isPlayful, reduced } = useMotionPreset();

  return (
    <div className="flex-1 flex flex-col bg-milk">
      <div className="mx-auto w-full max-w-5xl flex-1 flex flex-col items-center justify-center px-5 sm:px-8 py-10 sm:py-16">
        {/* Figma Heading Lockup: "Welcome / to my" + "Gallery!" */}
        <motion.div
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 mb-12 sm:mb-14"
        >
          <div className="text-right font-display text-2xl sm:text-3xl font-bold leading-tight text-cocoa-deep">
            <span className="block">Welcome</span>
            <span className="block">to my</span>
          </div>
          <div className="w-[210px] sm:w-[290px]">
            <h1 className="sr-only">Welcome to my Gallery!</h1>
            <Image
              src="/assets/ui/heading-gallery.png"
              alt="Gallery!"
              width={680}
              height={262}
              priority
              draggable={false}
              className="w-full h-auto object-contain select-none"
            />
          </div>
        </motion.div>

        {/* 4 Illustrated Category Cards (2x2 mobile, 4-col desktop) */}
        <div className="w-full max-w-4xl grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-7">
          {galleryCategories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={
                reduced
                  ? { opacity: 1 }
                  : isPlayful
                  ? { opacity: 0, y: 24, scale: 0.9 }
                  : { opacity: 0, y: 16 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={
                reduced
                  ? { duration: 0 }
                  : isPlayful
                  ? {
                      type: "spring",
                      stiffness: 340,
                      damping: 18,
                      delay: 0.08 + idx * 0.07,
                    }
                  : {
                      duration: 0.4,
                      delay: 0.06 + idx * 0.06,
                    }
              }
            >
              <Link
                href={cat.href}
                id={`gallery-cat-${cat.id}`}
                className="group flex flex-col items-center focus:outline-none"
              >
                {/* Rounded Framed Doodle Box matching Figma */}
                <motion.div
                  whileHover={
                    reduced
                      ? undefined
                      : isPlayful
                      ? { y: -8, rotate: idx % 2 === 0 ? -3 : 3, scale: 1.04 }
                      : { y: -4, scale: 1.02 }
                  }
                  whileTap={{ scale: 0.96 }}
                  transition={
                    isPlayful
                      ? { type: "spring", stiffness: 420, damping: 16 }
                      : { duration: 0.2 }
                  }
                  className="relative flex aspect-square w-full items-center justify-center rounded-[26px] border-2 border-soft-border/90 group-hover:border-caramel-border bg-white p-5 sm:p-6 shadow-[0_8px_22px_-10px_rgba(119,76,50,0.16)] group-hover:shadow-[0_18px_32px_-12px_rgba(119,76,50,0.26)] transition-colors duration-250"
                >
                  <Image
                    src={cat.icon}
                    alt={`${cat.label} doodle illustration`}
                    width={190}
                    height={190}
                    draggable={false}
                    className={`w-[78%] h-[78%] object-contain select-none transition-transform duration-300 ${
                      isPlayful
                        ? "group-hover:scale-110 group-hover:-rotate-3"
                        : "group-hover:scale-105"
                    }`}
                  />
                </motion.div>

                {/* Warm Peach Pill Label matching Figma */}
                <span className="mt-3.5 inline-flex w-full items-center justify-center rounded-xl bg-pill group-hover:bg-pill-hover border border-caramel-border/45 group-hover:border-caramel-border px-3 py-2 text-xs sm:text-[13px] font-extrabold tracking-wider text-cocoa-deep shadow-xs transition-colors duration-200">
                  {cat.label}
                </span>

                <span className="mt-1.5 text-[11px] font-semibold text-cocoa-muted/80 opacity-85 group-hover:opacity-100 transition-opacity">
                  {cat.count}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Faithful Figma BACK Button */}
        <div className="mt-12 sm:mt-14">
          <BackButton href="/" id="works-back-btn" />
        </div>
      </div>

      <SiteFooter align="left" />
    </div>
  );
}
