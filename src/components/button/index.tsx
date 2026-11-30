"use client";

import Link from "next/link";
import {
  forwardRef,
  useCallback,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type PointerEvent,
  type ReactElement,
  type ReactNode,
} from "react";

export type ButtonVariant =
  | "icon"
  | "primary"
  | "section"
  | "section-action"
  | "rail"
  | "nav-tab"
  | "nav-item"
  | "text-link"
  | "menu"
  | "profile"
  | "overlay"
  | "ghost"
  | "secondary-white-bg";

type ButtonClassOptions = {
  variant?: ButtonVariant;
  active?: boolean;
  fullWidth?: boolean;
  className?: string;
};

type SharedButtonProps = ButtonClassOptions & {
  children?: ReactNode;
};

type ButtonElementProps = SharedButtonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
    external?: never;
  };

type LinkElementProps = SharedButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
    href: string;
    external?: boolean;
  };

export type ButtonProps = ButtonElementProps | LinkElementProps;

type Ripple = {
  id: number;
  x: number;
  y: number;
  size: number;
  visible: boolean;
  leaving: boolean;
};

const BUTTON_TEXT = "text-[13px]";

/** Same solid accent style as dashboard “New chat” */
export const primaryButtonClassName = (className?: string) =>
  mergeClasses(
    "button-variant-primary flex cursor-pointer items-center justify-center gap-1 rounded-lg px-2.5 py-2",
    BUTTON_TEXT,
    "font-semibold text-white",
    className,
  );

/** Layout for compact primary CTAs (org upgrade, settings save, etc.) */
export const primaryCtaClassName = (className?: string) =>
  mergeClasses("shrink-0 py-2 px-8 w-full sm:w-auto", className);

const SETTINGS_SAVE_CTA_CLASS = primaryCtaClassName("!w-full sm:!w-auto");

/** Settings “Save …” actions — same look in Profile, Personalization, etc. */
export function SettingsSaveButton({
  className,
  children,
  type = "button",
  ...props
}: Omit<ButtonElementProps, "variant">) {
  return (
    <Button
      type={type}
      variant="primary"
      className={mergeClasses(SETTINGS_SAVE_CTA_CLASS, className)}
      {...props}
    >
      {children}
    </Button>
  );
}

/** Secondary settings actions — card surface, menu-style hover, pointer cursor */
export const settingsMenuButtonClassName = (className?: string) =>
  mergeClasses(
    "!w-auto inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-theme-soft bg-card px-6 py-2 font-medium transition-colors hover:bg-popover-hover disabled:cursor-not-allowed disabled:opacity-60",
    className,
  );

type SettingsMenuButtonProps = Omit<ButtonElementProps, "variant">;
type SettingsMenuLinkButtonProps = Omit<LinkElementProps, "variant">;

export function SettingsMenuButton(
  props: SettingsMenuButtonProps,
): ReactElement;
export function SettingsMenuButton(
  props: SettingsMenuLinkButtonProps,
): ReactElement;
export function SettingsMenuButton({
  className,
  children,
  ...props
}: SettingsMenuButtonProps | SettingsMenuLinkButtonProps) {
  const menuClassName = settingsMenuButtonClassName(className);

  if ("href" in props && props.href) {
    const linkProps = props as SettingsMenuLinkButtonProps;
    return (
      <Button variant="menu" className={menuClassName} {...linkProps}>
        {children}
      </Button>
    );
  }

  const buttonProps = props as SettingsMenuButtonProps;
  return (
    <Button variant="menu" className={menuClassName} {...buttonProps}>
      {children}
    </Button>
  );
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  icon: "theme-toggle !p-2",
  primary: primaryButtonClassName(),
  section:
    "flex min-w-0 flex-1 items-center gap-2 rounded-lg px-1 py-0.5 text-left transition-colors hover:text-foreground",
  "section-action":
    "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface-elevated hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40",
  rail: "flex h-10 w-full items-center justify-center rounded-xl transition-colors",
  "nav-tab": "workspace-mode-nav__tab",
  "nav-item":
    "flex items-center gap-1.5 truncate rounded px-2.5 py-0.5 text-xs transition-colors sidebar-item-hover",
  "text-link":
    "block rounded-lg px-2.5 py-1.5 text-xs font-medium text-accent hover:bg-accent/5 hover:underline",
  menu:
    "flex w-full items-center gap-2.5 px-3 py-2 text-[13px] text-foreground transition-colors hover:bg-popover-hover disabled:opacity-50",
  profile: "flex min-w-0 flex-1 items-center gap-2 text-left",
  overlay: "fixed inset-0 z-40 bg-black/50 md:hidden",
  ghost:
    "rounded-lg text-muted transition-colors hover:bg-surface-elevated hover:text-foreground",
  "secondary-white-bg": `bg-white text-black flex items-center justify-center gap-1 rounded-lg cursor-pointer ${BUTTON_TEXT}`,
};

