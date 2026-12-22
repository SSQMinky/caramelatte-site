"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useMotionPreset } from "@/components/MotionProvider";

interface BackButtonProps {
  href: string;
  label?: string;
  id?: string;
}

export function BackButton({
  href,
  label = "BACK",
  id = "btn-back",
}: BackButtonProps) {
  const { isPlayful } = useMotionPreset();

  return (
    <motion.div
      className="inline-block"
      whileHover={
        isPlayful ? { scale: 1.07, rotate: -1.5, y: -2 } : { scale: 1.03, y: -1 }
      }
      whileTap={{ scale: 0.95 }}
      transition={
        isPlayful
          ? { type: "spring", stiffness: 500, damping: 18 }
          : { duration: 0.18 }
      }
    >
      <Link
        href={href}
        id={id}
        className="back-pill inline-flex items-center justify-center rounded-full px-7 py-2 text-xs sm:text-sm font-extrabold uppercase tracking-widest focus:outline-none focus-visible:ring-2 focus-visible:ring-cocoa"
      >
        {label}
      </Link>
    </motion.div>
  );
}
