import type { Metadata } from "next";
import { WorksHubClient } from "@/components/WorksHubClient";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Explore Mela's (caramelatte) portfolio across Fan Works, Originals, Designs, and Video Edits & Animations.",
};

export default function WorksPage() {
  return <WorksHubClient />;
}
