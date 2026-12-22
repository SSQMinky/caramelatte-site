"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import type { Artwork } from "@/data/artworks";
import { useMotionPreset } from "@/components/MotionProvider";
import { BackButton } from "@/components/BackButton";
import { SiteFooter } from "@/components/SiteFooter";

interface ArtworkGalleryProps {
  title: string;
  subtitle?: string;
  artworks: Artwork[];
  backHref?: string;
}

export function ArtworkGallery({
  title,
  subtitle,
  artworks,
  backHref = "/works",
}: ArtworkGalleryProps) {
  const { isPlayful, reduced } = useMotionPreset();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);

  const selected =
    selectedIndex !== null ? artworks[selectedIndex] ?? null : null;

  const closeModal = useCallback(() => {
    setSelectedIndex(null);
    setZoomed(false);
  }, []);

  const goPrev = useCallback(() => {
    setZoomed(false);
    setSelectedIndex((idx) =>
      idx === null ? null : (idx - 1 + artworks.length) % artworks.length
    );
  }, [artworks.length]);

  const goNext = useCallback(() => {
    setZoomed(false);
    setSelectedIndex((idx) =>
      idx === null ? null : (idx + 1) % artworks.length
    );
  }, [artworks.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
      else if (e.key === "ArrowLeft") goPrev();
      else if (e.key === "ArrowRight") goNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex, closeModal, goPrev, goNext]);

  return (
    <div className="flex-1 flex flex-col bg-cream paper-grain">
      <div className="mx-auto w-full max-w-5xl flex-1 px-5 sm:px-8 pt-8 sm:pt-12 pb-12">
        {/* Clean subtle collection header for context & SEO h1 */}
        <motion.div
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mb-8 sm:mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-2"
        >
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-cocoa-deep tracking-tight">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-1 text-sm text-cocoa-muted">{subtitle}</p>
            )}
          </div>
          <p className="text-xs font-semibold text-cocoa-muted/80">
            {artworks.length} pieces · Click any piece to view full size
          </p>
        </motion.div>

        {/* 3-Column Figma Polaroid Grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7"
          role="list"
          aria-label={`${title} artwork grid`}
        >
          {artworks.map((art, index) => {
            const playfulTilt = index % 2 === 0 ? -1.4 : 1.4;
            return (
              <motion.article
                key={art.id}
                role="listitem"
                initial={
                  reduced
                    ? { opacity: 1 }
                    : isPlayful
                    ? { opacity: 0, y: 24, scale: 0.94 }
                    : { opacity: 0, y: 16 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={
                  reduced
                    ? { duration: 0 }
                    : isPlayful
                    ? {
                        type: "spring",
                        stiffness: 320,
                        damping: 20,
                        delay: Math.min(index * 0.045, 0.45),
                      }
                    : {
                        duration: 0.38,
                        ease: [0.22, 1, 0.36, 1],
                        delay: Math.min(index * 0.035, 0.35),
                      }
                }
                whileHover={
                  reduced
                    ? undefined
                    : isPlayful
                    ? { y: -8, rotate: playfulTilt, scale: 1.025 }
                    : { y: -4 }
                }
                className="artwork-card group overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  id={`art-card-${art.id}`}
                  onClick={() => setSelectedIndex(index)}
                  className="flex flex-col flex-1 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cocoa focus-visible:ring-inset rounded-[18px]"
                  aria-label={`View ${art.title} (${art.category}, ${art.software})`}
                >
                  <div className="relative aspect-square w-full overflow-hidden bg-cream-deep/40">
                    <Image
                      src={art.image}
                      alt={`${art.title} — ${art.category} illustration by Mela (caramelatte)`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
                      style={{ objectPosition: art.focalPoint ?? "center 25%" }}
                      className={`object-cover transition-transform duration-500 ease-out select-none ${
                        isPlayful
                          ? "group-hover:scale-108"
                          : "group-hover:scale-104"
                      }`}
                      draggable={false}
                    />
                    <div className="pointer-events-none absolute inset-0 bg-cocoa-deep/0 group-hover:bg-cocoa-deep/10 transition-colors duration-300 flex items-end justify-end p-3">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-milk/90 text-cocoa-deep opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 shadow-sm">
                        <ZoomIn className="h-4 w-4" />
                      </span>
                    </div>
                  </div>

                  {/* Polaroid Caption Strip matching Figma */}
                  <div className="px-4 py-3.5 bg-white">
                    <h2 className="text-[13px] sm:text-sm font-extrabold text-cocoa-deep leading-snug line-clamp-2">
                      {art.title}
                    </h2>
                    <p className="mt-0.5 text-[11px] sm:text-xs font-medium text-cocoa-muted">
                      {art.category} · {art.software}
                    </p>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>

        {/* Faithful Figma BACK Button */}
        <div className="mt-12 sm:mt-14 flex justify-center">
          <BackButton href={backHref} id="gallery-back-btn" />
        </div>
      </div>

      <SiteFooter align="center" />

      {/* Full-View Artwork Lightbox Modal */}
      <AnimatePresence>
        {selected && selectedIndex !== null && (
          <motion.div
            key="lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeModal}
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-cocoa-deep/82 backdrop-blur-md p-3 sm:p-6"
          >
            {/* Close & Zoom Controls */}
            <div
              className="fixed top-4 right-4 z-50 flex items-center gap-2"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                id="lightbox-zoom-toggle"
                onClick={() => setZoomed((z) => !z)}
                aria-label={zoomed ? "Zoom out" : "Zoom in"}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-milk/95 text-cocoa-deep hover:bg-pill transition-colors shadow-md cursor-pointer"
              >
                {zoomed ? (
                  <ZoomOut className="h-5 w-5" />
                ) : (
                  <ZoomIn className="h-5 w-5" />
                )}
              </button>
              <button
                type="button"
                id="lightbox-close"
                onClick={closeModal}
                aria-label="Close lightbox"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-milk/95 text-cocoa-deep hover:bg-pill transition-colors shadow-md cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Prev / Next Navigation Arrows */}
            {artworks.length > 1 && (
              <>
                <button
                  type="button"
                  id="lightbox-prev"
                  onClick={(e) => {
                    e.stopPropagation();
                    goPrev();
                  }}
                  aria-label="Previous artwork"
                  className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 z-50 inline-flex h-11 w-11 items-center justify-center rounded-full bg-milk/92 text-cocoa-deep hover:bg-pill transition-colors shadow-lg cursor-pointer"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  id="lightbox-next"
                  onClick={(e) => {
                    e.stopPropagation();
                    goNext();
                  }}
                  aria-label="Next artwork"
                  className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-50 inline-flex h-11 w-11 items-center justify-center rounded-full bg-milk/92 text-cocoa-deep hover:bg-pill transition-colors shadow-lg cursor-pointer"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}

            {/* Modal Content Card */}
            <motion.div
              key={selected.id}
              initial={
                reduced
                  ? { opacity: 1 }
                  : isPlayful
                  ? { opacity: 0, scale: 0.9, y: 12 }
                  : { opacity: 0, scale: 0.96 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={
                isPlayful
                  ? { type: "spring", stiffness: 360, damping: 24 }
                  : { duration: 0.22 }
              }
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-milk shadow-2xl border border-soft-border/60"
            >
              <div
                onClick={() => setZoomed((z) => !z)}
                className={`relative flex-1 overflow-auto bg-[#231914] flex items-center justify-center ${
                  zoomed ? "cursor-zoom-out" : "cursor-zoom-in"
                }`}
                style={{ minHeight: "48vh", maxHeight: "74vh" }}
              >
                <Image
                  src={selected.image}
                  alt={selected.title}
                  width={1600}
                  height={1600}
                  draggable={false}
                  className={`transition-transform duration-300 select-none ${
                    zoomed
                      ? "max-w-none w-[145%] sm:w-[130%] h-auto object-contain"
                      : "max-h-[72vh] w-auto max-w-full object-contain"
                  }`}
                  priority
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-5 py-4 bg-milk border-t border-soft-border/60">
                <div>
                  <h3 className="text-base sm:text-lg font-extrabold text-cocoa-deep leading-snug">
                    {selected.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold text-cocoa-muted">
                    {selected.category} · {selected.software}
                  </p>
                </div>
                <div className="flex items-center gap-3 text-xs font-bold text-cocoa-muted">
                  <span className="rounded-full bg-cream px-3 py-1 border border-soft-border">
                    {selectedIndex + 1} / {artworks.length}
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