const ACTIVE_CLASSES: Partial<Record<ButtonVariant, string>> = {
  rail: "bg-surface-elevated text-foreground",
  "nav-tab": "workspace-mode-nav__tab--active",
  "nav-item": "bg-accent/12 font-medium text-foreground settings-nav-item-active",
};

const IDLE_CLASSES: Partial<Record<ButtonVariant, string>> = {
  rail: "text-muted hover:bg-surface-elevated hover:text-foreground",
  "nav-item": "text-foreground/80 hover:bg-surface-elevated/70 hover:text-foreground",
};

const RIPPLE_DISABLED_VARIANTS = new Set<ButtonVariant>(["overlay"]);

const RIPPLE_COLOR_CLASSES: Partial<Record<ButtonVariant, string>> = {
  primary: "bg-white/35",
  "secondary-white-bg": "bg-black/12",
};

const DEFAULT_RIPPLE_COLOR = "bg-foreground/12";
const RIPPLE_LEAVE_MS = 400;

function mergeClasses(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function getRippleColor(variant: ButtonVariant) {
  return RIPPLE_COLOR_CLASSES[variant] ?? DEFAULT_RIPPLE_COLOR;
}

function getRippleDiameter(x: number, y: number, width: number, height: number) {
  const corners: Array<[number, number]> = [
    [0, 0],
    [width, 0],
    [0, height],
    [width, height],
  ];

  const farthestDistance = corners.reduce((maxDistance, [cornerX, cornerY]) => {
    const distance = Math.hypot(x - cornerX, y - cornerY);
    return Math.max(maxDistance, distance);
  }, 0);

  return farthestDistance * 2;
}

function isRippleTargetDisabled(target: HTMLElement) {
  return (
    (target instanceof HTMLButtonElement &&
      (target.disabled || target.getAttribute("aria-disabled") === "true")) ||
    target.getAttribute("aria-disabled") === "true"
  );
}

function useButtonRipple(enabled: boolean) {
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const activeRipplesRef = useRef<Map<number, number>>(new Map());

  const removeRipple = useCallback((id: number) => {
    setRipples((current) => current.filter((ripple) => ripple.id !== id));
  }, []);

  const endRipple = useCallback(
    (id: number) => {
      setRipples((current) =>
        current.map((ripple) =>
          ripple.id === id ? { ...ripple, leaving: true } : ripple,
        ),
      );

      window.setTimeout(() => {
        removeRipple(id);
      }, RIPPLE_LEAVE_MS);
    },
    [removeRipple],
  );

  const startRipple = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      if (!enabled || event.button !== 0) {
        return;
      }

      const target = event.currentTarget;

      if (isRippleTargetDisabled(target)) {
        return;
      }

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      const rect = target.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const size = getRippleDiameter(x, y, rect.width, rect.height);
      const id = Date.now() + Math.random();

      activeRipplesRef.current.set(event.pointerId, id);

      setRipples((current) => [
        ...current,
        { id, x, y, size, visible: false, leaving: false },
      ]);

      window.requestAnimationFrame(() => {
        setRipples((current) =>
          current.map((ripple) =>
            ripple.id === id ? { ...ripple, visible: true } : ripple,
          ),
        );
      });

      if (target.setPointerCapture) {
        target.setPointerCapture(event.pointerId);
      }
    },
    [enabled],
  );

  const finishRipple = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      const id = activeRipplesRef.current.get(event.pointerId);

      if (id !== undefined) {
        activeRipplesRef.current.delete(event.pointerId);
        endRipple(id);
      }

      const target = event.currentTarget;

      if (target.hasPointerCapture?.(event.pointerId)) {
        target.releasePointerCapture(event.pointerId);
      }
    },
    [endRipple],
  );

  const createRippleHandlers = useCallback(
    <T extends HTMLElement>(
      onPointerDown?: (event: PointerEvent<T>) => void,
      onPointerUp?: (event: PointerEvent<T>) => void,
      onPointerCancel?: (event: PointerEvent<T>) => void,
    ) => ({
      onPointerDown: (event: PointerEvent<T>) => {
        startRipple(event as PointerEvent<HTMLElement>);
        onPointerDown?.(event);
      },
      onPointerUp: (event: PointerEvent<T>) => {
        finishRipple(event as PointerEvent<HTMLElement>);
        onPointerUp?.(event);
      },
      onPointerCancel: (event: PointerEvent<T>) => {
        finishRipple(event as PointerEvent<HTMLElement>);
        onPointerCancel?.(event);
      },
    }),
    [finishRipple, startRipple],
  );

  return { ripples, createRippleHandlers };
}

