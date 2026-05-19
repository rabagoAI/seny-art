const NAV_LINKS = [
  { href: "#galeria", label: "GALERÍA" },
  { href: "#patrones", label: "PATRONES" },
  { href: "#sobre", label: "SOBRE MÍ" },
  { href: "#contacto", label: "CONTACTO" },
];

export default function Navbar() {
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between border-b border-pixel-border"
      style={{
        padding: "1rem 2rem",
        background: "rgba(10,10,15,0.85)",
        backdropFilter: "blur(8px)",
      }}
    >
      <div
        className="nav-logo font-pixel text-cyan"
        style={{ fontSize: "clamp(8px, 2vw, 13px)", letterSpacing: "2px" }}
      >
        SENY ART
      </div>
      <ul className="flex gap-6 list-none" style={{ gap: "1.5rem" }}>
        {NAV_LINKS.map(({ href, label }, i) => (
          <li key={href} className={i > 0 && i < 3 ? "nav-hide-mobile" : ""}>
            <a
              href={href}
              className="font-pixel text-pixel-grey hover:text-magenta transition-colors duration-200"
              style={{ fontSize: "clamp(6px, 1.2vw, 9px)" }}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
