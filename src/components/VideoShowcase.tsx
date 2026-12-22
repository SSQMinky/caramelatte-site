"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Film, Play, X } from "lucide-react";
import {
  getEmbedUrl,
  videoIntro,
  videos,
  youtubeChannel,
  type VideoItem,
} from "@/data/videos";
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

export function VideoShowcase() {
  const { isPlayful, reduced } = useMotionPreset();
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);

  useEffect(() => {
    if (!activeVideo) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveVideo(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [activeVideo]);

  const embedUrl = activeVideo ? getEmbedUrl(activeVideo.videoUrl) : null;

  return (
    <div className="flex-1 flex flex-col bg-cream paper-grain">
      <div className="mx-auto w-full max-w-5xl flex-1 px-5 sm:px-8 pt-8 sm:pt-12 pb-12">
        {/* Figma Top Split: Live Silver Midnight "Video Editing AND Animations" + Intro Paragraph */}
        <motion.div
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center mb-10 sm:mb-14"
        >
          <div className="md:col-span-6 flex justify-center md:justify-start">
            <h1 className="inline-flex flex-col items-center text-center">
              <span className="brush-heading text-[54px] sm:text-[64px] lg:text-[70px] leading-[1.02]">
                Video Editing
              </span>
              <span className="my-0.5 font-display text-xs sm:text-sm font-extrabold uppercase tracking-[0.22em] text-cocoa-deep">
                AND
              </span>
              <span className="brush-heading text-[54px] sm:text-[64px] lg:text-[70px] leading-[1.02]">
                Animations
              </span>
            </h1>
          </div>

          <div className="md:col-span-6 flex flex-col items-center md:items-start gap-3.5">
            <p className="text-sm sm:text-[15px] leading-relaxed text-cocoa font-medium text-center md:text-left">
              {videoIntro}
            </p>
            <a
              href={youtubeChannel.url}
              target="_blank"
              rel="noopener noreferrer"
              id="videos-youtube-channel-link"
              className="caramel-btn inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs sm:text-[13px] font-bold"
            >
              <YouTubeIcon className="h-4 w-4" />
              <span>More AMVs &amp; Speed Paints on {youtubeChannel.handle}</span>
              <ExternalLink className="h-3.5 w-3.5 opacity-80" />
            </a>
          </div>
        </motion.div>

        {/* Horizontal Video Cards Stack */}
        <div className="flex flex-col gap-7 sm:gap-8">
          {videos.map((video, index) => {
            const hasEmbed = Boolean(video.videoUrl.trim());
            return (
              <motion.article
                key={video.id}
                initial={
                  reduced
                    ? { opacity: 1 }
                    : isPlayful
                    ? { opacity: 0, x: index % 2 === 0 ? -18 : 18, scale: 0.97 }
                    : { opacity: 0, y: 16 }
                }
                animate={{ opacity: 1, x: 0, scale: 1, y: 0 }}
                transition={
                  reduced
                    ? { duration: 0 }
                    : isPlayful
                    ? {
                        type: "spring",
                        stiffness: 300,
                        damping: 22,
                        delay: index * 0.08,
                      }
                    : { duration: 0.4, delay: index * 0.07 }
                }
                whileHover={
                  reduced
                    ? undefined
                    : isPlayful
                    ? { y: -4, scale: 1.012 }
                    : { y: -2 }
                }
              >
                <button
                  type="button"
                  id={`video-card-${video.id}`}
                  onClick={() => setActiveVideo(video)}
                  className="group w-full grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-7 items-center rounded-2xl p-3 sm:p-4 text-left bg-milk/55 hover:bg-milk/90 border border-soft-border/60 hover:border-caramel-border/70 shadow-xs hover:shadow-[0_14px_30px_-14px_rgba(119,76,50,0.28)] transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cocoa"
                >
                  {/* 16:9 Thumbnail with Duration Badge & Play Overlay */}
                  <div className="md:col-span-5 relative aspect-video w-full overflow-hidden rounded-xl bg-cocoa-deep/10 shadow-sm">
                    <Image
                      src={video.thumbnail}
                      alt={`${video.title} thumbnail`}
                      fill
                      sizes="(max-width: 768px) 100vw, 380px"
                      className={`object-cover transition-transform duration-500 ease-out select-none ${
                        isPlayful
                          ? "group-hover:scale-108"
                          : "group-hover:scale-104"
                      }`}
                      draggable={false}
                    />
                    {/* Subtle Dark Scrim + Play Button */}
                    <div className="absolute inset-0 bg-cocoa-deep/15 group-hover:bg-cocoa-deep/30 transition-colors duration-300 flex items-center justify-center">
                      <span
                        className={`inline-flex h-12 w-12 items-center justify-center rounded-full bg-milk/92 text-cocoa-deep shadow-lg transition-transform duration-300 ${
                          isPlayful
                            ? "group-hover:scale-118 group-hover:rotate-6"
                            : "group-hover:scale-110"
                        }`}
                      >
                        {hasEmbed ? (
                          <Play className="h-5 w-5 fill-cocoa-deep ml-0.5" />
                        ) : (
                          <Film className="h-5 w-5 text-cocoa-deep" />
                        )}
                      </span>
                    </div>
                    {/* Duration Badge matching Figma */}
                    <span className="absolute bottom-2.5 right-2.5 rounded-md bg-black/75 px-2 py-0.5 text-[11px] font-bold tracking-wide text-white backdrop-blur-xs">
                      {video.duration}
                    </span>
                  </div>

                  {/* Video Details */}
                  <div className="md:col-span-7 flex flex-col justify-center pr-1">
                    <h2 className="font-display text-lg sm:text-xl font-bold text-cocoa-deep group-hover:text-cocoa transition-colors leading-snug">
                      {video.title}
                    </h2>
                    <p className="mt-1 text-xs sm:text-[13px] font-bold text-cocoa/85">
                      {video.subtitle}
                    </p>
                    <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-cocoa-muted">
                      {video.description}
                    </p>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>

        {/* Faithful Figma BACK Button */}
        <div className="mt-12 sm:mt-14 flex justify-center">
          <BackButton href="/works" id="videos-back-btn" />
        </div>
      </div>

      <SiteFooter align="center" />

      {/* Video Player Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            key="video-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveVideo(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeVideo.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-cocoa-deep/82 backdrop-blur-md p-4 sm:p-6"
          >
            <motion.div
              initial={
                reduced
                  ? { opacity: 1 }
                  : isPlayful
                  ? { opacity: 0, scale: 0.9, y: 16 }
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
              className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-milk shadow-2xl border border-soft-border"
            >
              <div className="flex items-center justify-between gap-3 px-4 py-2.5 bg-cream/85 border-b border-soft-border/70">
                <p className="truncate font-display text-xs sm:text-sm font-bold text-cocoa-deep">
                  {activeVideo.title}
                </p>
                <button
                  type="button"
                  id="video-modal-close"
                  onClick={() => setActiveVideo(null)}
                  aria-label="Close video player"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-milk text-cocoa-deep hover:bg-pill border border-soft-border transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {embedUrl ? (
                <div className="relative aspect-video w-full bg-black">
                  <iframe
                    src={embedUrl}
                    title={activeVideo.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                </div>
              ) : (
                <div className="relative aspect-video w-full overflow-hidden bg-cocoa-deep">
                  <Image
                    src={activeVideo.thumbnail}
                    alt={activeVideo.title}
                    fill
                    className="object-cover opacity-50"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-cocoa-deep/50">
                    <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-cream/95 text-cocoa-deep shadow-lg mb-3">
                      <Film className="h-6 w-6" />
                    </span>
                    <p className="font-display text-base sm:text-lg font-bold text-white drop-shadow-xs">
                      Short Film Showcase Preview
                    </p>
                    <p className="mt-1 max-w-md text-xs sm:text-sm text-cream/90">
                      This collaborative animated short isn&apos;t publicly
                      uploaded on YouTube yet — check out Mela&apos;s channel{" "}
                      <strong>{youtubeChannel.handle}</strong> for her latest
                      animations and AMVs!
                    </p>
                    <a
                      href={youtubeChannel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 caramel-btn inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold"
                    >
                      <YouTubeIcon className="h-4 w-4" />
                      Visit {youtubeChannel.handle}
                    </a>
                  </div>
                </div>
              )}

              <div className="p-5 sm:p-6 bg-milk">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-cocoa-deep">
                      {activeVideo.title}
                    </h3>
                    <p className="mt-0.5 text-xs sm:text-sm font-bold text-cocoa/80">
                      {activeVideo.subtitle} · {activeVideo.duration}
                    </p>
                  </div>
                  {activeVideo.videoUrl.trim() && (
                    <a
                      href={activeVideo.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      id="video-modal-watch-youtube"
                      className="caramel-btn inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold"
                    >
                      Watch on YouTube
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-cocoa-muted">
                  {activeVideo.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
