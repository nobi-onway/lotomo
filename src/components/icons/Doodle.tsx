type DoodleProps = {
  className?: string;
  size?: number;
};

const base = {
  viewBox: "0 0 48 48",
  fill: "none",
  strokeWidth: 2.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function DoodleLeaf({ className, size = 40 }: DoodleProps) {
  return (
    <svg width={size} height={size} className={className} {...base}>
      {/* leaf body — plump, bold "sticker" style */}
      <path
        d="M24 5C15 9 8 18 9 27C10 36 17 42 24 43C31 42 38 36 39 27C40 18 33 9 24 5Z"
        stroke="currentColor"
        strokeWidth="3.2"
      />
      {/* stem */}
      <path d="M24 43L24 47" stroke="currentColor" strokeWidth="2.8" />
      {/* midrib */}
      <path d="M24 9C23 20 23 32 24 41" stroke="currentColor" strokeWidth="2.4" />
      {/* side veins — short & bold */}
      <path d="M24 24C20 24 16 25 13 28" stroke="currentColor" strokeWidth="1.9" />
      <path d="M24 17C21 17 18 18 15 21" stroke="currentColor" strokeWidth="1.9" />
      <path d="M24 24C28 24 32 25 35 28" stroke="currentColor" strokeWidth="1.9" />
      <path d="M24 17C27 17 30 18 33 21" stroke="currentColor" strokeWidth="1.9" />
    </svg>
  );
}

export function DoodleCup({ className, size = 40 }: DoodleProps) {
  return (
    <svg width={size} height={size} className={className} {...base}>
      <path
        d="M11 15L13 40C13 42 15 43 17 43H30C32 43 34 42 34 40L36 15"
        stroke="currentColor"
      />
      <path d="M9 14C9 12 16 11 23 11C30 11 39 12 39 14C39 16 30 17 23 17C16 17 9 16 9 14Z" stroke="currentColor" />
      <path d="M19 22C19 22 22 25 26 22" stroke="currentColor" />
      <path
        d="M20 5C20 5 17 8 20 11"
        stroke="currentColor"
        transform="rotate(-8 20 8)"
      />
    </svg>
  );
}

export function DoodleStar({ className, size = 32 }: DoodleProps) {
  return (
    <svg width={size} height={size} className={className} {...base}>
      <path
        d="M24 4C25 15 27 21 40 23C27 25 25 31 24 43C22 31 20 25 7 23C20 21 22 15 24 4Z"
        stroke="currentColor"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DoodlePin({ className, size = 32 }: DoodleProps) {
  return (
    <svg width={size} height={size} className={className} {...base}>
      <path
        d="M24 6C15 6 9 13 9 21C9 32 22 42 24 43C26 42 39 32 39 21C39 13 32 6 24 6Z"
        stroke="currentColor"
      />
      <circle cx="24" cy="20" r="5" stroke="currentColor" />
    </svg>
  );
}

export function DoodlePushpin({ className, size = 32 }: DoodleProps) {
  return (
    <svg width={size} height={size} className={className} {...base}>
      <ellipse
        cx="24"
        cy="15"
        rx="11"
        ry="7"
        stroke="currentColor"
        transform="rotate(-12 24 15)"
      />
      <path d="M25 22L23 41" stroke="currentColor" />
      <path d="M16 12C18 10 21 9 24 9" stroke="currentColor" />
    </svg>
  );
}

export function DoodleStamp({ className, size = 96 }: DoodleProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 96 96" fill="none" className={className}>
      <path
        d="M48 6C60 5 74 10 82 22C90 34 92 52 84 66C76 80 60 90 46 89C30 88 14 78 8 62C3 48 6 30 16 18C24 9 37 7 48 6Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M48 15C58 14 69 19 76 29C83 39 84 53 77 64C70 75 57 82 46 81C33 80 20 72 15 59C11 48 14 34 22 25C29 17 39 16 48 15Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeDasharray="4 3"
      />
    </svg>
  );
}

export function DoodleCamera({ className, size = 40 }: DoodleProps) {
  return (
    <svg width={size} height={size} className={className} {...base}>
      <path
        d="M6 16C6 14 8 13 10 13H16L19 8H29L32 13H38C40 13 42 14 42 16V35C42 37 40 38 38 38H10C8 38 6 37 6 35V16Z"
        stroke="currentColor"
      />
      <circle cx="24" cy="25" r="8" stroke="currentColor" />
    </svg>
  );
}

export function ZigzagLine({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="100%"
      height="10"
      viewBox="0 0 120 10"
      preserveAspectRatio="none"
    >
      <path
        d="M0 8L10 2L20 8L30 2L40 8L50 2L60 8L70 2L80 8L90 2L100 8L110 2L120 8"
        stroke="currentColor"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DoodleBlob({ className, size = 32 }: DoodleProps) {
  return (
    <svg width={size} height={size} className={className} {...base}>
      <path
        d="M24 6C33 5 41 12 41 22C41 33 33 41 23 41C13 41 6 34 7 23C8 13 15 7 24 6Z"
        stroke="currentColor"
      />
      <circle cx="18" cy="21" r="2" fill="currentColor" stroke="none" />
      <circle cx="29" cy="20" r="2" fill="currentColor" stroke="none" />
      <path d="M17 28C19 31 27 31 30 27" stroke="currentColor" />
    </svg>
  );
}
