import { Config } from "@/lib/data";

type Props = { config: Config };

export default function Footer({ config }: Props) {
  const links = [
    { href: config.redes.instagram, label: "INSTAGRAM", external: true },
    { href: config.redes.tiktok, label: "TIKTOK", external: true },
    { href: `mailto:${config.redes.email}`, label: "CONTACTO", external: false },
  ];

  return (
    <footer
      id="contacto"
      className="relative z-[2] bg-bg2 border-t border-pixel-border text-center"
      style={{ padding: "3rem 1.5rem" }}
    >
      <ul
        className="flex justify-center list-none mb-8"
        style={{ gap: "2rem" }}
      >
        {links.map(({ href, label, external }) => (
          <li key={label}>
            <a
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              className="font-pixel text-pixel-grey hover:text-magenta transition-colors duration-200 flex items-center"
              style={{ fontSize: "clamp(7px, 1.5vw, 10px)", gap: "8px" }}
            >
              <span>▪</span> {label}
            </a>
          </li>
        ))}
      </ul>

      {/* Sprite walker */}
      <div className="sprite-wrap">
        <div className="sprite">👾</div>
      </div>

      <div
        className="font-pixel text-pixel-grey"
        style={{ fontSize: "clamp(6px, 1.2vw, 8px)", lineHeight: 2 }}
      >
        © 2025 SENY ART — ALL RIGHTS RESERVED
        <br />
        INSERT COIN TO CONTINUE ▮
      </div>
    </footer>
  );
}
