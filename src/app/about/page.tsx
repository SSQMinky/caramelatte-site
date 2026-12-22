import type { Metadata } from "next";
import { AboutClient } from "@/components/AboutClient";

export const metadata: Metadata = {
  title: "About Me",
  description:
    "Meet Mela (caramelatte) — freelance illustrator, designer, and animator from the Philippines.",
};

export default function AboutPage() {
  return <AboutClient />;
}
