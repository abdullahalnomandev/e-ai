import "@/features/site/styles/site.css";

/** Lunox marketing site shell (`bd` region) — loads site tokens + styles. */
export function SitePageChrome({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={className}>{children}</div>;
}
