"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Magnetic } from "@/features/site/components/ui/Magnetic";

type PillTone = "glass" | "solid" | "outline" | "outline-dark";
type PillSize = "sm" | "md" | "lg";

interface PillButtonProps {
  href: string;
  label: string;
  tone?: PillTone;
  size?: PillSize;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  external?: boolean;
  magnetic?: boolean;
  ariaLabel?: string;
  track?: { location: string; type: string };
  /** Icon before the label (e.g. login, download). */
  leadingIcon?: ReactNode;
  /** Replaces the default arrow in the trailing orb. */
  orbIcon?: ReactNode;
  /** Hint a file download (no new tab). */
  download?: boolean;
  /** Skip the rolling label (better for dynamic / long copy). */
  staticLabel?: boolean;
  /** Secondary line or suffix — shown with `pill-label-static`. */
  labelSubline?: string;
}

function setLight(e: React.PointerEvent<HTMLAnchorElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--bx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--by", `${e.clientY - r.top}px`);
}

/** Lunox PillButton — cursor light, rolling label, arrow orb (accent in orb on hover). */
export function PillButton({
  href,
  label,
  tone = "glass",
  size = "md",
  className = "",
  onClick,
  external = false,
  magnetic = true,
  ariaLabel,
  track,
  leadingIcon,
  orbIcon,
  download = false,
  staticLabel = false,
  labelSubline,
}: PillButtonProps) {
  const classes = `pill pill-${tone} pill-${size} group ${className}`;
  const trackAttrs = track
    ? { "data-track": "cta", "data-cta-location": track.location, "data-cta-type": track.type }
    : {};
  const content = (
    <>
      <span className="pill-light" aria-hidden />
      {leadingIcon ? (
        <span className="pill-leading-icon relative z-[1] flex shrink-0 items-center" aria-hidden>
          {leadingIcon}
        </span>
      ) : null}
      <span className={`pill-label${staticLabel || labelSubline ? " pill-label--static" : ""}`}>
        {staticLabel || labelSubline ? (
          <span className="pill-label-static">
            <span className="pill-label-primary">{label}</span>
            {labelSubline ? <span className="pill-label-sub">{labelSubline}</span> : null}
          </span>
        ) : (
          <span className="pill-roll" data-text={label}>
            {label}
          </span>
        )}
      </span>
      <span className="pill-orb" aria-hidden>
        {orbIcon ?? <ArrowIcon className="h-[15px] w-[15px]" plain />}
      </span>
    </>
  );

  const isInternalRoute = href.startsWith("/") && !href.startsWith("/#") && !href.includes("#");
  const link = isInternalRoute ? (
    <Link href={href} className={classes} onPointerMove={setLight} onClick={onClick} aria-label={ariaLabel} {...trackAttrs}>
      {content}
    </Link>
  ) : (
    <a
      href={href}
      className={classes}
      onPointerMove={setLight}
      onClick={onClick}
      aria-label={ariaLabel}
      {...trackAttrs}
      target={external && !download ? "_blank" : undefined}
      rel={external && !download ? "noopener noreferrer" : undefined}
      {...(download ? { download: true } : {})}
    >
      {content}
    </a>
  );

  if (!magnetic) return link;
  return (
    <Magnetic strength={0.2} className="inline-flex">
      {link}
    </Magnetic>
  );
}

interface IconButtonProps {
  onClick: () => void;
  label: string;
  direction: "prev" | "next";
  tone?: "light" | "dark";
}

export function IconButton({ onClick, label, direction, tone = "light" }: IconButtonProps) {
  return (
    <Magnetic strength={0.32} className="inline-flex">
      <button
        type="button"
        onClick={onClick}
        aria-label={label}
        data-track="ui"
        data-ui={direction === "prev" ? "testimonial_prev" : "testimonial_next"}
        className={`icon-btn icon-btn-${tone} group`}
      >
        <svg
          className={`h-4 w-4 transition-transform duration-300 ${direction === "prev" ? "rotate-180 group-hover:-translate-x-0.5" : "group-hover:translate-x-0.5"
            }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M5 12h14m-6-6l6 6-6 6" />
        </svg>
      </button>
    </Magnetic>
  );
}

export function ArrowIcon({ className = "", plain = false }: { className?: string; plain?: boolean }) {
  return (
    <svg
      className={`h-4 w-4 ${plain ? "" : "transition-transform duration-300 ease-out group-hover:translate-x-1"} ${className}`}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14m-6-6l6 6-6 6" />
    </svg>
  );
}
