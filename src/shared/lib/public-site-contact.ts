/** Public contact + social URLs (set via `NEXT_PUBLIC_*` in `.env`). */

export type PublicSiteContact = {
  email: string;
  phone: string;
  social: {
    x: string;
    facebook: string;
    linkedin: string;
  };
};

function envOr(defaultValue: string, value?: string) {
  const trimmed = value?.trim();
  return trimmed && trimmed.length > 0 ? trimmed : defaultValue;
}

export function getPublicSiteContact(): PublicSiteContact {
  return {
    email: envOr("contact@eury.ai", process.env.NEXT_PUBLIC_CONTACT_EMAIL),
    phone: envOr("+880 1896061686", process.env.NEXT_PUBLIC_CONTACT_PHONE),
    social: {
      x: "#",
      facebook: "#",
      linkedin: "#",
    },
  };
}
