/** Symbole Horizon Hoops. Les traits suivent la couleur du texte (thèmes), le point reste terre cuite. */
export function Mark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth={9}>
      <circle cx="100" cy="100" r="92" />
      <line x1="18" y1="100" x2="182" y2="100" />
      <path d="M39.3 100 A60.7 60.7 0 0 1 160.7 100" />
      <line x1="100" y1="18" x2="100" y2="100" />
      <line x1="49" y1="144" x2="151" y2="144" />
      <circle cx="100" cy="100" r="6" fill="#D6441E" stroke="none" />
    </svg>
  );
}
