"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from "framer-motion";
import { Sparkles, Palette } from "lucide-react";
import { siteConfig, type MotionPreset } from "@/data/site";

interface MotionContextValue {
  preset: MotionPreset;
  setPreset: (next: MotionPreset) => void;
  reduced: boolean;
  isPlayful: boolean;
}

const MotionContext = createContext<MotionContextValue>({
  preset: siteConfig.defaultMotionPreset,
  setPreset: () => {},
  reduced: false,
  isPlayful: false,
});

const STORAGE_KEY = "caramelatte-motion-preset";
const PRESET_EVENT = "caramelatte-motion-preset-change";

function subscribeToPreset(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(PRESET_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(PRESET_EVENT, callback);
  };
}

function getPresetSnapshot(): MotionPreset {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "cozy" || saved === "playful") {
      return saved;
    }
  } catch {
    // Ignore storage access errors in private browsing
  }
  return siteConfig.defaultMotionPreset;
}

function getServerPresetSnapshot(): MotionPreset {
  return siteConfig.defaultMotionPreset;
}

function subscribeNoop() {
  return () => {};
}

export function useMotionPreset() {
  return useContext(MotionContext);
}

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const prefersReduced = Boolean(useReducedMotion());
  const mounted = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false
  );
  const preset = useSyncExternalStore(
    subscribeToPreset,
    getPresetSnapshot,
    getServerPresetSnapshot
  );

  const setPreset = useCallback((next: MotionPreset) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage access errors
    }
    window.dispatchEvent(new Event(PRESET_EVENT));
  }, []);

  const value = useMemo<MotionContextValue>(
    () => ({
      preset,
      setPreset,
      reduced: prefersReduced,
      isPlayful: preset === "playful" && !prefersReduced,
    }),
    [preset, setPreset, prefersReduced]
  );

  return (
    <MotionContext.Provider value={value}>
      <MotionConfig reducedMotion="user">
        {children}

        {siteConfig.showMotionToggle && mounted && !prefersReduced && (
          <div
            className="fixed bottom-4 right-4 z-40"
            role="region"
            aria-label="Motion style switcher"
          >
            <div className="flex items-center gap-1 rounded-full border border-soft-border bg-milk/95 p-1 shadow-[0_8px_24px_-8px_rgba(119,76,50,0.3)] backdrop-blur-md">
              <button
                type="button"
                id="motion-toggle-cozy"
                onClick={() => setPreset("cozy")}
                aria-pressed={preset === "cozy"}
                className={`relative flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                  preset === "cozy"
                    ? "text-cocoa-deep"
                    : "text-cocoa-muted hover:text-cocoa"
                }`}
              >
                {preset === "cozy" && (
                  <motion.span
                    layoutId="motion-toggle-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-pill border border-caramel-border/60"
                  />
                )}
                <Sparkles className="relative z-10 h-3.5 w-3.5" />
                <span className="relative z-10">Cozy</span>
              </button>

              <button
                type="button"
                id="motion-toggle-playful"
                onClick={() => setPreset("playful")}
                aria-pressed={preset === "playful"}
                className={`relative flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                  preset === "playful"
                    ? "text-cocoa-deep"
                    : "text-cocoa-muted hover:text-cocoa"
                }`}
              >
                {preset === "playful" && (
                  <motion.span
                    layoutId="motion-toggle-pill"
                    transition={{ type: "spring", stiffness: 500, damping: 22 }}
                    className="absolute inset-0 rounded-full bg-pill border border-caramel-border/60"
                  />
                )}
                <Palette className="relative z-10 h-3.5 w-3.5" />
                <span className="relative z-10">Playful</span>
              </button>
            </div>
          </div>
        )}
      </MotionConfig>
    </MotionContext.Provider>
  );
}

/**
 * Wraps page content with Cozy or Playful entrance motion.
 */
export function PageReveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { isPlayful, reduced } = useMotionPreset();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={
          reduced
            ? { opacity: 1 }
            : isPlayful
            ? { opacity: 0, y: 18, scale: 0.985 }
            : { opacity: 0, y: 10 }
        }
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={
          reduced
            ? { duration: 0 }
            : isPlayful
            ? { type: "spring", stiffness: 280, damping: 22 }
            : { duration: 0.42, ease: [0.22, 1, 0.36, 1] }
        }
        className={className}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
