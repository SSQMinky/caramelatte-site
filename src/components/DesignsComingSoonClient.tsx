"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { useMotionPreset } from "@/components/MotionProvider";
import { BackButton } from "@/components/BackButton";
import { SiteFooter } from "@/components/SiteFooter";

export function DesignsComingSoonClient() {
  const { isPlayful, reduced } = useMotionPreset();

  return (
    <div className="flex-1 flex flex-col bg-cream paper-grain">
      <div className="mx-auto w-full max-w-2xl flex-1 flex flex-col items-center justify-center text-center px-5 sm:px-8 py-14">
        <motion.div
          initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.9 }}
          animate={
            reduced
              ? { opacity: 1 }
              : isPlayful
              ? {
                  opacity: 1,
                  scale: 1,
                  y: [0, -12, 0],
                  rotate: [0, -4, 4, 0],
                }
              : { opacity: 1, scale: 1, y: [0, -6, 0] }
          }
          transition={
            reduced
              ? { duration: 0 }
              : isPlayful
              ? {
                  opacity: { duration: 0.35 },
                  scale: { type: "spring", stiffness: 280, damping: 16 },
                  y: { duration: 2.8, repeat: Infinity, ease: "easeInOut" },
                  rotate: {
                    duration: 3.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }
              : {
                  opacity: { duration: 0.4 },
                  y: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
                }
          }
          className="relative flex h-36 w-36 sm:h-44 sm:w-44 items-center justify-center rounded-[32px] bg-milk border-2 border-soft-border shadow-[0_14px_32px_-12px_rgba(119,76,50,0.22)] mb-7"
        >
          <Image
            src="/assets/ui/icon-designs.png"
            alt="Caramel pudding illustration"
            width={140}
            height={140}
            priority
            draggable={false}
            className="w-[74%] h-[74%] object-contain select-none"
          />
        </motion.div>

        <motion.div
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-cocoa-muted">
            Designs
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-cocoa-deep tracking-tight">
            Sweet designs are baking!
          </h1>
          <p className="mt-3 max-w-md mx-auto text-sm sm:text-base leading-relaxed text-cocoa">
            This corner of the gallery is currently being curated with graphic
            design, character sheets, and visual design pieces. Check back soon
            — or explore my illustrations and animations in the meantime!
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/works/fan-works"
              id="designs-link-fan-works"
              className="caramel-btn rounded-full px-5 py-2 text-sm font-bold"
            >
              Browse Fan Works
            </Link>
            <Link
              href="/works/originals"
              id="designs-link-originals"
              className="caramel-btn rounded-full px-5 py-2 text-sm font-bold"
            >
              Browse Originals
            </Link>
          </div>

          <div className="mt-10">
            <BackButton href="/works" id="designs-back-btn" />
          </div>
        </motion.div>
      </div>

      <SiteFooter align="center" />
    </div>
  );
}
