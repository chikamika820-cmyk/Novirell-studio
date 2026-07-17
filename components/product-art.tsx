type ProductArtProps = {
  variant: "jar" | "tube" | "bottle";
  tone: [string, string];
  /** Unique prefix so gradient ids never collide between instances. */
  id: string;
  className?: string;
};

/**
 * Stylized product renders (Tiegel, Tube, Serumflasche) as pure SVG —
 * lit with gradients so they read as softly shaded 3D objects without
 * shipping a single image asset.
 */
export function ProductArt({ variant, tone, id, className }: ProductArtProps) {
  const [light, dark] = tone;

  const defs = (
    <defs>
      <linearGradient id={`${id}-body`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor={light} />
        <stop offset="0.55" stopColor={dark} />
        <stop offset="1" stopColor={light} />
      </linearGradient>
      <linearGradient id={`${id}-cap`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#d9c5ac" />
        <stop offset="0.5" stopColor="#a3866a" />
        <stop offset="1" stopColor="#d9c5ac" />
      </linearGradient>
      <linearGradient id={`${id}-shine`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#ffffff" stopOpacity="0.55" />
        <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
      </linearGradient>
    </defs>
  );

  if (variant === "jar") {
    return (
      <svg viewBox="0 0 160 180" className={className} aria-hidden>
        {defs}
        <ellipse cx="80" cy="168" rx="52" ry="8" fill="#2b1d1a" opacity="0.12" />
        <rect x="30" y="52" width="100" height="108" rx="20" fill={`url(#${id}-body)`} />
        <rect x="36" y="60" width="14" height="88" rx="7" fill={`url(#${id}-shine)`} />
        <rect x="42" y="14" width="76" height="34" rx="12" fill={`url(#${id}-cap)`} />
        <rect x="42" y="40" width="76" height="4" fill="#2b1d1a" opacity="0.15" />
        <rect x="46" y="88" width="68" height="42" rx="8" fill="#faf6f0" />
        <text
          x="80"
          y="106"
          textAnchor="middle"
          fontSize="13"
          letterSpacing="4"
          fill="#722f37"
          fontFamily="inherit"
        >
          OUJI
        </text>
        <rect x="58" y="114" width="44" height="3" rx="1.5" fill="#c9b29a" />
        <rect x="66" y="121" width="28" height="3" rx="1.5" fill="#e7ddd1" />
      </svg>
    );
  }

  if (variant === "tube") {
    return (
      <svg viewBox="0 0 160 180" className={className} aria-hidden>
        {defs}
        <ellipse cx="80" cy="170" rx="38" ry="7" fill="#2b1d1a" opacity="0.12" />
        <rect x="66" y="10" width="28" height="26" rx="6" fill={`url(#${id}-cap)`} />
        <rect x="52" y="40" width="56" height="126" rx="14" fill={`url(#${id}-body)`} />
        <rect x="57" y="48" width="9" height="108" rx="4.5" fill={`url(#${id}-shine)`} />
        <rect x="60" y="84" width="40" height="52" rx="7" fill="#faf6f0" />
        <text
          x="80"
          y="104"
          textAnchor="middle"
          fontSize="11"
          letterSpacing="3"
          fill="#722f37"
          fontFamily="inherit"
        >
          OUJI
        </text>
        <rect x="68" y="112" width="24" height="3" rx="1.5" fill="#c9b29a" />
        <rect x="72" y="119" width="16" height="3" rx="1.5" fill="#e7ddd1" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 160 180" className={className} aria-hidden>
      {defs}
      <ellipse cx="80" cy="170" rx="34" ry="7" fill="#2b1d1a" opacity="0.12" />
      <rect x="72" y="6" width="16" height="16" rx="5" fill="#4c1f26" />
      <rect x="64" y="22" width="32" height="26" rx="8" fill={`url(#${id}-cap)`} />
      <path
        d="M64 48h32v10c8 6 12 14 12 24v66a18 18 0 0 1-18 18H70a18 18 0 0 1-18-18V82c0-10 4-18 12-24Z"
        fill={`url(#${id}-body)`}
      />
      <rect x="58" y="72" width="9" height="80" rx="4.5" fill={`url(#${id}-shine)`} />
      <rect x="62" y="92" width="36" height="46" rx="7" fill="#faf6f0" />
      <text
        x="80"
        y="112"
        textAnchor="middle"
        fontSize="10"
        letterSpacing="3"
        fill="#722f37"
        fontFamily="inherit"
      >
        OUJI
      </text>
      <rect x="69" y="119" width="22" height="3" rx="1.5" fill="#c9b29a" />
      <rect x="73" y="126" width="14" height="3" rx="1.5" fill="#e7ddd1" />
    </svg>
  );
}
