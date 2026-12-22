import { siteConfig } from "@/data/site";

export function SiteFooter({
  align = "center",
}: {
  align?: "left" | "center";
}) {
  return (
    <footer
      className={`w-full pt-5 px-5 sm:px-8 text-xs font-medium text-cocoa-muted/85 ${
        siteConfig.showMotionToggle ? "pb-16 sm:pb-6" : "pb-5"
      } ${align === "left" ? "text-left" : "text-center"}`}
    >
      <div className="mx-auto max-w-6xl">{siteConfig.copyright}</div>
    </footer>
  );
}
