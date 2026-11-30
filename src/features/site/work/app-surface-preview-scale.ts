export type AppSurfacePreviewVariant = "embed" | "marketing";

export function appSurfacePreviewScale(variant: AppSurfacePreviewVariant) {
  if (variant === "marketing") {
    return {
      sidebar: "w-[min(34%,230px)] min-w-[200px] max-w-[240px]",
      sideTitle: "text-[15px] font-semibold tracking-[-0.02em]",
      nav: "text-[13px] leading-snug",
      label: "text-[10px] font-semibold uppercase tracking-[0.12em]",
      h2: "text-[18px] font-semibold tracking-[-0.02em]",
      body: "text-[13px] leading-relaxed",
      chip: "text-[11px]",
      btn: "text-[12px] font-semibold",
      input: "text-[12px]",
      iconSm: 13,
      iconMd: 16,
      iconLg: 22,
      footerName: "text-[12px]",
      footerBadge: "text-[10px]",
      footerPad: "px-3 py-2.5",
      mainPad: "px-4 py-3 sm:px-5 sm:py-4",
      sidePad: "p-3",
      headerPad: "px-3 py-2.5",
    };
  }
  return {
    sidebar: "w-[min(36%,168px)] shrink-0",
    sideTitle: "text-[max(10px,1.15cqw)] font-semibold",
    nav: "text-[max(9px,1.05cqw)]",
    label: "text-[max(8px,0.95cqw)] font-semibold uppercase tracking-wider",
    h2: "text-[max(12px,1.5cqw)] font-semibold",
    body: "text-[max(9px,1.05cqw)] leading-relaxed",
    chip: "text-[max(8px,0.95cqw)]",
    btn: "text-[max(8px,0.95cqw)] font-medium",
    input: "text-[max(9px,1.05cqw)]",
    iconSm: 11,
    iconMd: 12,
    iconLg: 20,
    footerName: "text-[max(9px,1.05cqw)]",
    footerBadge: "text-[max(8px,0.95cqw)]",
    footerPad: "px-2 py-2",
    mainPad: "px-3 py-2.5",
    sidePad: "p-2",
    headerPad: "px-2 py-2",
  };
}