function ButtonRippleLayer({
  ripples,
  colorClassName,
}: {
  ripples: Ripple[];
  colorClassName: string;
}) {
  if (ripples.length === 0) {
    return null;
  }

  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[inherit]"
    >
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className={mergeClasses(
            "button-ripple absolute rounded-full",
            ripple.visible && "button-ripple--visible",
            ripple.leaving && "button-ripple--leaving",
            colorClassName,
          )}
          style={{
            left: ripple.x,
            top: ripple.y,
            width: ripple.size,
            height: ripple.size,
          }}
        />
      ))}
    </span>
  );
}

export function buttonClassName({
  variant = "ghost",
  active = false,
  fullWidth = false,
  className,
}: ButtonClassOptions = {}) {
  const primaryFullWidth =
    variant === "primary" && !className?.includes("w-auto");
  const widthClass =
    fullWidth ||
      primaryFullWidth ||
      variant === "menu" ||
      variant === "rail"
      ? "w-full"
      : "";

  return mergeClasses(
    VARIANT_CLASSES[variant],
    active ? ACTIVE_CLASSES[variant] : IDLE_CLASSES[variant],
    widthClass,
    "relative overflow-hidden touch-manipulation",
    className,
  );
}

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  function Button(props, ref) {
    const {
      variant = "ghost",
      active = false,
      fullWidth = false,
      className,
      children,
      ...rest
    } = props;

    const classes = buttonClassName({ variant, active, fullWidth, className });
    const rippleEnabled = !RIPPLE_DISABLED_VARIANTS.has(variant);
    const { ripples, createRippleHandlers } = useButtonRipple(rippleEnabled);
    const rippleColorClassName = getRippleColor(variant);

    if ("href" in props && props.href) {
      const {
        href,
        external,
        onPointerDown,
        onPointerUp,
        onPointerCancel,
        ...linkRest
      } = rest as LinkElementProps;

      const rippleHandlers = createRippleHandlers(
        onPointerDown,
        onPointerUp,
        onPointerCancel,
      );

      if (external) {
        return (
          <a
            ref={ref as React.Ref<HTMLAnchorElement>}
            href={href}
            className={classes}
            target="_blank"
            rel="noopener noreferrer"
            {...rippleHandlers}
            {...linkRest}
          >
            <ButtonRippleLayer ripples={ripples} colorClassName={rippleColorClassName} />
            {children}
          </a>
        );
      }

      return (
        <Link
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          className={classes}
          {...rippleHandlers}
          {...linkRest}
        >
          <ButtonRippleLayer ripples={ripples} colorClassName={rippleColorClassName} />
          {children}
        </Link>
      );
    }

    const {
      type = "button",
      onPointerDown,
      onPointerUp,
      onPointerCancel,
      // Stripped defensively: the type system rules out `href` here
      // (`ButtonElementProps.href` is `undefined`), but a falsy string like
      // `""` still satisfies `LinkElementProps.href: string` at the call
      // site, so TS won't catch it — it'd otherwise leak into `buttonRest`
      // and get spread onto the `<button>` below, which is exactly what
      // produced React's "empty string passed to href" warning.
      // eslint-disable-next-line @typescript-eslint/no-unused-vars -- discarded on purpose, see comment above
      href: _href,
      ...buttonRest
    } = rest as ButtonElementProps & { href?: string };

    const rippleHandlers = createRippleHandlers(
      onPointerDown,
      onPointerUp,
      onPointerCancel,
    );

    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        type={type}
        className={classes}
        {...rippleHandlers}
        {...buttonRest}
      >
        <ButtonRippleLayer ripples={ripples} colorClassName={rippleColorClassName} />
        {children}
      </button>
    );
  },
);

Button.displayName = "Button";

export default Button;
