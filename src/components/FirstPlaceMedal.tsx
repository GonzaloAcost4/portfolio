interface FirstPlaceMedalProps {
  title?: string;
}

export function FirstPlaceMedal({ title = '1.º puesto' }: FirstPlaceMedalProps) {
  return (
    <span className="corner-medal" title={title} aria-label={title}>
      <svg
        width="38"
        height="52"
        viewBox="0 0 64 88"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="medalGold" x1="12" y1="36" x2="52" y2="82" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f6e09e" />
            <stop offset="48%" stopColor="#d4ab53" />
            <stop offset="100%" stopColor="#9c7328" />
          </linearGradient>
          <linearGradient id="medalInner" x1="18" y1="42" x2="46" y2="76" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#fff3c7" />
            <stop offset="55%" stopColor="#dfb65f" />
            <stop offset="100%" stopColor="#b08431" />
          </linearGradient>
          <linearGradient id="ribbonShade" x1="14" y1="0" x2="50" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.16" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.16" />
          </linearGradient>
        </defs>

        {/* Straight honor ribbon (Navy / Ivory / Burgundy / Ivory / Navy) */}
        <g>
          <rect x="14" y="0" width="36" height="33" rx="1" fill="#0d1b2a" />
          <rect x="19.5" y="0" width="3" height="33" fill="#e8edf3" />
          <rect x="22.5" y="0" width="19" height="33" fill="#9f1d24" />
          <rect x="41.5" y="0" width="3" height="33" fill="#e8edf3" />
          <rect x="14" y="0" width="36" height="33" rx="1" fill="url(#ribbonShade)" />
        </g>

        {/* V-shaped gold hanger clasp */}
        <path
          d="M16 32 L32 40 L48 32"
          stroke="#c99e44"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="28.5" y="38" width="7" height="6" rx="1.5" fill="#d4ab53" stroke="#9c7328" strokeWidth="1" />

        {/* Outer medallion */}
        <circle cx="32" cy="63" r="22" fill="url(#medalGold)" stroke="#9a7226" strokeWidth="1.2" />
        <circle cx="32" cy="63" r="17.8" fill="url(#medalInner)" stroke="#f8e8b6" strokeWidth="1" />

        {/* Subtle laurel arcs */}
        <path
          d="M22.5 72 C17.5 66.5, 17.5 56.5, 23.5 51.5"
          stroke="#9b7225"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeDasharray="2 3"
        />
        <path
          d="M41.5 72 C46.5 66.5, 46.5 56.5, 40.5 51.5"
          stroke="#9b7225"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeDasharray="2 3"
        />

        {/* Embossed 1 */}
        <text
          x="32"
          y="69"
          textAnchor="middle"
          fill="#6e4e15"
          fontFamily="'Newsreader', Georgia, serif"
          fontSize="18"
          fontWeight="700"
        >
          1
        </text>
      </svg>
    </span>
  );
}
