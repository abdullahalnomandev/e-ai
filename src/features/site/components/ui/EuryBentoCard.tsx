import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";

const BENTO_CARD =
  "eury-bento-card group relative flex flex-col overflow-hidden rounded-2xl transition-[box-shadow,border-color] duration-500 hover:shadow-[0_24px_48px_-28px_rgba(49,91,255,0.45)]";

type EuryBentoCardProps<T extends ElementType = "article"> = {
  as?: T;
  className?: string;
  children: ReactNode;
  showAmbientGlow?: boolean;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "className" | "children">;

/** Gradient border + shine — shared across marketing feature / why cards. */
export function EuryBentoCard<T extends ElementType = "article">({
  as,
  className = "",
  children,
  showAmbientGlow = true,
  ...rest
}: EuryBentoCardProps<T>) {
  const Tag = (as ?? "article") as ElementType;

  return (
    <Tag className={`${BENTO_CARD}${className ? ` ${className}` : ""}`} {...rest}>
      <div
        className="eury-bento-shine pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        aria-hidden
      />
      {showAmbientGlow ? (
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-accent/20 opacity-0 blur-[70px] transition-opacity duration-500 group-hover:opacity-100"
          aria-hidden
        />
      ) : null}
      <div className="relative z-[1] flex min-h-0 flex-1 flex-col">{children}</div>
    </Tag>
  );
}