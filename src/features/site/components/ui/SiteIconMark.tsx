import type { LucideIcon } from "lucide-react";

export type SiteIconMarkColor = 0 | 1 | 2 | 3 | 4 | 5 | 6;

type SiteIconMarkProps = {
  icon: LucideIcon;
  size?: "sm" | "md";
  /** Paper tile (default) or colorful app-style gradient (not Eury brand green). */
  tone?: "paper" | "color";
  colorVariant?: SiteIconMarkColor;
  className?: string;
};

/** Marketing icon tile — paper default, optional on-brand color fill. */
export function SiteIconMark({
  icon: Icon,
  size = "md",
  tone = "paper",
  colorVariant = 1,
  className = "",
}: SiteIconMarkProps) {
  const box = size === "sm" ? "h-9 w-9 rounded-lg" : "h-10 w-10 rounded-xl";
  const iconSize = size === "sm" ? 16 : 18;
  const paper =
    "border border-light-border bg-paper-2/90 text-accent transition-[border-color,transform] duration-300 group-hover:border-accent/30 group-hover:scale-[1.03]";
  const color = `site-icon-mark--color site-icon-mark--color-${colorVariant}`;

  return (
    <span
      className={`flex shrink-0 items-center justify-center ${box} ${tone === "color" ? color : paper}${className ? ` ${className}` : ""}`}
      aria-hidden
    >
      <Icon size={iconSize} strokeWidth={tone === "color" ? 2 : 1.75} />
    </span>
  );
}

/** Contact channels — distinct hues (independent of Eury accent). */
export const CONTACT_CHANNEL_COLOR: Record<"email" | "phone" | "website", SiteIconMarkColor> = {
  email: 0,
  phone: 1,
  website: 2,
};

export const CONTACT_TOPIC_COLORS: SiteIconMarkColor[] = [3, 4, 5, 6];