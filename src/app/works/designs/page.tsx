import type { Metadata } from "next";
import { DesignsComingSoonClient } from "@/components/DesignsComingSoonClient";

export const metadata: Metadata = {
  title: "Designs",
  description:
    "Design showcase for Mela (caramelatte) — new design pieces coming soon.",
};

export default function DesignsPage() {
  return <DesignsComingSoonClient />;
}
