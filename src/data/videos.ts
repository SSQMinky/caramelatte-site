export interface VideoItem {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  description: string;
  thumbnail: string;
  /**
   * Paste a YouTube (watch, youtu.be, shorts) or Vimeo URL here.
   * When left empty, clicking the card opens a styled preview modal with full details.
   */
  videoUrl: string;
}

export const youtubeChannel = {
  handle: "@caramelatte.07",
  url: "https://www.youtube.com/@caramelatte.07",
};

export const videoIntro =
  "Making AMVs started as a love for animation and music, and became my favorite way to study storytelling. Every edit is an experiment in pairing the right scene with the right lyric to build momentum, mood, and meaning.";

export const videos: VideoItem[] = [
  {
    id: "but-i-still-want-you",
    title: "“but I still want you”",
    subtitle: "Miraculous Ladybug · The Truth Untold – BTS · 2026",
    duration: "6:09",
    description:
      "An angsty, tear-jerking AMV combining the elements of the song’s melancholy and longing with the animation’s plot of desiring to bring the truth out.",
    thumbnail: "/assets/videos/but-i-still-want-you.webp",
    videoUrl: "https://www.youtube.com/watch?v=l_3oymy9F8c",
  },
  {
    id: "every-dead-end-street",
    title: "“every dead end street led you straight to me”",
    subtitle:
      "Miraculous Ladybug · All of the Girls You Loved Before – Taylor Swift · 2023",
    duration: "3:59",
    description:
      "A “straight-to-the-feels” AMV where in I experimented out on a few dynamic transitions, especially during the fast-paced beats.",
    thumbnail: "/assets/videos/every-dead-end-street.webp",
    videoUrl: "https://www.youtube.com/watch?v=mZfk6QBTemw",
  },
  {
    id: "let-your-love-shine-down",
    title: "“let your love shine down”",
    subtitle:
      "Original animation · All I Need – Jacob Collier, Mahalia, Ty Dolla $ign · 2024",
    duration: "4:05",
    description:
      "An original animated lyric video — by yours truly — made for a university requirement. This has also been a culminating piece of mine where I applied every single thing I have learned in studying 2D animation.",
    thumbnail: "/assets/videos/let-your-love-shine-down.webp",
    videoUrl: "https://www.youtube.com/watch?v=EH6jxDTIaiY",
  },
  {
    id: "tomato-sauce",
    title: "“Tomato Sauce”",
    subtitle: "Original animation · 2025",
    duration: "5:43",
    description:
      "An original animated short film where I took part in rough sketching, inking, and compositing. It is about a family of cats who have been drifted apart by the materialistic modern world, and a mother who desires to bring them all back together.",
    thumbnail: "/assets/videos/tomato-sauce.webp",
    videoUrl: "",
  },
];

/**
 * Converts a YouTube or Vimeo link into an embeddable iframe URL.
 * Returns null if the URL is empty or unrecognized.
 */
export function getEmbedUrl(url: string): string | null {
  const trimmed = url.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, "");

    if (host === "youtu.be") {
      const id = parsed.pathname.slice(1).split("/")[0];
      return id
        ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`
        : null;
    }

    if (host === "youtube.com" || host === "m.youtube.com") {
      if (parsed.pathname === "/watch") {
        const id = parsed.searchParams.get("v");
        return id
          ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`
          : null;
      }
      if (parsed.pathname.startsWith("/shorts/")) {
        const id = parsed.pathname.split("/")[2];
        return id
          ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`
          : null;
      }
      if (parsed.pathname.startsWith("/embed/")) {
        return trimmed;
      }
    }

    if (host === "vimeo.com" || host === "player.vimeo.com") {
      const segments = parsed.pathname.split("/").filter(Boolean);
      const id = segments[segments.length - 1];
      return id && /^\d+$/.test(id)
        ? `https://player.vimeo.com/video/${id}?autoplay=1`
        : null;
    }
  } catch {
    return null;
  }

  return null;
}
