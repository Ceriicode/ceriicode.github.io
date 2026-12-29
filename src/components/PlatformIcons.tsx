interface IconProps {
  className?: string;
}

/** Recognizable 4-color Google Play triangle emblem */
export function GooglePlayIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path d="M3.6 2.1C3.2 2.5 3 3.1 3 3.9V20.1C3 20.9 3.2 21.5 3.6 21.9L13.3 12L3.6 2.1Z" fill="#00C6FF" />
      <path d="M16.6 8.7L5.1 2.1C4.5 1.8 4 1.8 3.6 2.1L13.3 12L16.6 8.7Z" fill="#32D74B" />
      <path d="M16.6 15.3L13.3 12L3.6 21.9C4 22.2 4.5 22.2 5.1 21.9L16.6 15.3Z" fill="#FF3B30" />
      <path d="M20.3 10.8L16.6 8.7L13.3 12L16.6 15.3L20.3 13.2C21.2 12.7 21.2 11.3 20.3 10.8Z" fill="#FFCC00" />
    </svg>
  );
}

/** Recognizable Apple App Store emblem */
export function AppleIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.33c.68-.83 1.14-1.98 1.01-3.13-.98.04-2.17.65-2.87 1.48-.63.72-1.18 1.9-1.03 3.02 1.09.08 2.21-.55 2.89-1.37z" />
    </svg>
  );
}

/** Recognizable coral-red itch.io storefront/gamepad emblem */
export function ItchIoIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <rect x="2.5" y="5.5" width="19" height="13.5" rx="4.5" fill="#FA5C5C" />
      <path d="M7.5 12.2H10.5M9 10.7V13.7" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" />
      <circle cx="15.2" cy="11.3" r="1" fill="#FFFFFF" />
      <circle cx="17.2" cy="13.1" r="1" fill="#FFFFFF" />
    </svg>
  );
}

/** Cloudflare / Edge Security shield emblem */
export function SecurityShieldBadgeIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path
        d="M12 2.5L4.5 5.8V11.6C4.5 16.4 7.7 20.6 12 22C16.3 20.6 19.5 16.4 19.5 11.6V5.8L12 2.5Z"
        fill="#F38020"
        fillOpacity="0.18"
        stroke="#F38020"
        strokeWidth="1.7"
      />
      <path
        d="M9 12.2L11.1 14.3L15.4 9.8"
        stroke="#F38020"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Bespoke Special Occasions & Gifts diamond sparkle emblem */
export function SpecialSparkIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path
        d="M12 2.5L14.3 9.7L21.5 12L14.3 14.3L12 21.5L9.7 14.3L2.5 12L9.7 9.7L12 2.5Z"
        fill="#E08B7A"
      />
    </svg>
  );
}

/** Web / Browser globe emblem */
export function WebAppIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="#38BDF8" strokeWidth="1.7" />
      <ellipse cx="12" cy="12" rx="4" ry="9" stroke="#38BDF8" strokeWidth="1.5" />
      <path d="M3.5 9.2H20.5M3.5 14.8H20.5" stroke="#38BDF8" strokeWidth="1.4" />
    </svg>
  );
}
