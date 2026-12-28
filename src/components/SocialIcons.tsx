import { Phone } from "lucide-react";

export const SOCIAL_BRAND_CLASSES: Record<
  string,
  { bg: string; glow: string; tooltipBg: string; shortLabel: string }
> = {
  whatsapp: {
    bg: "bg-gradient-to-br from-[#25d366] to-[#128c7e] text-white",
    glow: "hover:shadow-[0_10px_24px_rgba(37,211,102,0.55)]",
    tooltipBg: "bg-[#128c7e]",
    shortLabel: "WhatsApp",
  },
  facebook: {
    bg: "bg-gradient-to-br from-[#1877f2] to-[#0d47a1] text-white",
    glow: "hover:shadow-[0_10px_24px_rgba(24,119,242,0.55)]",
    tooltipBg: "bg-[#1877f2]",
    shortLabel: "Facebook",
  },
  instagram: {
    bg: "bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#515bd4] text-white",
    glow: "hover:shadow-[0_10px_24px_rgba(221,42,123,0.55)]",
    tooltipBg: "bg-[#c13584]",
    shortLabel: "Instagram",
  },
  youtube: {
    bg: "bg-gradient-to-br from-[#ff0033] to-[#b30024] text-white",
    glow: "hover:shadow-[0_10px_24px_rgba(255,0,51,0.55)]",
    tooltipBg: "bg-[#cc0000]",
    shortLabel: "YouTube",
  },
  linkedin: {
    bg: "bg-gradient-to-br from-[#0a66c2] to-[#004182] text-white",
    glow: "hover:shadow-[0_10px_24px_rgba(10,102,194,0.55)]",
    tooltipBg: "bg-[#0a66c2]",
    shortLabel: "LinkedIn",
  },
  phone: {
    bg: "bg-gradient-to-br from-[#e2c967] via-[#c5a83c] to-[#a88d2c] text-navy-950",
    glow: "hover:shadow-[0_10px_24px_rgba(197,168,60,0.6)]",
    tooltipBg: "bg-[#a88d2c]",
    shortLabel: "Call",
  },
};

export function SocialBrandIcon({
  id,
  className = "h-5 w-5",
}: {
  id: string;
  className?: string;
}) {
  switch (id) {
    case "whatsapp":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.47 0 .11 5.36.11 11.95c0 2.1.55 4.16 1.59 5.97L0 24l6.26-1.64a11.9 11.9 0 0 0 5.8 1.48h.01c6.59 0 11.95-5.36 11.95-11.95 0-3.19-1.24-6.19-3.5-8.41zM12.07 21.8h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.72.97.99-3.62-.24-.37a9.87 9.87 0 0 1-1.51-5.24c0-5.45 4.44-9.89 9.89-9.89 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 7c0 5.45-4.44 9.84-9.89 9.84zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.21 5.08 4.5.71.31 1.27.49 1.7.63.71.22 1.36.19 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z" />
        </svg>
      );
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M13.5 22v-8.5h2.85l.43-3.32H13.5V8.06c0-.96.27-1.62 1.65-1.62h1.76V3.47A23.7 23.7 0 0 0 14.34 3.3c-2.55 0-4.29 1.56-4.29 4.41v2.47H7.17v3.32h2.88V22h3.45z" />
        </svg>
      );
    case "instagram":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.6 15.57V8.43L15.82 12 9.6 15.57z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4V23h-4V8zm7.5 0h3.84v2.05h.05c.53-1.01 1.84-2.08 3.79-2.08 4.05 0 4.8 2.67 4.8 6.13V23h-4v-7.79c0-1.86-.03-4.25-2.59-4.25-2.59 0-2.99 2.02-2.99 4.11V23H8V8z" />
        </svg>
      );
    default:
      return <Phone className={className} aria-hidden="true" />;
  }
}
