"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { useMotionPreset } from "@/components/MotionProvider";
import { SiteFooter } from "@/components/SiteFooter";

const heroLinks = [
  { href: "/about", label: "About Me", id: "hero-btn-about" },
  { href: "/works", label: "Works", id: "hero-btn-works" },
  { href: "/contact", label: "Contact", id: "hero-btn-contact" },
];

export function HomeClient() {
  const { isPlayful, reduced } = useMotionPreset();

  return (
    <div className="relative flex-1 flex flex-col bg-cream paper-grain overflow-hidden">
      <div className="mx-auto w-full max-w-6xl flex-1 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-4 px-5 sm:px-8 pt-8 sm:pt-12 lg:pt-6 pb-0">
        {/* Left Column: Tagline + Sweetness! + Tactile Pill Buttons */}
        <div className="lg:col-span-6 flex flex-col items-center text-center z-10 lg:pb-12">
          <motion.p
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="font-display text-2xl sm:text-3xl md:text-[34px] font-medium tracking-tight text-cocoa"
          >
            Gracing you with
          </motion.p>

          <motion.div
            initial={
              reduced
                ? { opacity: 1 }
                : isPlayful
                ? { opacity: 0, scale: 0.88, rotate: -2 }
                : { opacity: 0, y: 14 }
            }
            animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
            transition={
              reduced
                ? { duration: 0 }
                : isPlayful
                ? { type: "spring", stiffness: 280, damping: 16, delay: 0.08 }
                : { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.08 }
            }
            className="mt-1 sm:mt-2 w-full max-w-[340px] sm:max-w-[460px] md:max-w-[500px]"
          >
            <h1 className="sr-only">Gracing you with Sweetness! — caramelatte</h1>
            <Image
              src="/assets/ui/heading-sweetness.png"
              alt="Sweetness!"
              width={848}
              height={208}
              priority
              draggable={false}
              className="w-full h-auto object-contain select-none"
            />
          </motion.div>

          {/* Stacked Navigation Pills matching Figma */}
          <nav
            aria-label="Hero portfolio sections"
            className="mt-7 sm:mt-9 flex flex-col items-center gap-3.5 w-full max-w-[230px]"
          >
            {heroLinks.map((item, idx) => (
              <motion.div
                key={item.href}
                initial={
                  reduced
                    ? { opacity: 1 }
                    : isPlayful
                    ? { opacity: 0, y: 18, scale: 0.9 }
                    : { opacity: 0, y: 12 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={
                  reduced
                    ? { duration: 0 }
                    : isPlayful
                    ? {
                        type: "spring",
                        stiffness: 360,
                        damping: 18,
                        delay: 0.16 + idx * 0.08,
                      }
                    : {
                        duration: 0.38,
                        delay: 0.16 + idx * 0.07,
                      }
                }
                whileHover={
                  reduced
                    ? undefined
                    : isPlayful
                    ? { scale: 1.06, y: -3, rotate: idx % 2 === 0 ? -1.5 : 1.5 }
                    : { scale: 1.03, y: -2 }
                }
                whileTap={{ scale: 0.96 }}
                className="w-full"
              >
                <Link
                  href={item.href}
                  id={item.id}
                  className="caramel-btn flex w-full items-center justify-center rounded-xl py-3 px-6 font-display text-base sm:text-lg font-bold tracking-wide focus:outline-none focus-visible:ring-2 focus-visible:ring-cocoa"
                >
                  {item.label}
                </Link>
              </motion.div>
            ))}
          </nav>
        </div>

        {/* Right Column: Hero Characters Illustration anchored warmly to the bottom */}
        <div className="lg:col-span-6 flex items-end justify-center lg:justify-end self-end">
          <motion.div
            initial={
              reduced
                ? { opacity: 1 }
                : isPlayful
                ? { opacity: 0, y: 36, scale: 0.94 }
                : { opacity: 0, y: 20 }
            }
            animate={
              reduced
                ? { opacity: 1 }
                : isPlayful
                ? {
                    opacity: 1,
                    y: [0, -10, 0],
                    rotate: [0, 1.2, -0.8, 0],
                    scale: 1,
                  }
                : {
                    opacity: 1,
                    y: [0, -6, 0],
                  }
            }
            transition={
              reduced
                ? { duration: 0 }
                : isPlayful
                ? {
                    opacity: { duration: 0.45 },
                    scale: { type: "spring", stiffness: 220, damping: 18 },
                    y: {
                      duration: 3.6,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 0.4,
                    },
                    rotate: {
                      duration: 4.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 0.4,
                    },
                  }
                : {
                    opacity: { duration: 0.55 },
                    y: {
                      duration: 6,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 0.5,
                    },
                  }
            }
            className="relative w-full max-w-[400px] sm:max-w-[500px] lg:max-w-[580px]"
          >
            <Image
              src="/assets/ui/hero-characters.webp"
              alt="Caramelatte original characters smiling and making a peace sign"
              width={1600}
              height={1576}
              priority
              draggable={false}
              className="w-full h-auto object-contain select-none drop-shadow-[0_14px_24px_rgba(119,76,50,0.16)]"
            />
          </motion.div>
        </div>
      </div>

      <SiteFooter align="left" />
    </div>
  );
}
