"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/data/site";
import { useMotionPreset } from "@/components/MotionProvider";

const navItems = [
  { href: "/about", label: "About Me" },
  { href: "/works", label: "Works" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isPlayful } = useMotionPreset();

  const isLightPage =
    pathname === "/about" ||
    pathname === "/works" ||
    pathname === "/contact";

  const isActive = (href: string) =>
    href === "/works"
      ? pathname === "/works" || pathname.startsWith("/works/")
      : pathname === href;

  return (
    <header
      className={`sticky top-0 z-30 w-full transition-colors duration-300 backdrop-blur-md border-b ${
        isLightPage
          ? "bg-milk/85 border-soft-border/60"
          : "bg-cream/85 border-soft-border/70"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          id="nav-brand-home"
          onClick={() => setMobileOpen(false)}
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <motion.span
            whileHover={
              isPlayful
                ? { rotate: [-6, 8, -4, 0], scale: 1.12 }
                : { scale: 1.06 }
            }
            transition={{ duration: 0.35 }}
            className="relative flex h-9 w-9 items-center justify-center rounded-full bg-cream-deep/80 border border-soft-border shadow-xs"
          >
            <Image
              src="/assets/ui/icon-designs.png"
              alt="caramelatte pudding icon"
              width={26}
              height={26}
              className="object-contain select-none"
              priority
            />
          </motion.span>
          <span className="font-display text-lg font-bold tracking-tight text-cocoa-deep group-hover:text-cocoa transition-colors">
            {siteConfig.brandName}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden sm:flex items-center gap-1.5">
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                id={`nav-link-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                className={`relative rounded-full px-4 py-1.5 text-sm font-bold transition-colors ${
                  active
                    ? "text-cocoa-deep"
                    : "text-cocoa-muted hover:text-cocoa-deep"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="header-active-pill"
                    transition={
                      isPlayful
                        ? { type: "spring", stiffness: 460, damping: 24 }
                        : { type: "spring", stiffness: 360, damping: 30 }
                    }
                    className="absolute inset-0 rounded-full bg-pill/80 border border-caramel-border/50"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          id="nav-mobile-toggle"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
          className="sm:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-soft-border bg-milk/80 text-cocoa-deep hover:bg-pill/60 transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            aria-label="Mobile navigation"
            className="sm:hidden overflow-hidden border-t border-soft-border/60 bg-milk/95 backdrop-blur-md"
          >
            <div className="flex flex-col gap-1.5 px-5 py-3.5">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className={`rounded-xl px-4 py-2.5 text-sm font-bold transition-colors ${
                  pathname === "/"
                    ? "bg-pill/80 text-cocoa-deep"
                    : "text-cocoa hover:bg-cream"
                }`}
              >
                Home
              </Link>
              {navItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-xl px-4 py-2.5 text-sm font-bold transition-colors ${
                      active
                        ? "bg-pill/80 text-cocoa-deep"
                        : "text-cocoa hover:bg-cream"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
