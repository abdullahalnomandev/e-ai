import { VscExtensions } from "react-icons/vsc";

/** Hero CTA glyphs — recognizable desktop + editor extension (not generic lucide outlines). */

export function HeroDesktopDownloadIcon({ className = "h-[18px] w-[18px]" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="3" y="4" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8 20h8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M12 16v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path
        d="M12 9v4m0 0-2-2m2 2l2-2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="8.5" r="0.75" fill="currentColor" />
    </svg>
  );
}

export function HeroExtensionDownloadIcon({ className = "h-[18px] w-[18px]" }: { className?: string }) {
  return <VscExtensions className={className} aria-hidden />;
}