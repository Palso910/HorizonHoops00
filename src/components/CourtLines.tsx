/** Demi-terrain de basket décoratif. Suit la couleur du texte. */
export function CourtLines({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 620 520"
      className={className}
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <rect x="10" y="10" width="600" height="500" />
      <line x1="310" y1="10" x2="310" y2="510" />
      <circle cx="310" cy="260" r="60" />
      <rect x="10" y="170" width="190" height="180" />
      <rect x="10" y="205" width="90" height="110" />
      <circle cx="100" cy="260" r="60" />
      <path d="M200 170 A 170 170 0 0 1 200 350" />
      <path d="M200 92 A 250 250 0 0 1 200 428" />
      <line x1="10" y1="86" x2="38" y2="86" />
      <line x1="10" y1="434" x2="38" y2="434" />
      <circle cx="38" cy="260" r="9" />
      <line x1="38" y1="251" x2="38" y2="269" />
    </svg>
  );
}
