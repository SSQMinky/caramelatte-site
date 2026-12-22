"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useMotionPreset } from "@/components/MotionProvider";
import { BackButton } from "@/components/BackButton";
import { SiteFooter } from "@/components/SiteFooter";

export function AboutClient() {
  const { isPlayful, reduced } = useMotionPreset();

  return (
    <div className="flex-1 flex flex-col bg-milk">
      <div className="mx-auto w-full max-w-5xl flex-1 flex items-center px-5 sm:px-8 py-10 sm:py-16">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Bio Column */}
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            <motion.div
              initial={
                reduced
                  ? { opacity: 1 }
                  : isPlayful
                  ? { opacity: 0, rotate: -6, scale: 0.85 }
                  : { opacity: 0, y: 10 }
              }
              animate={{ opacity: 1, rotate: 0, scale: 1, y: 0 }}
              transition={
                isPlayful
                  ? { type: "spring", stiffness: 320, damping: 16 }
                  : { duration: 0.4 }
              }
              className="w-[105px] sm:w-[130px] mb-3"
            >
              <Image
                src="/assets/ui/heading-hi.png"
                alt="Hi!"
                width={268}
                height={242}
                priority
                draggable={false}
                className="w-full h-auto object-contain select-none"
              />
            </motion.div>

            <h1 className="font-display text-3xl sm:text-4xl font-bold text-cocoa-deep tracking-tight">
              I&apos;m Mela!
            </h1>

            <div className="mt-5 space-y-4 text-[15px] sm:text-base leading-relaxed text-cocoa">
              <p>
                Also known online as{" "}
                <strong className="font-extrabold text-cocoa-deep">
                  caramelatte
                </strong>{" "}
                — I&apos;m an artist and a designer from the Philippines!
              </p>

              <p>
                I draw cartoons, make illustrations and animations, both in
                traditional and digital. My burning passion for art is deeply
                rooted in my love for Disney, Pixar, Anime, and a whole lot of
                indie animations as well. They have inspired me very much in
                storytelling and in their art styles, which is very evident in
                my illustrations.
              </p>

              <p>
                As a freelance illustrator, designer, and animator, I continue
                to strive for genuine creativity and innovation, and I aim to
                bring all my ideas to life through my art works.
              </p>
            </div>

            <div className="mt-8">
              <BackButton href="/" id="about-back-btn" />
            </div>
          </motion.div>

          {/* Right Portrait Column */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={
                reduced
                  ? { opacity: 1 }
                  : isPlayful
                  ? { opacity: 0, scale: 0.9, rotate: 2.5 }
                  : { opacity: 0, y: 18 }
              }
              animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
              transition={
                isPlayful
                  ? { type: "spring", stiffness: 250, damping: 18, delay: 0.1 }
                  : { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.1 }
              }
              whileHover={
                reduced
                  ? undefined
                  : isPlayful
                  ? { rotate: -1.8, scale: 1.025, y: -4 }
                  : { y: -3 }
              }
              className="relative w-full max-w-[340px] sm:max-w-[380px] aspect-[3/4] overflow-hidden rounded-[26px] border border-soft-border/70 bg-cream shadow-[0_18px_40px_-14px_rgba(119,76,50,0.28)]"
            >
              <Image
                src="/assets/ui/mela-portrait.webp"
                alt="Portrait photo of Mela (caramelatte)"
                fill
                sizes="(max-width: 1024px) 360px, 380px"
                priority
                draggable={false}
                className="object-cover select-none"
              />
            </motion.div>
          </div>
        </div>
      </div>

      <SiteFooter align="left" />
    </div>
  );
}
