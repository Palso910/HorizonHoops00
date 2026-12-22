/** Symbole Horizon Hoops : le H du terrain, l'arceau et le ballon. Les traits suivent la couleur du texte, le ballon reste terre cuite. */
export function Mark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden fill="none" stroke="currentColor">
      <circle cx="100" cy="100" r="92" strokeWidth={8} />
      <path d="M64 54v92M136 54v92M64 100h72" strokeWidth={13} strokeLinecap="square" />
      <path d="M78 104 90 142h20l12-38" strokeWidth={5} />
      <path d="M88 104l8 38M112 104l-8 38M84 123h32" strokeWidth={3.5} />
      <circle cx="100" cy="74" r="11" fill="#D6441E" stroke="none" />
    </svg>
  );
}
