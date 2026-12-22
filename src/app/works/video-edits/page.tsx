import type { Metadata } from "next";
import { VideoShowcase } from "@/components/VideoShowcase";

export const metadata: Metadata = {
  title: "Video Editing & Animations",
  description:
    "AMVs, original 2D animations, and short films by Mela (caramelatte).",
};

export default function VideoEditsPage() {
  return <VideoShowcase />;
}
