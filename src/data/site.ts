export type MotionPreset = "cozy" | "playful";

export interface SocialLink {
  id: "instagram" | "facebook" | "x";
  platform: string;
  handle: string;
  url: string;
  icon: string;
  iconAlt?: string;
  description: string;
}

/**
 * Central site configuration for Caramelatte.
 * Update handles, email, commission status, or motion toggle settings here.
 */
export const siteConfig = {
  brandName: "caramelatte",
  artistName: "Mela",
  tagline: "Gracing you with Sweetness!",
  title: "caramelatte — Mela's Art, Design & Animation Portfolio",
  description:
    "Portfolio of Mela (caramelatte) — freelance illustrator, designer, and 2D animator from the Philippines. Explore fan works, original characters, designs, and AMVs/animations.",
  copyright: "© caramelatte | 2026",

  /**
   * Motion comparison toggle for Mela.
   * Set `showMotionToggle` to `false` once you've picked your favorite feel,
   * and set `defaultMotionPreset` to either "cozy" or "playful".
   */
  showMotionToggle: true,
  defaultMotionPreset: "cozy" as MotionPreset,

  youtube: {
    handle: "@caramelatte.07",
    url: "https://www.youtube.com/@caramelatte.07",
  },

  /**
   * Social profile cards displayed on the Contact page.
   */
  socials: [
    {
      id: "instagram",
      platform: "Instagram",
      handle: "@caramelatte.07",
      url: "https://www.instagram.com/caramelatte.07",
      icon: "/assets/ui/social-instagram.png",
      description: "Illustrations, character art & latest works",
    },
    {
      id: "facebook",
      platform: "Facebook",
      handle: "caramelatte",
      url: "https://facebook.com/caramelatte",
      icon: "/assets/ui/social-facebook.png",
      iconAlt: "Facebook",
      description: "Updates, animations & community posts",
    },
    {
      id: "x",
      platform: "X",
      handle: "caramelatte_24",
      url: "https://x.com/caramelatte_24",
      icon: "/assets/ui/social-x.png",
      iconAlt: "X",
      description: "Illustrations, character art & latest works",
    },
  ] as (SocialLink & { iconAlt?: string })[],

  /**
   * Optional direct contact & commission status shown beneath the social cards.
   * Set `email` to "" to hide the email button.
   */
  email: "fcarmelamgarcia24@gmail.com",
  commissionStatus: {
    show: true,
    open: true,
    label: "Open for Commissions & Collaborations",
    note: "Send a DM on Instagram, X or Facebook, or drop an email to chat about your idea!",
  },
} as const;
