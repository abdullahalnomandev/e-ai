import Image from "next/image";
import { EURY_LOGO_PATH } from "@/shared/lib/brand";

type EuryLogoProps = {
  size?: number;
  className?: string;
  alt?: string;
  priority?: boolean;
};

export function EuryLogo({
  size = 32,
  className = "",
  alt = "Eury",
  priority = false,
}: EuryLogoProps) {
  return (
    <Image
      src={EURY_LOGO_PATH}
      alt={alt}
      width={size}
      height={size}
      className={`shrink-0 rounded-lg object-contain ${className}`}
      priority={priority}
    />
  );
}
