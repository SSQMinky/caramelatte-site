import type { Metadata } from "next";
import { fanWorks } from "@/data/artworks";
import { ArtworkGallery } from "@/components/ArtworkGallery";

export const metadata: Metadata = {
  title: "Fan Works",
  description:
    "Fan art illustrations by Mela (caramelatte) across Miraculous Ladybug, Genshin Impact, Given, Jujutsu Kaisen, Star Wars, and Banana Fish.",
};

export default function FanWorksPage() {
  return (
    <ArtworkGallery
      title="Fan Works"
      subtitle="Miraculous Ladybug, Genshin Impact, Given, Jujutsu Kaisen & more"
      artworks={fanWorks}
      backHref="/works"
    />
  );
}
