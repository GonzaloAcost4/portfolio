interface FirstPlaceMedalProps {
  title?: string;
}

export function FirstPlaceMedal({ title = '1.º puesto' }: FirstPlaceMedalProps) {
  return (
    <span className="corner-medal" title={title} aria-label={title}>
      <svg
        width="34"
        height="44"
        viewBox="0 0 64 82"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="medalGold" x1="12" y1="28" x2="52" y2="74" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f3dc9a" />
            <stop offset="45%" stopColor="#d4ab53" />
            <stop offset="100%" stopColor="#9c7328" />
          </linearGradient>
          <linearGradient id="medalInner" x1="18" y1="34" x2="46" y2="68" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#fff0be" />
            <stop offset="55%" stopColor="#dfb65f" />
            <stop offset="100%" stopColor="#b08431" />
          </linearGradient>
        </defs>

        {/* Ribbons */}
        <path d="M18 0 H29 L35 28 H26 L18 0 Z" fill="#9f1d24" />
        <path d="M22.5 0 H25.5 L31 28 H28.5 L22.5 0 Z" fill="#f9f7f2" fillOpacity="0.92" />
        <path d="M46 0 H35 L29 28 H38 L46 0 Z" fill="#b4232c" />
        <path d="M41.5 0 H38.5 L33 28 H35.5 L41.5 0 Z" fill="#f9f7f2" fillOpacity="0.92" />

        {/* Clasp ring */}
        <rect x="24" y="25" width="16" height="8" rx="3" fill="none" stroke="#c79b42" strokeWidth="3" />

        {/* Outer medal */}
        <circle cx="32" cy="54" r="24" fill="url(#medalGold)" stroke="#9a7226" strokeWidth="1.2" />
        <circle cx="32" cy="54" r="19.5" fill="url(#medalInner)" stroke="#f6e3a8" strokeWidth="1" />

        {/* Subtle laurel arcs */}
        <path
          d="M21.5 64 C16 58, 16 47, 23 41.5"
          stroke="#9b7225"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeDasharray="2 3.2"
        />
        <path
          d="M42.5 64 C48 58, 48 47, 41 41.5"
          stroke="#9b7225"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeDasharray="2 3.2"
        />

        {/* Embossed 1 */}
        <text
          x="32"
          y="60"
          textAnchor="middle"
          fill="#6e4e15"
          fontFamily="'Newsreader', Georgia, serif"
          fontSize="19"
          fontWeight="700"
        >
          1
        </text>
      </svg>
    </span>
  );
}
