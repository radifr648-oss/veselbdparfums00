import type { SocialLinkItem } from '../types/fragrance';

interface SocialBrandIconProps {
  id: SocialLinkItem['id'];
  className?: string;
}

export function SocialBrandIcon({
  id,
  className = 'h-5 w-5 shrink-0',
}: SocialBrandIconProps) {
  if (id === 'whatsapp') {
    return (
      <svg
        viewBox="0 0 32 32"
        aria-hidden="true"
        className={className}
        fill="none"
      >
        <path
          d="M16 3C8.82 3 3 8.82 3 16c0 2.38.64 4.61 1.76 6.53L3 29l6.65-1.74A12.94 12.94 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3Z"
          fill="#25D366"
        />
        <path
          d="M22.46 19.39c-.35-.18-2.08-1.03-2.4-1.15-.32-.12-.56-.18-.8.18-.23.35-.91 1.15-1.12 1.38-.2.24-.41.27-.76.09-.35-.18-1.49-.55-2.84-1.75-1.05-.94-1.76-2.09-1.97-2.44-.2-.35-.02-.54.15-.72.16-.16.35-.41.53-.62.18-.2.24-.35.35-.59.12-.23.06-.44-.03-.62-.09-.18-.8-1.92-1.09-2.62-.29-.69-.58-.6-.8-.61h-.68c-.23 0-.62.09-.94.44-.32.35-1.23 1.21-1.23 2.94 0 1.74 1.26 3.41 1.44 3.65.18.23 2.49 3.8 6.02 5.33.84.36 1.5.58 2.01.74.85.27 1.62.23 2.23.14.68-.1 2.08-.85 2.38-1.67.29-.82.29-1.53.2-1.68-.08-.15-.32-.24-.67-.41Z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  if (id === 'facebook') {
    return (
      <svg
        viewBox="0 0 32 32"
        aria-hidden="true"
        className={className}
        fill="none"
      >
        <circle cx="16" cy="16" r="13" fill="#1877F2" />
        <path
          d="M20.32 16.97l.58-3.79h-3.64v-2.46c0-1.04.51-2.05 2.14-2.05h1.65V5.44s-1.5-.26-2.93-.26c-2.99 0-4.95 1.81-4.95 5.1v2.9H9.84v3.79h3.33V28.6a13.2 13.2 0 0 0 4.09 0V16.97h3.06Z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className={className}
      fill="none"
    >
      <defs>
        <radialGradient id="vesel-ig-grad" cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#FDF497" />
          <stop offset="5%" stopColor="#FDF497" />
          <stop offset="45%" stopColor="#FD5949" />
          <stop offset="60%" stopColor="#D6249F" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect x="3" y="3" width="26" height="26" rx="7" fill="url(#vesel-ig-grad)" />
      <rect
        x="8.5"
        y="8.5"
        width="15"
        height="15"
        rx="4.2"
        stroke="#FFFFFF"
        strokeWidth="2"
      />
      <circle cx="16" cy="16" r="3.6" stroke="#FFFFFF" strokeWidth="2" />
      <circle cx="20.4" cy="11.6" r="1.15" fill="#FFFFFF" />
    </svg>
  );
}
