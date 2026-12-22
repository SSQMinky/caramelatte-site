import type { Metadata } from "next";
import { originals } from "@/data/artworks";
import { ArtworkGallery } from "@/components/ArtworkGallery";

export const metadata: Metadata = {
  title: "Originals",
  description:
    "Original characters, portraits, landscapes, and animation studies by Mela (caramelatte).",
};

export default function OriginalsPage() {
  return (
    <ArtworkGallery
      title="Originals"
      subtitle="Original characters, portraits, landscapes & animation studies"
      artworks={originals}
      backHref="/works"
    />
  );
}
